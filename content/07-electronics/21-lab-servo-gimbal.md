---
id: lab-servo-gimbal
title: "Lab: Desktop Thrust Vector Control"
summary: Close a control loop from an IMU through a servo to a rocket's gimbal, tune it to a specification, break it on purpose,
  and see what a real gimbaled engine adds.
kind: lab
minutes: 145
prereqs:
  - lab-imu
  - actuators-power
  - pid-control
exercises:
  - pid-control
  - sensors
  - serial-buses
  - actuators-power
objectives:
  - Close a control loop from measured tilt to a servo-driven gimbal, and find a calibration or timing fault in it from its readings
  - Choose proportional and derivative gains that meet a specification, and tune them on the rig
  - Work out how much latency a loop can stand, and retune it for a slower computer
  - Predict the largest disturbance a gimbal at its limit can catch, and choose a servo and lever for a given load
  - Relate the desktop rig to a gimbaled rocket engine, and say what it leaves out
practice:
  - gains-for-another-rocket
  - horn-falls-short
  - what-will-the-meter-say
  - how-late-can-it-be
  - knock-at-touchdown
  - which-servo-which-lever
  - desk-to-engine
terms: []
notes: "Sim: servo-gimbal-rig widget (batch e6): test-rocket-like pitch axis θ̈ = μc δ with μc = 10, servo τ = 40 ms, 300°/s,
  ±8°. Achievements gimbal-tuned, gimbal-unstable, gimbal-slow-retuned, gimbal-bump. Bench: hardware in the loop,
  with a real servo + IMU on the horn (measures the actual gimbal angle with a complementary filter), simulated rocket
  on the Arduino. Deviation from the stub: the bench 'vehicle' is simulated, because a physical TVC balance needs
  a fan or moving mass beyond the kit."
---

A gimbaled rocket engine is steered by two actuators. Between them they swing the engine a few degrees either way, in pitch and in yaw, many times a second, on orders from a flight computer that's reading an IMU. By now every piece of that system has turned up somewhere in this course, and a small version of each piece fits on a desk: an IMU, a servo, a microcontroller, and the theory of the loop that connects them.

So let's connect them. We'll close the loop and tune it until it meets a specification. Then we'll break it on purpose, with too much gain, too much delay and too slow a loop, and repair it each time.

You can do every step in the simulator alone. If you have the hardware, each step also has a bench card, and then a real servo and a real IMU are in the loop.

## The rig

Our vehicle is one axis of a rocket, pivoting about its center of gravity. It's the test rocket from [the PID lesson](lesson:pid-control), the small single-engine rocket that takes off and lands vertically and that the control lessons use as their example, and the only motion we care about here is its tilt, $\theta$. Its engine sits on a gimbal, and a servo swings it.

What does swinging the engine do to the rocket? Say the engine turns through a small angle $\delta$. The thrust $F$ points along the engine, so it now has a sideways part, $F\sin\delta$, and for a few degrees that's very nearly $F\delta$, with $\delta$ in radians. That sideways force acts at the gimbal, a lever arm $l$ below the center of gravity, so it makes a torque $Fl\delta$ about the center of gravity. And a torque divided by the moment of inertia $I$ is an angular acceleration:

$$\ddot\theta = \frac{Fl}{I}\,\delta$$

Thrust, lever arm and inertia only ever turn up together here, so let's call the combination one constant, $\mu_c = Fl/I$, the angular acceleration the vehicle gets for each radian of gimbal. At full thrust the test rocket has 30 kN acting 3.0 m below the center of gravity and a pitch moment of inertia of 9,000 kg·m², so $\mu_c = 30{,}000 \times 3.0/9{,}000 = 10$ per second squared ([thrust vector control](lesson:tvc-control) has the details):

$$\ddot\theta = \mu_c\,\delta, \qquad \mu_c = 10\,\text{s}^{-2}\ \text{per radian}$$

Both $\delta$ and $\theta$ are angles, so you can read it in degrees just as well: a degree of gimbal gives ten degrees per second squared. And $\mu_c$ is what the control lessons call the test rocket's control effectiveness, so the gains designed there carry straight over. And notice that nothing else is in the equation. The rocket isn't moving through the air, so nothing pulls it back upright: tip it and it stays tipped, start it turning and it keeps turning.

The flight computer runs its loop at a fixed rate $f_s$. Every $T = 1/f_s$ seconds it reads the tilt $\theta$ and the gyro's rate $\dot\theta$, and it commands a gimbal angle

$$\delta_c = -\big(K_p(\theta - \theta_{\text{ref}}) + K_d\,\dot\theta\big), \qquad |\delta_c| \le 8^\circ$$

That's the PD law from the PID lesson. The first term swings the engine against the error, the gap between where the rocket points and where we've asked it to point, $\theta_{\text{ref}}$, and the second swings it against the rotation rate. The minus sign is there because the push has to be the other way: a rocket leaning toward positive $\theta$ needs a negative $\delta$ to bring it back. And whatever the law asks for, the gimbal stops at 8° either way.

And the engine doesn't get to the commanded angle at once, either. The servo is a closed loop of its own, as we saw in [actuators and power](lesson:actuators-power): it drives its motor until its shaft matches the pulse it was sent, and that takes time. The simulator models it as a 40 ms lag (a first-order response with that time constant) and a 300°/s slew-rate limit, the fastest it can turn however far it's told to go. There's also an optional added latency, which stands for everything else between reading the IMU and the servo moving: filtering, bus transfers, and the servo's 20 ms pulse frame, since a new command may wait up to 20 ms for the next pulse to carry it.

On the bench, the rocket lives in software on the Arduino, and everything else is real. The servo is the gimbal actuator. An IMU taped to its horn measures the angle the horn actually reached, which isn't always the angle we asked for, and it's that measured angle that drives the simulated rocket. The drawing follows one trip around the loop.

::figure[The bench rig as a loop (in color). The IMU on the servo horn reports the angle the gimbal really reached; the Arduino turns it into the simulated rocket's motion and a new command; the servo moves the horn; and the IMU sees the result on the next tick.]{src="figures/lab-servo-gimbal-loop.svg" alt="A servo with an IMU taped to its horn, wired over I²C to an Arduino containing three blocks in a loop: complementary filter giving the gimbal angle, simulated rocket, and PD law; the command returns as a pulse on pin 9 to the servo, which has its own supply."}

Testing real hardware against a simulated vehicle like this is called [[hardware-in-the-loop]] testing, and it's how real actuators are tested before they fly. Here it means that the servo's real lag, slew limit and dead band, and the loop's real timing, are all in the loop, whether or not our model knows about them. A real vehicle would need a source of thrust, such as a fan on the gimbal, which is beyond the kit and has hazards of its own.

::::step[Meet the rig and wire it]
Nothing can be tuned until the loop exists. In the simulator that only means taking a first look at it. On the bench it means the wiring.

:::sim[Simulate it]
The rig starts with $K_p = 0.9$, $K_d = 0$ and a 50 Hz loop. Press **Replay** and watch it answer the 5° step command. The rocket overshoots, swings back, and swings further each time. Leave it like that for now; step 3 is where we find out why. Hover over the plots to read values.

::widget{name="servo-gimbal-rig"}
:::

:::bench[Build it]
You'll need an Arduino Uno or Nano (or any Arduino-class board), the MPU-6050-class IMU breakout from [the IMU lab](lesson:lab-imu), a micro servo (SG90 or MG90S class), a separate 4.8–6 V supply for the servo (four NiMH AA cells, or a 5 V supply rated for at least 1 A), a 470–1,000 µF electrolytic capacitor rated for 10 V or more, jumper wires and some double-sided foam tape. Wire them up like this, with the servo supply switched off or its cells out.

- Servo: the brown or black wire to **servo supply −**, red to **servo supply +**, and the signal wire, which is orange, yellow or white, to Arduino **pin 9**.
- Join **servo supply −** to Arduino **GND**. The pulse on pin 9 is a voltage, and a voltage only means something measured from a reference, so the two circuits have to share one common ground.
- Put the capacitor across the servo supply right at the servo's connector, with its striped (−) leg to ground. It feeds the servo's bursts of current from close by.
- IMU: VCC to **5V** (most GY-521-style boards have their own 3.3 V regulator, but some breakouts are 3.3 V only, so check yours), GND to **GND**, SDA to **A4** and SCL to **A5** on an Uno or Nano (other boards put them elsewhere, so check the pinout).

Clamp or tape the servo down with its shaft horizontal, so that the horn swings in a vertical plane and its angle is a tilt the accelerometer can see. Tape the IMU on top of the horn as in the drawing, with the board level and the chip up, as close to the shaft as it'll go. The farther out it sits, the more the swinging horn accelerates it, and as we found in the IMU lab, the accelerometer takes any acceleration it feels for tilt. Line its $x$ axis (the arrow printed on the breakout) up along the shaft, because the code below reads tilt about $x$. With the servo centered, the horn should be horizontal.

Before you connect anything to the servo supply, measure it with the multimeter, unloaded. Expect about 5.2–5.6 V from four charged NiMH cells, or 5.0–5.2 V from a 5 V supply.

::measure{id="servo-supply" label="Servo supply voltage (unloaded)" unit="V"}
:::

:::warning[Power the servo separately]
Never power the servo from the Arduino's 5V pin. A servo that's starting up or fighting a load draws close to an ampere, which is more than USB and the board's regulator should be asked for, and the voltage dips and resets the board, just as in [actuators and power](lesson:actuators-power). Be careful with fresh alkaline AA cells, too. They measure up to about 1.6 V each, so four of them make about 6.4 V, and you should check the servo's rated voltage before using them.

The servo snaps to its commanded position the moment it's powered, and again whenever a sketch starts, so clamp it down and keep your fingers clear of the horn before you connect the supply.
:::
::::

## Measuring the servo

Two numbers describe the servo we've just wired: how fast it can move, which the datasheet gives roughly, and what pulse to send it for a given angle. The second is a calibration, and the code can't do without it.

```problem
id: slew-time
level: 1
quick: true
params:
  spec: {choice: [0.08, 0.1, 0.12, 0.15, 0.2]}
  span: {choice: [16, 24, 48]}
derived:
  rate: 60 / spec
  tms: 1000 * span / rate
  ts: span / rate
prompts:
  - |
    A servo is specified at ${{spec}}\,\text{s}$ per $60^\circ$ with no load. How long, in milliseconds, does it take to swing through ${{span}}^\circ$ at that rate?
  - |
    A servo's datasheet says "${{spec}}\,\text{s}/60^\circ$". Ignoring its acceleration, how many milliseconds does a ${{span}}^\circ$ move take?
answer: tms
unit: ms
solution: |
  The datasheet gives the speed as the time to turn $60^\circ$, so first turn that into a rate. Sixty degrees in ${{spec}}$ seconds is $60^\circ / {{spec}}\,\text{s} = {{rate:3}}^\circ/\text{s}$. The time for our move is then the angle divided by the rate:

  $$t = \frac{ {{span}}^\circ }{ {{rate:3}}^\circ/\text{s} } = {{ts:3}}\,\text{s} = {{tms:3}}\,\text{ms}$$

  That's with no load, at the voltage on the datasheet. Under load, and on a lower supply voltage, the servo will be slower, which is why we measure it.
```

```problem
id: pulse-calibration
level: 2
params:
  dang: {range: [30, 55], step: 1}
  want: {range: [6, 24], step: 1}
derived:
  usdeg: 400 / dang
  pulse: 1500 + want * usdeg
prompt: |
  A servo is commanded to 1,300 µs and then to 1,700 µs, and the IMU on its horn shows that it turned through ${{dang}}^\circ$. Assuming that the pulse-to-angle map is linear and centered at 1,500 µs, what pulse width (in µs) puts the horn ${{want}}^\circ$ from center, toward the 1,700 µs side?
answer: pulse
unit: µs
abs: 5
solution: |
  Between the two commands the pulse changed by $1{,}700 - 1{,}300 = 400\,\mu\text{s}$ and the horn turned ${{dang}}^\circ$, so each degree takes $400\,\mu\text{s} / {{dang}}^\circ = {{usdeg:3}}\,\mu\text{s}$. The map is centered at 1,500 µs, so to go ${{want}}^\circ$ toward the 1,700 µs side we add ${{want}}$ degrees' worth of pulse to the center value:

  $$t_p = 1{,}500 + {{want}} \times \frac{400}{ {{dang}} } = {{pulse:4}}\,\mu\text{s}$$

  The figure per degree, ${{usdeg:3}}\,\mu\text{s}$, is `US_PER_DEG` in the bench code, and its sign matters as much as its size. If a longer pulse turns the horn the way the IMU calls negative, the constant has to be negative, or the loop will push the wrong way.
```

::::step[Measure the actuator]
There are three things to find: the servo's calibration, its slew rate, and how small a change in command it ignores altogether.

:::sim[Simulate it]
With $K_p = 0.9$ and $K_d = 0$, look at the lower plot. The gray staircase is the command $\delta_c$, held for one loop period at a time, and the colored line is the angle the servo actually reached. The servo trails each step of the staircase by a few tens of milliseconds.

So where's the 300°/s slew limit? Mostly out of sight. A [first-order lag](lesson:first-order-odes) sets off toward a new command at a rate equal to the jump divided by its time constant, $\Delta/\tau$, so with $\tau = 40$ ms it only asks for more than 300°/s when the command jumps by more than about 12° at once (300°/s × 40 ms). The gimbal is limited to ±8°, so that takes a jump from near one limit toward the other, which happens when the loop is slowed down in step 6.

Every one of those milliseconds of lag is phase lag inside the control loop, and we'll be paying for it shortly.
:::

:::bench[Build it]
Write a short test sketch from the IMU lab's reading code and the Servo library, and make three measurements.

1. For the calibration, command `servo.writeMicroseconds(1300)`, wait a second for the horn to settle, and record the accelerometer tilt of the horn. For an IMU whose x axis lies along the shaft that's $\text{atan2}(a_y, a_z)$, because turning about $x$ moves gravity between the $y$ and $z$ axes. Do the same at 1,700. Then divide 400 µs by the change in angle to get microseconds per degree, *with its sign*.
2. For the slew rate, first set the gyro to its ±1,000°/s range (register `0x1B` ← `0x10` on an MPU-6050, which gives 32.8 counts per °/s; check your part's register map). The default ±250°/s range would clip, since a servo going flat out can turn faster than that. Then log the gyro rate about the shaft as fast as you can while commanding a jump from 1,000 to 2,000 µs. The flat top of the rate trace, where the servo is going as fast as it can, is the slew rate. Expect a few hundred °/s for a micro servo.
3. For the dead band, step the pulse away from center 2 µs at a time, and note the smallest change that makes the horn move.

::measure{id="us-per-deg" label="Calibration (signed)" unit="µs/°"}

::measure{id="slew-rate" label="Measured slew rate" unit="°/s"}

::measure{id="dead-band" label="Smallest pulse change that moves the horn" unit="µs"}
:::
::::

There's one more piece of the bench loop to look at before we close it. The horn's angle comes from the IMU, and as the IMU lab showed, its accelerometer alone jitters and its gyro alone drifts. So the bench code blends the two with a [[complementary-filter]], which [estimation](lesson:estimation-filters) will treat in full. Here $\hat\theta$ is the estimate of the horn's angle, not of the rocket's tilt:

$$\hat\theta_k = \beta\big(\hat\theta_{k-1} + \omega_k T\big) + (1-\beta)\,\theta_{\text{acc},k}$$

Each tick it takes the last estimate and adds the rotation the gyro saw since then, $\omega_k T$, and then it pulls the result a small fraction $1 - \beta$ of the way toward the accelerometer's angle, $\theta_{\text{acc}}$. How small a fraction? I'd rather choose a time than a fraction, namely how long the accelerometer takes to win.

:::think
Hold the horn still, so the gyro reads zero, and suppose the estimate starts out wrong. Every tick, $T$ seconds apart, closes a fraction $1 - \beta$ of the gap that's left. With $\beta$ close to 1 that's a [first-order lag](lesson:first-order-odes) chopped into small steps. What's its time constant?

```formula
lhs: \tau
answer: T / (1 - beta)
vars: [T, beta]
symbols: {beta: \beta}
catch:
  - answer: T * (1 - beta)
    say: That's shorter than one tick. If each tick closes only a small part of the gap, does it take fewer ticks or more?
  - answer: -T / ln(beta)
    say: That's the exact one. Now use that beta is close to 1, so that its logarithm is close to beta less 1.
  - answer: T / beta
    say: That's about one tick. How much of the gap does one tick close?
```

---

We may as well keep the gyro in and see the whole thing. Subtract $\hat\theta_{k-1}$ from both sides. On the right, $\beta\hat\theta_{k-1} - \hat\theta_{k-1} = -(1-\beta)\,\hat\theta_{k-1}$, and that joins the accelerometer term:

$$\hat\theta_k - \hat\theta_{k-1} = \beta\,\omega_k T + (1-\beta)\big(\theta_{\text{acc},k} - \hat\theta_{k-1}\big)$$

Now divide by $T$. The left side becomes the rate at which the estimate changes. The factor $(1-\beta)/T$ in front of the gap is one over a time, and that time is $\tau$. And with $\beta$ close to 1, the first term on the right is just the gyro's rate $\omega$:

$$\dot{\hat\theta} \approx \omega + \frac{\theta_{\text{acc}} - \hat\theta}{\tau}, \qquad \tau = \frac{T}{1-\beta}$$
:::

The estimate turns at the gyro's rate and is drawn toward the accelerometer's angle with time constant $\tau$, a first-order lag again. So $\beta$ depends on two things: the time constant we want and the rate the filter runs at.

```problem
id: comp-filter-beta
level: 2
params:
  f: {choice: [50, 100, 200, 500]}
  tau: {choice: [0.1, 0.2, 0.25, 0.5]}
derived:
  T: 1 / f
  beta: 1 - T / tau
require: T / tau <= 0.1
prompt: |
  The IMU on the servo horn is read at ${{f}}\,\text{Hz}$. The complementary filter $\hat\theta_k = \beta(\hat\theta_{k-1} + \omega_k T) + (1-\beta)\,\theta_{\text{acc},k}$ should trust the accelerometer with a time constant of ${{tau}}\,\text{s}$. What value of $\beta$ is needed?
answer: beta
tolerance: 0.002
hint: For $\beta$ close to 1, the time constant is $\tau \approx T/(1-\beta)$.
solution: |
  The sample period is $T = 1/{{f}}\,\text{s}$. Turn $\tau \approx T/(1 - \beta)$ around: multiply both sides by $1 - \beta$ and divide by $\tau$, which gives $1 - \beta = T/\tau$, so

  $$\beta = 1 - \frac{T}{\tau} = 1 - \frac{ {{T}} }{ {{tau}} } = {{beta}}$$

  Notice that the sample period is in there. A filter tuned at one rate is wrong at another: if the loop rate changes and $\beta$ doesn't, the time constant changes instead.
```

## Closing the loop

Here's the whole flight computer for the bench, in one sketch. Every pass senses, estimates, simulates the vehicle, controls, acts and logs, which is the loop of [flight computer architecture](lesson:flight-computers) with a simulated rocket spliced into the middle. It ticks at 100 Hz, and every tick reads the IMU, runs the filter and moves the simulated rocket on, but the control law only runs every `CTRL_DIV` ticks. That's so we can slow the controller down later without slowing the physics: the rocket keeps moving between control updates, as a real one would. The simulator is built the same way.

```cpp
// Desktop TVC, hardware in the loop: real servo and IMU, simulated rocket.
#include <Wire.h>
#include <Servo.h>

float KP = 0.9, KD = 0.0;          // PD gains (KD in seconds)
const int CTRL_DIV = 1;            // ticks per control update: 1 = 100 Hz,
                                   // 2 = 50 Hz, 20 = 5 Hz
const int LAT_TICKS = 0;           // extra latency, in 10 ms ticks (0..31)
const float US_PER_DEG = 8.9;      // µs per servo degree: YOUR signed
                                   // calibration from step 2
const float LINK = 3.0;            // servo degrees per gimbal degree (a lever)
const float LIMIT = 8.0;           // gimbal limit (degrees)
const float MU_C = 10.0;           // control effectiveness (1/s^2 per rad)
const float BETA = 0.96;           // filter weight at 100 Hz: tau = 0.25 s
const uint32_t TICK_US = 10000;    // 100 Hz

Servo servo;
float horn = 0, hornZero = 0;      // filtered horn angle, and when level (deg)
float theta = 0, omega = 0;        // the simulated rocket (rad, rad/s)
float cmd = 0, queue[32];
int qi = 0, tick = 0;
bool fell = false;
uint32_t next, t0;

void readImu(float &tiltAcc, float &rate) {
  Wire.beginTransmission(0x68); Wire.write(0x3B); Wire.endTransmission(false);
  Wire.requestFrom(0x68, 14);
  int16_t v[7];
  for (int i = 0; i < 7; i++) {
    int16_t hi = Wire.read();
    v[i] = (hi << 8) | Wire.read();
  }
  // Tilt about x from gravity, and gyro x at ±1000 deg/s.
  tiltAcc = atan2((float)v[1], (float)v[2]) * RAD_TO_DEG;
  rate = v[4] / 32.8;
}

void setup() {
  Serial.begin(115200);
  Wire.begin(); Wire.setClock(400000);
  // Wake the chip, then set its gyro to ±1000 deg/s.
  Wire.beginTransmission(0x68); Wire.write(0x6B); Wire.write(0);
  Wire.endTransmission();
  Wire.beginTransmission(0x68); Wire.write(0x1B); Wire.write(0x10);
  Wire.endTransmission();
  pinMode(13, OUTPUT);
  servo.attach(9);
  servo.writeMicroseconds(1500);
  delay(1000);
  float a, r; readImu(a, r); hornZero = horn = a;
  for (int i = 0; i < 32; i++) queue[i] = 0;
  next = micros(); t0 = millis();
}

void loop() {
  while ((int32_t)(micros() - next) < 0) {}   // wait for the tick
  next += TICK_US;
  const float T = TICK_US * 1e-6;
  uint32_t start = micros();

  // SENSE: the angle the gimbal really reached
  float tiltAcc, rate;
  readImu(tiltAcc, rate);
  horn = BETA * (horn + rate * T) + (1 - BETA) * tiltAcc;
  float delta = (horn - hornZero) / LINK;    // gimbal angle (degrees)

  // VEHICLE: the simulated rocket feels the real gimbal
  if (Serial.available()) {
    char c = Serial.read();
    if (c == 'b') omega += 20 * DEG_TO_RAD;
    if (c == 'r') { theta = omega = 0; fell = false; }
  }
  omega += MU_C * delta * DEG_TO_RAD * T;
  theta += omega * T;
  if (fabs(theta) > 45 * DEG_TO_RAD) fell = true;

  // CONTROL: every CTRL_DIV ticks, a 5 degree step command every 4 s
  float t = (millis() - t0) * 1e-3;
  float ref = (fmod(t, 8.0) >= 2.0 && fmod(t, 8.0) < 6.0) ? 5.0 : 0.0;
  if (++tick >= CTRL_DIV) {
    tick = 0;
    float u = KP * (theta * RAD_TO_DEG - ref) + KD * omega * RAD_TO_DEG;
    cmd = fell ? 0 : constrain(-u, -LIMIT, LIMIT);
    digitalWrite(13, !digitalRead(13));  // square wave at half the control rate
  }

  // ACT: after LAT_TICKS ticks of added latency
  queue[qi] = cmd;
  float out = queue[(qi - LAT_TICKS + 32) % 32];
  qi = (qi + 1) % 32;
  servo.writeMicroseconds(1500 + out * LINK * US_PER_DEG);

  // LOG: time, command, tilt, gimbal command, measured gimbal, loop time (us)
  Serial.print(t, 2); Serial.print(','); Serial.print(ref, 1); Serial.print(',');
  Serial.print(theta * RAD_TO_DEG, 2); Serial.print(',');
  Serial.print(out, 2); Serial.print(',');
  Serial.print(delta, 2); Serial.print(','); Serial.println(micros() - start);
}
```

I'd read it once from top to bottom. The gains are in degrees of gimbal per degree of tilt, and for $K_d$ per degree per second of rotation rate, which makes $K_d$ a time in seconds. They're the same numbers you type into the simulator.

`LINK = 3` says the servo turns three degrees for every degree of gimbal, so the 8° gimbal limit is 24° at the servo. It's a lever, like the geometry that attaches a real actuator to its gimbal, and it does us a favor: whatever dead band the servo has, the rocket sees only a third of it. And `BETA = 0.96` at 100 Hz is the filter we derived above, with $\tau = 0.01\,\text{s}/0.04 = 0.25\,\text{s}$.

The log isn't free, either. Each line is about 35 characters, and a character takes ten bits on the wire (eight of data, plus a start bit and a stop bit), so 115,200 baud carries about 11,500 characters a second and a line takes about 3 ms to send. If the loop had to wait for that, a third of every 10 ms tick would be gone. It doesn't wait. `print` only drops the line into a 64-byte buffer and returns, and the hardware sends it out in the background, so at 100 Hz the output keeps up, with a factor of three to spare. Print a line every tick at more than about 300 Hz, though, and lines arrive faster than they leave, the buffer fills up, and `print` starts to *block* while it waits for room. That's the trap of a slow task in the fast loop from [flight computer architecture](lesson:flight-computers), and every tick would quietly stretch.

::::step[Close the loop with P alone]
Start with the simplest controller there is, proportional alone, and find out why it can't hold a rocket.

:::sim[Simulate it]
Keep $K_d = 0$ and try $K_p$ = 0.5, then 0.9, then 2. You might expect a low gain to be sluggish but safe, and a high one to be wild. What you'll see is that the oscillation grows in every case. It grows more slowly at the low gain, but it always grows, and the [[phase-margin|phase-margin]] readout is negative throughout.
:::

:::bench[Build it]
Upload the sketch with `KP = 0.9, KD = 0.0` and your calibration, open the Serial Monitor at 115,200 baud, and watch the horn. When the command steps to 5°, the simulated rocket swings, the servo swings with it, and the swings grow until the rocket "falls" (|θ| > 45°) and the servo centers. The less your servo lags, the more slowly they grow, so give it a minute, and if they hardly grow at all, try `KP = 3`. Send `r` to reset the rocket.

To see the tilt itself, copy the log into a spreadsheet and plot its third column against its first. (In recent versions of the Arduino software, the Serial Monitor has a button that copies all of it.) The Serial Plotter won't show it well. It scales itself to the largest number it's sent, which here is the loop time, a thousand or two, and next to that the tilt looks flat.

Then measure the control rate rather than taking the code's word for it. Put the multimeter on its frequency (Hz) range between pin 13 and GND. The pin toggles once per control update, so one full cycle of its square wave takes two updates, and the meter reads half the control rate. Read the loop time as well, which is the last column of the log.

Expect pin 13 to read 50 Hz, which means a 100 Hz control rate, and a loop time of one to two milliseconds, comfortably inside the 10 ms tick.

::measure{id="loop-rate" label="Control rate (twice the pin 13 frequency)" unit="Hz"}

::measure{id="loop-time" label="Loop execution time, typical" unit="µs"}
:::
::::

:::think
On paper, P control of the plant $\mu_c/s^2$ puts the closed-loop poles at $\pm j\sqrt{\mu_c K_p}$, right on the imaginary axis: a steady oscillation, neither growing nor shrinking. So why does the rig's oscillation *grow*?

---

Because every lag in the loop makes the engine's push arrive late: the servo's 40 ms response, half a sample of hold, any latency we've added. The gimbal is always answering where the rocket was a moment ago.

Follow one swing. The push that slows the rocket is proportional to its tilt, so it ought to be strongest at the far end of the swing. Delayed, it's still building after the rocket has turned around, so it pushes harder on the way back, where it speeds the rocket up, than on the way out, where it slows it down, like pushing a child's swing slightly after the top. A push that lags the swing does positive work on it in each cycle, so energy goes in and the amplitude grows.

In loop terms, the plant $\mu_c/s^2$ contributes exactly $-180^\circ$ of phase, $-90^\circ$ for each integrator, and P adds nothing. So any lag at all pushes the total past $-180^\circ$ at [[crossover-frequency|crossover]], and the phase margin is negative. Only derivative action, which leads, can buy the margin back.
:::

The equation of motion says the same thing, and it's also the way into designing the loop. With P alone and nothing delayed, and holding $\theta_{\text{ref}} = 0$, the gimbal angle is $\delta = -K_p\theta$, and $\ddot\theta = \mu_c\delta$ becomes

$$\ddot\theta = -\mu_c K_p\,\theta$$

That's a frictionless oscillator, a mass on a spring with no damper, swinging at $\sqrt{\mu_c K_p}$ radians per second. For $K_p = 0.9$ that's $\sqrt{10 \times 0.9} = 3$ rad/s, about one swing every two seconds. Nothing in it takes energy out, so even a perfect P loop would swing forever, balanced on the edge, and any lag tips it over. Taking energy out needs a damper, a push against the rotation rate, and in our law that's the derivative term, $-K_d\dot\theta$, the only part that removes energy.

How much of it does it take? We can find the least that will do. Lump all the lags of the loop into one short delay $\tau$, so that the gimbal answers to where the rocket was a time $\tau$ ago, $\theta(t - \tau) \approx \theta - \tau\dot\theta$.

:::think
Put that into $\delta = -K_p\,\theta(t-\tau) - K_d\,\dot\theta$ and collect what multiplies $\dot\theta$. (The rate is late too, but on a small term that hardly matters, so leave it.) What $K_d$ makes the swing neither grow nor die away?

```formula
lhs: K_d
answer: Kp * tau
vars: [Kp, tau, muc]
symbols: {Kp: K_p, tau: \tau, muc: \mu_c}
catch:
  - answer: -Kp * tau
    say: Check the sign of the term the delay makes. Which way does it push while the rocket is turning, and what has to oppose it?
  - answer: muc * Kp * tau
    say: That's the strength of the push the delay makes on the rocket. The gimbal's share of it doesn't have the control effectiveness in it.
  - answer: Kp / tau
    say: Check it against no delay at all. How much derivative gain should that need?
```

---

Put the delayed tilt in and sort the terms:

$$\delta \approx -K_p(\theta - \tau\dot\theta) - K_d\dot\theta = -K_p\theta - (K_d - K_p\tau)\,\dot\theta$$

So the delay works like a negative derivative gain of size $K_p\tau$. It pushes along with the rotation, and that's what makes the swing grow. The derivative term has to cancel it before it can do any damping at all:

$$K_d = K_p\,\tau$$

Try it in the simulator. Its lags are the servo's 40 ms and half of a 20 ms sample, 50 ms together, so $K_p = 0.9$ should need $K_d = 0.9 \times 0.05 = 0.045\,\text{s}$. Set 0.02 and the swings still grow. Set 0.1 and they die away, slowly.
:::

That's only the edge. A swing that takes a minute to die away isn't much use on a rocket, so we need a good deal more than $K_p\tau$, and the next section says how much.

```problem
id: horn-falls-short
level: 2
params:
  u0: {range: [8, 11], step: 0.1}
  g: {choice: [0.72, 0.78, 0.84, 0.88, 1.14, 1.2, 1.26, 1.32]}
  z: {choice: [-1.3, -1, -0.7, 0.7, 1, 1.3]}
derived:
  up: round(6 * g + z, 2)
  dn: round(-6 * g + z, 2)
  span: up - dn
  gain: span / 12
  u: u0 / gain
  zero: (up + dn) / 2
  servo: 3 * abs(zero)
  one: u0 * 6 / up
prompt: |
  The bench rig's response doesn't look like the simulator's, and you suspect the servo's calibration. So you stop the control law and send the gimbal two fixed commands. You let the horn settle each time and read the log. (The measured angle comes from the IMU on the horn, and it's the log's last column but one. You've checked the IMU, and the lever ratio of 3 is right.)

  | Gimbal command | Measured gimbal angle |
  |:--:|:--:|
  | $+6.00^\circ$ | ${{up:.2f}}^\circ$ |
  | $-6.00^\circ$ | ${{dn:.2f}}^\circ$ |

  In the sketch, `US_PER_DEG` is set to {{u0}}. What should it be?
answer: u
unit: µs/°
tolerance: 0.02
hints:
  - Two things are wrong at once. One of them shifts both readings the same way.
  - How far did the gimbal really move between the two commands, and how far did you ask it to?
solution: |
  The two readings aren't equal and opposite, so there's a shift as well as a wrong scale, like the [bias and scale-factor error](lesson:sensors) of a sensor, and one reading alone can't tell them apart. The difference between them can, because a shift drops out of it. We asked for a move of $12^\circ$ and got

  $$ {{up:.2f}} - ({{dn:.2f}}) = {{span:.2f}}^\circ$$

  which is ${{gain:.3f}}$ of it. The pulse has to change by $1/{{gain:.3f}}$ as much for each degree:

  $$\frac{ {{u0}} }{ {{gain:.3f}} } \approx {{u:3}}\,\mu\text{s}/^\circ$$

  From the $+6^\circ$ reading by itself you'd have got ${{one:3}}$. The shift is the average of the two, ${{zero:.2f}}^\circ$ at the gimbal. That's a separate fault. At 1,500 µs the horn is now about ${{servo:.1f}}^\circ$ away, at the servo, from where it was when the sketch started and recorded `hornZero`, so I'd look for a horn that has slipped on its shaft or an IMU that has come loose.

  A wrong scale here matters to the control loop too, because it multiplies $K_p$ and $K_d$ by the same factor.
```

```problem
id: what-will-the-meter-say
level: 2
cases:
  - {ch: 45, f: 200, baud: 115200, slow: 0}
  - {ch: 40, f: 200, baud: 115200, slow: 0}
  - {ch: 90, f: 100, baud: 115200, slow: 0}
  - {ch: 80, f: 200, baud: 115200, slow: 1}
  - {ch: 65, f: 250, baud: 115200, slow: 1}
  - {ch: 75, f: 250, baud: 115200, slow: 1}
  - {ch: 70, f: 100, baud: 57600, slow: 1}
  - {ch: 80, f: 200, baud: 57600, slow: 1}
params:
  extra: {int: [-3, 3]}
derived:
  n: ch + extra
  tl: 10000 * n / baud
  tick: 1000 / f
  real: if(slow, 1000 / tl, f)
  m: real / 2
  full: f / 2
prompt: |
  Somebody has improved your sketch. The control law now runs on every tick, the tick has been set to ${{tick}}\,\text{ms}$ for a rate of ${{f}}\,\text{Hz}$, and the log has more columns, so that each line is ${{n}}$ characters long with its line ending. A line is printed on every tick, at ${{baud}}$ baud. Reading the IMU and doing the arithmetic takes $1.5\,\text{ms}$.

  Before you trust the new rate, you put the multimeter on pin 13, which the control law toggles each time it runs. What frequency will it show, once the sketch has been running for a few seconds?
answer: m
unit: Hz
tolerance: 0.03
hints:
  - Each character takes ten bits on the wire. How long does one line take to send, and how often is there a new one?
  - "`print` returns at once for as long as there's room in its small buffer. What happens when lines arrive faster than they leave?"
solution: |
  The loop can only keep its rate if each line has gone out before the next one is printed. A line is ${{n}}$ characters of [ten bits each](lesson:serial-buses), and it takes

  $$\frac{ {{n}} \times 10}{ {{baud}} }\,\text{s} \approx {{tl:3}}\,\text{ms}$$

  to send, against a tick of ${{tick}}\,\text{ms}$. If that's shorter than the tick, the hardware clears each line in the background and the loop runs at ${{f}}\,\text{Hz}$. If it's longer, the 64-byte buffer fills up within a few ticks, `print` has to wait, and from then on the loop runs at the speed of the serial line and no faster.

  Here the control law runs ${{real:3}}$ times a second. The pin goes high on one update and low on the next, so a full cycle takes two updates, and the meter shows ${{m:3}}\,\text{Hz}$.

  The way to tell a loop that's late from one that's on time is to compare this reading with ${{full}}\,\text{Hz}$. The code itself says ${{f}}\,\text{Hz}$ either way.
```

## Designing the gains

So we need $K_d$, and rather than guess at it, let's design both gains. Put the PD law into the equation of motion. With $\delta = -\big(K_p(\theta - \theta_{\text{ref}}) + K_d\dot\theta\big)$,

$$\ddot\theta = \mu_c\delta = -\mu_c K_p\,(\theta - \theta_{\text{ref}}) - \mu_c K_d\,\dot\theta$$

and gathering everything that involves $\theta$ on the left,

$$\ddot\theta + \mu_c K_d\,\dot\theta + \mu_c K_p\,\theta = \mu_c K_p\,\theta_\text{ref}$$

That's a damped oscillator, the mass on a spring with the damper put back. As in [the PID lesson](lesson:pid-control), $\mu_c K_p$ plays the part of the stiffness per unit mass and $\mu_c K_d$ the damping per unit mass. How it moves on its own is decided by the left side. Try $\theta = e^{st}$ there, with the right side set to zero: each derivative brings down a factor of $s$, and dividing out the $e^{st}$ leaves the [[characteristic-equation|characteristic equation]]

$$s^2 + \mu_c K_d\,s + \mu_c K_p = 0$$

Any second-order system can be written in the standard form $s^2 + 2\zeta\omega_n s + \omega_n^2 = 0$, where $\omega_n$ is the [[natural-frequency|natural frequency]] and $\zeta$ the [[damping-ratio|damping ratio]], as in [second-order differential equations](lesson:second-order-odes). Match the two term by term. The constant terms say $\mu_c K_p = \omega_n^2$, and the terms in $s$ say $\mu_c K_d = 2\zeta\omega_n$. Divide each by $\mu_c$:

$$K_p = \frac{\omega_n^2}{\mu_c}, \qquad K_d = \frac{2\zeta\omega_n}{\mu_c}$$

Try them on the design from the PID lesson, $\omega_n = 3$ rad/s and $\zeta = 0.7$. They give $K_p = 3^2/10 = 0.9$, which is where our rig started, and $K_d = 2 \times 0.7 \times 3/10 = 0.42$ s. Notice that both gains are divided by $\mu_c$. A vehicle with more control effectiveness needs less gain for the same response, which makes sense, since each degree of gimbal does more.

```problem
id: design-kd
level: 1
params:
  wn: {choice: [4, 5, 6, 7]}
  z: {choice: [0.6, 0.7, 0.8]}
derived:
  kp: wn ^ 2 / 10
  kd: 2 * z * wn / 10
prompts:
  - |
    The rig has $\mu_c = 10\,\text{s}^{-2}$, and the closed loop should have $\omega_n = {{wn}}\,\text{rad/s}$ and $\zeta = {{z}}$. What derivative gain $K_d$ (in seconds) is needed?
  - |
    For PD control of $\ddot\theta = 10\,\delta$, find the $K_d$ that gives damping ratio ${{z}}$ at natural frequency ${{wn}}\,\text{rad/s}$.
answer: kd
unit: s
solution: |
  Match the characteristic equation, $s^2 + \mu_c K_d s + \mu_c K_p$, term by term with the standard form $s^2 + 2\zeta\omega_n s + \omega_n^2$. The terms in $s$ give the derivative gain, and the constant terms give $K_p$, which you'll want as well:

  $$K_d = \frac{2\zeta\omega_n}{\mu_c} = \frac{2 \times {{z}} \times {{wn}}}{10} = {{kd:3}}\,\text{s}, \qquad K_p = \frac{\omega_n^2}{\mu_c} = {{kp:3}}$$

  Set both in the rig and step it. Don't expect exactly the ideal overshoot, because the servo's lag isn't in this calculation. At $\zeta = 0.6$ and $0.7$ the simulator overshoots by more than the ideal figure, and at $\zeta = 0.8$, where there's only 1.5% to begin with, by a little less.
```

```problem
id: predict-overshoot
level: 2
quick: true
params:
  z: {choice: [0.5, 0.6, 0.7, 0.8]}
derived:
  r: sqrt(1 - z ^ 2)
  frac: exp(-pi * z / r)
  os: 100 * frac
prompt: |
  Predict the step before you run it. An ideal second-order loop with damping ratio $\zeta = {{z}}$ overshoots a step by $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$. What overshoot, in percent, should we expect?
answer: os
unit: "%"
hint: Compute $\sqrt{1-\zeta^2}$ first.
solution: |
  Work out the square root first, then the exponential, and multiply by 100 to get a percentage:

  $$\sqrt{1 - {{z}}^2} = {{r:3}}, \qquad M_p = e^{-\pi \times {{z}} / {{r:3}} } = {{frac:3}} = {{os:3}}\,\%$$

  The rig won't match this exactly, because the servo's 40 ms lag isn't in the formula. For $\zeta$ up to 0.7 the lag eats into the phase margin and the simulator overshoots by somewhat more: with $\zeta = 0.7$ and $\omega_n = 6$ the ideal 4.6% becomes about 5.6%. At $\zeta = 0.8$ it goes the other way. The lag hardly changes the damping there, it slows the last part of the approach a little, and the simulator comes in under the ideal 1.5%. On the bench it'll be different again, a little more or a little less, because your servo isn't exactly a 40 ms lag.
```

```problem
id: gains-for-another-rocket
level: 2
params:
  F: {range: [40, 120], step: 10}
  l: {range: [2.5, 5], step: 0.5}
  I: {range: [20, 60], step: 5}
  ts: {range: [0.9, 1.6], step: 0.1}
derived:
  muc: F * l / I
  wn: 3 / ts / 0.7
  kp: wn^2 / muc
  kd: 2 * 0.7 * wn / muc
require: [muc > 4, muc < 14, kp > 0.4, kp < 4]
prompt: |
  This one is half done, and you finish it.

  You've been given the same loop to set up on a bigger rocket. Its engine gives ${{F}}\,\text{kN}$, the gimbal is ${{l}}\,\text{m}$ below the center of gravity, and the pitch moment of inertia is ${{I}}\times10^3\,\text{kg·m}^2$. A step command should overshoot by no more than about 5%, and be within 5% of its final value after ${{ts}}\,\text{s}$.

  **First,** the control effectiveness:

  $$\mu_c = \frac{Fl}{I} = \frac{ {{F}} \times {{l}} }{ {{I}} } \approx {{muc:3}}\,\text{s}^{-2}$$

  **Second,** the overshoot fixes the damping, and $\zeta = 0.7$ gives about 5%.

  **Third,** the swing dies away inside an envelope $e^{-\zeta\omega_n t}$, and to be on the safe side we'll ask the envelope to be down to 5% by then. Use that to turn the settling time into a natural frequency, and find the proportional gain $K_p$ to start from.
answer: kp
tolerance: 0.03
hints:
  - The envelope has to be down to 5% at ${{ts}}\,\text{s}$, and $e^{-3} \approx 0.05$.
  - Once you have $\omega_n$, the stiffness of the loop, $\mu_c K_p$, is $\omega_n^2$.
solution: |
  An exponential is down to 5% after three time constants, because $e^{-3} \approx 0.05$. So we need $\zeta\omega_n \times {{ts}} = 3$, which gives

  $$\omega_n = \frac{3}{0.7 \times {{ts}} } \approx {{wn:3}}\,\text{rad/s}$$

  The stiffness term of the loop is $\mu_c K_p = \omega_n^2$, so

  $$K_p = \frac{ {{wn:3}}^2 }{ {{muc:3}} } \approx {{kp:3}}$$

  and the derivative gain to go with it is $K_d = 2\zeta\omega_n/\mu_c \approx {{kd:3}}\,\text{s}$. There's no lag in this calculation, so these gains are where the tuning starts.

  The envelope is a cautious guide. With $\zeta = 0.7$ the overshoot itself stays inside the 5% band, so the response is in to stay well before the envelope says so. Our rig's gentle design settled in 0.9 s, where the envelope gives $3/2.1 \approx 1.4\,\text{s}$. If the gimbal turns out to be working too hard, there's room to come down.
```

::::step[Add D and meet the spec]{auto="gimbal-tuned"}
Here's the specification: a step response that settles within ±5% (±0.25°) in **0.8 s or less**, with **at most 10% overshoot**. This step checks itself off when the simulator sees a response that meets it.

:::sim[Simulate it]
Try the gentle design of the [PID lesson](lesson:pid-control) first, $K_p = 0.9$, $K_d = 0.42$ ($\omega_n = 3$, $\zeta = 0.7$). It overshoots by about 5%, which is fine, but it takes 0.9 s to settle, which is too slow. So go faster, using the design formulas. For example, $\omega_n = 6$ with $\zeta = 0.7$ gives $K_p = 3.6$, $K_d = 0.84$: doubling $\omega_n$ has quadrupled $K_p$ and doubled $K_d$. That design overshoots by about 6% and settles in 0.7 s.

Look at the gimbal trace while you're there. At the start of the step it now hits its 8° limit, and that's no surprise: the first thing the law does is multiply the 5° error by 3.6, which asks for 18° of gimbal.
:::

:::bench[Build it]
Set `KP = 3.6, KD = 0.84`, upload, and log a few steps. Copy the log into a spreadsheet again and plot the tilt against the time. From one 0 → 5° step, pick out two things: the peak tilt, and the last moment at which the tilt is outside the band from 4.75 to 5.25°.

The overshoot is how far the peak went past 5°, as a fraction of the step, (peak − 5)/5 × 100%. The settling time is that last moment outside the band minus the time of the step. Expect an overshoot near the simulator's, but not the same. The 40 ms lag in the simulator only stands in for your servo: a quicker servo overshoots less than that, and a slower one more. You may also hear the servo buzz, or see the tilt wander back and forth by a fraction of a degree around 5° and never quite come to rest. That's the servo's dead band at work, and its size is worth noting.

::measure{id="overshoot" label="Measured overshoot" unit="%"}

::measure{id="settling" label="Measured settling time (±5%)" unit="s"}
:::
::::

## Breaking it on purpose

I don't think we really understand a loop until we've seen where it stops working, so the next steps go looking for its edges.

::::step[Push it over the edge]{auto="gimbal-unstable"}
Take the tuned loop and make it unstable, in either of two ways, and see what each one looks like.

:::sim[Simulate it]
Start from $K_p = 3.6$, $K_d = 0.84$. One way to break it is to raise the **added latency**: at 50 ms the overshoot is already near 30%, and by 80 ms the loop no longer settles at all. The other is to leave the latency at zero, set $K_d = 1$, and raise $K_p$ toward 20. The step is checked off when the simulator sees an unstable loop with $K_d \ge 0.1\,\text{s}$, so the P-only loop of step 3 doesn't count.

Whichever way you choose, watch the gimbal trace as it goes. Once the oscillation is large, the command spends its time slammed against ±8°, flipping from one stop to the other.
:::

:::bench[Build it]
Increase `LAT_TICKS` one at a time (each tick is 10 ms), uploading and logging a step each time, and find the smallest latency at which the oscillation no longer dies away. Keep your fingers clear of the horn. If the servo buzzes hard against a limit for more than a few seconds, power it off, because a stalled servo heats up quickly.

Don't expect exactly the simulator's 80 ms. The bench loop has a delay that the simulator leaves out, the wait for the servo's next 20 ms pulse. But it also updates its command at 100 Hz, where the simulator ran at 50, and your servo may be quicker or slower than a 40 ms lag. Anywhere from about 60 to 130 ms is believable.

::measure{id="unstable-latency" label="Smallest added latency that destabilizes the loop" unit="ms"}
:::
::::

Why should 80 ms matter so much, when the rocket takes the best part of a second to settle? Think of the loop as handling sine waves. A delay $\tau$ shifts a sine wave of frequency $\omega$ by $\omega\tau$ radians, which is how far through its cycle the wave gets in the time $\tau$, and it leaves the wave's size alone. The frequency that matters is the [[crossover-frequency|crossover frequency]] $\omega_c$, where the loop's gain has fallen to one, because that's where the [[phase-margin|phase margin]] is counted: the extra phase lag the loop could take there before it would keep an oscillation going by itself. So each second of delay costs $\omega_c$ radians of margin,

$$\Delta\phi = \omega_c\,\tau$$

which is the rule [digital control](lesson:digital-control) will use to choose a loop rate. Our tuned rig crosses over near $9\,\text{rad/s}$, and there 80 ms of delay is $9 \times 0.08 = 0.72\,\text{rad}$, about $41^\circ$.

A sampled loop always carries one delay that's easy to forget. The computer holds each command until the next update, a [[zero-order-hold|zero-order hold]], and a staircase like that runs half a step behind the smooth curve through its middle. So the hold behaves like half a sample of delay, $T/2$, and costs $\omega_c T/2$ of margin.

The other way of breaking the loop, raising the gain, is the same rule seen from the other side. More gain pushes the crossover up, and at a higher $\omega_c$ the same delays cost more phase.

```problem
id: latency-phase
level: 2
params:
  wc: {choice: [5, 7, 9]}
  f: {choice: [10, 25, 50, 100]}
  L: {choice: [10, 20, 40, 60]}
derived:
  tdel: L / 1000 + 0.5 / f
  Ls: L / 1000
  phr: wc * tdel
  ph: deg(phr)
prompt: |
  A loop crosses over at $\omega_c = {{wc}}\,\text{rad/s}$. It runs at ${{f}}\,\text{Hz}$ with zero-order hold, and there is ${{L}}\,\text{ms}$ of latency on top. How much phase margin, in degrees, do the hold and the latency take away?
answer: ph
unit: °
hints:
  - The hold acts like a delay of half a sample, $T/2$.
  - A delay $\tau$ costs $\omega_c\tau$ radians of phase at crossover.
solution: |
  The hold acts like half a sample of delay, and delays in series add, so put the latency and the hold together. The total effective delay is $\tau = {{Ls}}\,\text{s} + \tfrac12 \times \tfrac{1}{ {{f}} }\,\text{s} = {{tdel}}\,\text{s}$. A delay costs $\omega_c\tau$ radians at crossover:

  $$\Delta\phi = \omega_c\tau = {{wc}} \times {{tdel}} = {{phr:3}}\,\text{rad} = {{ph:3}}^\circ$$

  The tuned rig ($K_p = 3.6$, $K_d = 0.84$) crosses over near $9\,\text{rad/s}$ with roughly 40° of margin to spend, which is why 80 ms of latency, about 41° there, is enough to break it.
```

```problem
id: how-late-can-it-be
level: 3
params:
  ph: {range: [45, 65], step: 5}
  wc: {range: [5, 9], step: 0.5}
  f: {choice: [50, 100]}
  f2: {choice: [20, 25]}
  L2: {range: [30, 60], step: 5}
derived:
  phr: rad(ph)
  tot: phr / wc
  hold: 0.5 / f
  L: 1000 * (tot - hold)
  hold2: 0.5 / f2
  t2: L2 / 1000 + 0.5 / f2
  sp: ph - 30
  spr: rad(ph - 30)
  wn: spr / t2
  now: deg(wc * t2)
require: [L > 40, wn < 0.9 * wc]
prompt: |
  You have a loop that works, and you want to know how much delay it can stand before you add anything to it. Its gain crosses one at the frequency $\omega_c$. With the servo's lag counted, but not the hold and not any added latency, the phase margin there is $\phi$, in radians.
steps:
  - ask: |
      The control law runs at $f$ updates a second, and each command is held until the next one. What's the longest latency that can be added before the margin is gone?
    lhs: \tau_{\max}
    answer: phi / wc - 1 / (2 * f)
    vars: {phi: [0.7, 1.2], wc: [4, 10], f: [20, 100]}
    symbols: {phi: \phi, wc: \omega_c}
    catch:
      - {answer: phi / wc, say: "That's all the delay the loop can stand. The hold has already used some of it."}
      - {answer: phi / wc - 1 / f, say: "The hold runs behind by less than a whole sample, on average. By how much?"}
      - {answer: phi * wc - 1 / (2 * f), say: "Check the units of the first term. A faster crossover should leave less time."}
    hints:
      - A delay $\tau$ costs $\omega_c\tau$ radians at the crossover.
      - The hold acts like a delay of half a sample.
    solution: |
      Every second of delay costs $\omega_c$ radians, so the margin is gone when the delays add up to $\phi/\omega_c$. The hold is already there and acts like half a sample, $1/(2f)$. What's left is for the latency:

      $$\tau_{\max} = \frac{\phi}{\omega_c} - \frac{1}{2f}$$
  - ask: |
      The margin is $\phi = {{ph}}^\circ$, the crossover is at ${{wc}}\,\text{rad/s}$ and the loop runs at ${{f}}\,\text{Hz}$. How much latency breaks it, in milliseconds?
    answer: L
    unit: ms
    tolerance: 0.03
    hints:
      - The formula wants the margin in radians.
    solution: |
      In radians the margin is ${{phr:3}}$, so

      $$\tau_{\max} = \frac{ {{phr:3}} }{ {{wc}} } - \frac{1}{2 \times {{f}} } \approx {{tot:.4f}} - {{hold}} \approx {{L:3}} \times 10^{-3}\,\text{s} = {{L:3}}\,\text{ms}$$
  - ask: |
      The project now moves to a cheaper processor. The control law will run at ${{f2}}\,\text{Hz}$, and the filter on the gyro will add ${{L2}}\,\text{ms}$ of latency. The loop still has to have $30^\circ$ of margin left with everything counted. You'll have to lower the gains. Where must the crossover go, in rad/s? Take the ${{ph}}^\circ$ as unchanged when the crossover moves.
    answer: wn
    unit: rad/s
    tolerance: 0.03
    hints:
      - How many degrees may the hold and the latency use up between them?
    solution: |
      Of the ${{ph}}^\circ$ we have to keep 30, so the delays may use ${{sp}}^\circ = {{spr:.4f}}\,\text{rad}$. The delays are now ${{L2}}\,\text{ms}$ and half of a sample at ${{f2}}\,\text{Hz}$, $ {{t2:.4f}}\,\text{s}$ together. So

      $$\omega_c = \frac{ {{spr:.4f}} }{ {{t2:.4f}} } \approx {{wn:3}}\,\text{rad/s}$$

      At the old ${{wc}}\,\text{rad/s}$ these delays would have cost ${{now:3}}^\circ$. So the cheaper processor is paid for with a slower response, and whether that's acceptable depends on how fast the rocket falls over by itself.
```

::::step[Slow the loop, then retune]{auto="gimbal-slow-retuned"}
Now the third way to break it. A slower loop holds each command for longer, and by the rule above that's more delay. So slow the brisk design down until it misbehaves, then find gains that work at the slow rate.

:::sim[Simulate it]
Keep $K_p = 3.6$, $K_d = 0.84$ and lower the **loop rate**. At 10 Hz the hold alone acts like half of 100 ms, a 50 ms delay, and the overshoot is near 20%. At about 4 Hz it's 125 ms, more than the 80 ms that broke the loop in the last step, and the response never settles.

Now, *at 6 Hz or below*, retune for a step that settles with at most 15% overshoot. The way to do it is to ask for less and go back to a lower bandwidth. The gentle $K_p = 0.9$, $K_d = 0.42$ crosses over at half the frequency of the brisk design, so the same delay costs it half the phase, and it gives about 10% at 5 Hz. The step ticks once the slow loop has been seen to misbehave and has then been fixed.
:::

:::bench[Build it]
Set `CTRL_DIV = 20` with the brisk gains, which makes a 5 Hz control law while the IMU and the rocket still run at 100 Hz, and log a step. Then retune and log again. The filter still runs every tick, so `BETA` stays as it is. Check the rate with the multimeter; pin 13 should read 2.5 Hz. If your meter doesn't go that low, count the flashes of the board's own LED, which is on pin 13: 25 in ten seconds.

::measure{id="slow-rate" label="Slow control rate" unit="Hz"}

::measure{id="slow-overshoot" label="Overshoot after retuning at the slow rate" unit="%"}
:::
::::

:::think
Slowing the loop forced us to lower the bandwidth. A rocket can't always do that. What sets a *minimum* bandwidth for a real vehicle's attitude loop, and what does that imply for its loop rate?

---

The rocket itself does. Our desk rocket isn't moving through the air, so a slow loop just lets it drift slowly. A rocket flying fast through the air is usually aerodynamically unstable: the air turns a small lean into a bigger one, which grows on its own as $e^{\sqrt{\mu_\alpha}\,t}$, where $\mu_\alpha$ measures how strongly the air does it, as [thrust vector control](lesson:tvc-control) will show. Its [[time-to-double]], $\ln 2/\sqrt{\mu_\alpha}$, is only about a third of a second for the test rocket in a fast dash.

A loop that's going to catch that has to act several times faster than the divergence, so its crossover can't be lowered at will. And once the bandwidth is pinned from below, so is the loop rate: it has to be 10–20 times the bandwidth, with little computation delay, so that the phase lost to sampling stays small. The desk rig, standing in still air, can afford to be slow. A rocket climbing fast through the atmosphere can't.
:::

::::step[Bump it]{auto="gimbal-bump"}
The last test is a disturbance: a sudden tap that sets the rocket rotating at 20°/s. The loop has to catch it.

:::sim[Simulate it]
With the tuned gains at 50 Hz or more, press **Bump it**. The rig should catch the rotation within a few degrees and bring the rocket back to vertical. Then try the gentle gains as well. You'd expect the brisk design, with four times the stiffness, to hold the bump to a much smaller peak.

It hardly does. With $K_p = 3.6$, $K_d = 0.84$ the peak is about 3.2° and the response settles in about 0.7 s. The gentle gains do almost as well on the peak, about 3.4°, but take 1.1 s to recover. The gimbal trace shows why the peaks are so close. Both designs slam the gimbal against its 8° limit straight away, and once it's there the gains no longer matter. At the limit the engine can slow the rotation at only $\mu_c \times 8^\circ \approx 1.4\,\text{rad/s}^2$ ($10\,\text{s}^{-2} \times 0.14\,\text{rad}$), whatever the gains ask for. Stopping 20°/s, which is 0.35 rad/s, at that rate takes a quarter of a second and covers $0.35^2/(2 \times 1.4) \approx 0.044$ rad, about 2.5°, and the time the servo takes to reach the stop adds most of the rest. That ceiling is the [[control-authority]] of the vehicle. The step is checked off when a bump is rejected cleanly.
:::

:::bench[Build it]
With the tuned gains and the default rates, send `b` from the Serial Monitor while the rocket is holding 0°; the code adds 20°/s to the simulated rocket's rotation. Read the peak tilt from the log.

Then try a *physical* disturbance, by flicking the servo horn lightly with a finger. The servo fights back, the IMU sees the horn deflect, and the simulated rocket feels a gimbal error. That's a disturbance to the actuator, where the bump was a disturbance to the vehicle.

::measure{id="bump-peak" label="Peak tilt after a 20°/s bump" unit="°"}
:::
::::

```problem
id: knock-at-touchdown
level: 3
params:
  p: {range: [40, 80], step: 5}
  lim: {range: [4, 8], step: 0.5}
  td: {choice: [30, 40, 50]}
derived:
  mu: p / 10
  A: 8 * mu
  At: 8 * mu * td / 1000
  root: sqrt(At^2 + 2 * A * lim)
  w: root - At
  early: w * td / 1000
  late: w^2 / (2 * A)
  naive: sqrt(2 * A * lim)
prompt: |
  The test rocket is about to touch down. It's upright and not turning, its engine is throttled to ${{p}}\%$ of full thrust, and its moment of inertia is still $9{,}000\,\text{kg·m}^2$. At full thrust its control effectiveness is $\mu_c = 10\,\text{s}^{-2}$. The gimbal goes to $\pm 8^\circ$, and the gains are high enough that any hard knock sends it straight to its stop. That takes a moment, and you can count it as ${{td}}\,\text{ms}$ in which nothing happens and then the full angle at once.

  A gust or a bump can set the rocket turning all of a sudden. If it leans more than ${{lim}}^\circ$ a leg comes down badly. What's the largest rate of turn, in degrees per second, that it can be given and still be caught in time?
answer: w
unit: °/s
tolerance: 0.03
hints:
  - Once the gimbal is on its stop, the gains don't matter. How fast can the engine slow the rotation at this throttle?
  - The rocket leans by some amount before the gimbal gets there and by some more while it's being stopped. The two together may be ${{lim}}^\circ$.
solution: |
  With the gimbal on its stop the engine slows the rotation at a steady rate, whatever the gains are. The control effectiveness is proportional to the thrust, so it's down to ${{mu}}\,\text{s}^{-2}$, and at $8^\circ$ of gimbal the rotation slows by

  $$\alpha = {{mu}} \times 8^\circ = {{A}}\,^\circ/\text{s}^2$$

  Now follow the lean. A knock to a rate $\omega_0$ carries the rocket through $\omega_0 t_d$ before anything pushes back, and then through $\omega_0^2/2\alpha$ while it's stopped, as with a braking car. Set the sum equal to ${{lim}}^\circ$:

  $$\omega_0 \times {{td}}\times10^{-3} + \frac{\omega_0^2}{2 \times {{A}} } = {{lim}}$$

  Solve the quadratic and keep the positive root:

  $$\omega_0 = -\alpha t_d + \sqrt{(\alpha t_d)^2 + 2\alpha \times {{lim}} } = -{{At:3}} + {{root:4}} \approx {{w:3}}\,^\circ/\text{s}$$

  Of the ${{lim}}^\circ$, ${{early:2}}^\circ$ goes by before the gimbal is there. No tuning gets around this limit. To be able to take a harder knock you'd need more thrust at touchdown, a gimbal that goes further, or legs that forgive more.
```

## From the desk to the engine

Every part of the desk rig has a counterpart on a gimbaled engine.

| Desk rig | Gimbaled engine |
|---|---|
| Hobby servo with its own position loop | TVC [electromechanical](term:electromechanical-actuator) or hydraulic actuator, also a position loop |
| `LINK = 3` lever | The actuator's attachment geometry on the gimbal |
| Horn angle measured by the IMU | Actuator position sensors |
| Simulated $\ddot\theta = \mu_c\delta$ | Vehicle pitch and yaw dynamics, $\mu_c = Fl/I$ |
| Arduino at 100 Hz | Redundant flight computers at tens to hundreds of hertz |
| ±8° limit, servo slew rate | Gimbal limit, actuator rate and force limits |

What the desk rig leaves out, though, is most of what makes the real problem hard.

Start with the vehicle. In flight a rocket is usually aerodynamically unstable ($\mu_\alpha > 0$), so, as we just saw, the loop has a minimum bandwidth as well as a maximum. Thrust, mass and inertia all change through the burn, so $\mu_c$ changes with them and the gains have to be [[gain-scheduling|scheduled]] to follow it. And the structure bends and the propellant sloshes, so the loop needs [[notch-filter|notch filters]] to keep from exciting those motions. [Thrust vector control](lesson:tvc-control) covers all three.

Then there's the engine. Swinging a heavy engine pushes back on the vehicle, because whatever pushes the engine one way is pushed the other way itself. It's called the "tail-wags-dog" reaction, and a massless desk gimbal never shows it. On top of that a real vehicle has two axes plus roll, an accelerometer that reads thrust instead of gravity, vibration, and a computer that has to be [fault-tolerant](lesson:flight-computers). [The test-rocket flight lab](lesson:lab-tvc-hopper) puts several of these back in.

```problem
id: which-servo-which-lever
level: 3
cases:
  - {Ta: 0.2, sa: 0.08, Tb: 0.4, sb: 0.2}
  - {Ta: 0.5, sa: 0.22, Tb: 0.18, sb: 0.07}
  - {Ta: 0.42, sa: 0.2, Tb: 0.2, sb: 0.08}
  - {Ta: 0.2, sa: 0.07, Tb: 0.45, sb: 0.18}
params:
  M: {range: [0.32, 0.8], step: 0.02}
derived:
  ha: Ta / 2
  hb: Tb / 2
  ra: 60 / sa
  rb: 60 / sb
  na: M / ha
  nb: M / hb
  nmax: 45 / 8
  low: min(na, nb)
  ga: ra / na
  gb: rb / nb
  oka: if(na < nmax, 1, 0)
  okb: if(nb < nmax, 1, 0)
  best: max(ga * oka, gb * okb)
  aswing: 8 * na
  bswing: 8 * nb
  winner: if(ga * oka > gb * okb, 1, 2)
require: [abs(na / nmax - 1) > 0.05, abs(nb / nmax - 1) > 0.05, low < 0.95 * nmax, abs(ga / gb - 1) > 0.08]
prompt: |
  For the next version of the rig, the gimbal will carry a real fan, and it takes up to ${{M}}\,\text{N·m}$ to swing it. The gimbal has to reach $\pm 8^\circ$. You have two servos to choose from, and you can make the lever between servo and gimbal in any ratio you like.

  | | Servo 1 | Servo 2 |
  |:--|:--:|:--:|
  | Stall torque | {{Ta}} N·m | {{Tb}} N·m |
  | Time for 60° | {{sa}} s | {{sb}} s |
  | Travel | ±45° | ±45° |

  So that the servo doesn't overheat or slow down much, you won't ask for more than half its stall torque. Within that, the gimbal should be as quick as you can make it. Choose a servo and a lever. How fast will the gimbal turn, in degrees per second? Use the speed on the data sheet.
answer: best
unit: °/s
tolerance: 0.03
hints:
  - A lever that turns the servo $n$ degrees for each degree of gimbal multiplies the torque by $n$. What does it do to the speed?
  - For each servo find the smallest $n$ that gives enough torque, and check that the servo can turn far enough to use it.
solution: |
  Let the servo turn $n$ degrees for each degree of gimbal. Like [the gears inside the servo](lesson:actuators-power), that multiplies the torque by $n$ and divides the speed by $n$. So we want the smallest $n$ that's strong enough. There's a second limit: at $8^\circ$ of gimbal the servo has to be at $8n$ degrees, and it can't pass 45, so $n$ mustn't be above $45/8 \approx {{nmax:3}}$.

  Servo 1 may give {{ha:3}} N·m, so it needs $n = {{M}}/{{ha:3}} = {{na:3}}$, and that means a travel of ${{aswing:3}}^\circ$. Its ${{ra:3}}\,^\circ/\text{s}$ would become ${{ga:3}}\,^\circ/\text{s}$ at the gimbal.

  Servo 2 may give {{hb:3}} N·m, so it needs $n = {{M}}/{{hb:3}} = {{nb:3}}$, a travel of ${{bswing:3}}^\circ$, and gives ${{rb:3}}/{{nb:3}} \approx {{gb:3}}\,^\circ/\text{s}$.

  A servo whose travel comes out above $45^\circ$ is ruled out, however quick it looks. Of what's left, take the quicker, servo {{winner}}, at ${{best:3}}\,^\circ/\text{s}$.

  What decides the speed is torque times rate, which is power, and no lever changes that. The lever only trades one for the other, until the servo runs out of travel.
```

```problem
id: desk-to-engine
type: self
level: 3
prompt: |
  Someone who has watched the desk rig hold a 5° step command says: "So that's thrust vector control. Scale up the servo and it would fly a rocket." In a short paragraph, say which parts of the rig really do carry over to a gimbaled engine, and name at least three things a real vehicle adds that the rig doesn't test. For one of the three, give a number that shows why it matters.
rubric:
  - The loop structure carries over (sense, estimate, PD law, actuator with its own position loop), as do the role of gimbal and rate limits and the effect of latency and loop rate on phase margin
  - Aerodynamic instability ($\mu_\alpha > 0$) giving a minimum bandwidth, and changing thrust, mass and inertia needing gain scheduling
  - Structural bending and slosh that need filtering; the engine's inertia reacting on the vehicle (tail-wags-dog)
  - Two axes plus roll, sensors under thrust and vibration, actuator force limits, and redundancy and fault tolerance
  - A number with a reason, such as a tilt that doubles in a third of a second in a fast dash, against the 0.7 s the tuned rig takes to settle, or $\mu_c$ falling to 40% when the engine throttles to 40%
solution: |
  The *structure* carries over directly. A fixed-rate loop reads the attitude and the rate, a PD law turns the error into a gimbal command, and an actuator with its own position loop moves the engine within its angle and rate limits. Every lag in that chain eats phase margin, so the loop rate, the latency and the gains trade off against each other exactly as they did on the desk.

  But the rig's vehicle is the simplest one there could be: neutrally stable, constant, rigid, and confined to one axis. A real rocket is aerodynamically unstable for much of its flight, and that sets a minimum bandwidth. In a fast dash the test rocket's tilt doubles in about a third of a second, and our tuned rig needs 0.7 s to settle. The thrust, mass and inertia change through the burn, so the gains have to be scheduled. The rocket bends and its propellant sloshes, so the controller needs notch filters to keep from exciting those modes. A heavy engine swinging on its gimbal pushes back on the vehicle. And there are two axes plus roll, accelerometers that read thrust instead of gravity, vibration, actuators that have to deliver kilonewtons, and flight computers that have to survive failures. A bigger servo deals with none of these.
```

:::recap
- The desk rig is a whole thrust-vector-control loop: IMU → estimate → PD law → servo → vehicle, with the vehicle simulated as $\ddot\theta = \mu_c\delta$.
- P control alone can't hold the rocket, because with any lag the oscillation grows. $K_d$ buys phase margin, and $K_p = \omega_n^2/\mu_c$ and $K_d = 2\zeta\omega_n/\mu_c$ set the response.
- Latency costs $\omega_c\tau$ of phase, and a sampled loop adds about half a sample. Too much gain, too much delay or too slow a loop makes it unstable, and a slower loop needs a lower bandwidth.
- The servo belongs on its own supply with a common ground, slow work belongs outside the fast loop, and the loop rate should be measured, not assumed.
- A real gimbaled engine adds instability, changing dynamics, flexibility, slosh, the engine's own inertia, more axes and redundancy.
:::
