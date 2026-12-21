---
id: inertial-navigation
title: Inertial Navigation
summary: How a vehicle keeps track of where it is by integrating its gyros and accelerometers, with nothing from outside, and why the error in that estimate always grows.
minutes: 38
prereqs:
  - angular-velocity-kinematics
  - kalman-filter
exercises:
  - angular-velocity-kinematics
  - kalman-filter
  - sensors
objectives:
  - Write the strapdown navigation equations and say what an accelerometer actually measures
  - Predict position error growth from accelerometer bias, gyro bias and initial tilt
  - Compare IMU grades by the errors they produce
  - Explain how GPS and star-tracker updates bound inertial drift, and what limits initial alignment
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

Written in an inertial frame, those three steps are the strapdown navigation equations:

$$
\begin{aligned}
\dot q &= \tfrac12\,q\otimes[\,0,\ \boldsymbol\omega_b\,] && \text{attitude, from the gyros} \\
\dot{\mathbf{v}} &= \mathbf{C}(q)\,\mathbf{f}_b + \mathbf{g}(\mathbf{r}) && \text{velocity: rotate specific force, add gravity} \\
\dot{\mathbf{r}} &= \mathbf{v} && \text{position}
\end{aligned}
$$

Here $\mathbf{C}(q)$ is the rotation matrix built from the attitude quaternion $q$, the one that takes a vector from body axes into the inertial frame (the $R$ of [the attitude lessons](lesson:rotations-3d); $R$ is the Earth's radius in this lesson), and $\mathbf{g}(\mathbf{r})$ is the gravity model, evaluated at the computed position. The first line needs nothing but the gyros. The second needs the first, to rotate the reading, and the third, to know where to evaluate gravity. A real INS goes through all three, hundreds of times a second. If it navigates in a frame fixed to the rotating Earth, as many do, Coriolis and centrifugal terms join the second line, but the structure is the same.

Now read the chain backward, from the position to the sensors, and you can see where the trouble is going to come from. Position is the integral of velocity, and velocity is the integral of acceleration, so an accelerometer error passes through two integrators on its way to the position. But the acceleration also depends on the attitude, which is itself the integral of the gyro rates, so a gyro error passes through three. Every integrator takes a steady error and hands on one that grows. The drawing lays out the chain and writes under each signal what a constant error in each sensor has turned into by then, and the next section derives those expressions.

::figure[The strapdown chain. The gyros are integrated once for attitude, the accelerometer reading is rotated into a fixed frame and gravity is added, and the result is integrated twice. In color, under each signal: what a constant gyro bias and a constant accelerometer bias have grown into by that stage.]{src="figures/inertial-navigation-chain.svg" alt="A block diagram. Gyro rates pass through an integrator to give attitude. The attitude rotates the accelerometer reading into a fixed frame, a gravity model is added at a summing junction to give acceleration, and two integrators in a row give velocity and then position. Beneath each signal, in color, the error from a gyro bias epsilon and an accelerometer bias b: epsilon, then a tilt epsilon t, then b plus g epsilon t, then b t plus one half g epsilon t squared, then one half b t squared plus one sixth g epsilon t cubed."}

## How the errors grow

Let's take the simplest case there is: one horizontal axis of an INS sitting level and still (or cruising steadily, which looks the same to it), and a sensor whose error is a constant offset, a [[sensor-bias]], with everything else perfect.

Start with the accelerometer. Say it reads $b$ too high, all the time. The computer adds its gravity model, which is right, so the acceleration it works out is wrong by exactly $b$. It integrates that once for velocity and again for position, starting from a correct state, and the errors it piles up are

$$\delta v = b\,t, \qquad \delta x = \tfrac12\,b\,t^2.$$

That's just the distance covered from rest under a constant acceleration $b$, which is what the computer believes is happening on top of the vehicle's true motion. It doesn't sound like much until you put in numbers. A bias of 1 milli-g, a thousandth of $g$, is $b \approx 0.0098\,\text{m/s}^2$, and after ten minutes it has put the position off by $\tfrac12 \times 0.0098 \times 600^2 \approx 1{,}800\,\text{m}$, or 1.8 km.

Next, a mistake made before we even start. Suppose the INS believes it's level but is really tilted by a small angle $\theta_0$. Its accelerometers feel the $1g$ specific force that holds the box up, and because the box is tipped, a little of it, $g\sin\theta_0 \approx g\theta_0$, falls along the axis the computer takes to be horizontal. The computer has no way of knowing the axis is tipped, so it takes that reading for a horizontal acceleration. A tilt acts exactly like an accelerometer bias of size $g\theta_0$, and the same two integrations give

$$\delta x = \tfrac12\,g\,\theta_0\,t^2.$$

A tilt of a milliradian, which is less than a tenth of a degree, does as much harm as a milli-g of bias.

:::think
Now make the accelerometer perfect and give the gyro a bias $\varepsilon$, in radians per second. The INS gets its attitude by integrating the gyro. How does the tilt error grow with time, and what position error does it lead to?

---

The attitude is the integral of the gyro reading, so a constant error in the reading becomes a tilt error that grows steadily, $\theta(t) = \varepsilon t$. And we've just seen what a tilt does: it acts as an acceleration error of $g\theta$. So the acceleration error isn't constant anymore. It grows in proportion to time, $g\varepsilon t$.

Integrate that once for velocity and the $t$ becomes $t^2/2$. Integrate again for position and $t^2/2$ becomes $t^3/6$:

$$\delta v = \tfrac12\,g\,\varepsilon\,t^2, \qquad \delta x = \tfrac16\,g\,\varepsilon\,t^3.$$

One integration to get the attitude and two more to get the position, three in all, and so the error grows as $t^3$.
:::

The powers of $t$ simply count the integrators an error passes through on its way to the position: two for an accelerometer error, three for a gyro error. The numbers in front come from the same place. Integrating a constant twice from zero leaves $\tfrac12 t^2$, and three times leaves $\tfrac16 t^3$, where $6 = 3!$. And the units come out right, since $g$ in m/s², times $\varepsilon$ in 1/s, times $t^3$ in s³, is meters.

A cube grows very differently from a square. Early on the gyro's term is small, but every time you double the time it goes up eightfold where the accelerometer's goes up fourfold, so sooner or later it wins. The drawing shows the two side by side for one tactical-grade unit, as a fan of uncertainty around the true track, seen from above. The accelerometer's $t^2$ fan opens first. The gyro's $t^3$ adds almost nothing for the first few minutes, and by ten it has caught up.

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
prompt: |
  A level INS starts with a perfect state, but its gyro has a constant bias `eps` (rad/s). Write its position error as a function of the time `t` and gravity `g`.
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

The first is that the Earth is round. The INS works out which way is down from where it thinks it is, so a wrong position means a wrong idea of down. Say it believes it's $\delta x$ north of where it really is. Over a distance $\delta x$ on a sphere of radius $R$ the vertical turns through an angle $\delta x/R$, so the computer's level is tipped by that much, and a tilt, we found, acts as an acceleration error of $g$ times the angle. Follow the geometry through and that acceleration points back toward the truth, so the position error drives an acceleration that pulls it back:

$$\delta\ddot x = -\frac{g}{R}\,\delta x$$

That's the equation of a pendulum, one as long as the Earth's radius, and its period, $2\pi\sqrt{R/g}$, comes to 84 minutes. It's called the **Schuler period**, and the growth laws hold only for times much shorter than that. Over longer times the feedback bends the curves over. The error from an accelerometer bias or an initial tilt swings back and forth instead of growing, and a gyro bias leaves a swing riding on an error that still grows, though only in proportion to time.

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

## Initial alignment

All of this assumed the INS started out knowing which way it was pointing. On the launch pad it finds that out for itself, with the same accelerometers and gyros, each measuring something the Earth provides, and the process is called [[initial-alignment|initial alignment]].

Finding down is called leveling, and it's the accelerometers' job. On the pad the box isn't accelerating, so the only specific force is the $1g$ that holds it up, the reaction to gravity, and that points straight up. Tip the box by a small angle $\theta$ and a horizontal accelerometer picks up a piece of it, $g\theta$. So leveling adjusts the box's idea of its own attitude until the horizontal accelerometers read zero, and declares that level.

:::think
Leveling declares the box level when the horizontal accelerometer reads zero. Now give that accelerometer a bias $b$. At what tilt does it read zero, and so how well can leveling ever do?

---

Tilted by $\theta$, the accelerometer reads the true horizontal component plus its bias, $g\theta + b$. That's zero at $\theta = -b/g$, so leveling can never do better than a tilt of about $b/g$. It stops there, satisfied, with no way of noticing, because from inside, a tilt of $b/g$ and a bias of $b$ look exactly alike.
:::

Finding north is called gyrocompassing, and it's the gyros' job. The Earth turns at $\omega_E = 15.04\,°/\text{h}$, and the box, sitting on the pad, turns with it. At latitude $\phi$ the part of that rotation lying in the horizontal plane is $\omega_E\cos\phi$, and it points north. A gyro whose axis is meant to point east, but is turned an angle $\psi$ away from east, picks up a piece of that, $\omega_E\cos\phi\,\sin\psi \approx \omega_E\cos\phi\,\psi$. The alignment declares east to be wherever that reading vanishes, and north is then a right angle away.

A gyro bias trips it up in exactly the way an accelerometer bias tripped up leveling. The reading becomes $\omega_E\cos\phi\,\psi + \varepsilon$, which vanishes at $\psi = -\varepsilon/(\omega_E\cos\phi)$, so the alignment settles on a heading that's off by

$$\psi \approx \frac{\varepsilon}{\omega_E\cos\phi}$$

because the gyro can't tell its own bias from a piece of the Earth's rotation. Both alignments, then, are limited by the same biases that will make the INS drift later on.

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
  An INS gyrocompasses on a launch pad at latitude $\phi = {{lat}}^\circ$. Its gyro bias is $\varepsilon = {{eph}}\,°/\text{h}$. Using $\psi \approx \varepsilon/(\omega_E\cos\phi)$ with $\omega_E = 15.04\,°/\text{h}$, what is the best heading accuracy it can achieve, in degrees?
answer: psideg
unit: °
hint: |
  Both rates can stay in °/h, because their ratio is a pure number, and that number is the angle in radians.
solution: |
  Only the horizontal part of the Earth's rotation helps the gyro find north, and at this latitude it's $\omega_E\cos\phi = 15.04 \times \cos {{lat}}^\circ = {{horiz:4}}\,°/\text{h}$. The heading error is the ratio of the gyro bias to that:

  $$\psi \approx \frac{\varepsilon}{\omega_E\cos\phi} = \frac{ {{eph}} }{15.04 \times \cos {{lat}}^\circ} = {{psi:3}}\,\text{rad} \approx {{psideg:3}}^\circ$$

  A gyro that can't tell its own bias from that fraction of the Earth's rotation can't find north any better than that. Near the poles $\cos\phi \to 0$, and gyrocompassing fails altogether.
```

:::recap
- Accelerometers measure **specific force**, $\mathbf{f} = \mathbf{a} - \mathbf{g}$: zero in free fall, $1g$ upward on the pad. The INS adds gravity back from a model.
- Strapdown navigation integrates the gyros for attitude, rotates the specific force into a fixed frame, adds gravity, and integrates twice.
- Error growth: an accelerometer bias gives $\tfrac12 b t^2$, an initial tilt $\tfrac12 g\theta_0 t^2$, and a gyro bias $\tfrac16 g\varepsilon t^3$. Given time, the gyro term dominates.
- IMU grades span orders of magnitude: after ten minutes alone, a navigation-grade unit is about 100 m off and a consumer-grade one about 100 km.
- A Kalman filter fusing GPS (and star trackers) holds the drift to a few meters and estimates the biases in flight. Alignment on the pad is limited by the same biases, to a tilt of about $b/g$ and a heading error of about $\varepsilon/(\omega_E\cos\phi)$.
:::
