---
id: inertial-navigation
title: Inertial Navigation
summary: How a vehicle keeps track of where it is by integrating its gyros and accelerometers, with nothing from outside, and why the error in that estimate always grows.
minutes: 105
prereqs:
  - angular-velocity-kinematics
  - kalman-filter
exercises:
  - kalman-filter
objectives:
  - Use the strapdown navigation equations to turn sensor readings into a position, and say what an accelerometer actually measures
  - Predict position error growth from accelerometer bias, gyro bias and initial tilt
  - Compare IMU grades by the errors they produce
  - Explain how GPS and star-tracker updates bound inertial drift, and what limits initial alignment
practice:
  - one-pass
  - grade-for-requirement
  - bench-drift
  - first-fix-after-the-gap
  - leveled-then-launched
  - a-pad-in-the-north
  - the-better-accelerometer
terms:
  - inertial-navigation-system
  - dead-reckoning
  - navigation-drift
  - gps-aided-navigation
  - imu-grade
  - initial-alignment
notes: "Bias b gives ½ b t²; gyro bias gives tilt, then a g·θ acceleration error, then t³. Tactical vs navigation grade numbers.
  Loosely coupled GPS/INS as a Kalman filter (callback). Apollo's platform and sextant updates as the aside.
  Widget ins-drift-growth (built for this lesson): error vs time by grade, simulated, with a GPS-aided Kalman
  filter toggle."
---

The motion sensor in a phone costs about a dollar. A navigation-grade inertial unit, the kind carried by airliners and launch vehicles, costs about as much as a house. Suppose we seal each one in a box with no window and no radio, tell it where it's starting from, and ask it ten minutes later where it is.

The expensive one will be off by about a hundred meters, and the phone by something like a hundred kilometers. Yet the two boxes do the same arithmetic, step for step. They differ only in how small their sensor errors are, and the arithmetic does the rest: it takes a small, steady error and makes it grow, faster and faster the longer the trip goes on.

## What the sensors measure

Inside the box are six sensors, an [[accelerometer]] and a [[gyroscope|gyro]] for each of three axes, all bolted straight to the vehicle. That's the strapdown arrangement of [attitude kinematics](lesson:angular-velocity-kinematics), and the six together make an [[inertial-measurement-unit|inertial measurement unit]], or IMU. Told where it starts and how fast it's moving, the box integrates what its sensors say, forward in time, to keep track of where it is. A box that does this is an [[inertial-navigation-system]], or INS, and what it does is [[dead-reckoning]] in its purest form: no landmarks, no radio, nothing from outside the box.

The gyros are the easy part. Between them they measure how fast the vehicle is turning, the body rates $\boldsymbol\omega_b$, which is just what you'd expect. The accelerometers are another matter. You'd think an accelerometer measures acceleration, but try it on a few cases first.

:::think
An accelerometer is a small proof mass on a spring inside a case, and it reads how far the spring is stretched. What does it read (a) sitting on the launch pad, (b) in free fall, coasting in orbit for instance, and (c) in a rocket climbing straight up with a thrust-to-weight ratio of 1.5? Is it measuring the vehicle's acceleration?

---

(a) On the pad nothing is accelerating, but the spring has to hold the proof mass up against gravity, so it's stretched, and the instrument reads $1g$ upward. (b) In free fall the proof mass and the case fall together, with nothing pushing on either one, so the spring sits relaxed and the reading is zero, although the vehicle is accelerating at $g$ the whole time. (c) The thrust pushes on the vehicle, and the spring passes that push on to the proof mass, so the reading is the thrust per unit mass, $F/m = 1.5g$. The actual acceleration is only $0.5g$, because gravity takes $1g$ of it back.

So no. Each time it reads the vehicle's acceleration minus gravity.
:::

Here's why. Inside the case the spring is the only thing that makes the proof mass keep up with the vehicle, so it has to carry every force on the vehicle that doesn't reach the proof mass directly: the thrust, the drag, the pad pushing up. Gravity is the exception. It pulls on the proof mass and on the case alike, the same amount for every kilogram, so it moves them together and stretches nothing. What the instrument reads, then, is the force per unit mass from everything except gravity, and that's called the [[specific-force|specific force]]:

$$\mathbf{f} = \mathbf{a} - \mathbf{g}$$

You can't get around this by building a better accelerometer. By the equivalence principle no instrument inside the box can sense gravity at all: falling freely near a planet and floating far from every planet feel exactly the same from inside. So the navigation computer supplies the gravity itself. It carries a model of the Earth's gravitational field, works out $\mathbf{g}$ where it thinks the vehicle is, and adds it back.

```problem
id: accelerometer-reading
level: 1
quick: true
params:
  tw: {range: [1.2, 2.5], step: 0.1}
derived:
  f: tw * 9.81
  a: (tw - 1) * 9.81
prompts:
  - |
    A rocket is climbing vertically at a thrust-to-weight ratio of ${{tw}}$, still too slowly for drag to matter. What does its vertical accelerometer read, in m/s²? Use $g = 9.81\,\text{m/s}^2$.
  - |
    Just after liftoff a rocket with a thrust-to-weight ratio of ${{tw}}$ is rising vertically, and drag is still negligible. What specific force, in m/s², does the vertical accelerometer report? Take $g = 9.81\,\text{m/s}^2$.
answer: f
unit: m/s²
hint: An accelerometer measures the non-gravitational force per unit mass, and here the only such force is the thrust.
solution: |
  Gravity doesn't register on an accelerometer, and with no drag yet the only other force on the rocket is the thrust. So the reading is the thrust per unit mass, and a thrust-to-weight ratio of ${{tw}}$ means the thrust is ${{tw}}$ times the weight $mg$:

  $$f = \frac{F}{m} = {{tw}}\,g = {{f:3}}\,\text{m/s}^2.$$

  The vehicle's actual acceleration is one $g$ less, $f - g = ({{tw}} - 1)\,g = {{a:3}}\,\text{m/s}^2$. Getting from the reading to the acceleration is the job of the gravity model in the navigation computer.
```

## The strapdown equations

Now we can put the navigation together ourselves. What we want is the position $\mathbf{r}(t)$. What we have are two streams of readings, both along the vehicle's own axes, because that's where the sensors are bolted: rates $\boldsymbol\omega_b$ from the gyros, and specific force $\mathbf{f}_b$ from the accelerometers (the subscript is $b$ for body).

The accelerometers are the ones that lead to position, but their readings come to us along axes that turn with the vehicle. A push of $2g$ along the nose means one thing when the nose points up and something quite different when it points sideways. So before the accelerometers are any use we need to know which way the vehicle is pointing, and the gyros tell us that if we integrate them, through the [[quaternion-kinematics|quaternion kinematics]] of the attitude lesson. Knowing the attitude, we rotate the accelerometer reading into a frame that doesn't turn and add back the gravity the accelerometer couldn't see, and that's the true acceleration. Integrate it once for velocity and again for position.

Written in an inertial frame, those three steps are all there is to strapdown navigation:

$$
\begin{aligned}
\dot q &= \tfrac12\,q\otimes[\,0,\ \boldsymbol\omega_b\,] && \text{attitude, from the gyros} \\
\dot{\mathbf{v}} &= \mathbf{C}(q)\,\mathbf{f}_b + \mathbf{g}(\mathbf{r}) && \text{velocity, from the accelerometers} \\
\dot{\mathbf{r}} &= \mathbf{v} && \text{position}
\end{aligned}
$$

Here $\mathbf{C}(q)$ is the rotation matrix built from the attitude quaternion $q$, the one that takes a vector from body axes into the inertial frame (the $R$ of [the attitude lessons](lesson:rotations-3d); $R$ is the Earth's radius in this lesson), and $\mathbf{g}(\mathbf{r})$ is the gravity model, evaluated at the computed position. The first line needs nothing but the gyros. The second needs the first, to rotate the reading, and the third, to know where to evaluate gravity. A real INS goes through all three, hundreds of times a second. If it navigates in a frame fixed to the rotating Earth, as many do, Coriolis and centrifugal terms join the second line, but the structure is the same.

Now read the chain backward, from the position to the sensors, and you can see where the trouble is going to come from. Position is the integral of velocity, and velocity is the integral of acceleration, so an accelerometer error passes through two integrators on its way to the position. But the acceleration also depends on the attitude, which is itself the integral of the gyro rates, so a gyro error passes through three. Every integrator takes a steady error and hands on one that grows. How fast it grows is the next thing to find out.

```problem
id: one-pass
level: 2
params:
  th: {range: [30, 60], step: 5}
  fn: {range: [14, 24], step: 1}
  fc: {range: [0.5, 1.5], step: 0.1}
  w: {range: [300, 700], step: 50}
  T: {choice: [20, 25, 30, 40]}
derived:
  p1: fn * sind(th)
  p2: fc * cosd(th)
  fv: p1 + p2
  a: fv - 9.51
  d1: w * T
  d2: 0.5 * a * T^2
  dz: d1 + d2
require: a > 1
prompt: |
  This one is half done, and you finish it.

  A stage about 100 km up is climbing under power, and its gyros say the nose is ${{th}}^\circ$ above the horizontal. The accelerometer along the nose reads ${{fn}}\,\text{m/s}^2$. The one across it, whose axis points to the upper side, reads ${{fc}}\,\text{m/s}^2$. Navigation has it climbing at ${{w}}\,\text{m/s}$ at this moment. Take the attitude and both readings as steady, and the Earth as flat. How much altitude does it gain in the next ${{T}}$ seconds? The gravity model gives $9.51\,\text{m/s}^2$ at this height.

  **First,** rotate the readings out of the vehicle's axes. The upward part of what the accelerometers feel is

  $$ {{fn}}\sin {{th}}^\circ + {{fc}}\cos {{th}}^\circ = {{fv:.2f}}\,\text{m/s}^2$$

  **Second,** that number isn't ready to be integrated yet. Do what it needs, and then take it the rest of the way.
answer: dz
unit: m
hints:
  - Which force on the stage do the accelerometers not feel?
  - Two integrations are left, and the climb rate you start from goes into the second.
solution: |
  The accelerometers don't feel gravity, so the computer has to put it back, and it pulls down:

  $$\dot v = {{fv:.2f}} - 9.51 = {{a:.2f}}\,\text{m/s}^2$$

  Now integrate twice. Once gives the climb rate, ${{w}} + {{a:.2f}}\,t$, and once more gives the height gained:

  $$ {{w}} \times {{T}} + \tfrac12 \times {{a:.2f}} \times {{T}}^2 \approx {{dz:3}}\,\text{m}$$

  A real INS does just this, along three axes and hundreds of times a second, with a fresh attitude each time.
```

## How the errors grow

Let's take the simplest case there is: one horizontal axis of an INS sitting level and still (or cruising steadily, which looks the same to it), and a sensor whose error is a constant offset, a [[sensor-bias]], with everything else perfect.

Start with the accelerometer. Say it reads $b$ too high, all the time. The computer adds its gravity model, which is right, so the acceleration it works out is wrong by exactly $b$. It integrates that once for velocity and again for position, starting from a correct state, and the errors it piles up are

$$\delta v = b\,t, \qquad \delta x = \tfrac12\,b\,t^2.$$

That's just the distance covered from rest under a constant acceleration $b$, which is what the computer believes is happening on top of the vehicle's true motion. It doesn't sound like much until you put in numbers. A bias of 1 milli-g, a thousandth of $g$, is $b \approx 0.0098\,\text{m/s}^2$, and after ten minutes it has put the position off by $\tfrac12 \times 0.0098 \times 600^2 \approx 1{,}800\,\text{m}$, or 1.8 km.

Next, a mistake made before we even start. Suppose the INS believes it's level but is really tilted by a small angle $\theta_0$. Its accelerometers feel the $1g$ specific force that holds the box up, and because the box is tipped, a little of it, $g\sin\theta_0 \approx g\theta_0$, falls along the axis the computer takes to be horizontal. The computer has no way of knowing the axis is tipped, so it takes that reading for a horizontal acceleration. A tilt acts exactly like an accelerometer bias of size $g\theta_0$, and the same two integrations give

$$\delta x = \tfrac12\,g\,\theta_0\,t^2.$$

A tilt of a milliradian, which is less than a tenth of a degree, does as much harm as a milli-g of bias.

:::think
Now make the accelerometer perfect and give the gyro a bias $\varepsilon$, in radians per second. The INS gets its attitude by integrating the gyro. Follow the error all the way down the chain. How far off is the position after a time $t$?

```formula
lhs: \delta x
answer: g * eps * t^3 / 6
vars: [g, eps, t]
symbols: {eps: \varepsilon}
catch:
  - answer: g * eps * t^2 / 2
    say: That's the velocity error. There's one more integration to do.
  - answer: g * eps * t^3 / 2
    say: You've treated the tilt at the end as if it had been there from the start. It grew.
  - answer: eps * t^3 / 6
    say: Check the units. What turns a tilt into an acceleration?
```

---

The attitude is the integral of the gyro reading, so a constant error in the reading becomes a tilt error that grows steadily, $\theta(t) = \varepsilon t$. And we've just seen what a tilt does: it acts as an acceleration error of $g\theta$. So the acceleration error isn't constant anymore. It grows in proportion to time, $g\varepsilon t$.

Integrate that once for velocity and the $t$ becomes $t^2/2$. Integrate again for position and $t^2/2$ becomes $t^3/6$:

$$\delta v = \tfrac12\,g\,\varepsilon\,t^2, \qquad \delta x = \tfrac16\,g\,\varepsilon\,t^3.$$

One integration to get the attitude and two more to get the position, three in all, and so the error grows as $t^3$.
:::

The drawing lays out the whole chain, and writes under each signal what a constant error in each sensor has turned into by then.

::figure[The strapdown chain. The gyros are integrated once for attitude, the accelerometer reading is rotated into a fixed frame and gravity is added, and the result is integrated twice. In color, under each signal: what a constant gyro bias and a constant accelerometer bias have grown into by that stage.]{src="figures/inertial-navigation-chain.svg" alt="A block diagram. Gyro rates pass through an integrator to give attitude. The attitude rotates the accelerometer reading into a fixed frame, a gravity model is added at a summing junction to give acceleration, and two integrators in a row give velocity and then position. Beneath each signal, in color, the error from a gyro bias epsilon and an accelerometer bias b: epsilon, then a tilt epsilon t, then b plus g epsilon t, then b t plus one half g epsilon t squared, then one half b t squared plus one sixth g epsilon t cubed."}

The powers of $t$ simply count the integrators an error passes through on its way to the position: two for an accelerometer error, three for a gyro error. The numbers in front come from the same place. Integrating a constant twice from zero leaves $\tfrac12 t^2$, and three times leaves $\tfrac16 t^3$, where $6 = 3!$. And the units come out right, since $g$ in m/s², times $\varepsilon$ in 1/s, times $t^3$ in s³, is meters.

A cube grows very differently from a square. Early on the gyro's term is small, but every time you double the time it goes up eightfold where the accelerometer's goes up fourfold, so sooner or later it wins. The next drawing shows the two side by side for one tactical-grade unit, as a fan of uncertainty around the true track, seen from above. The accelerometer's $t^2$ fan opens first. The gyro's $t^3$ adds almost nothing for the first few minutes, and by ten it has caught up.

::figure[The uncertainty of an unaided tactical-grade inertial navigator, drawn around the true track as seen from above. The dashed fan is the accelerometer bias alone. The shaded fan adds the gyro bias, whose contribution grows as the cube of time.]{src="figures/inertial-navigation-fan.svg" alt="A straight true track seen from above, starting at a point where the position is known. Around it a shaded fan opens to the right, its half-width drawn to scale: about 80 meters at 2 minutes, 1 kilometer at 6 minutes and 3.5 kilometers at 10 minutes. A dashed inner fan shows the accelerometer bias alone, one half b t squared; the shaded fan adds the gyro term, one sixth g epsilon t cubed, which accounts for half the total by 10 minutes."}

:::key[Inertial error growth]
For a level INS that isn't accelerating:

| Error source | Position error |
|---|---|
| Accelerometer bias $b$ | $\tfrac12\,b\,t^2$ |
| Initial tilt $\theta_0$ | $\tfrac12\,g\,\theta_0\,t^2$ |
| Gyro bias $\varepsilon$ | $\tfrac16\,g\,\varepsilon\,t^3$ |

Given enough time the gyro term always dominates, and that's why the gyros account for most of the cost of an INS.
:::

When does the gyro take over? Set the two terms equal,

$$\tfrac16\,g\,\varepsilon\,t^3 = \tfrac12\,b\,t^2$$

then divide both sides by $t^2$ (the moment $t = 0$, when both are zero, doesn't interest us) and multiply by $6/(g\varepsilon)$:

$$t = \frac{3b}{g\,\varepsilon}$$

Before that time the accelerometer bias does more of the damage, and after it the gyro bias does. A better gyro, with a smaller $\varepsilon$, pushes the crossover later, and a better accelerometer pulls it earlier.

```problem
id: gyro-drift-expression
type: expression
level: 2
vars: {g: [9, 10], eps: [1e-7, 1e-5], t: [60, 1200]}
symbols: {eps: \varepsilon}
lhs: \delta x
catch:
  - {answer: g * eps * t^2 / 2, say: "That's the velocity error. There's one more integration to do."}
  - {answer: g * eps * t^3 / 2, say: "You've treated the tilt at the end as if it had been there from the start. It grew."}
prompt: |
  A level INS starts with a perfect state, but its gyro has a constant bias $\varepsilon$, in radians per second. Gravity is $g$. Write its position error after a time $t$.
answer: g * eps * t^3 / 6
answerTex: \tfrac16\,g\,\varepsilon\,t^3
solution: |
  Start at the gyro. The tilt error grows at the rate of the bias, $\dot\theta = \varepsilon$, so $\theta = \varepsilon t$. That tilt resolves gravity wrongly and gives an acceleration error $\delta\dot v = g\theta = g\varepsilon t$, and integrating it gives $\delta v = \tfrac12 g\varepsilon t^2$. One more integration, for position, gives $\delta x = \tfrac16 g\varepsilon t^3$.
```

## Sensor grades, and where the growth laws stop

If you're choosing an inertial unit, what you really want to know is how far off it will be after the longest stretch it has to navigate alone. The growth laws answer that from two numbers on the data sheet, the gyro bias and the accelerometer bias, and that's how inertial units are compared and bought.

:::rule[IMU grades]
Inertial sensors are sold in [[imu-grade|grades]]. Here are their bias levels, to an order of magnitude, and the errors those biases produce after ten minutes with no outside help:

| Grade | Gyro bias (°/h) | Accel bias | Error at 10 min |
|---|---|---|---|
| Consumer (phone MEMS) | ≳ 100 | ≳ 10 mg | ≳ 100 km |
| Tactical | 1–10 | ≈ 1 mg | ≈ 3–20 km |
| Navigation | ≈ 0.01 | ≈ 50 µg | ≈ 100 m |
| Strategic | ≈ 0.0001–0.001 | ≈ 1 µg | meters |

Watch the units. Gyro bias is quoted in degrees per hour (1 °/h $= 4.85\times10^{-6}$ rad/s), and accelerometer bias in thousandths or millionths of $g$, written mg and µg.
:::

The figure simulates the first three of these, one at a time. Leave GPS aiding off until the next section.

::widget{name="ins-drift-growth"}

I've been treating the growth laws as if they held forever, and they don't. Three things change them.

The first is that the Earth is round. The INS works out which way is down from where it thinks it is, so a wrong position means a wrong idea of down. Say it believes it's $\delta x$ north of where it really is. On a sphere of radius $R$ that makes it wrong about the vertical as well, and we've just found out what a mistake about the vertical does. The direction takes some careful drawing, so I'll give you that: the acceleration it leads to points back toward the truth.

:::think
So a position error drives an acceleration error. How big is it, and what's its sign?

```formula
lhs: \delta\ddot x
answer: -g * dx / R
vars: [g, dx, R]
symbols: {dx: \delta x}
catch:
  - answer: g * dx / R
    say: That's the size. Which way does it push, if it points back toward the truth?
  - answer: -dx / R
    say: That's the angle the vertical is wrong by. What acceleration goes with it?
  - answer: -g * dx
    say: Check the units. By what angle does the vertical turn when you move that far over a sphere?
```

---

Over a distance $\delta x$ on a sphere of radius $R$ the vertical turns through an angle $\delta x/R$, so the computer's level is tipped by that much. A tilt acts as an acceleration error of $g$ times the angle, and this one points back toward the truth, against $\delta x$:

$$\delta\ddot x = -\frac{g}{R}\,\delta x$$
:::

An error that's pulled back in proportion to its size swings like a pendulum. Compare $\delta\ddot x = -(g/R)\,\delta x$ with the pendulum's own equation, and this is a pendulum as long as the Earth's radius. Its period, $2\pi\sqrt{R/g}$, comes to 84 minutes. It's called the **Schuler period**, and the growth laws hold only for times much shorter than that. Over longer times the feedback bends the curves over. The error from an accelerometer bias or an initial tilt swings back and forth instead of growing, and a gyro bias leaves a swing riding on an error that still grows, though only in proportion to time.

The vertical channel gets no such help, and it's unstable. If the INS thinks it's higher than it is, its gravity model hands it a slightly weaker $g$, so it adds back too little, believes it's accelerating upward, and climbs further in its own estimate. That's why an INS that has to run for long also takes its altitude from something else: a barometer, a radar or GPS.

The second is thrust. Our tilt argument used the $1g$ specific force of a box at rest. In powered flight the accelerometers feel the thrust's specific force instead, and a tilt error mis-resolves all of it, so at $4g$ of specific force a tilt does four times the damage.

The third is that a bias isn't a sensor's only error. There are also scale-factor errors, where the reading is off in proportion to what's being measured. That hardly matters on a table, but an ascent piles up some $9\,\text{km/s}$, and an error of 100 ppm (parts per million) on that is about $1\,\text{m/s}$ of velocity error.

:::example[A tactical-grade IMU on a ten-minute ascent]
A launcher's IMU has an accelerometer bias of $1\,\text{mg}$ and a gyro bias of $1\,°/\text{h}$. Estimate the horizontal position error from each after $t = 600\,\text{s}$ without aiding, using the level-INS formulas, and find the time at which the two are equal.

---

The formulas want SI units, so convert first. The accelerometer bias is a thousandth of $g$, $b = 10^{-3} \times 9.81 = 9.81\times10^{-3}\,\text{m/s}^2$. The gyro bias is one degree per hour, so turn the degree into radians and the hour into seconds: $\varepsilon = 1\,°/\text{h} = \dfrac{\pi/180}{3{,}600} = 4.85\times10^{-6}\,\text{rad/s}$.

An ascent is neither level nor unaccelerated, but I'll treat it as both anyway, for a first estimate. The accelerometer term is

$$\tfrac12\,b\,t^2 = 0.5 \times 9.81\times10^{-3} \times 600^2 = 1{,}770\,\text{m}$$

and the gyro term is

$$\tfrac16\,g\,\varepsilon\,t^3 = \tfrac16 \times 9.81 \times 4.85\times10^{-6} \times 600^3 = 1{,}710\,\text{m}$$

They're almost the same, and that's no accident. The crossover is at $t = 3b/(g\varepsilon) = 3 \times 9.81\times10^{-3} / (9.81 \times 4.85\times10^{-6}) = 619\,\text{s}$, very nearly ten minutes, so at ten minutes the two terms are just about to change places.

Together they come to about 3.5 km. Whether that's acceptable depends on what the navigation is for. It's fine for a sounding rocket, far too much for an orbit insertion that has to be accurate to a few hundred meters, and useless for a landing.
:::

```problem
id: accel-bias-drift
level: 1
params:
  bmg: {range: [0.1, 5], step: 0.1}
  tmin: {range: [2, 15], step: 1}
derived:
  b: bmg * 1e-3 * 9.81
  t: tmin * 60
  dx: 0.5 * b * t^2
prompts:
  - |
    The horizontal accelerometer of an inertial navigator has a bias of ${{bmg}}\,\text{mg}$, and everything else is perfect. How far off is its position estimate after ${{tmin}}$ minutes? Answer in meters, with $g = 9.81\,\text{m/s}^2$.
  - |
    The only error in an INS is an accelerometer bias of ${{bmg}}$ milli-g. What position error, in meters, has built up after ${{tmin}}$ minutes? Take $g = 9.81\,\text{m/s}^2$.
answer: dx
unit: m
solution: |
  Put both numbers in SI units first. A milli-g is a thousandth of $g$, so $b = {{bmg}}\times10^{-3}\times 9.81 = {{b}}\,\text{m/s}^2$, and the time is $t = {{t}}\,\text{s}$. A constant acceleration error, integrated twice, gives

  $$\delta x = \tfrac12 b t^2 = 0.5 \times {{b}} \times {{t}}^2 \approx {{dx:3}}\,\text{m}$$
```

```problem
id: gyro-bias-drift
level: 2
params:
  eph: {choice: [0.01, 0.03, 0.1, 0.3, 1, 3, 10]}
  tmin: {range: [3, 20], step: 1}
derived:
  eps: rad(eph) / 3600
  t: tmin * 60
  tilt: deg(eps * t)
  dx: 9.81 * eps * t^3 / 6
prompt: |
  A level INS has a perfect accelerometer, but its gyro has a bias of ${{eph}}\,°/\text{h}$. What position error, in meters, does the gyro bias cause after ${{tmin}}$ minutes? Use $g = 9.81\,\text{m/s}^2$.
answer: dx
unit: m
hints:
  - Convert the bias to radians per second first.
  - The tilt grows as $\varepsilon t$, so the acceleration error grows as $g\varepsilon t$. Integrate that twice.
solution: |
  Convert the bias to radians per second, $\varepsilon = {{eph}} \times \dfrac{\pi/180}{3{,}600} = {{eps:4}}\,\text{rad/s}$, and the time to seconds, $t = {{t}}\,\text{s}$. By the end the tilt has grown to ${{tilt:3}}$°, and all along it has been mis-resolving gravity. Three integrations in all give

  $$\delta x = \tfrac16\,g\,\varepsilon\,t^3 = \tfrac16 \times 9.81 \times {{eps:4}} \times {{t}}^3 \approx {{dx:3}}\,\text{m}$$
```

```problem
id: crossover-time
level: 2
params:
  bmg: {choice: [0.05, 0.1, 0.3, 1, 3]}
  eph: {choice: [0.01, 0.03, 0.1, 1, 3]}
derived:
  b: bmg * 1e-3 * 9.81
  eps: rad(eph) / 3600
  t: 3 * b / (9.81 * eps)
  tmin: t / 60
require: tmin > 1 && tmin < 300
prompt: |
  An IMU has an accelerometer bias of ${{bmg}}\,\text{mg}$ and a gyro bias of ${{eph}}\,°/\text{h}$. After how many **minutes** does the gyro's contribution to the position error overtake the accelerometer's?
answer: tmin
unit: min
hint: Set $\tfrac16 g\varepsilon t^3 = \tfrac12 b t^2$ and solve for $t$.
solution: |
  The two contributions are equal when the gyro's $t^3$ term catches the accelerometer's $t^2$ term. Divide both sides by $t^2$ and multiply by $6/(g\varepsilon)$:

  $$\tfrac16 g\varepsilon t^3 = \tfrac12 b t^2 \quad\Longrightarrow\quad t = \frac{3b}{g\varepsilon}$$

  In SI units the biases are $b = {{b}}\,\text{m/s}^2$ and $\varepsilon = {{eps:5}}\,\text{rad/s}$, so

  $$t = \frac{3 \times {{b}}}{9.81 \times {{eps:5}}} = {{t:4}}\,\text{s} = {{tmin:3}}\,\text{min}$$

  If that comes out much beyond about 20 minutes, don't take it literally. By then the Schuler effect has bent both curves, and what a long crossover time really tells you is that the accelerometer dominates for the whole flight.
```

```problem
id: grade-for-requirement
level: 3
params:
  D: {choice: [10, 30, 100, 300, 1000]}
  tmin: {range: [5, 15], step: 1}
derived:
  t: tmin * 60
  eps: 6 * D / (9.81 * t^3)
  eph: deg(eps) * 3600
prompt: |
  A vehicle has to navigate through a ${{tmin}}$-minute stretch with no GPS, and the gyro bias's contribution to its horizontal position error must stay under ${{D}}\,\text{m}$. Treating the INS as level and non-accelerating, what is the largest gyro bias it can accept, in °/h? Which grade of IMU does that call for?
answer: eph
unit: °/h
hint: Turn $\delta x = \tfrac16 g\varepsilon t^3$ around to solve for $\varepsilon$, then convert rad/s to °/h.
solution: |
  Turn the growth law around. The gyro term $\tfrac16 g\varepsilon t^3$ must not exceed the allowed error $\delta x$, so with $t = {{t}}\,\text{s}$

  $$\varepsilon \le \frac{6\,\delta x}{g\,t^3} = \frac{6 \times {{D}}}{9.81 \times {{t}}^3} = {{eps:4}}\,\text{rad/s}$$

  To get degrees per hour, multiply by $180/\pi$ for degrees and by 3,600 for hours: ${{eps:4}} \times \dfrac{180}{\pi} \times 3{,}600 \approx {{eph:3}}\,°/\text{h}$.

  Now compare with the grade table and pick the cheapest grade whose gyros are at least this good. A limit above about $1\,°/\text{h}$ can be met by a good tactical unit, since that grade runs from $1$ to $10\,°/\text{h}$. Between about $0.01$ and $1\,°/\text{h}$ no tactical unit is good enough, and it takes navigation grade, around $0.01\,°/\text{h}$. Below about $0.01\,°/\text{h}$ it takes one of the best navigation units or a strategic one. And because the error grows as $t^3$, halving the time without a fix relaxes the gyro requirement eightfold. That's the strongest argument there is for getting outside fixes often.
```

```problem
id: bench-drift
level: 3
cases:
  - {bm: 2.2, em: 0.8, verdict: "So the gyro keeps its promise and the accelerometer doesn't."}
  - {bm: 0.8, em: 2.4, verdict: "So the accelerometer keeps its promise and the gyro doesn't."}
params:
  kb: {range: [0.85, 1.15], step: 0.05}
  ke: {range: [0.85, 1.15], step: 0.05}
  t1: {choice: [4, 5, 6]}
derived:
  t2: 2 * t1
  ts: 60 * t1
  tl: 60 * t2
  acc: 0.5 * bm * kb * 0.00981 * ts^2
  gyr: 9.81 * rad(em * ke) / 3600 * ts^3 / 6
  x1: round(acc + gyr)
  x2: round(4 * acc + 8 * gyr)
  four: 4 * x1
  diff: x2 - four
  G: diff / 4
  A: x1 - G
  eps: 6 * G / (9.81 * ts^3)
  eph: deg(eps) * 3600
  bmg: 2 * A / ts^2 / 0.00981
prompt: |
  You're checking an inertial unit before paying for it. The data sheet promises a gyro bias of at most $1\,°/\text{h}$ and an accelerometer bias of at most $1\,\text{mg}$.

  The unit sits still on a bench that has been leveled with an optical instrument, and it's been told which way is level and how the Earth turns. It navigates on its own from there. After ${{t1}}$ minutes it believes it has moved ${{x1}}\,\text{m}$ along one horizontal axis, and after ${{t2}}$ minutes ${{x2}}\,\text{m}$, in the same direction.

  What is its gyro bias, in °/h? Take both biases as constant and the Earth as flat, with $g = 9.81\,\text{m/s}^2$.
answer: eph
unit: °/h
tolerance: 0.03
hints:
  - Two sensors may be at fault, and you have two readings. How does each one's share change when the time doubles?
  - The accelerometer's share goes up fourfold and the gyro's eightfold.
solution: |
  Neither reading says by itself which sensor is to blame. But the two errors grow at different rates, and the second reading was taken at twice the time of the first. Call the accelerometer's share of the first reading $A$ and the gyro's $G$. Doubling the time multiplies a $t^2$ error by 4 and a $t^3$ error by 8:

  $$A + G = {{x1}}, \qquad 4A + 8G = {{x2}}$$

  Take four times the first from the second, and the accelerometer is gone: $4G = {{x2}} - {{four}} = {{diff}}\,\text{m}$, so $G = {{G}}\,\text{m}$. That's the gyro's $\tfrac16\,g\,\varepsilon\,t^3$ at $t = {{ts}}\,\text{s}$, and

  $$\varepsilon = \frac{6 \times {{G}}}{9.81 \times {{ts}}^3} \approx {{eps:3}}\,\text{rad/s} \approx {{eph:3}}\,°/\text{h}$$

  The rest of the first reading, ${{A}}\,\text{m}$, is the accelerometer's $\tfrac12\,b\,t^2$, which makes $b$ about ${{bmg:2}}\,\text{mg}$. {{verdict}}

  On the real, round Earth the pull back toward the truth takes a few percent off the second reading. The gyro's share comes from subtracting one big number from another, so it's thrown off by more than that, and a real test fits the whole curve, Schuler swing and all.
```

```problem
id: the-better-accelerometer
type: self
level: 2
prompt: |
  The tactical unit in the worked example had biases of $1\,\text{mg}$ and $1\,°/\text{h}$, and after ten minutes on its own it was about $3.5\,\text{km}$ off.

  A colleague writes: "The same maker sells a version with an accelerometer ten times as good. It costs twice as much, but it takes us from 3.5 km down to 350 m, so let's buy it."

  Write the reply. Say, with a number, what the better accelerometer would really give after ten minutes. Work out what it would give after five. Then say when you'd buy it, and what you'd do for the ten-minute flight instead.
rubric:
  - The gyro's 1.7 km stays, so ten minutes ends about 1.9 km off, a little over half the old error
  - After five minutes the error falls from about 660 m to about 260 m, because the gyro hasn't had time to catch up, so the purchase makes more sense for short flights or short gaps
  - For ten minutes it takes a better gyro as well (a better gyro alone leaves the accelerometer's 1.8 km), or fixes from outside such as GPS
solution: |
  Only half of the 3.5 km comes from the accelerometer. After ten minutes its share would drop from $1{,}770$ to $177\,\text{m}$, but the gyro's $1{,}710\,\text{m}$ would still be there, so we'd be about $1.9\,\text{km}$ off and not $350\,\text{m}$.

  It does better on a shorter flight. At five minutes the accelerometer's share is a quarter of what it is at ten, and the gyro's is an eighth. That's $443 + 214 \approx 660\,\text{m}$ with the unit we have and $44 + 214 \approx 260\,\text{m}$ with the new one. If five minutes were our longest stretch alone, I'd think about buying it.

  For ten minutes I wouldn't. A ten times better gyro wouldn't do it alone either, because then the accelerometer's $1.8\,\text{km}$ would be what's left. Both have to improve together, which means a higher grade of unit and a much higher price. I'd put the money into a GPS receiver first. A fix every second keeps the error to meters, and the unit we have only needs to cover the gaps.
```

## Bounding the drift

No IMU, then, is good enough on its own for long. The way out is to pair it with a sensor whose errors don't grow: GPS for position and velocity, a [[star-tracker]] for attitude, a radar altimeter near the ground.

The two kinds of sensor are good and bad at opposite things. The INS is smooth and fast, with a fresh answer hundreds of times a second. It listens to nothing from outside, so it can't be jammed, and it keeps working through the plasma blackout of reentry, when no radio signal gets through. But it drifts. GPS has a few meters of noise on every fix, gives a fix only about once a second, and can lose its satellites altogether. But it doesn't drift: its error an hour from now will be about the size it is now. We met this pairing in [estimation](lesson:estimation-filters), a smooth sensor that drifts and a noisy one that doesn't, and the [[kalman-filter]] is the recipe for blending them.

[[gps-aided-navigation|GPS-aided navigation]] is the predict-and-update cycle of [the Kalman filter lesson](lesson:kalman-filter), with the INS doing the predicting and GPS doing the updating.

Between fixes, the filter predicts. The INS carries position, velocity and attitude forward with the strapdown equations, and the filter carries forward how uncertain those numbers are, as a [[covariance-matrix|covariance matrix]] $P$. Its model for how that uncertainty grows is the set of growth laws we've just derived, so between fixes $P$ swells the way the fan in the drawing opens.

When a fix arrives, the filter updates. The [[innovation]] is the surprise, what the sensor says minus what we expected it to say, and here that's simply GPS minus INS:

$$y = z - H\hat{\mathbf{x}}^-$$

Here $\hat{\mathbf{x}}^-$ is the INS's predicted state, $z$ is the GPS fix, and $H$ picks out the parts of the state that GPS measures. The Kalman gain $K$ decides how much of the surprise to believe, and that much goes into the state as a correction:

$$\hat{\mathbf{x}} = \hat{\mathbf{x}}^- + K\,y$$

After a long wait between fixes $P$ is large, so the gain is large and the filter mostly believes GPS. Right after a fix $P$ is small, and one noisy fix moves the estimate only a little.

Then comes the part that makes the pair worth more than either sensor. The filter's state doesn't stop at position, velocity and attitude. It also carries the accelerometer and gyro biases. A bias gives itself away as a run of innovations that keep pointing the same way, fix after fix, and the filter puts that run down to bias. So it estimates the biases in flight and subtracts them, and when GPS drops out, the INS drifts much more slowly than its raw sensors would.

Go back to the drift figure in the previous section and switch on GPS aiding: whatever the grade of IMU, the error drops to a few meters or less.

What we've described is the loosely coupled form, in which the GPS receiver works out its own fixes and hands them to the filter. A tightly coupled filter is given the receiver's raw [[pseudorange|pseudoranges]] instead, the range to each satellite as the receiver measures it, and that still helps when fewer than four satellites are in view, too few for the receiver to make a fix of its own. Launchers in general, Falcon 9 among them, are described as using GPS-aided inertial navigation, but the details of any particular flight system aren't public.

```problem
id: why-fuse
type: self
level: 2
prompts:
  - |
    A returning first-stage booster loses GPS lock for 40 s during reentry. Explain why a GPS-aided INS still navigates well through the gap, and why it navigates *better* than an INS that never had GPS at all.
  - |
    Explain in a few sentences why a launcher combines an INS with GPS instead of using either one alone, and what the Kalman filter estimates besides position and velocity.
rubric:
  - The INS is smooth, fast and independent of outside signals, but its error grows without bound (as t² and t³)
  - GPS is noisy and can drop out, but its error does not grow; the Kalman filter blends the two according to their uncertainties
  - The filter also estimates the sensor biases, so after a period of GPS the INS drifts much more slowly during an outage
  - Over a short outage the error grows from a small starting value, for example $\tfrac12\,b_{\text{residual}}\,t^2$
solution: |
  The INS never stops integrating, so navigation carries on straight through a GPS outage. What matters is where its error starts from. For the GPS-aided INS it starts from a few meters, the accuracy of the last fixes, and not from the alignment on the launch pad, and it only grows from there for as long as the gap lasts. Better still, all the while GPS was available the Kalman filter was using the stream of innovations to estimate the accelerometer and gyro biases, and it has been subtracting them ever since. So the *residual* biases, the ones that drive the $t^2$ and $t^3$ growth during the gap, are much smaller than the raw ones. Neither sensor manages this alone. GPS by itself has nothing to say during the gap, and an INS that never had GPS has been drifting since liftoff.
```

```problem
id: first-fix-after-the-gap
level: 3
cases:
  - {z: 1.5, ok: 1}
  - {z: 2.2, ok: 1}
  - {z: 2.6, ok: 1}
  - {z: 3.8, ok: 0}
  - {z: 4.6, ok: 0}
params:
  T: {range: [50, 70], step: 5}
  bm: {range: [0.4, 1], step: 0.1}
  s0: {choice: [2, 3]}
  sr: {choice: [4, 5]}
derived:
  b: bm * 0.00981
  sd: 0.5 * b * T^2
  P: s0^2 + sd^2
  R: sr^2
  S: P + R
  rs: sqrt(S)
  gate: 3 * rs
  y: round(z * rs)
  K: P / S
  full: K * y
  move: ok * full
require: [abs(y - gate) > 1.5]
prompt: |
  A booster on its way down has just had its first GPS fix in ${{T}}$ seconds. The fix puts it ${{y}}\,\text{m}$ north of where the INS says it is.

  When the signal went, the filter knew the position to ${{s0}}\,\text{m}$ and the velocity as good as perfectly. It had been taking the accelerometer's bias out, but the part that's left is uncertain by ${{bm}}\,\text{mg}$. The new fix is good to ${{sr}}\,\text{m}$. All of these are standard deviations along the north axis, they're independent, and nothing else matters over so short a gap. Take $g = 9.81\,\text{m/s}^2$.

  The software throws a fix out, and changes nothing, if it misses the filter's prediction by more than three times the standard deviation expected for such a miss. How many meters north does the filter move its position? (Answer 0 if it throws the fix out.)
answer: move
unit: m
abs: 0.5
hints:
  - Before you can weigh the fix against the INS, you need to know how far the INS may have drifted.
  - "[The Kalman filter lesson](lesson:kalman-filter) has both parts of this. The difference between fix and prediction has a variance of $P + R$, and the gain is $P/(P + R)$."
solution: |
  The filter has two opinions about where the booster is, and it has to know how good each one is. The fix is good to ${{sr}}\,\text{m}$. The INS was good to ${{s0}}\,\text{m}$ at the start of the gap, and since then an unknown bias of about ${{bm}}\,\text{mg}$ has been integrated twice:

  $$\tfrac12\,b\,t^2 = 0.5 \times {{b}} \times {{T}}^2 \approx {{sd:3}}\,\text{m}$$

  Independent errors add as variances, so the prediction has $P = {{s0}}^2 + {{sd:3}}^2 \approx {{P:3}}\,\text{m}^2$. The fix has $R = {{sr}}^2 = {{R}}\,\text{m}^2$.

  Should the fix be believed at all? [The difference between the two](lesson:kalman-filter) has a variance of $P + R \approx {{S:3}}\,\text{m}^2$, a standard deviation of ${{rs:3}}\,\text{m}$, so anything up to ${{gate:3}}\,\text{m}$ passes. This one is ${{y}}\,\text{m}$. If that's over the limit the fix goes out and the answer is 0.

  If it passes, the filter moves by the gain times the difference:

  $$K = \frac{P}{P + R} \approx {{K:3}}, \qquad K\,y \approx {{K:3}} \times {{y}} \approx {{full:3}}\,\text{m}$$

  So here the position moves by ${{move:3}}\,\text{m}$. Judge the fix by its own ${{sr}}\,\text{m}$ alone and you'd throw out good ones, just when the INS needs them most.
```

## Initial alignment

All of this assumed the INS started out knowing which way it was pointing. On the launch pad it finds that out for itself, with the same accelerometers and gyros, each measuring something the Earth provides, and the process is called [[initial-alignment|initial alignment]].

Finding down is called leveling, and it's the accelerometers' job. On the pad the box isn't accelerating, so the only specific force is the $1g$ that holds it up, the reaction to gravity, and that points straight up. Tip the box by a small angle $\theta$ and a horizontal accelerometer picks up a piece of it, $g\theta$. So leveling adjusts the box's idea of its own attitude until the horizontal accelerometers read zero, and declares that level.

:::think
Leveling declares the box level when the horizontal accelerometer reads zero. Now give that accelerometer a bias $b$. At what tilt does it read zero, and so how well can leveling ever do?

---

Tilted by $\theta$, the accelerometer reads the true horizontal component plus its bias, $g\theta + b$. That's zero at $\theta = -b/g$, so leveling can never do better than a tilt of about $b/g$. It stops there, satisfied, with no way of noticing, because from inside, a tilt of $b/g$ and a bias of $b$ look exactly alike.
:::

Finding north is called gyrocompassing, and it's the gyros' job. The Earth turns at $\omega_E = 15.04\,°/\text{h}$, and the box, sitting on the pad, turns with it. At latitude $\phi$ the part of that rotation lying in the horizontal plane is $\omega_E\cos\phi$, and it points north. A gyro whose axis is meant to point east, but is turned an angle $\psi$ away from east, picks up a piece of that, $\omega_E\cos\phi\,\sin\psi \approx \omega_E\cos\phi\,\psi$. The alignment declares east to be wherever that reading vanishes, and north is then a right angle away.

:::think
Now give that gyro a bias $\varepsilon$. How far off is the heading that the alignment settles on? Its size is enough.

```formula
lhs: \lvert\psi\rvert
answer: eps / (wE * cos(phi))
vars: [eps, wE, phi]
symbols: {eps: \varepsilon, wE: \omega_E, phi: \phi}
catch:
  - answer: eps / wE
    say: That's right on the equator. How much of the Earth's rotation lies flat at your latitude?
  - answer: eps / (wE * sin(phi))
    say: That uses the part of the Earth's rotation that points straight up. The gyro's axis is horizontal.
  - answer: eps * wE * cos(phi)
    say: Check the units. An angle should be a rate over a rate.
```

---

The bias trips it up in exactly the way an accelerometer bias tripped up leveling. The reading becomes $\omega_E\cos\phi\,\psi + \varepsilon$, which vanishes at $\psi = -\varepsilon/(\omega_E\cos\phi)$, so the alignment settles on a heading that's off by

$$\psi \approx \frac{\varepsilon}{\omega_E\cos\phi}$$

because the gyro can't tell its own bias from a piece of the Earth's rotation.
:::

Both alignments, then, are limited by the same biases that will make the INS drift later on.

Put in numbers for Cape Canaveral, at latitude $28.5^\circ$. There $\omega_E\cos\phi = 15.04 \times \cos 28.5^\circ = 13.2\,°/\text{h}$, so a navigation-grade gyro of $0.01\,°/\text{h}$ finds north to about $0.01/13.2 = 7.6\times10^{-4}$ rad, which is $0.04^\circ$. A 50 µg accelerometer finds level to $5\times10^{-5}$ rad, about $0.003^\circ$. And notice the $\cos\phi$. Toward the poles the horizontal part of the Earth's rotation shrinks, and gyrocompassing gets steadily worse.

:::aside[Apollo's star sightings]
Apollo's main navigation system wasn't strapdown. Its gyros and accelerometers sat on a gimbaled inertial platform, held steady in space while the spacecraft turned around it, and that platform drifted all the same. The drift was corrected by hand: an astronaut sighted stars through a sextant and a telescope, and the computer used the sightings to realign the platform. Position and velocity came mainly from radio tracking by stations on the ground, uplinked to the onboard computer, with the crew's own star-horizon sightings as an independent backup.
:::

```problem
id: gyrocompass-limit
level: 2
params:
  eph: {choice: [0.003, 0.01, 0.03, 0.1]}
  lat: {choice: [28.5, 34.6, 45.9, 5.2]}
derived:
  horiz: 15.04 * cosd(lat)
  psi: eph / horiz
  psideg: deg(psi)
prompt: |
  An INS gyrocompasses on a launch pad at latitude $\phi = {{lat}}^\circ$. Its gyro bias is $\varepsilon = {{eph}}\,°/\text{h}$, and the Earth turns at $\omega_E = 15.04\,°/\text{h}$. What is the best heading accuracy it can achieve, in degrees?
answer: psideg
unit: °
hints:
  - The heading error is $\psi \approx \varepsilon/(\omega_E\cos\phi)$.
  - |
    Both rates can stay in °/h, because their ratio is a pure number, and that number is the angle in radians.
solution: |
  Only the horizontal part of the Earth's rotation helps the gyro find north, and at this latitude it's $\omega_E\cos\phi = 15.04 \times \cos {{lat}}^\circ = {{horiz:4}}\,°/\text{h}$. The heading error is the ratio of the gyro bias to that:

  $$\psi \approx \frac{\varepsilon}{\omega_E\cos\phi} = \frac{ {{eph}} }{15.04 \times \cos {{lat}}^\circ} = {{psi:3}}\,\text{rad} \approx {{psideg:3}}^\circ$$

  A gyro that can't tell its own bias from that fraction of the Earth's rotation can't find north any better than that. Near the poles $\cos\phi \to 0$, and gyrocompassing fails altogether.
```

```problem
id: leveled-then-launched
level: 3
params:
  bm: {range: [0.5, 2], step: 0.1}
  n: {choice: [1.4, 1.5, 1.6, 2.4, 2.6, 3, 3.5]}
  T: {range: [50, 90], step: 5}
derived:
  b: bm * 0.00981
  nm: n - 1
  da: b * nm
  x1: 0.5 * da * T^2
  x2: 0.5 * b * T^2
  gain: x1 - x2
prompt: |
  An INS levels itself on the pad, using a horizontal accelerometer with a bias $b$. So it starts the flight with the bias, and also with the small tilt that leveling settles on. The rocket then climbs straight up. Everything else about the INS is perfect. Let's see what its horizontal axis makes of the climb.
steps:
  - ask: |
      In the climb the specific force along the rocket is $f$, where on the pad it was $g$. What horizontal acceleration does the computer believe in, when there really is none?
    lhs: \delta a
    answer: b * (1 - f / g)
    vars: {b: [1, 3], f: [12, 30], g: [8, 10]}
    catch:
      - {answer: b, say: "That's the bias. The box is tipped as well, and the climb pushes on it."}
      - {answer: b * f / g, say: "That's the size of the tilt's share. What about the bias, and which way does each one go?"}
      - {answer: b * (1 + f / g), say: "On the pad this should come to zero, because that's how leveling chose the tilt."}
      - {answer: b * (f / g - 1), say: "That's the right size. For the sign, think of the engine stopping, so that the tilt does nothing. What does the accelerometer read then?"}
    hints:
      - What tilt did leveling settle on, with its sign?
      - A tilted accelerometer picks up a piece of whatever specific force there is. On the pad that was $g$.
    solution: |
      Leveling stops at the tilt that makes the reading zero, $g\theta + b = 0$, so $\theta = -b/g$. In the climb the same tilt picks up a piece of $f$ instead of $g$, and the bias is still there:

      $$\delta a = f\theta + b = b\left(1 - \frac{f}{g}\right)$$

      On the pad, where $f = g$, the two cancel and the INS sees nothing wrong. They stop canceling at liftoff.
  - ask: |
      The bias is ${{bm}}\,\text{mg}$. A sounding rocket climbs straight up for ${{T}}$ seconds with a steady specific force of ${{n}}\,g$. How far off is the horizontal position by then? Give the size, with $g = 9.81\,\text{m/s}^2$.
    answer: x1
    unit: m
    solution: |
      With $f/g = {{n}}$ the size of the acceleration error is ${{nm:3}}\,b$. The bias is ${{bm}} \times 10^{-3} \times 9.81 = {{b}}\,\text{m/s}^2$, so the error is ${{nm:3}} \times {{b}} \approx {{da}}\,\text{m/s}^2$. It's steady, so integrating twice gives

      $$\tfrac12 \times {{da}} \times {{T}}^2 \approx {{x1:3}}\,\text{m}$$
  - ask: |
      Somebody offers to set the level with an optical instrument, which is as good as perfect. The accelerometer keeps its bias. How many meters would that take off the position error at the end of the climb? Make it negative if the error would get bigger.
    answer: gain
    unit: m
    tolerance: 0.05
    hints:
      - With no tilt, what's left?
    solution: |
      With a perfect level only the bias is left, and it gives $\tfrac12 \times {{b}} \times {{T}}^2 \approx {{x2:3}}\,\text{m}$. So the instrument takes off

      $$ {{x1:3}} - {{x2:3}} \approx {{gain:3}}\,\text{m}$$

      If that's negative, leave the instrument in its box. The two errors have opposite signs, so the tilt pays back part of the bias, or more than all of it, and the balance tips at a specific force of $2g$. Below that the INS does better with the tilt it found for itself.
```

```problem
id: a-pad-in-the-north
level: 3
cases:
  - {where: "Andøya in Norway", lat: 69}
  - {where: "Kodiak in Alaska", lat: 57}
  - {where: "SaxaVord in Shetland", lat: 61}
params:
  psi0: {range: [0.05, 0.12], step: 0.01}
  v: {range: [7500, 7800], step: 50}
  lim: {choice: [12, 16, 20, 25]}
derived:
  c0: cosd(28.5)
  c1: cosd(lat)
  k: c0 / c1
  psi: psi0 * k
  side: v * rad(psi)
  over: max(0, side - lim)
require: abs(side - lim) > 1.5
prompt: |
  A small launcher has flown several times from Cape Canaveral, at latitude $28.5^\circ$. Its INS finds north for itself on the pad, and there it has been getting the heading right to ${{psi0:.2f}}^\circ$. That's as good as its gyros allow.

  The next flight goes from {{where}}, at latitude ${{lat}}^\circ$, with the same INS and no GPS to correct it on the way. At cutoff the stage will be doing ${{v}}\,\text{m/s}$, and the customer accepts up to ${{lim}}\,\text{m/s}$ of that going sideways, out of the planned plane.

  If the heading error is the only error, how many meters per second over the customer's limit could it be? (Answer 0 if it's within the limit.)
answer: over
unit: m/s
abs: 0.5
hints:
  - The gyros haven't changed. What has?
  - What the heading depends on is how much of the Earth's rotation lies in the horizontal plane.
solution: |
  The heading error is $\varepsilon/(\omega_E\cos\phi)$. Nobody has told us the gyro bias, but it's the same at both pads, and so is the Earth's rotation. Only the $\cos\phi$ changes, so the error grows by

  $$\frac{\cos 28.5^\circ}{\cos {{lat}}^\circ} \approx {{k}}$$

  and the heading in the north is only good to ${{psi0:.2f}}^\circ \times {{k}} \approx {{psi:3}}^\circ$.

  A launcher that starts with its idea of north turned by that angle flies the whole ascent turned by it, so that fraction of its speed goes sideways:

  $$ {{v}} \times \sin {{psi:3}}^\circ \approx {{side:3}}\,\text{m/s}$$

  Against a limit of ${{lim}}\,\text{m/s}$ that's ${{over:3}}\,\text{m/s}$ too much. Where the answer isn't zero the launcher needs a GPS receiver, or somebody to give it its heading on the pad by optical means.
```

:::recap
- Accelerometers measure **specific force**, $\mathbf{f} = \mathbf{a} - \mathbf{g}$: zero in free fall, $1g$ upward on the pad. The INS adds gravity back from a model.
- Strapdown navigation integrates the gyros for attitude, rotates the specific force into a fixed frame, adds gravity, and integrates twice.
- Error growth: an accelerometer bias gives $\tfrac12 b t^2$, an initial tilt $\tfrac12 g\theta_0 t^2$, and a gyro bias $\tfrac16 g\varepsilon t^3$. Given time, the gyro term dominates.
- IMU grades span orders of magnitude: after ten minutes alone, a navigation-grade unit is about 100 m off and a consumer-grade one about 100 km.
- A Kalman filter fusing GPS (and star trackers) holds the drift to a few meters and estimates the biases in flight. Alignment on the pad is limited by the same biases, to a tilt of about $b/g$ and a heading error of about $\varepsilon/(\omega_E\cos\phi)$.
:::
