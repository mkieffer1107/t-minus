---
id: sensors
title: Flight Sensors
summary: Accelerometers, gyros, barometers and other flight sensors, what each actually measures, how each one errs, and how to read the numbers on a datasheet.
minutes: 110
prereqs:
  - microcontrollers
  - opamps
  - probability-noise
  - stress-strain
exercises:
  - probability-noise
  - stress-strain
objectives:
  - Explain why an accelerometer measures specific force, and predict its reading at rest, in free fall and in powered flight
  - Explain how MEMS gyros work and why integrating a biased gyro drifts, and work out how long to calibrate one
  - Convert barometric pressure to altitude and estimate altitude resolution
  - Turn the signals of thermocouples, RTDs, pressure transducers and strain-gauge bridges into temperatures, pressures and loads
  - Read a sensor datasheet (range, resolution, noise density, bias, scale factor), choose a filter and a sample rate from it, and apply the Nyquist criterion
practice:
  - finish-the-hot-end
  - coast-accelerometer
  - sit-still-how-long
  - fair-share-of-the-thrust
  - through-mach-one
  - pick-the-filter
  - fire-at-zero-g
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

Now let's get the same thing as a formula, from Newton's second law, $F = ma$, applied to the proof mass alone. Two forces act on it. One is gravity. The other is the force of the springs, and that's the only one the chip can measure. Together they give the mass its acceleration, and once the mass has settled and is riding along with the chip, its acceleration is the vehicle's.

:::think
Take a vehicle moving straight up or down, count up as positive, and call its acceleration $a$. The reading $f$ is the force the springs supply for each kilogram of the proof mass. Write Newton's law for the mass and find $f$, with $g$ as a positive number.

```formula
lhs: f
answer: a + g
vars: [a, g]
catch:
  - answer: a - g
    say: Try it on the pad, where a is zero. The springs are holding the mass up there, so which sign should the reading have?
  - answer: a
    say: Try it on the pad, where a is zero. Are the springs relaxed there?
```

---

The springs push up with $F_s$ and gravity pulls down with $mg$, and together they give the mass its acceleration:

$$ma = F_s - mg$$

Move the gravity term across and divide by $m$, and we have what the springs supply per unit mass, which is the reading:

$$f = \frac{F_s}{m} = a + g$$
:::

A vehicle doesn't only move up and down, so we need the same thing with vectors. Let $\mathbf g$ be the gravitational acceleration as a vector, which points down, and $\mathbf a$ the vehicle's acceleration. Then

$$m\mathbf a = \mathbf F_s + m\mathbf g \qquad\Longrightarrow\qquad \frac{\mathbf F_s}{m} = \mathbf a - \mathbf g$$

The sign has changed only because $\mathbf g$ points down, so that taking it away adds something upward. Check it on the cases we know. On the pad $\mathbf a = 0$, so the reading is $-\mathbf g$, and since $\mathbf g$ points down that's one $g$ pointing up. In free fall $\mathbf a = \mathbf g$ and the reading is zero. And for the rocket at the top of the page, climbing at $3g$, the reading is $3g$ upward minus $1g$ downward, which is the $4g$ we started with.

:::key[An accelerometer measures specific force]
$$\mathbf f = \mathbf a - \mathbf g$$

This is the [[specific-force]]: the vector sum of the *non-gravitational* forces (thrust, drag, lift, the ground pushing up) divided by the mass. To get the acceleration, a navigation computer has to add gravity back from a model, which is what [inertial navigation](lesson:inertial-navigation) does.
:::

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

## Which way is down

Two things follow right away, and the first is good news. When the vehicle is still, the [[accelerometer]] reads $1g$ pointing *up*, so its three axes tell us which way is down. Say the sensor is tipped by an angle $\theta$ about its $y$ axis. Then that $1g$ splits between two axes, $f_x = g\sin\theta$ along one and $f_z = g\cos\theta$ along the other, and we get the tilt back from their ratio:

$$\theta = \operatorname{atan2}(f_x, f_z)$$

That's how a phone knows which way up it is, and it's how the [IMU lab](lesson:lab-imu) computes tilt.

The second thing is the catch. All of that assumed the only thing the sensor feels is the ground holding it up. When the vehicle is *not* still, because it's vibrating or turning or thrusting, every real acceleration lands in $f_x$ and $f_z$ too, and the tilt estimate is wrong by however much it adds.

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

On top of the bias there's random noise, and integrating that does something different. Each sample adds a small error to the angle, with a random sign, independent of the one before. Sometimes they cancel and sometimes they pile up, so the angle wanders, which is a random walk.

:::think
How far does it wander? Say each rate reading has a random error of standard deviation $\sigma$, independent of the others, and the readings come at intervals $\Delta t$. Find the standard deviation of the integrated angle after a time $t$.

```formula
lhs: \sigma_\theta
answer: sigma * sqrt(t * dt)
vars: [sigma, t, dt]
symbols: {sigma: \sigma, dt: \Delta t}
catch:
  - answer: sigma * t
    say: That would be right if every reading were off the same way, as with a bias. These have random signs. How do independent errors add?
  - answer: sigma * sqrt(t / dt)
    say: That adds up the errors in the rate. What does one reading add to the angle?
  - answer: sigma * sqrt(t)
    say: Check the units. A rate times the square root of a time isn't an angle.
```

---

One reading adds (rate) × $\Delta t$ to the angle, so its error in the angle is $\sigma\,\Delta t$. Independent errors add in quadrature, as we saw in [the lesson on probability and noise](lesson:probability-noise): after $N$ readings the variance is $N$ times the variance of one, so the spread is $\sqrt N$ times the spread of one. And $N$ is just the time divided by the interval, $t/\Delta t$:

$$\sigma_\theta = \sigma\,\Delta t\,\sqrt{\frac{t}{\Delta t}} = \sigma\sqrt{t\,\Delta t}$$

Put in a noisy gyro, $\sigma = 0.1^\circ/\text{s}$ read 100 times a second. After a minute the angle has wandered by $0.1 \times \sqrt{60 \times 0.01} \approx 0.08^\circ$.
:::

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

```problem
id: sit-still-how-long
level: 3
params:
  sg: {choice: [0.05, 0.1, 0.15, 0.2]}
  fs: {choice: [50, 100, 200]}
  tf: {choice: [60, 90, 120, 150]}
  th: {choice: [0.5, 1, 1.5, 2]}
derived:
  bmax: th / tf
  one: bmax / 3
  root: sg / one
  n: root^2
  T: n / fs
require: [T > 2, T < 400]
prompt: |
  A sounding rocket's computer keeps track of its pitch by integrating a gyro for the ${{tf}}\,\text{s}$ of the climb. Before liftoff the rocket stands still, and the computer averages the gyro's readings and subtracts that average from everything afterward.

  The readings come ${{fs}}$ times a second, and they scatter about their mean with a standard deviation of ${{sg}}\,\text{°/s}$, at random from one to the next. So the average isn't quite the true bias, and what's left over goes into the pitch for the whole climb. The guidance people will put up with ${{th}}^\circ$ from this cause at the end of the climb, and they want that to be a three-sigma figure.

  For how many seconds does the rocket have to stand still?
answer: T
unit: s
tolerance: 0.04
hints:
  - Work back from the end. How large a leftover bias would use up the whole allowance?
  - The average of $N$ independent readings scatters less than one reading does. By what factor?
solution: |
  Start from what we're allowed. A leftover bias $b$ turns into an angle $b\,t$, so over ${{tf}}\,\text{s}$ the bias may be at most ${{th}}/{{tf}} \approx {{bmax:3}}\,\text{°/s}$. That's to be three standard deviations, so one standard deviation of the average may be ${{one:3}}\,\text{°/s}$.

  One reading has ${{sg}}\,\text{°/s}$, and the average of $N$ [scatters $\sqrt N$ times less](lesson:probability-noise). So

  $$\sqrt N = \frac{ {{sg}} }{ {{one:3}} } \approx {{root:3}} \qquad\Longrightarrow\qquad N \approx {{n:3}}$$

  At ${{fs}}$ readings a second that takes about ${{T:3}}\,\text{s}$.

  Asking for half the error would take four times as long. And that can't go on forever, because the bias itself wanders as the chip warms up, so an average over many minutes is an average of something that has moved.
```

## Altitude and position: barometer and GNSS

Air pressure falls as you climb, so if you can measure the pressure you can work out how high you are. We already have the relation. In [the atmosphere lesson](lesson:atmosphere) we found that an isothermal atmosphere with [[scale-height]] $H \approx 8.4\,\text{km}$ has a pressure that falls off exponentially with height, and we can turn that around to give the height. Divide by $p_0$, take the logarithm of both sides, and multiply by $-H$:

$$p = p_0\,e^{-h/H} \quad\Longrightarrow\quad h = H\ln\frac{p_0}{p}$$

So a [[barometric-altimeter]] is a pressure sensor plus one line of code. (I've cheated a little. Hobby altimeters usually use the standard-atmosphere version, which includes the fall of temperature with height, but below a few kilometers the two agree to within a few percent.)

How fine an altitude change can it see? That depends on how much the pressure changes per meter.

:::think
A barometer's reading is uncertain by a small amount $\delta p$. How large an uncertainty $\delta h$ does that make in the altitude, at a height where the pressure is $p$? Give its size, without a sign.

```formula
lhs: \delta h
answer: H * dp / p
vars: [dp, p, H]
symbols: {dp: \delta p}
catch:
  - answer: p * dp / H
    say: That's the slope times the pressure error. The slope is in pascals per meter, so which way does it have to go?
  - answer: H * p / dp
    say: This gets smaller as the sensor gets worse.
```

---

Differentiate the exponential and the $1/H$ comes down:

$$\frac{dp}{dh} = -\frac{p_0}{H}\,e^{-h/H} = -\frac{p}{H}$$

So each meter is worth $p/H$ pascals, and a pressure error of $\delta p$ is worth

$$\delta h = \frac{\delta p}{p/H} = \frac{H\,\delta p}{p}$$

The minus sign only says that the pressure falls as we climb.
:::

At sea level the slope $p/H$ is $101{,}300/8{,}400$, about $12\,\text{Pa}$ per meter. (It's also $\rho g$, the weight of a one-meter layer of air over each square meter.) Good MEMS barometers resolve around a pascal, a twelfth of that, so they can detect altitude changes of the order of $10\,\text{cm}$.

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

```problem
id: fire-at-zero-g
type: self
level: 3
prompt: |
  A 12 kg rocket is to put out its parachute at the top of its flight, about 1,500 m up. At burnout it's climbing at $200\,\text{m/s}$ with $96\,\text{N}$ of drag on it. It carries an accelerometer along its axis and a barometer with $2\,\text{Pa}$ of noise.

  A colleague writes: "At the top it's weightless, so I'll have the computer fire the parachute as soon as the accelerometer reads zero."

  Write the reply you'd send. Say what the accelerometer reads just before burnout, just after it, and on the way up from there, and when their rule would really fire the parachute. Then say what you'd use to find the top, and show with a number that it's sensitive enough.
rubric:
  - The accelerometer doesn't feel gravity, so it says nothing special at the top; it reads only drag over mass all through the coast
  - It reads a large positive number under thrust and about −8 m/s² just after burnout, so it passes through zero as the motor burns out, and the rule fires the parachute at 200 m/s
  - Uses the barometer, firing once the pressure altitude has been falling for several readings, and not before the motor has burned out
  - A number for the barometer, such as 2 Pa being about 0.2 m at 1,500 m, against a fall of about 5 m in the first second after the top
solution: |
  The accelerometer doesn't know where the top is. It can't feel gravity. It reads whatever other forces act on the rocket, divided by the mass, and at the top of a flight nothing special happens to those.

  Follow the reading through. While the motor burns it's large and positive, a few tens of m/s². At burnout the thrust goes away and only the drag is left, pointing at the tail, so the reading is $-96/12 = -8\,\text{m/s}^2$. To get from plus to minus it goes through zero while the motor is dying, so your rule puts the parachute out at $200\,\text{m/s}$, which will tear it off. After that the reading creeps back toward zero as the rocket slows down and the drag fades. At half the speed it's about $-2$, and for the last several seconds of the climb it's so close to zero that the noise and any small offset decide what it says.

  I'd use the barometer, and fire once the altitude has been falling for a few readings in a row. At 1,500 m the pressure is about $101{,}300 \times e^{-1.5/8.4} \approx 84{,}700\,\text{Pa}$, and a meter is worth $84{,}700/8{,}400 \approx 10\,\text{Pa}$, so $2\,\text{Pa}$ of noise is $0.2\,\text{m}$. One second past the top the rocket has dropped $\tfrac12 \times 9.81 \times 1^2 \approx 5\,\text{m}$, which is 25 times the noise.

  The accelerometer still has a job, which is to tell the computer that the motor has lit and that it has burned out. I wouldn't let the parachute fire before both of those, whatever the barometer says.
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

```problem
id: finish-the-hot-end
level: 1
params:
  Th: {range: [300, 900], step: 25}
  Tc: {range: [16, 44], step: 4}
  gain: {choice: [50, 80, 100]}
derived:
  R: round(100 + 0.385 * Tc, 2)
  v: round(gain * 41e-6 * (Th - Tc), 3)
  mv: 1000 * v / gain
  tc: (R - 100) / 0.385
  d: mv / 0.041
  t: d + tc
  rise: R - 100
prompt: |
  This one is half done, and you finish it.

  A type K thermocouple is welded to the outside of a small nozzle. Its wires run to a box beside the test stand, where they meet copper and go into an amplifier with a gain of ${{gain}}$. A Pt100 in the box sits right where the wires meet the copper. During a firing the amplifier puts out ${{v}}\,\text{V}$ and the Pt100 measures ${{R:.2f}}\,\Omega$. How hot is the nozzle where the thermocouple is welded on?

  **First,** undo the amplifier. The thermocouple itself gives ${{v}}\,\text{V}/{{gain}} = {{mv}}\,\text{mV}$.

  **Second,** read the Pt100. It's ${{rise}}\,\Omega$ above its value at $0\,^\circ\text{C}$, and at $0.385\,\Omega$ a degree the box is at ${{tc:3}}\,^\circ\text{C}$.

  **Third,** put the two together. Take $41\,\mu\text{V}$ a degree for the thermocouple over the whole range.
answer: t
unit: °C
abs: 6
hints:
  - The thermocouple's voltage tells you about two places at once. Which two?
solution: |
  A thermocouple's voltage goes with the *difference* between its hot end and the place where its wires meet copper. So first the difference:

  $$\frac{ {{mv}}\,\text{mV} }{0.041\,\text{mV}/^\circ\text{C}} \approx {{d:4}}\,^\circ\text{C}$$

  The far end is in the box, at ${{tc:3}}\,^\circ\text{C}$, and the nozzle is hotter than that by the amount we've just found: ${{d:4}} + {{tc:3}} \approx {{t:.0f}}\,^\circ\text{C}$.

  Leave the box out of it and you'd read ${{tc:3}}$ degrees low, and by a different amount on a cold morning than in the afternoon sun. (The $41\,\mu\text{V}$ isn't quite constant either. For a careful reading you'd use the published table for type K.)
```

```problem
id: fair-share-of-the-thrust
level: 3
params:
  Ft: {choice: [60, 75, 90, 105, 120]}
  D: {choice: [50, 60, 70]}
  tw: {choice: [2.5, 3, 4]}
  off: {choice: [-18, -14, -10, -6, 6, 10, 14, 18]}
derived:
  Di: D - 2 * tw
  A: pi * (D^2 - Di^2) / 4
  fair: Ft / 3
  mv: round(1000 * 5 * 2 * (fair * (1 + off / 100) * 1000 / (70000 * A)) / 4, 3)
  ue: 1e6 * 4 * mv / 1000 / (5 * 2)
  st: 70000 * ue * 1e-6
  F: st * A / 1000
  pct: 100 * (F / fair - 1)
prompt: |
  A small engine is held by three equal struts that run parallel to its thrust, and each was designed to carry a third of the load. They're aluminum tubes ($E = 70\,\text{GPa}$), ${{D}}\,\text{mm}$ across on the outside with a ${{tw}}\,\text{mm}$ wall.

  Before a test somebody glued a strain gauge along one strut, with a gauge factor of 2, and wired it as one arm of a bridge excited at $5\,\text{V}$. The bridge was set to zero with the engine off. During the burn the engine makes a steady ${{Ft}}\,\text{kN}$, and the bridge gives ${{mv}}\,\text{mV}$ (never mind the sign, the strut is being squeezed).

  Is that strut carrying its fair share? Answer with how far it is above its share, in percent, and make it negative if it's below.
answer: pct
unit: "%"
abs: 1.5
hints:
  - The millivolts give you a strain. What gives you a force from a strain?
  - The load runs through the metal of the tube only, so you need the area of the ring.
solution: |
  We have a voltage and we want a force, so go back along the chain: voltage to strain, strain to stress, stress to force.

  With one active gauge, $V_{\text{out}} = V_{ex}\,GF\,\varepsilon/4$, so

  $$\varepsilon = \frac{4 \times {{mv}}\times10^{-3}}{5 \times 2} \approx {{ue:5}}\times10^{-6}$$

  [Hooke's law](lesson:stress-strain) makes that a stress, $\sigma = E\varepsilon = 70{,}000 \times {{ue:5}}\times10^{-6} \approx {{st:5}}\,\text{MPa}$.

  The metal is a ring, ${{D}}\,\text{mm}$ across outside and ${{Di}}\,\text{mm}$ inside, with an area of $\tfrac{\pi}{4}({{D}}^2 - {{Di}}^2) \approx {{A:5}}\,\text{mm}^2$. A megapascal is a newton on each square millimeter, so the strut carries

  $${{st:5}} \times {{A:5}} \approx {{F:4}}\times10^{3}\,\text{N}$$

  Its fair share is ${{Ft}}/3 = {{fair}}\,\text{kN}$, so it's off by ${{pct:3}}\,\%$. Whatever one strut doesn't carry the other two have to, so I'd put gauges on all three before the next burn and look at how the mount was shimmed.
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

```problem
id: through-mach-one
level: 3
params:
  sp: {choice: [1, 1.5, 2, 3]}
  a: {choice: [25, 30, 40, 50, 60, 80]}
  v1: {choice: [270, 280, 290]}
  v2: {choice: [390, 400, 410]}
derived:
  dv: v2 - v1
  t: dv / a
  err: 0.5 * sp / 100 * a * t^2
  off: 0.5 * 0.05 * 9.81 * t^2
prompt: |
  Near Mach 1 a barometer can't be believed, so for those few seconds a rocket climbing straight up has to get its height from the accelerometer alone. How far off will it be when the barometer comes back?

  The accelerometer along the axis has an offset $b$ and a scale-factor error $s$, so when the true specific force is $f$ it reads $(1 + s)f + b$. On the pad, where the true value is $g$, the computer looks at the reading, finds out by how much it differs from $g$, and takes that amount off every reading afterward.
steps:
  - ask: |
      In flight the true specific force is $f$. After the correction from the pad, by how much is the reading still wrong?
    lhs: \delta f
    answer: s * (f - g)
    vars: [s, f, g]
    catch:
      - {answer: s * f, say: "Part of that error was there on the pad too, and it has been taken off along with the offset."}
      - {answer: s * (f + g), say: "Check the pad itself, where f equals g. What should be left there?"}
    hints:
      - What does the uncorrected chip read on the pad, and how much is that above $g$?
      - Take that amount off $(1 + s)f + b$, and compare what's left with $f$.
    solution: |
      On the pad the chip reads $(1+s)g + b$, which is $sg + b$ too much, and that's what the computer takes off from then on. In flight it's left with

      $$(1+s)f + b - (sg + b) = f + s\,(f - g)$$

      So the offset is gone completely, and the reading is wrong by $s\,(f - g)$. The pad can only correct the reading for the one value it was shown there.
  - ask: |
      The rocket climbs with a steady upward acceleration $a$. It starts with the right height and the right speed and then has only the corrected accelerometer to go by. How far off is its height after a time $t$?
    lhs: \delta h
    answer: s * a * t^2 / 2
    vars: [s, a, t]
    catch:
      - {answer: s * a * t, say: "That's the error in the speed. Integrate once more."}
      - {answer: s * a * t^2, say: "Very close. Integrate a constant twice and look at the number in front."}
    hints:
      - What's $f$ on a rocket that accelerates upward at $a$?
      - A constant error in the acceleration is integrated twice on its way to the height.
    solution: |
      A rocket accelerating upward at $a$ has a specific force $f = a + g$, so the error in the reading is $s\,(f - g) = s\,a$. It's constant, and integrating a constant twice gives

      $$\delta h = \tfrac12\,s\,a\,t^2$$
  - ask: |
      The scale factor is good to ${{sp}}\,\%$ and the rocket accelerates at ${{a}}\,\text{m/s}^2$. The software stops listening to the barometer at ${{v1}}\,\text{m/s}$ and starts again at ${{v2}}\,\text{m/s}$. How far off can the height be by then?
    answer: err
    unit: m
    tolerance: 0.03
    hints:
      - How long does the rocket take to get from the one speed to the other?
    solution: |
      The rocket gains ${{dv}}\,\text{m/s}$ at ${{a}}\,\text{m/s}^2$, which takes ${{dv}}/{{a}} \approx {{t:3}}\,\text{s}$. So

      $$\delta h = \tfrac12 \times \frac{ {{sp}} }{100} \times {{a}} \times \left(\frac{ {{dv}} }{ {{a}} }\right)^2 \approx {{err:3}}\,\text{m}$$

      A few meters is nothing much to a rocket at that height, so leaving the barometer out for a while is a good bargain. Without the averaging on the pad, a $50\,\text{m}g$ offset would add another ${{off:3}}\,\text{m}$.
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

```problem
id: pick-the-filter
level: 3
params:
  nd: {choice: [150, 200, 300, 400]}
  th: {choice: [0.1, 0.15, 0.2]}
  fs: {choice: [100, 200, 500]}
derived:
  ng: 1000000 * rad(th)
  B: (ng / nd)^2
  nyq: fs / 2
  byNoise: if(B >= 260, 260, if(B >= 184, 184, if(B >= 94, 94, if(B >= 44, 44, if(B >= 21, 21, if(B >= 10, 10, 5))))))
  byRate: if(nyq >= 260, 260, if(nyq >= 184, 184, if(nyq >= 94, 94, if(nyq >= 44, 44, if(nyq >= 21, 21, if(nyq >= 10, 10, 5))))))
  pick: min(byNoise, byRate)
require:
  - B > 12
  - abs(B - 21) > 2.5
  - abs(B - 44) > 5
  - abs(B - 94) > 10
  - abs(B - 184) > 20
  - abs(B - 260) > 28
  - byNoise != byRate
prompt: |
  A rocket stands on its launch mount and sways a little in the wind, and you want its computer to show how far it's leaning, from the accelerometer. The computer reads the chip ${{fs}}$ times a second. Pumps are running nearby, and they shake the mount at all sorts of frequencies up to several hundred hertz.

  The chip's noise density is ${{nd}}\,\mu g/\sqrt{\text{Hz}}$, and it has a low-pass filter of its own that can be set to

  $$5,\ 10,\ 21,\ 44,\ 94,\ 184\ \text{or}\ 260\,\text{Hz}$$

  Take the filter as passing everything below its setting and nothing above it. You'd like the display to follow the sway as quickly as it can. But the noise in a single reading of the lean mustn't be more than ${{th}}^\circ$ rms, and nothing false may show up in the data. Which setting do you choose, in Hz?
answer: pick
unit: Hz
abs: 0.5
hints:
  - Near upright, how much does the sideways reading change for a lean of ${{th}}^\circ$?
  - The noise puts one ceiling on the setting. The sample rate puts another.
solution: |
  Following quickly means a high setting, so look for what stops us from going up.

  The noise is one thing. Near upright a small lean $\theta$ shows up as a sideways reading of $g\,\theta$, with $\theta$ in radians, so ${{th}}^\circ$ is worth ${{ng:4}}\,\mu g$. The noise is the density times the square root of the bandwidth, and that mustn't be more, so

  $$B \le \left(\frac{ {{ng:4}} }{ {{nd}} }\right)^2 \approx {{B:3}}\,\text{Hz}$$

  The sampling is the other. At ${{fs}}$ readings a second, anything the filter lets through above ${{nyq}}\,\text{Hz}$ comes out as a slow wobble that isn't there, and with the pumps running there's plenty up there to let through. So the setting has to stay below ${{nyq}}\,\text{Hz}$ as well.

  The highest setting that satisfies both is **{{pick}} Hz**. A real filter doesn't cut off as sharply as this one, so if the sampling was what decided it, I'd read the chip faster.
```

:::recap
- An accelerometer measures the specific force $\mathbf f = \mathbf a - \mathbf g$: $+1g$ upward at rest and zero in free fall. A tilt computed from it is valid only while the vehicle isn't accelerating.
- A gyro measures rotation rate. Integrating it gives the attitude, with an error $b\,t$ from the bias plus a $\sqrt t$ random walk from the noise. The bias is calibrated out on the pad and corrected in flight.
- A barometer gives altitude through $h = H\ln(p_0/p)$, at about 12 Pa per meter at sea level. GNSS is slow but absolute.
- Thermocouples, RTDs, strain gauges and pressure transducers produce small signals that need bridges and amplifiers.
- The rms noise is the noise density times the square root of the bandwidth. Calibration removes the repeatable bias and scale factor, never the noise. A signal must be sampled at more than twice its highest frequency, and filtered before sampling, or it aliases.
:::
