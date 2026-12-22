---
id: sensors
title: Flight Sensors
summary: Accelerometers, gyros, barometers and other flight sensors, what each actually measures, how each one errs, and how to read the numbers on a datasheet.
minutes: 40
prereqs:
  - microcontrollers
  - opamps
  - probability-noise
exercises:
  - probability-noise
objectives:
  - Explain why an accelerometer measures specific force, and predict its reading at rest, in free fall and in powered flight
  - Explain how MEMS gyros work and why integrating a biased gyro drifts
  - Convert barometric pressure to altitude and estimate altitude resolution
  - Describe thermocouples, RTDs, pressure transducers and strain-gauge bridges
  - Read a sensor datasheet (range, resolution, noise density, bias, scale factor) and apply the Nyquist criterion
terms:
  - inertial-measurement-unit
  - accelerometer
  - gyroscope
  - sensor-bias
  - aliasing
  - nyquist-frequency
  - barometric-altimeter
  - sensor-noise-density
  - magnetometer
  - specific-force
  - scale-factor-error
  - strain-gauge
  - thermocouple
  - resistance-temperature-detector
notes: "Central idea: an accelerometer measures specific force, not acceleration (+1 g at rest, 0 in free fall),
  developed in a think block. Gyro bias → angle drift linear in time; noise → random walk ∝ √t. Baro altitude via the barometric
  formula (callback to atmosphere). No new widget (the batch's figures are serial-waveforms and imu-bench);
  aliasing handled with a think block and a problem, as digital-control and signals-bandwidth also cover it."
---

Bolt an accelerometer to a rocket on the pad and it reads $9.8\,\text{m/s}^2$, pointing up. Nothing is moving. Light the motor so that the rocket climbs at $3g$, and the accelerometer reads about $4g$. Then the motor burns out, and while the rocket coasts upward and slows down hard, the reading drops to almost nothing. In fact it goes a little below nothing.

None of this is a fault. The chip is working perfectly and telling the truth, only it's the truth about something other than acceleration. It's an easy way for a hobby flight computer to fire its parachute at the wrong moment: the sensor reports faithfully on a quantity the programmer hadn't quite understood.

Every sensor on a rocket is like this to some degree. It measures one particular thing, which may not be the thing you wanted, and it gets even that slightly wrong in a way of its own. So we'll ask each of them what it really measures and how it errs, and then read the few lines of a datasheet that say by how much.

## What an accelerometer feels

Let's open the chip. Inside a MEMS accelerometer (a micro-electromechanical system, which is to say moving parts etched into silicon) there's a small block of silicon, the proof mass, hung on silicon springs so that it can move a little along one direction. Comb-shaped fingers stick out of it and sit between fixed fingers on the chip, and each pair of neighbors is a tiny capacitor. When the mass shifts, the gaps change and the capacitances change with them, and that's what the electronics read. The drawing shows one axis of such a sensor from above.

::figure[One axis of a MEMS accelerometer, seen from above. The proof mass (in color) hangs on springs from anchors fixed to the chip. Its fingers interleave with fixed ones, and when the springs stretch, the gaps between the fingers change and so do the capacitances.]{src="figures/sensors-mems-accelerometer.svg" alt="Top view of a MEMS accelerometer: a proof mass between two springs anchored to the chip, with comb fingers on the mass interleaved with fixed fingers above and below; the spring stretch is x = m f / k along the sensitive axis."}

So the chip has no way of seeing the mass's acceleration directly. The one thing it can measure is how far the springs are stretched, and we need to know what that stretch tells us. Suppose the springs have to supply a force $f$ on each kilogram of the proof mass to make it keep up with the chip. On a mass $m$ that's a force $mf$, and springs whose combined stiffness is $k$, stretched by $x$, pull with a force $kx$ (Hooke's law), so

$$kx = mf \quad\Longrightarrow\quad x = \frac{m\,f}{k}$$

The stretch, and with it the change in capacitance, is proportional to $f$. So everything comes down to which forces the springs have to supply, and you can work that out yourself.

:::think
Treat the accelerometer as a mass on a spring inside a box. What does it read (a) sitting on the launch pad, (b) coasting in orbit, or falling from a drop tower, (c) on a rocket climbing vertically with thrust equal to three times its weight, with negligible drag?

---

(a) On the pad the spring has to hold the mass up against gravity, so it's stretched, exactly as it would be if something were pulling the box upward at $1g$ far from any planet. The accelerometer reads $+1g$ upward, and nothing is accelerating.

(b) The box and the mass fall together, so the spring has nothing to do and it's relaxed. The accelerometer reads *zero*, even though the vehicle is accelerating at $g$ (or, in orbit, following a curved path).

(c) Thrust pushes on the box, and the spring has to push the mass along with it. The accelerometer reads thrust/mass $= 3g$, while the rocket's real acceleration is $3g - g = 2g$.

In all three, gravity acts on the box and on the mass equally, so gravity alone never stretches the spring. What stretches it in (a) is the ground pushing up on the box, and in (c) the thrust. This is the equivalence principle at work: no instrument sealed inside the box can feel gravity at all.
:::

Now let's get the same thing as a formula, from Newton's second law applied to the proof mass alone. Two forces act on it. One is gravity, $m\mathbf g$. The other is the force of the springs, $\mathbf F_s$, and that's the only one the chip can measure. Together they give the mass its acceleration, and once the mass has settled and is riding along with the chip, its acceleration is the vehicle's acceleration $\mathbf a$:

$$m\mathbf a = \mathbf F_s + m\mathbf g$$

Divide by $m$ and move the gravity term across, and we have what the springs supply per unit mass, which is the reading:

$$\frac{\mathbf F_s}{m} = \mathbf a - \mathbf g$$

Check it on the cases we know. On the pad $\mathbf a = 0$, so the reading is $-\mathbf g$, and since $\mathbf g$ points down that's one $g$ pointing up. In free fall $\mathbf a = \mathbf g$ and the reading is zero. And for the rocket at the top of the page, climbing at $3g$, the reading is $3g$ upward minus $1g$ downward, which is the $4g$ we started with.

:::key[An accelerometer measures specific force]
$$\mathbf f = \mathbf a - \mathbf g$$

This is the [[specific-force]]: the vector sum of the *non-gravitational* forces (thrust, drag, lift, the ground pushing up) divided by the mass. To get the acceleration, a navigation computer has to add gravity back from a model, which is what [inertial navigation](lesson:inertial-navigation) does.
:::

Two things follow right away, and the first is good news. When the vehicle is still, the [[accelerometer]] reads $1g$ pointing *up*, so its three axes tell us which way is down. Say the sensor is tipped by an angle $\theta$ about its $y$ axis. Then that $1g$ splits between two axes, $f_x = g\sin\theta$ along one and $f_z = g\cos\theta$ along the other, and we get the tilt back from their ratio:

$$\theta = \operatorname{atan2}(f_x, f_z)$$

That's how a phone knows which way up it is, and it's how the [IMU lab](lesson:lab-imu) computes tilt.

The second thing is the catch. All of that assumed the only thing the sensor feels is the ground holding it up. When the vehicle is *not* still, because it's vibrating or turning or thrusting, every real acceleration lands in $f_x$ and $f_z$ too, and the tilt estimate is wrong by however much it adds.

```problem
id: coast-accelerometer
level: 2
params:
  drag: {range: [100, 1500], step: 50}
  m: {range: [5, 40], step: 1}
derived:
  f: -drag / m
  a: -9.81 - drag / m
prompts:
  - |
    A ${{m}}\,\text{kg}$ rocket coasts upward after burnout, nose up, with ${{drag}}\,\text{N}$ of drag acting on it. What does its axial accelerometer read, in m/s²? Take forward along the rocket's axis as positive, and include the sign.
  - |
    After motor burnout a rocket of mass ${{m}}\,\text{kg}$ is still climbing vertically and feels a drag force of ${{drag}}\,\text{N}$. What specific force, in m/s², does the accelerometer along its axis report (positive toward the nose)?
answer: f
unit: m/s²
hints:
  - Which of the forces on the rocket aren't gravity?
  - Drag points opposite to the velocity, so it points toward the tail.
solution: |
  The motor is out, so the only force on the rocket that isn't gravity is drag, and drag points toward the tail. The accelerometer reads the non-gravitational force divided by the mass:

  $$f = -\frac{D}{m} = -\frac{ {{drag}} }{ {{m}} } = {{f:3}}\,\text{m/s}^2$$

  The rocket's real acceleration is $-g - D/m = {{a:3}}\,\text{m/s}^2$, but the accelerometer can't feel the $-g$ part. So a flight computer that expects the accelerometer to read "$-1g$" at the top of the climb won't see it there: by then the drag has faded, and the reading is close to zero.
```

## A gyro that doesn't spin

The [[gyroscope]] in a flight computer has no spinning wheel in it. What a MEMS rate gyro has is another tiny proof mass, and this one is shaken deliberately, back and forth along a line at its resonant frequency, with some velocity $\mathbf v$ at each instant.

Now turn the chip. Seen from outside, the mass is just trying to keep moving in a straight line while the chip rotates underneath it. So relative to the chip it drifts off sideways, at right angles to the direction it's being shaken in. A second set of springs and fingers picks up that sideways motion capacitively, the way the accelerometer does.

Seen from the chip, which is a rotating frame, that sideways drift looks like the work of a push, and the push has a name. If the chip rotates at $\boldsymbol\Omega$, the mass feels the [Coriolis force](lesson:circular-motion)

$$\mathbf F = -2m\,\boldsymbol\Omega\times\mathbf v$$

and the cross product puts it at right angles to the vibration, as we said. The drawing shows the two halves of one vibration. While the mass moves right, a counterclockwise rotation pushes it down. While it moves left, $\mathbf v$ has reversed, so the push is up.

::figure[A vibrating gyroscope. The proof mass is driven back and forth along one axis. When the chip turns, the Coriolis force (in color) pushes the mass sideways, one way while it moves right and the other way while it moves left, and the sense springs let that sideways motion be measured.]{src="figures/sensors-coriolis-gyro.svg" alt="Two snapshots of a MEMS gyro's proof mass on drive and sense springs, the chip rotating counterclockwise: moving right, the Coriolis force pushes it down; moving left, it pushes it up."}

So the sideways motion isn't a steady deflection. It oscillates at the drive frequency, in step with $\mathbf v$, and its amplitude is proportional to $2\Omega v$. The chip knows $v$, because it's doing the driving, so it compares the sideways signal against the drive (this is called demodulating) and what comes out is $\Omega$.

The output is proportional to the *rate* of rotation about each axis, in degrees per second. It says how fast the chip is turning and nothing about which way it's pointing. Most of the expensive navigation-grade gyros work on a different principle, using light in a ring laser or a coil of optical fiber, but they measure rate too.

Put three accelerometers and three gyros in one package and you have an [[inertial-measurement-unit]] (IMU). We wanted the attitude, though, and the gyros give us rates, so we have to integrate them. That's where gyros get us into trouble.

## Why the integrated angle drifts

Hold a gyro perfectly still and it doesn't read zero. It reads some small steady rate, and that reading is its [[sensor-bias]], $b$. To the integrator a bias looks just like a slow real rotation, so it adds it up faithfully, and the angle error grows in proportion to the time:

$$\delta\theta = \int_0^t b\,dt' = b\,t$$

On top of the bias there's random noise, and integrating that does something different. Each sample adds a small error to the angle, with a random sign, independent of the one before. Sometimes they cancel and sometimes they pile up, so the angle wanders, which is a random walk. How far does it wander? Independent errors add in quadrature, as we saw in [the lesson on probability and noise](lesson:probability-noise): after $N$ samples the variance is $N$ times the variance of one, so the spread is $\sqrt N$ times the spread of one. And $N$ is just the time divided by the sample interval, so the spread grows as $\sqrt t$.

So we have one error growing as $t$ and another as $\sqrt t$, and given long enough the one that grows as $t$, the bias, always wins. That's why the first thing a flight computer does on the pad is sit still, average its gyro readings for a while, and subtract the result from every reading afterward.

:::think
A consumer MEMS gyro might have a bias of $1^\circ/\text{s}$ before calibration and $0.02^\circ/\text{s}$ after a careful calibration on the pad. How far does the integrated attitude drift during a 60-second flight in each case? What, then, is the accelerometer's job during that flight?

---

Uncalibrated, the drift is $1 \times 60 = 60^\circ$, and an attitude that's off by $60^\circ$ is no use to anybody. Calibrated, it's $0.02 \times 60 = 1.2^\circ$, which you could live with for a short flight.

But calibration is never perfect, and the bias wanders with temperature, so the error keeps growing for as long as we integrate. Something has to pull it back. The accelerometer knows where "down" is, at least on average and at least while the vehicle isn't accelerating much, so it can supply a slow correction to the gyro's fast but drifting angle. That blend is the [complementary filter](lesson:estimation-filters).
:::

There's one direction the accelerometer can't help with. Turn the vehicle about the vertical axis and "down" doesn't change at all, so the heading drifts with nothing to correct it. For that we need a [[magnetometer]], which measures the local magnetic field, about 25 to 65 µT at the Earth's surface, and takes the heading from its direction.

I wouldn't trust it very far. Magnetized steel on the vehicle adds a constant offset to the field. Iron nearby bends it. And the currents in motors or igniters make fields of their own that swamp the Earth's. On a rocket the magnetometer is mostly useful on the pad and during the coast.

```problem
id: gyro-drift
level: 1
quick: true
params:
  b: {choice: [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2]}
  t: {range: [10, 300], step: 10}
derived:
  err: b * t
prompts:
  - |
    A rate gyro has a constant bias of ${{b}}^\circ/\text{s}$. If the flight computer integrates it for ${{t}}\,\text{s}$ with no correction, how large is the angle error, in degrees?
  - |
    The gyro of a still IMU reads ${{b}}^\circ/\text{s}$ instead of zero. How many degrees does the integrated angle drift in ${{t}}\,\text{s}$?
answer: err
unit: °
hint: Integrating a constant gives the constant times the time.
solution: |
  The bias is constant, so integrating it just multiplies it by the time:

  $$\delta\theta = \int_0^t b\,dt = b\,t = {{b}} \times {{t}} = {{err:3}}^\circ$$

  The error keeps growing linearly for as long as the integration runs, unless something outside the gyro corrects it.
```

## Altitude and position: barometer and GNSS

Air pressure falls as you climb, so if you can measure the pressure you can work out how high you are. We already have the relation. In [the atmosphere lesson](lesson:atmosphere) we found that an isothermal atmosphere with [[scale-height]] $H \approx 8.4\,\text{km}$ has a pressure that falls off exponentially with height, and we can turn that around to give the height. Divide by $p_0$, take the logarithm of both sides, and multiply by $-H$:

$$p = p_0\,e^{-h/H} \quad\Longrightarrow\quad h = H\ln\frac{p_0}{p}$$

So a [[barometric-altimeter]] is a pressure sensor plus one line of code. (I've cheated a little. Hobby altimeters usually use the standard-atmosphere version, which includes the fall of temperature with height, but below a few kilometers the two agree to within a few percent.)

How fine an altitude change can it see? That depends on how much the pressure changes per meter. Differentiate the exponential and the $1/H$ comes down:

$$\frac{dp}{dh} = -\frac{p_0}{H}\,e^{-h/H} = -\frac{p}{H}$$

At sea level that's $101{,}300/8{,}400$, about $12\,\text{Pa}$ per meter. (It's also $-\rho g$, the weight of a one-meter layer of air over each square meter.) Good MEMS barometers resolve around a pascal, a twelfth of that, so they can detect altitude changes of the order of $10\,\text{cm}$.

A barometer has its own ways of being wrong, and they all come from the same place, which is that what we want is the *static* pressure of the undisturbed air outside. The sensor sits inside the airframe and breathes through a port, so the port has to be somewhere the airflow neither raises the pressure nor lowers it. Near Mach 1 no such place exists for a while. Shock waves form and move along the body, the reading jumps as they pass, and flight computers commonly ignore the barometer altogether through the transonic region. And when an ejection charge fires and pressurizes the airframe, the barometer sees a burst of high pressure, which it reports as a brief and false "dive".

[[gnss|GNSS]] receivers give something none of the others can, an absolute position from satellites, typically good to a few meters horizontally and worse vertically. The price is that they only report 1 to 10 times a second, and with a lag. So GNSS is slow and absolute, the inertial sensors are fast and relative, and each has what the other lacks. Combining the two is the business of [the Kalman filter](lesson:kalman-filter). One thing to check before flying a receiver on a fast vehicle: many consumer ones stop reporting above roughly 18 km altitude or 515 m/s, because of export rules.

```problem
id: baro-altitude
level: 1
params:
  p: {range: [70, 100], step: 0.5}
derived:
  h: 8400 * ln(101.3 / p)
prompt: |
  A barometric altimeter reads ${{p}}\,\text{kPa}$. Using the isothermal model with $p_0 = 101.3\,\text{kPa}$ and $H = 8{,}400\,\text{m}$, what altitude does it compute, in meters?
answer: h
unit: m
hint: Turn $p = p_0 e^{-h/H}$ around to give $h$.
solution: |
  Solve $p = p_0 e^{-h/H}$ for the height and put the reading in. Both pressures are in kPa, so the units cancel in the ratio:

  $$h = H\ln\frac{p_0}{p} = 8{,}400 \times \ln\frac{101.3}{ {{p}} } = {{h:4}}\,\text{m}$$
```

```problem
id: baro-resolution
level: 3
params:
  dp: {choice: [0.5, 1, 2, 5]}
  hkm: {range: [0, 25], step: 1}
derived:
  ph: 101300 * exp(-hkm * 1000 / 8400)
  dh: dp * 8400 / ph
prompt: |
  A barometer's pressure noise is ${{dp}}\,\text{Pa}$ rms. In the isothermal atmosphere ($p_0 = 101.3\,\text{kPa}$, $H = 8{,}400\,\text{m}$), what rms altitude noise does that give at an altitude of ${{hkm}}\,\text{km}$, in meters?
answer: dh
unit: m
hints:
  - Differentiate $p = p_0 e^{-h/H}$ to get $|dp/dh|$ at that altitude.
  - $\delta h = \delta p / |dp/dh|$.
solution: |
  We need to know how many pascals a meter is worth at that height. The pressure at ${{hkm}}\,\text{km}$ is $p = 101{,}300\,e^{-{{hkm}}/8.4} = {{ph:5}}\,\text{Pa}$, and the slope there is $|dp/dh| = p/H$. Dividing the pressure noise by the slope turns it into altitude noise:

  $$\delta h = \frac{\delta p\,H}{p} = \frac{ {{dp}} \times 8{,}400}{ {{ph:5}} } = {{dh:3}}\,\text{m}$$

  The same sensor gets worse as it climbs, by a factor of $e$ every scale height, because there's less pressure left to change. That's $8.4\,\text{km}$ in this model. In the real, colder air above $11\,\text{km}$ it's nearer $6.3\,\text{km}$, so a real sensor degrades faster.
```

## Temperature, pressure and strain

An engine test stand wants to know different things: the pressure in the chamber and the tanks, the thrust, the temperatures. It uses a different family of sensors to find them, and most of that family have one thing in common, which is that what comes out of them is a few millivolts. An [op-amp](lesson:opamps) has to amplify it before anything else can be done.

Start with temperature. A [[thermocouple]] is two different metals welded together at the hot end, and nothing else. It produces a voltage set by the temperature difference between that junction and the far end, where the two wires meet copper. For the common type K it's about $41\,\mu\text{V}/^\circ\text{C}$, and type K is usable to over $1{,}000^\circ\text{C}$. Notice that the voltage tells you a *difference*. To turn it into a temperature you have to measure the far end's temperature separately, which is called cold-junction compensation, and there are dedicated chips that do both jobs.

A [[resistance-temperature-detector]] (RTD) is a platinum resistor, and here the resistance itself is the reading. The usual one, a Pt100, is $100\,\Omega$ at $0^\circ\text{C}$ and rises by about $0.385\,\Omega/^\circ\text{C}$. It's slower and more fragile than a thermocouple, but more accurate.

For force and pressure the trick is to measure how much a piece of metal stretches. A [[strain-gauge]] is a zigzag of metal foil glued to a part. When the part is stretched by a strain $\varepsilon$, the foil stretches with it and its resistance changes by

$$\frac{\Delta R}{R} = GF\,\varepsilon$$

where the gauge factor $GF$ is about 2. That's a tiny change. A strain of $1{,}000\,\mu\varepsilon$ changes a $350\,\Omega$ gauge by $350 \times 2 \times 0.001 = 0.7\,\Omega$. We'd be trying to see $0.7\,\Omega$ sitting on top of 350. So the gauge goes into a [[wheatstone-bridge]], whose output is only the *change*. With one active gauge and an excitation voltage $V_{ex}$ across the bridge, the output is $V_{\text{out}} \approx V_{ex}\,GF\,\varepsilon/4$, and we can derive that with the tools of [circuit analysis](lesson:circuit-analysis).

:::derivation[The quarter-bridge output]
The bridge is two voltage dividers across the same excitation $V_{ex}$, and the output is the difference between their midpoints. Take them one at a time.

One divider is two fixed resistors $R$, so its midpoint sits at $V_{ex}/2$. The other has the gauge as its lower arm, with resistance $R(1+\delta)$ where $\delta = GF\,\varepsilon$, and a fixed $R$ above it. A divider's midpoint is the lower resistance over the total, so this one sits at $V_{ex}(1+\delta)/(2+\delta)$. Subtract, and put the two fractions over the common denominator $2(2+\delta)$:

$$V_{\text{out}} = V_{ex}\left(\frac{1+\delta}{2+\delta} - \frac{1}{2}\right) = V_{ex}\,\frac{\delta}{2(2+\delta)} \approx \frac{V_{ex}\,\delta}{4}$$

The last step drops the $\delta$ in the denominator, which is fair since $\delta$ is of order $10^{-3}$. Where does the 4 come from? It's the slope of a divider made of two equal resistors: change one of them by a fraction $\delta$ and the midpoint moves by a quarter of $\delta$ times the excitation.

Now numbers. With $V_{ex} = 5\,\text{V}$, $GF = 2$ and $1{,}000\,\mu\varepsilon$, we have $\delta = 0.002$ and the output is $5\,\text{V} \times 0.002/4 = 0.0025\,\text{V} = 2.5\,\text{mV}$.
:::

Once you have the strain gauge, the last two sensors come almost for free. A **pressure transducer** is a metal or silicon diaphragm that bulges under pressure, with strain gauges on it, usually wired as a full bridge (all four arms are gauges) and often with the amplifier built in (an output of $0.5$–$4.5\,\text{V}$ over the range is common). A **load cell** for measuring thrust applies the same idea to a metal beam.

```problem
id: bridge-output
level: 2
params:
  vex: {choice: [3.3, 5, 10]}
  ue: {range: [100, 1500], step: 50}
  gf: {choice: [2, 2.1]}
derived:
  vout: 1000 * vex * gf * ue * 1e-6 / 4
prompt: |
  A strain gauge with gauge factor ${{gf}}$ is one arm of a quarter bridge excited at ${{vex}}\,\text{V}$. The part it's glued to is strained by ${{ue}}\,\mu\varepsilon$ (microstrain). What is the bridge output, in millivolts?
answer: vout
unit: mV
hints:
  - A microstrain is $10^{-6}$.
  - For one active gauge, $V_{\text{out}} \approx V_{ex}\,GF\,\varepsilon/4$.
solution: |
  One active gauge gives a quarter of the excitation times the fractional change in resistance, $GF\,\varepsilon$. Write the strain as ${{ue}}\times10^{-6}$:

  $$V_{\text{out}} \approx \frac{V_{ex}\,GF\,\varepsilon}{4} = \frac{ {{vex}} \times {{gf}} \times {{ue}}\times10^{-6} }{4} = {{vout:3}}\times10^{-3}\,\text{V} = {{vout:3}}\,\text{mV}$$

  That's a few millivolts at most, riding on a few volts of excitation, so it needs an instrumentation amplifier with a gain of several hundred before an ADC can make good use of it.
```

## Reading a datasheet line

Every sensor datasheet has a table like this one. I've filled it in with numbers typical of a consumer MEMS IMU, and any particular part will differ.

| Parameter | Accelerometer | Gyro |
|---|---|---|
| Range (selectable) | ±2 to ±16 g | ±250 to ±2,000 °/s |
| Sensitivity at the smallest range | 16,384 counts/g | 131 counts/(°/s) |
| Zero offset ([bias](term:sensor-bias)) | ±50 mg | ±20 °/s |
| Sensitivity tolerance | ±3% | ±3% |
| [Noise density](term:sensor-noise-density) | 400 µg/√Hz | 0.005 °/s/√Hz |

Let's go down the rows. The *range* is the largest reading before the output saturates. The *resolution* is one count, which is the full span divided by $2^{16}$ for a 16-bit output. You can check that against the table: at ±2 g the span is 4 g, and 65,536 counts spread over 4 g is the 16,384 counts per g in the second row. So choosing a larger range costs you resolution, since the same counts are spread over more.

The *bias* is the reading at zero input, which we've met. Look at the gyro's, though. Up to $20^\circ/\text{s}$, straight out of the box, on a sensor we mean to integrate. Nobody flies one uncalibrated.

The *sensitivity tolerance* is the [[scale-factor-error]]. The chip's idea of how many counts make a $g$ is off by some fraction $s$, so the reading is $(1 + s)$ times the true value, plus the bias.

The *noise density* is the one that takes some explaining, because of its odd unit. Why the square root of a hertz? The random noise is white, meaning it's spread evenly over frequency, so how much of it you see depends on how wide a band of frequencies you let through, the [[bandwidth]]. What spreads evenly is the noise *power*, the variance $\sigma^2$, so many $g^2$ in each hertz. A band $B$ hertz wide collects that density times $B$, and the rms noise is the square root of what it collects. Datasheets save you one step by quoting the square root of the density, in $g/\sqrt{\text{Hz}}$, so that

$$\sigma = (\text{noise density}) \times \sqrt{\text{bandwidth}}$$

Halve the bandwidth and the noise goes down by a factor of $\sqrt 2$, not 2. That's the same $\sqrt N$ law as for averaging in [the lesson on probability and noise](lesson:probability-noise). (For a simple first-order filter, take the bandwidth as about 1.6 times its corner frequency.)

```problem
id: noise-rms
level: 1
quick: true
params:
  nd: {choice: [100, 150, 200, 300, 400]}
  bw: {choice: [20, 50, 100, 200, 500]}
derived:
  rug: nd * sqrt(bw)
  rms: nd * sqrt(bw) / 1000
prompt: |
  An accelerometer's noise density is ${{nd}}\,\mu g/\sqrt{\text{Hz}}$, and its output is filtered to a bandwidth of ${{bw}}\,\text{Hz}$. What rms noise should we expect on a still sensor, in milli-g?
answer: rms
unit: mg
hint: Multiply the noise density by the square root of the bandwidth.
solution: |
  The rms noise is the density times the square root of the bandwidth. The $\sqrt{\text{Hz}}$ cancels and leaves micro-g, which we divide by 1,000 to get milli-g:

  $$\sigma = {{nd}}\,\mu g/\sqrt{\text{Hz}} \times \sqrt{ {{bw}}\,\text{Hz} } = {{rug:3}}\,\mu g = {{rms:3}}\,\text{m}g$$
```

## What calibration can fix

Calibration removes what is *repeatable*, and only that. The bias of this particular part on this particular day is repeatable, so we sit still, average, and subtract. Its scale factor is repeatable too, but sitting still won't show it to us, since zero times $(1+s)$ is still zero. We have to feed it a known input: turn the gyro through known angles, or flip an accelerometer between $+1g$ and $-1g$.

Noise isn't repeatable. It's different in every sample, so there's nothing to subtract, and the only thing that reduces it is filtering, which we pay for in lag. The slow wander of the bias with temperature and time isn't repeatable either, at least not from the pad, and correcting it in flight needs an external reference.

:::example[What the datasheet promises for tilt]
Using the accelerometer column above with a 100 Hz bandwidth, how noisy is a tilt estimate from the accelerometer of a still IMU? And how far does the integrated gyro angle drift in 60 s if calibration left $0.05^\circ/\text{s}$ of bias?

---

Take the accelerometer first. Its noise is the density times the square root of the bandwidth, $\sigma = 400\,\mu g/\sqrt{\text{Hz}} \times \sqrt{100\,\text{Hz}} = 4\,\text{m}g$.

We want that as an angle. The tilt is $\theta = \operatorname{atan2}(f_x, f_z)$, and near level $f_z \approx g$ and the angle is small, so a sideways reading $f_x$ changes the tilt by $f_x/g$ radians. Our $4\,\text{m}g$ of noise is then $\sigma_\theta = 0.004\,\text{rad} = 0.23^\circ$ on each sample.

Now the gyro. The drift is $b\,t = 0.05 \times 60 = 3^\circ$ after a minute, and it's still growing.

So for a still IMU the two sensors fail in opposite ways. The accelerometer gives a tilt that jitters by about a quarter of a degree and never drifts. The gyro gives a smooth angle that's off by degrees after a minute. You'll see both on the bench in the [IMU lab](lesson:lab-imu).
:::

```problem
id: what-calibration-fixes
type: self
level: 2
prompt: |
  A gyro's datasheet lists a zero-rate offset of ±3 °/s, an offset change with temperature of ±0.03 °/s per °C, a sensitivity tolerance of ±3%, and a noise density of 0.01 °/s/√Hz. Before a two-minute flight there's time to calibrate on the pad. Which of these can calibration remove, which can it only reduce, and which can't it touch at all? Say how you'd handle each.
rubric:
  - The constant offset is removed by averaging while still on the pad and subtracting
  - The scale-factor error is repeatable, so it can be calibrated with known rotations (or a turntable), though not by sitting still
  - Temperature drift can be reduced with a temperature model or by calibrating at flight temperature, but bias that changes during flight needs an external reference such as the accelerometer
  - Noise cannot be calibrated away; it can only be filtered or averaged, at the cost of bandwidth or lag
solution: |
  The offset can be removed. Hold the IMU still, average a few seconds of readings, and subtract the mean from everything after.

  The scale-factor error can be removed too, because it's repeatable for a given part, but not by sitting still. It takes known rotations (turning the IMU through measured angles, or using a rate table) and a fit of the gain.

  The temperature drift can only be reduced. Calibrate as close to launch as you can, or measure the bias at several temperatures and use the chip's own temperature sensor to correct it. Whatever changes during the flight is still there, and has to be corrected in flight with another sensor, the way the complementary filter uses the accelerometer.

  The noise can't be calibrated at all, because it's random and different in every sample. Filtering trades it against bandwidth and lag.
```

## Sampling and aliasing

One more property of a digital sensor matters as much as its noise. The sensor doesn't watch the world continuously. It samples, at some rate $f_s$, and nothing faster than the [[nyquist-frequency]] $f_s/2$ survives intact.

You might hope that a faster signal is simply lost. It's worse than that. It *aliases*, which means it shows up in the data at a different frequency, $|f - k f_s|$, where $k$ is the whole number nearest to $f/f_s$.

To see why, look at what the samples of two sine waves are. The sampling instants are $t_n = n/f_s$. A sine at frequency $f$ has the value $\sin(2\pi f t_n) = \sin(2\pi f n/f_s)$ there. Now take one at $f - kf_s$, and its samples are

$$\sin\!\left(\frac{2\pi (f - kf_s)\,n}{f_s}\right) = \sin\!\left(\frac{2\pi f n}{f_s} - 2\pi k n\right)$$

and since $k$ and $n$ are both whole numbers, $2\pi kn$ is a whole number of turns, which a sine doesn't notice. The two waves give the same number at every single sample. So the samples can't tell them apart, and of all the frequencies that fit a given set of samples, the one we see is the one below $f_s/2$.

:::think
An IMU is sampled at 1,000 Hz, and the engine shakes the vehicle at 990 Hz. What does the flight computer see, and why is that worse than seeing nothing?

---

It sees $|990 - 1 \times 1{,}000| = 10\,\text{Hz}$, a slow and entirely convincing wobble that doesn't exist. A control loop will try to correct it, and now the engine is being swung about to fight a motion that isn't happening.

[[aliasing|Aliasing]] can't be undone after sampling, because by then the false 10 Hz and a real 10 Hz are the same numbers. So the remedy has to come before the sampler: an anti-aliasing low-pass filter (most MEMS IMUs have a selectable digital one), and a sample rate well above the vibration that matters. We come back to this in [digital control](lesson:digital-control).
:::

```problem
id: alias-frequency
level: 2
params:
  fs: {choice: [100, 200, 500, 1000]}
  k: {int: [1, 4]}
  fr: {range: [0.05, 0.45], step: 0.05}
  sgn: {choice: [-1, 1]}
derived:
  f: fs * (k + sgn * fr)
  fa: fr * fs
prompt: |
  A sensor is sampled at ${{fs}}\,\text{Hz}$ with no anti-aliasing filter. The structure it's bolted to vibrates at ${{f}}\,\text{Hz}$. At what frequency does the vibration appear in the sampled data, in Hz?
answer: fa
unit: Hz
abs: 0.5
hints:
  - The Nyquist frequency is half the sample rate. Is the vibration above it?
  - The alias is at $|f - k f_s|$ for the whole number $k$ that brings it below $f_s/2$.
solution: |
  ${{f}}\,\text{Hz}$ is above the Nyquist frequency $f_s/2$, so it aliases. Subtract the nearest multiple of the sample rate, which is $k = {{k}}$ times it:

  $$\left|\,{{f}} - {{k}} \times {{fs}}\,\right| = {{fa}}\,\text{Hz}$$

  That's below $f_s/2$, and in the data it can't be told from a real motion at ${{fa}}\,\text{Hz}$.
```

:::recap
- An accelerometer measures the specific force $\mathbf f = \mathbf a - \mathbf g$: $+1g$ upward at rest and zero in free fall. A tilt computed from it is valid only while the vehicle isn't accelerating.
- A gyro measures rotation rate. Integrating it gives the attitude, with an error $b\,t$ from the bias plus a $\sqrt t$ random walk from the noise. The bias is calibrated out on the pad and corrected in flight.
- A barometer gives altitude through $h = H\ln(p_0/p)$, at about 12 Pa per meter at sea level. GNSS is slow but absolute.
- Thermocouples, RTDs, strain gauges and pressure transducers produce small signals that need bridges and amplifiers.
- The rms noise is the noise density times the square root of the bandwidth. Calibration removes the repeatable bias and scale factor, never the noise. A signal must be sampled at more than twice its highest frequency, and filtered before sampling, or it aliases.
:::
