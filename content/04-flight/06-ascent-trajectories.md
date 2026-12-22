---
id: ascent-trajectories
title: Ascent Trajectories and the Gravity Turn
summary: Why a rocket leans over soon after liftoff, the equations of motion for the ascent, and the gravity turn, in which gravity does the steering.
minutes: 40
prereqs:
  - max-q
  - delta-v-budgets
  - numerical-integration
exercises:
  - delta-v-budgets
  - newtons-laws
objectives:
  - Write the planar equations of motion for a point-mass rocket (speed and flight-path angle)
  - Explain how a small pitch-over grows into a full gravity turn at zero angle of attack
  - Explain the trade between gravity loss and drag loss in shaping the ascent
  - Describe a typical ascent timeline with numbers
terms:
  - gravity-turn
  - pitch-over
  - flight-path-angle
  - pitch-program
  - downrange-distance
notes: "v' = (F - D)/m - g sin γ; v γ' = -(g - v²/r) cos γ, with the horizon-rotation term explained. Small kick grows like (t/t0)^(g/a) in the early flat-Earth gravity turn. Widget gravity-turn-ascent: Falcon-9-like two-stage point mass, stage 1 pure gravity turn, stage 2 simple closed-loop leveling (labeled as a stand-in for real guidance). Timeline numbers approximate. The ascent lab follows."
---

Watch a Falcon 9 launch and for the first ten seconds it does what you'd expect, which is climb straight up. Then it starts to lean over. It leans slowly, and a minute into the flight it's still mostly vertical, but by the time the first stage shuts down, two and a half minutes after liftoff, it's traveling at about $2$ to $2.5\,\text{km/s}$ on a path inclined only 30 to 40 degrees above the horizontal. The second stage then spends six more minutes moving almost entirely sideways.

If you think of space as a place that's up, this is a strange way to get there. But altitude is the smaller part of the problem. We saw in [the atmosphere lesson](lesson:atmosphere) that reaching 100 km costs only about 3% of the energy of reaching orbit. The rest is speed, $7.7\,\text{km/s}$ of it, and all of it has to point parallel to the ground. So a launch vehicle has to turn a vertical climb into fast horizontal flight, and it has to do that cheaply. Let's write down the equations that govern the turn. They'll hand us a way of flying it in which the rocket hardly has to steer at all.

## The equations of ascent

I'm going to make the rocket as simple as I can. It's a point mass, it moves in a plane that passes through the center of the Earth, and the Earth is a sphere that isn't rotating. Then three numbers say how high the rocket is and what it's doing: its distance from the center of the Earth, $r = R + h$, its speed $v$, and the direction it's moving in.

For the direction we use the [[flight-path-angle]], $\gamma$, which is the angle of the velocity above the local horizontal. So $\gamma = 90^\circ$ is straight up and $\gamma = 0$ is level flight. (This is the same Greek letter that stands for the heat-capacity ratio of a gas, which is unlucky, but you can always tell from the context which one is meant. In this lesson it's an angle.)

Now the forces. I'll assume the thrust points along the velocity, which is to say the rocket flies at zero angle of attack, nose first into the oncoming air. We'll see later in the lesson why that's the case to care about. Then three forces act on the rocket: the thrust $F$ pushing it forward along its path, the drag $D$ pulling it back along its path, and the weight $mg$ pulling it toward the center of the Earth.

Thrust and drag already lie along the path. Gravity doesn't, so let's split it into a part along the velocity and a part across it. The part along the path is $g\sin\gamma$, and it points backward. You can check that on the two cases we know. Going straight up, $\sin 90^\circ = 1$ and all of gravity is pulling against the motion. In level flight, $\sin 0 = 0$ and none of it is.

So Newton's second law along the path is $m\dot v = F - D - mg\sin\gamma$, and dividing by the mass,

$$\dot v = \frac{F - D}{m} - g\sin\gamma$$

Said in words, the rocket gains speed at the rate the thrust gives it, less what drag takes away, less the part of gravity that points against the motion. That last term is what the [[gravity-loss]] of [the Δv-budget lesson](lesson:delta-v-budgets) is made of. It's at its largest when the rocket climbs vertically, and it's zero when the rocket flies level.

## Turning the path

That leaves the other part of gravity, the one across the path. Its size is $g\cos\gamma$, and since thrust and drag both lie along the velocity, there's nothing to oppose it. It pushes the rocket sideways, toward the ground, and that bends the path downward.

How fast does it bend? We've had the answer since circular motion, and we only need to read it backward. A body going around a circle at speed $v$, with its velocity turning at the rate $\omega$ radians per second, needs a sideways acceleration of $v\omega$ (that's the [[centripetal-acceleration]], $v^2/r$, with $v = \omega r$). Turn that around: give a body a sideways acceleration $a_\perp$ and its velocity turns at the rate $a_\perp/v$. Notice the speed in the denominator. A fast body is hard to turn. On a path at $45^\circ$, gravity's sideways part is $9.81 \times 0.707 = 6.9\,\text{m/s}^2$, and at $200\,\text{m/s}$ that turns the velocity by $6.9/200 = 0.035\,\text{rad/s}$, about $2^\circ$ every second. At $2{,}000\,\text{m/s}$ the same pull manages a fifth of a degree per second.

So in a fixed frame, the velocity's direction turns downward at $g\cos\gamma/v$. That isn't quite the rate of change of $\gamma$, though, and the reason is easy to miss. We measure $\gamma$ from the *local horizontal*, and the local horizontal isn't a fixed direction. It turns as the rocket moves around the curve of the Earth.

:::think
Call the direction of the velocity in a fixed (inertial) frame $\theta$. Gravity is the only force across the path, so $\dot\theta = -g\cos\gamma/v$. But $\gamma$ is measured from the local horizontal, and the Earth is round. In a short time $dt$ the rocket moves $v\cos\gamma\,dt$ horizontally, which carries it through an angle $v\cos\gamma\,dt/r$ around the center of the Earth, and the local horizontal rotates through that same angle. Does that rotation make $\gamma$ larger or smaller than $\theta$ alone would suggest? Write $\dot\gamma$.

---

Take the simplest case, with gravity switched off: a rocket flying in a perfectly straight line that starts out tangent to the Earth. As it moves forward the ground curves away beneath it, so the horizontal *tips down* ahead of it, and the straight path, which hasn't turned at all, is now rising relative to the horizontal. So the rotation of the horizon increases $\gamma$, and we add its rate to gravity's:

$$\dot\gamma = \dot\theta + \frac{v\cos\gamma}{r} = -\frac{g\cos\gamma}{v} + \frac{v\cos\gamma}{r}$$

Both terms carry a $\cos\gamma$. Multiply through by $v$ and they collect into one bracket:

$$v\,\dot\gamma = -\left(g - \frac{v^2}{r}\right)\cos\gamma$$
:::

The figure draws that straight-line case. A rocket leaves A flying level, and by the time it reaches B it's climbing, because the local horizontal at B is tilted relative to the one at A. The angle it has gained is the angle the radius has turned through, which is the distance traveled around the Earth divided by $r$.

::figure[A straight path that starts level at A is climbing by the time it reaches B, because the Earth curves away beneath it and the local horizontal turns. The angle gained equals the angle between the two radii.]{src="figures/ascent-trajectories-horizon.svg" alt="A rocket flying level at point A follows a straight line. Because the Earth curves away beneath it, the local horizontal at a later point B is tilted relative to the one at A, and the straight path now climbs at an angle gamma above it. That angle equals the angle the radius has turned through, the distance traveled along the ground divided by the radius."}

So now we have $\dot v$ and $\dot\gamma$, the speed and the angle, and those are the two with physics in them. To fly a whole ascent we need three more rates, and these are bookkeeping.

The height grows at the vertical part of the velocity, $v\sin\gamma$. The distance covered along the ground grows at the horizontal part, $v\cos\gamma$, but scaled down by $R/r$. That factor is there because the rocket is flying on a bigger circle than the ground is: a horizontal kilometer flown at radius $r$ sweeps a smaller angle around the Earth's center than a kilometer at the surface would, and so it passes over a shorter stretch of ground. And the mass falls as the propellant is burned. In [the specific-impulse lesson](lesson:specific-impulse) we defined $I_{sp} = F/(\dot m\,g_0)$, so an engine with thrust $F$ uses propellant at the rate $\dot m = F/(I_{sp}\,g_0)$, and the rocket's mass goes down at that rate.

:::key[Planar ascent equations]
$$
\begin{aligned}
\dot v &= \frac{F - D}{m} - g\sin\gamma \\[8pt]
v\,\dot\gamma &= -\left(g - \frac{v^2}{r}\right)\cos\gamma \\[8pt]
\dot h &= v\sin\gamma \\[8pt]
\dot x &= v\cos\gamma\,\frac{R}{r} \\[8pt]
\frac{dm}{dt} &= -\frac{F}{I_{sp}\,g_0}
\end{aligned}
$$

Here $x$ is the distance along the ground track, the [[downrange-distance]]. The thrust is along the velocity.
:::

Look at the bracket in the second equation, because there's an orbit hiding in it. The term $v^2/r$ is the centripetal acceleration a body needs to go around a circle of radius $r$ at speed $v$. It's subtracted from $g$, so the faster the rocket goes, the less gravity there is left over to bend its path down. And at $v = \sqrt{gr}$ the two cancel exactly. Try that near the surface: $\sqrt{9.81 \times 6.371\times10^6} \approx 7{,}900\,\text{m/s}$, which is the speed of a circular orbit. At that speed $\dot\gamma = 0$, so a level path stays level, all the way around. That's what being in orbit means.

```problem
id: effective-gravity
level: 1
quick: true
params:
  z: {choice: [100, 200, 300, 400]}
  v: {range: [3000, 7500], step: 250}
derived:
  r: R_earth + z * 1000
  g: mu_earth / r^2
  cent: v^2 / r
  geff: g - v^2 / r
prompts:
  - |
    A vehicle is moving horizontally at ${{v}}\,\text{m/s}$ at an altitude of ${{z}}\,\text{km}$. What net downward acceleration, $g - v^2/r$, is bending its flight path? (Use $g = \mu/r^2$.)
  - |
    At an altitude of ${{z}}\,\text{km}$ and a horizontal speed of ${{v}}\,\text{m/s}$, find $g - v^2/r$, the quantity that bends the flight path.
answer: geff
unit: m/s²
hint: Work out $r = R + h$ first, then $g = \mu/r^2$ with $\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$, and subtract $v^2/r$.
solution: |
  Everything here is measured from the center of the Earth, so start with the radius: $r = 6{,}371\,\text{km} + {{z}}\,\text{km} = {{r:6}}\,\text{m}$. Gravity at that radius is $g = \mu/r^2 = {{g:5}}\,\text{m/s}^2$, and the centripetal term is $v^2/r = {{v}}^2 / {{r:6}} = {{cent:5}}\,\text{m/s}^2$. Subtract the second from the first:

  $$g - \frac{v^2}{r} = {{g:5}} - {{cent:5}} = {{geff:3}}\,\text{m/s}^2$$

  The faster the vehicle moves, the less gravity bends its path, and at about $7.8\,\text{km/s}$ the bending stops. (A negative value would mean the path bends upward, because the vehicle is going faster than circular speed.)
```

```problem
id: gamma-dot-expression
type: expression
level: 1
vars: {g: [5, 10], gam: [0.2, 1.4], v: [50, 3000]}
prompt: |
  Neglect the curvature of the Earth (the $v^2/r$ term) and write the rate of change of the flight-path angle, in rad/s, for a vehicle whose thrust points along its velocity. Use `g`, `gam` for the angle in radians, and `v`.
answer: -g * cos(gam) / v
answerTex: -\frac{g\cos\gamma}{v}
hint: Start from $v\dot\gamma = -(g - v^2/r)\cos\gamma$ and drop the $v^2/r$ term.
solution: |
  Drop the $v^2/r$ term and what's left is $v\,\dot\gamma = -g\cos\gamma$. Divide by $v$:

  $$\dot\gamma = -\frac{g\cos\gamma}{v}$$

  So the path bends downward fastest when the vehicle is slow and nearly level, and it doesn't bend at all when the vehicle is moving straight up ($\cos 90^\circ = 0$).
```

```problem
id: turn-rate
level: 2
params:
  v: {range: [300, 2500], step: 100}
  gam: {range: [20, 80], step: 5}
  z: {range: [10, 100], step: 10}
derived:
  r: R_earth + z * 1000
  g: mu_earth / r^2
  rate: deg(-(g - v^2 / r) * cosd(gam) / v)
prompt: |
  A rocket is at an altitude of ${{z}}\,\text{km}$, moving at ${{v}}\,\text{m/s}$ along a path ${{gam}}^\circ$ above the horizontal, with its thrust along the velocity. At what rate is its flight-path angle changing? Give the rate in degrees per second (negative means the path is bending down).
answer: rate
unit: °/s
hints:
  - Use $v\,\dot\gamma = -(g - v^2/r)\cos\gamma$ with $r = R + h$ and $g = \mu/r^2$.
  - The equation gives rad/s. Convert to degrees per second.
solution: |
  Start with the radius and the gravity there: $r = {{r:6}}\,\text{m}$ and $g = \mu/r^2 = {{g:4}}\,\text{m/s}^2$. Then divide the second ascent equation by $v$ and put the numbers in:

  $$\dot\gamma = -\frac{(g - v^2/r)\cos\gamma}{v} = -\frac{({{g:4}} - {{v}}^2/{{r:6}})\cos {{gam}}^\circ}{ {{v}} }$$

  That comes out in radians per second. In degrees per second it's ${{rate:3}}^\circ/\text{s}$.
```

## The gravity turn

Early in the flight the rocket is nowhere near orbital speed, and the $v^2/r$ term hardly matters. At $500\,\text{m/s}$ it's $500^2/(6.4\times10^6) \approx 0.04\,\text{m/s}^2$, against a $g$ of 9.8. So for the first part of the ascent we can use the second equation in its flat-Earth form,

$$\dot\gamma = -\frac{g\cos\gamma}{v}$$

and ask what it does to a rocket that has just lifted off. The rocket is exactly vertical, so $\cos\gamma = 0$ and $\dot\gamma = 0$. Gravity is pulling straight back along the path, with nothing across it, and a rocket that starts out vertical stays vertical for as long as it likes.

But is that a balance you could rely on? Let's disturb it and see. Tilt the rocket by a small angle $\varepsilon$ from the vertical, so that $\gamma = 90^\circ - \varepsilon$. Then $\cos\gamma = \sin\varepsilon$, and for a small angle in radians $\sin\varepsilon \approx \varepsilon$. On the left side, $\gamma$ goes down as $\varepsilon$ goes up, so $\dot\gamma = -\dot\varepsilon$. Put both into the flat-Earth equation and the two minus signs cancel:

$$\dot\varepsilon = \frac{g}{v}\,\varepsilon$$

The tilt grows at a rate proportional to itself. So the balance is unstable, like a pencil standing on its tip: any lean, however small, makes more lean.

:::think
The tilt grows at the fractional rate $g/v$, and $v$ is changing as the rocket speeds up. Suppose the rocket accelerates from rest at a roughly constant $a$, so that $v = at$, and gets its kick $\varepsilon_0$ at time $t_0$. Solve $\dot\varepsilon = (g/(at))\,\varepsilon$ for $\varepsilon(t)$.

---

This one separates. Divide both sides by $\varepsilon$ and multiply by $dt$, so that everything about $\varepsilon$ is on the left and everything about $t$ is on the right. Then integrate each side from the moment of the kick, where $\varepsilon = \varepsilon_0$ and $t = t_0$, and take the exponential of both sides to undo the logarithms:

$$\frac{d\varepsilon}{\varepsilon} = \frac{g}{a}\,\frac{dt}{t} \quad\Longrightarrow\quad \ln\frac{\varepsilon}{\varepsilon_0} = \frac{g}{a}\ln\frac{t}{t_0}$$

$$\varepsilon = \varepsilon_0\left(\frac{t}{t_0}\right)^{g/a}$$

It's a power law. With $a \approx 0.5\,g$ the exponent is 2, so the tilt *quadruples* each time the elapsed time doubles. A one-degree kick at 10 s becomes about 4° at 20 s and 9° at 30 s. The tilt doesn't stay small, and the rocket leans over by itself.
:::

I'd have guessed an exponential here, since that's what a rate proportional to the thing itself usually gives. We got a power instead because the fractional rate $g/v$ isn't constant. With $v = at$ it falls off as $1/t$, a rate like that integrates to a logarithm of time, and the exponential of a logarithm is a power. What that means in practice is that equal *ratios* of elapsed time multiply the tilt by the same factor. And look at the exponent, $g/a$. It says that a sluggish rocket turns over faster for a given kick, because it lingers at the low speeds where gravity bends the path easily.

This is the **[[gravity-turn]]**, and it gives us a way to steer that has only two parts. First comes a brief **[[pitch-over]]**: about ten seconds after liftoff, while the speed is still low enough for gravity to bend the path quickly, the rocket deliberately tips itself by a small angle, a degree or so in this model. After that it doesn't steer at all. It keeps its thrust along its velocity, wherever the velocity happens to point, and gravity does the turning. The strip of frames below follows the turn through the first-stage burn.

::figure[Four moments of a gravity turn. Straight up, gravity points along the path and cannot turn it; once the path leans, the part of gravity across it, g cos γ, bends the path over, quickly while the rocket is slow and slowly once it is fast.]{src="figures/ascent-trajectories-gravity-turn.svg" alt="Four moments of a gravity turn. At liftoff the rocket points straight up and gravity acts straight back along its path, so the path does not turn. After a small pitch-over kick the path leans slightly, and the component of gravity across the path, g cos gamma, begins to bend it. A minute in, the lean is larger, the cross-path component larger, and the path bends further. Near first-stage shutdown the rocket is fast and well over toward the horizontal; the bending continues but slowly, because the turning rate is g cos gamma divided by the speed."}

```problem
id: kick-growth
level: 2
params:
  eps0: {range: [0.5, 1.5], step: 0.1}
  a: {range: [5, 10], step: 0.5}
  ratio: {range: [2, 3.5], step: 0.5}
derived:
  p: 9.81 / a
  eps: eps0 * ratio^p
prompt: |
  A rocket lifts off from rest and climbs vertically with a constant acceleration of ${{a}}\,\text{m/s}^2$, and it gets a pitch-over kick of ${{eps0}}^\circ$ at time $t_0$. Neglect drag and the curvature of the Earth. Through what angle from the vertical has it tipped at time ${{ratio}}\,t_0$? (Use the small-angle growth law derived in this lesson.)
answer: eps
unit: degrees
hints:
  - The tilt obeys $\varepsilon = \varepsilon_0\,(t/t_0)^{g/a}$.
solution: |
  The exponent comes first: $g/a = 9.81/{{a}} = {{p}}$. The time has grown by a factor of ${{ratio}}$, so

  $$\varepsilon = \varepsilon_0\,(t/t_0)^{g/a} = {{eps0}} \times {{ratio}}^{ {{p}} } \approx {{eps:3}}^\circ$$

  Don't push this law too far. It rests on the small-angle approximation, which holds only while $\varepsilon$ stays below about 20°.
```

## Why fly it this way

There are three things to like about flying this way.

1. **It costs no steering propellant.** The thrust is always along the velocity, so there's no [[steering-loss]], and all of the thrust goes into speed.
2. **The angle of attack is zero.** In still air a gravity turn keeps $\alpha = 0$, so the structural load $q\alpha$ of [the Max-Q lesson](lesson:max-q) vanishes. That makes it the natural trajectory for a light, slender structure flying through the densest air.
3. **It adjusts itself to the speed.** Early on, when $v$ is small, the path bends quickly, and the rocket gets onto a flatter path while it's still low. Later, when $v$ is large, the bending slows down, because $\dot\gamma = -g\cos\gamma/v$ is inversely proportional to the speed. So the rocket spends its fast flight at a nearly constant, shallow angle.

The figure below flies a simplified Falcon 9 through a gravity turn on a non-rotating Earth, with drag and gravity included. The second stage is in vacuum by the time it lights, and I've given it a simple steering law that levels the path at the end, a rough stand-in for real upper-stage guidance. Try changing the kick by a small amount and watch what happens to the whole flight.

::widget{name="gravity-turn-ascent"}

The outcome is very sensitive to the kick. A fraction of a degree changes the shape of the whole ascent, which is what you'd expect of something that grows as a power of time. If the path is too steep, the rocket gets to a great altitude with too little horizontal speed. If it's too shallow, the rocket goes deep into the dense air at high speed and falls back.

That's why a gravity turn alone is never enough in practice. Real launchers fly a [[pitch-program]], a schedule of attitude against time or speed that's computed before the flight and tuned for the day's winds and the payload mass. And they use closed-loop guidance, the subject of [a later lesson](lesson:ascent-guidance), to correct the final state.

## Losses, and the shape of the ascent

If a gravity turn costs nothing in steering, why not pitch over hard at the start and fly nearly horizontally the whole way? Because vertical flight and horizontal flight cost different things, and the ascent has to pay a little of each.

Vertical flight costs gravity loss. The term $g\sin\gamma$ in

$$\dot v = \frac{F - D}{m} - g\sin\gamma$$

takes speed away every second, and how much depends on the angle. A rocket that climbed vertically for the whole of a 150 s burn would lose $g\,t_b \approx 1.5\,\text{km/s}$, which is a lot to throw away when the goal is 7.7. The more the rocket leans, the smaller the loss, because less of gravity points against the motion. So gravity loss says lean over, and the sooner the better.

Drag loss pulls the other way. A rocket that flies flat while it's still low is flying fast through dense air, and drag takes away $\int D/m\,dt$ of speed. On a normal ascent that's small, only $0.05$ to $0.15\,\text{km/s}$. But it grows quickly if the vehicle stays low and fast, and long before the lost speed matters, the structural and heating limits become hard to meet.

There's a third loss, which a pure gravity turn doesn't have. Any thrust that isn't directed along the velocity is partly wasted, and that's steering loss. Real flight programs do add steering later in the flight, and they pay perhaps $0.05$ to $0.35\,\text{km/s}$ for it.

So the best ascent leans over as early as it safely can, climbs far enough to be above most of the air by the time it's fast, and finishes nearly level. In practice that means a short vertical rise to clear the tower, a pitch-over, a gravity turn through the atmosphere, and then guided steering in vacuum. Here's how that looks on the clock for a Falcon 9.

| Time after liftoff | Event (Falcon 9, approximate) |
|:--:|---|
| 0 | Liftoff; the vehicle rises vertically |
| about 10 s | Pitch-over begins; the vehicle then follows a path close to a gravity turn |
| about 1 min 10 s | Max-Q at about 12 km; engines throttle down around this time |
| about 2 min 30 s | Stage-1 shutdown at roughly 70 km and 2 to 2.5 km/s |
| about 2 min 35 s | Stage separation; the second stage ignites shortly after |
| about 3 min | Fairing separation, once the air is thin enough |
| about 8 to 9 min | Second-stage shutdown in orbit, near 7.7 km/s |

These times vary with the mission. I've rounded them to give you a picture, and they aren't telemetry.

:::rule[The division of work between the stages]
At first-stage shutdown the vehicle has gained less than a third of its orbital speed and isn't yet in orbit, but it's above 99% of the atmosphere. The second stage then supplies the remaining $5$ to $6\,\text{km/s}$ in vacuum, in a nearly level, guided burn with no aerodynamic constraints on it. So the first stage has to be shaped for flight through air, and the second doesn't.
:::

```problem
id: loss-estimate
level: 2
params:
  tb: {range: [100, 170], step: 10}
  gam: {range: [40, 80], step: 5}
derived:
  loss: 9.81 * tb * sind(gam)
  vert: 9.81 * tb
prompt: |
  A first stage burns for ${{tb}}\,\text{s}$. During the burn its flight path leans over from the vertical, and the time-averaged value of $\sin\gamma$ is $\sin {{gam}}^\circ$. Estimate the gravity loss, $\int g\sin\gamma\,dt$, taking $g = 9.81\,\text{m/s}^2$ throughout.
answer: loss
unit: m/s
hint: Treat $g\sin\gamma$ as constant at its average value and multiply by the burn time.
solution: |
  With $g\sin\gamma$ held at its average value, the integral is just that value times the burn time:

  $$\Delta v_{\text{grav}} \approx g\,\sin\gamma\;t_b = 9.81 \times \sin {{gam}}^\circ \times {{tb}} = {{loss:3}}\,\text{m/s}$$

  A purely vertical burn would lose $g\,t_b = {{vert:4}}\,\text{m/s}$, so leaning over saves the difference.
```

```problem
id: trajectory-self
type: self
level: 2
prompts:
  - |
    Explain in four or five sentences why an orbital launcher doesn't fly straight up until it's above the atmosphere and then turn horizontal.
  - |
    Explain in four or five sentences what a gravity turn is, and give two reasons designers favor it for the part of the flight inside the atmosphere.
rubric:
  - Orbit is mostly horizontal speed (about 7.7 km/s) and altitude is a small part of the energy; gravity takes speed away at the rate $g\sin\gamma$, so steep climbing wastes propellant, and the rocket leans over early instead of climbing vertically and turning late
  - The lean is a gravity turn, a brief pitch-over after which the thrust follows the velocity and gravity bends the path ($v\dot\gamma = -(g - v^2/r)\cos\gamma$)
  - Zero angle of attack means no $q\alpha$ bending load and no steering loss, and the path adjusts itself because the bending rate is inversely proportional to the speed
solution: |
  Orbit needs about $7.7\,\text{km/s}$ of speed parallel to the ground, and altitude is a small share of the energy. A vehicle that rose vertically would spend its propellant working against gravity, which takes $g\sin\gamma$ off the acceleration at every instant, and it would still have all of its horizontal speed to build afterward. So the rocket leans over early and builds horizontal speed while it climbs.

  Inside the atmosphere the lean is a gravity turn: a small pitch-over followed by thrust along the velocity, so that gravity alone bends the flight path. Designers favor it there for two reasons. It keeps the angle of attack at zero, so there's no sideways aerodynamic load ($q\alpha = 0$) and no steering loss. And because the bending rate is $g\cos\gamma/v$, the path adjusts itself to the vehicle's speed.
```

The next lesson is [the ascent lab](lesson:lab-ascent-sim), where you fly the ascent yourself in a simulator and see how a few degrees of kick separate a good orbit from a failed one.

:::recap
- The planar ascent equations are $\dot v = (F - D)/m - g\sin\gamma$ and $v\dot\gamma = -(g - v^2/r)\cos\gamma$, with $\dot h = v\sin\gamma$ and the downrange distance from $\dot x = v\cos\gamma\,R/r$.
- The $v^2/r$ term cancels gravity at circular speed, so $\dot\gamma = 0$ there, which is the condition for orbit.
- Vertical flight is an unstable equilibrium. A small pitch-over kick grows (as a power law in time, for constant acceleration), and gravity then bends the path while the thrust follows the velocity.
- A gravity turn has zero angle of attack, no steering loss and no $q\alpha$ load, but it's sensitive, so real vehicles add a pitch program and guidance.
- Gravity loss favors leaning over early; drag loss and aerodynamic loads favor climbing out of the air first. The first stage clears the atmosphere and the second builds the speed.
:::
