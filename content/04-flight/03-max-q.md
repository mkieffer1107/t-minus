---
id: max-q
title: Max-Q and the Ascent Environment
summary: Why the push of the air on a launch vehicle peaks about a minute into flight, how to find the peak, and what vehicles do to limit it.
minutes: 34
prereqs:
  - aero-forces
  - newtons-laws
exercises:
  - aero-forces
  - atmosphere
objectives:
  - Explain why dynamic pressure rises, peaks and falls during ascent
  - Estimate the altitude, time and size of Max-Q for a simple ascent
  - Relate q·α to the sideways load on the airframe and explain load relief
  - Explain the throttle bucket and why it costs little
terms:
  - max-q
  - angle-of-attack
  - throttle-bucket
  - q-alpha
  - load-relief
  - transonic
notes: "Analytic toy: constant acceleration through exponential atmosphere gives q peaking at h = H (do the calculus), then the general condition v² = 2aH. Falcon 9: Max-Q ≈ 30-35 kPa near 11-13 km at ~T+70 s. Widget max-q-ascent (pre-existing) shown after the toy. Bending-load section kept to the normal force N = C_Nα α q A."
---

About one minute and ten seconds after liftoff, a Falcon 9 reaches the moment its engineers watch most closely. It's about 12 km up and already moving faster than sound. The launch commentator says "Max-Q", and on many flights the engines have eased back a little on the way there and come up to full thrust again once it's past.

If you're watching, nothing happens. The rocket isn't at its fastest, and it isn't at its highest. It's at the point in the flight where the air it's pushing through pushes back hardest, and a good deal of the airframe was sized to get through that moment.

There has to be such a moment. On the pad the rocket isn't moving, so the air doesn't press on it at all. In orbit there's no air left to press. Somewhere in between, the push of the air rises from nothing and falls back to nothing, so it has a peak, and the questions are where it is and how big.

## Two factors acting in opposite directions

The quantity that measures how hard the air pushes is the [[dynamic-pressure]] of [the last lesson](lesson:aero-forces),

$$q = \tfrac12\rho v^2$$

Two things in it change as the rocket climbs. The speed $v$ goes up, and it's squared. The air density $\rho$ goes down, and it goes down exponentially. Early in the flight the speed wins and $q$ rises. Later the thinning air wins and $q$ falls. The moment the one hands over to the other is called [[max-q]].

Can we guess where it is before we calculate anything? The density halves every five kilometers or so. Near the ground, then, the air is nearly as thick as it ever was, while $v^2$ is growing from zero, so there's nothing to hold $q$ down. Several [[scale-height|scale heights]] up it's the other way around: the air has all but gone, and no reasonable speed can make up for that. So I'd expect the peak within a scale height or two of the ground, somewhere around 10 km.

To do better than a guess we need a model of the climb, and I'm going to take the simplest one that still has both effects in it. The rocket goes straight up, starting from rest, at a **constant acceleration** $a$. The air is the exponential atmosphere of [the atmosphere lesson](lesson:atmosphere),

$$\rho = \rho_0\,e^{-h/H}$$

with $\rho_0$ the density at sea level and $H$ the scale height, 6 to 8.5 km on Earth. Neither assumption is right for a real launcher, and in the next section we'll drop the first one.

:::think
At constant acceleration from rest, the speed is $v = at$ and the height is $h = \tfrac12 a t^2$. Get rid of the time between those two, so that you have $v^2$ in terms of $h$. Then write $q$ as a function of altitude alone, and find the altitude where it's largest. Does that altitude depend on $a$?

---

Square the speed and you get $v^2 = a^2t^2$. That's $2a$ times $\tfrac12at^2$, and $\tfrac12at^2$ is the height, so

$$v^2 = 2ah$$

The square of the speed grows in step with the height climbed. Now put that, and the density, into $q = \tfrac12\rho v^2$:

$$q(h) = \tfrac12\,\rho_0 e^{-h/H}\,(2ah) = \rho_0\,a\,h\,e^{-h/H}$$

Look at the shape of this. It's $h$, a straight line going up, multiplied by $e^{-h/H}$, an exponential coming down. At the bottom the line wins, at the top the exponential wins, just as we guessed.

To find the peak we differentiate with respect to $h$ and set the slope to zero. It's a product, so we differentiate each factor in turn. The derivative of $h$ is 1, which leaves $e^{-h/H}$. The derivative of $e^{-h/H}$ is $-\tfrac1H e^{-h/H}$, which leaves $-\tfrac hH e^{-h/H}$. Add the two and take out the exponential:

$$\frac{dq}{dh} = \rho_0 a\,e^{-h/H}\left(1 - \frac{h}{H}\right) = 0$$

The exponential is never zero, so the slope can only vanish where the bracket does, at $h = H$. The peak is at **one scale height**, and the acceleration isn't in the answer at all.
:::

That last part is odd enough to stop on. A rocket that leaps off the pad and one that crawls off it both meet their worst air at the same altitude. You can see why from $q(h) = \rho_0\,a\,h\,e^{-h/H}$. The acceleration sits out in front, multiplying the whole curve. Double $a$ and the curve is twice as tall at every height, but its top is still in the same place.

How tall it is does depend on $a$. Put $h = H$ back into $q(h)$. The exponential becomes $e^{-1}$, and

$$q_{\max} = \rho_0\,a\,H\,e^{-1} = \frac{\rho_0\,a\,H}{e}$$

The time and the speed come straight from the two relations we started with. The rocket has climbed a height $H$, so $H = \tfrac12at^2$, which gives $t = \sqrt{2H/a}$. And $v^2 = 2ah$ with $h = H$ gives $v = \sqrt{2aH}$.

:::key[Max-Q in the constant-acceleration model]
$$
\begin{aligned}
h_{\text{Max-Q}} &= H, & t_{\text{Max-Q}} &= \sqrt{\frac{2H}{a}}, \\[6pt]
v_{\text{Max-Q}} &= \sqrt{2aH}, & q_{\max} &= \frac{\rho_0\,a\,H}{e}
\end{aligned}
$$
:::

Say these back in words. Max-Q comes at the same height for a gentle rocket and for a fierce one. The fierce one gets there sooner, it's going faster when it arrives, and the load on it is bigger. And the peak load is simply proportional to the acceleration, so a designer who wants a smaller peak has an obvious thing to try. We'll come back to that.

How does it do against the Falcon 9 we began with? The model puts Max-Q one scale height up, 6 to 8.5 km, and the real thing is at about 12 km. That's the right order, but it's low, and the next section finds out why.

```problem
id: toy-peak-q
level: 1
quick: true
params:
  a: {range: [2, 8], step: 0.5}
  Hkm: {choice: [7, 7.5, 8, 8.5]}
derived:
  Hm: Hkm * 1000
  q: 1.225 * a * Hkm * 1000 / exp(1) / 1000
  qPa: q * 1000
prompts:
  - |
    A rocket climbs straight up at a constant acceleration of ${{a}}\,\text{m/s}^2$. The atmosphere has $\rho_0 = 1.225\,\text{kg/m}^3$ and a scale height $H = {{Hkm}}\,\text{km}$. What is the peak dynamic pressure?
  - |
    In the constant-acceleration model, with $a = {{a}}\,\text{m/s}^2$, $H = {{Hkm}}\,\text{km}$ and $\rho_0 = 1.225\,\text{kg/m}^3$, find $q_{\max}$.
answer: q
unit: kPa
hint: Use $q_{\max} = \rho_0 a H / e$. Put $H$ in meters, and remember the answer comes out in pascals.
solution: |
  The peak is one scale height up, and its size is $\rho_0 a H/e$. With $H$ in meters the result is in pascals, so we divide by 1,000 at the end to get kilopascals:

  $$q_{\max} = \frac{\rho_0\,a\,H}{e} = \frac{1.225 \times {{a}} \times {{Hm}}}{2.718} \approx {{qPa:3}}\,\text{Pa} = {{q:3}}\,\text{kPa}$$

  The rocket meets it at $h = H = {{Hkm}}\,\text{km}$.
```

```problem
id: toy-time
level: 2
params:
  a: {range: [2, 10], step: 0.5}
  Hkm: {choice: [7, 7.5, 8, 8.5]}
derived:
  Hm: Hkm * 1000
  t: sqrt(2 * Hkm * 1000 / a)
  v: a * t
prompt: |
  A rocket climbs straight up at a constant acceleration of ${{a}}\,\text{m/s}^2$, and the scale height is $H = {{Hkm}}\,\text{km}$. How long after liftoff does it pass through Max-Q?
answer: t
unit: s
hints:
  - Max-Q is at $h = H$. How long does it take to climb a height $H$ from rest at constant acceleration?
solution: |
  In this model Max-Q is at $h = H$, so the question is how long it takes to climb one scale height. From $h = \tfrac12 a t^2$, with $H$ in meters,

  $$t = \sqrt{\frac{2H}{a}} = \sqrt{\frac{2 \times {{Hm}}}{ {{a}} }} = {{t:3}}\,\text{s}$$

  By then the rocket is moving at $v = at = {{v:3}}\,\text{m/s}$.
```

```problem
id: maxq-expression
type: expression
level: 2
vars: {rho0: [1, 1.3], a: [2, 12], H: [6000, 9000]}
prompt: |
  A rocket climbs straight up at constant acceleration. Give its peak dynamic pressure in terms of the sea-level density `rho0`, the acceleration `a` and the scale height `H`.
answer: rho0 * a * H / exp(1)
answerTex: \rho_0\,a\,H/e
hints:
  - Write $q$ as a function of altitude using $v^2 = 2ah$, then set $dq/dh = 0$.
solution: |
  With $v^2 = 2ah$ the dynamic pressure is $q(h) = \rho_0\,a\,h\,e^{-h/H}$. Its slope is zero at $h = H$, and there $q = \rho_0 a H e^{-1}$.

  It's worth checking the units: $\text{(kg/m}^3)(\text{m/s}^2)(\text{m}) = \text{kg/(m·s}^2)$, and that's a pascal.
```

## A real rocket: the general condition

What the model gets wrong is the acceleration. A real rocket doesn't hold it constant, and couldn't easily if it tried. The engines push about as hard all the way up, but the propellant is pouring out, so the same thrust is pushing less and less mass, and $a$ keeps growing right through the first-stage burn.

So does our calculation survive? The trick we used, $v^2 = 2ah$, was true only for constant $a$, and we need another way in. This time let's differentiate with respect to $t$, because time is what we know things about: for a vertical climb, the height changes at the rate $\dot h = v$ and the speed changes at the rate $\dot v = a$, whatever $a$ happens to be doing.

Here a logarithm saves some work. Since $\ln q$ goes up whenever $q$ goes up, the two peak at the same moment, and $\ln q$ is much easier to differentiate, because the logarithm turns the product $\tfrac12\rho_0\,e^{-h/H}\,v^2$ into a sum:

$$\ln q = \ln\tfrac12\rho_0 - \frac{h}{H} + 2\ln v$$

Now take the time derivative, one term at a time. The first term is a constant and drops out. The derivative of $-h/H$ is $-\dot h/H$, which is $-v/H$. The derivative of $2\ln v$ is $2\dot v/v$, which is $2a/v$. So

$$\frac{d\ln q}{dt} = -\frac{v}{H} + \frac{2a}{v}$$

I like this line more than the answer it leads to, because you can read each piece. A derivative of a logarithm is a fractional rate of change, so much percent per second. The first term, $v/H$, is how fast the density is falling, as a fraction of itself: the rocket climbs $v$ meters each second and the air thins by a factor of $e$ every $H$ meters. The second, $2a/v$, is how fast $v^2$ is growing, as a fraction of itself. While the growth is ahead, $q$ rises. When the thinning overtakes it, $q$ falls. At the peak they're equal, $v/H = 2a/v$, and multiplying both sides by $vH$ gives

$$v^2 = 2\,a\,H$$

In words, **Max-Q occurs when the square of the speed has grown to $2aH$**, where $a$ is the acceleration at that moment. Nothing was assumed about how $a$ got there, so this holds whatever $a(t)$ does. And it had better agree with what we found before. For constant acceleration $v^2 = 2ah$, and setting that equal to $2aH$ gives $h = H$. Good.

What does a growing $a$ do to the peak? The target $2aH$ is now moving upward while $v^2$ chases it, so $v^2$ has to get bigger before it catches up. The rocket is going faster at Max-Q than the constant-acceleration model says, it has climbed past one scale height by then, and $q$ is larger. The figure has both models. In the constant-acceleration one, move the thrust-to-weight slider and watch the altitude of Max-Q stay put; then switch to the real rocket and watch the peak come a little sooner, higher up and taller.

::widget{name="max-q-ascent"}

:::think
Telemetry from a flight shows Max-Q at 460 m/s. Take $H = 8.5\,\text{km}$. What acceleration, in multiples of $g_0$, must the vehicle have had at that moment?

---

Solve $v^2 = 2aH$ for the acceleration:

$$a = \frac{v^2}{2H} = \frac{460^2}{2 \times 8{,}500} = 12.4\,\text{m/s}^2$$

or about $1.3\,g_0$. Is that believable? This $a$ is the rate at which the speed is really growing, so it's what the thrust gives after drag and the pull of gravity along the flight path have been taken off. A first stage of this class lifts off with a [[thrust-to-weight-ratio|thrust-to-weight ratio]] near 1.4. That means the thrust is 1.4 times the weight, and after it has held the weight up, only $0.4\,g_0$ is left over to accelerate with. A minute later a good part of the propellant is gone, and at full throttle the stage would be accelerating at more than $1\,g_0$. So $1.3\,g_0$ is about what we should have expected.
:::

Published figures for the Falcon 9 put Max-Q near 12 km and at 30 to 35 kPa. We can check that against the speed. The standard-atmosphere density at 12 km is $0.31\,\text{kg/m}^3$, so

$$q = \tfrac12 \times 0.31 \times 460^2 \approx 33{,}000\,\text{Pa} = 33\,\text{kPa}$$

which is inside the published range. The speed of sound at that altitude is about $295\,\text{m/s}$, so 460 m/s is Mach 1.56, and the vehicle is well past the speed of sound.

I should say what's still wrong. A real ascent doesn't go straight up. It pitches over toward the horizontal, so $v$ and $h$ aren't related the way they are in a vertical climb, and the numbers shift. The structure of the result survives, though: $q$ peaks where the growth of $v^2$ and the thinning of the air balance.

```problem
id: accel-at-maxq
level: 2
params:
  v: {range: [350, 520], step: 10}
  Hkm: {choice: [7, 7.5, 8, 8.5]}
derived:
  Hm: Hkm * 1000
  a: v^2 / (2 * Hkm * 1000)
  ag: a / g0
prompt: |
  A vertical ascent reaches Max-Q at a speed of ${{v}}\,\text{m/s}$. Taking $H = {{Hkm}}\,\text{km}$, what was the vehicle's acceleration at that moment, in multiples of $g_0$?
answer: ag
unit: g
hints:
  - Max-Q comes when $v^2 = 2aH$, whatever the acceleration did on the way there.
solution: |
  At Max-Q the speed and the acceleration are tied together by $v^2 = 2aH$. Solve for $a$, with $H$ in meters, and then divide by $g_0$:

  $$a = \frac{v^2}{2H} = \frac{ {{v}}^2 }{2 \times {{Hm}}} = {{a:3}}\,\text{m/s}^2 = {{ag:3}}\,g_0$$
```

## What Max-Q does to the airframe

So far $q$ has been a number on a plot. What does the structure actually feel at 33 kPa?

If the rocket is flying exactly nose-first, not much. The air pushes mostly straight back along the body, which is drag, and that loads the airframe the way a column is loaded, in compression along its length. Tall thin tanks carry that kind of load well. And it isn't a big load anyway: we worked out in [the previous lesson](lesson:aero-forces) that the drag at Max-Q is only a couple of percent of the thrust.

The trouble comes when the air pushes sideways. Suppose the airflow doesn't arrive straight down the axis but at a small angle to it. That angle is called the [[angle-of-attack]], $\alpha$, and when it isn't zero there's a force across the body as well as along it.

We can say what that force has to look like before we know anything about the flow. The body is round. If it flies exactly along its axis the air presses on it equally from every side, so the sideways force is zero at $\alpha = 0$. Tilt it one way and the force goes one way, tilt it the other way and the force reverses, so the force is an odd function of $\alpha$. For a small angle, then, only the first term of its Taylor series matters, and the force is proportional to $\alpha$. And like every aerodynamic force its size is set by $q$ times an area. What's left over is a pure number per radian:

$$N = C_{N\alpha}\,\alpha\;q\,A$$

$A$ is the reference area, and $C_{N\alpha}$ is called the *normal-force slope*: it's the rate at which the coefficient of the sideways force grows with angle, per radian. For a slender body it's of order 2 per radian when the reference area is the body's cross-section, and fins or flares make it larger. Take that as a rough figure. The real value comes out of wind-tunnel tests and computation.

$C_{N\alpha}$ and $A$ belong to the shape, fixed when the vehicle was built (though $C_{N\alpha}$, like any coefficient, shifts somewhat with Mach number). What changes most during the flight is the product $q\,\alpha$, and the sideways force is proportional to it. So is the bending moment that the force puts on a tube 70 m long. Engineers give the product its own name, [[q-alpha]], and track it through the whole ascent. It can only be large where $q$ is large, which is why all of this belongs in a lesson about Max-Q.

## Where the angle comes from

A rocket whose velocity points along its own axis has $\alpha = 0$, or it would if the air stood still. The air doesn't. Sit on the rocket and watch the air go by: it streams down past you at the rocket's own speed $v$, and if there's a horizontal wind of speed $w$ it's also drifting across. The airflow you feel is the sum of the two, and the left half of the figure shows the triangle they make. The flow is tilted away from the axis by an angle whose tangent is $w/v$. Winds are tens of meters per second and the rocket is doing hundreds, so the angle is small, the tangent is as good as the angle itself, and $\alpha \approx w/v$ radians.

::figure[A crosswind tilts the air that meets a rising rocket by an angle α with tan α = w/v (left). The tilted airflow pushes sideways on the rocket near its nose, and that force times its distance to a section lower down is the bending moment the section must carry (right).]{src="figures/max-q-crosswind.svg" alt="Left: the air meeting a rising rocket is the sum of the air streaming down past it at its own speed v and a sideways wind w, so the relative wind is tilted from the rocket's axis by an angle alpha whose tangent is w over v. Right: that tilted airflow pushes sideways on the rocket with a normal force N acting near the nose, and N times its distance to a section lower down is the bending moment the section must carry."}

And here the atmosphere is unkind. The strongest winds aloft are the jet streams, and they blow at around 10 to 12 km, which is just where Max-Q is. So the largest $\alpha$ the wind can produce tends to turn up at the same moment as the largest $q$.

:::example[A gust at Max-Q]
At Max-Q a vehicle of diameter 3.66 m has $v = 460\,\text{m/s}$ and $q = 33\,\text{kPa}$. It meets a 25 m/s crosswind. Estimate the sideways aerodynamic force, with $C_{N\alpha} = 2$ per radian on the body cross-section.

---

We need three things for $N = C_{N\alpha}\,\alpha\,q\,A$, and we've been given $q$. The angle of attack comes from the wind triangle, $\alpha \approx w/v = 25/460 = 0.054\,\text{rad} = 3.1^\circ$. Three degrees, and you wouldn't see it. The reference area is the circle of the body's cross-section, $A = \pi \times 3.66^2/4 = 10.5\,\text{m}^2$. With $q$ in pascals, the force is

$$N = 2 \times 0.054 \times 33{,}000 \times 10.5 \approx 37{,}000\,\text{N} = 37\,\text{kN}$$

Beside the thrust that's nothing, about half a percent. But it doesn't act along the rocket. It acts across it, near the nose of a long thin tube, and what the tube feels is the force times the lever arm. If the force acts 15 m from the section we're worried about, the bending moment there is $37\,\text{kN} \times 15\,\text{m} = 555\,\text{kN·m}$, about $0.56\,\text{MN·m}$.

Now suppose the rocket met the same gust at half the speed, with a quarter of the $q$. Is the force a quarter as well? No, because $\alpha = w/v$ doubles when $v$ halves, and a quarter of the $q$ times twice the angle is half the force. The load needs both $q$ and $\alpha$, and the structure is sized for the worst combination of the two.
:::

```problem
id: gust-load
level: 2
params:
  v: {range: [300, 600], step: 25}
  rho: {range: [0.2, 0.4], step: 0.02}
  w: {range: [10, 40], step: 5}
  d: {choice: [3.0, 3.66, 5.2]}
derived:
  q: 0.5 * rho * v^2
  alpha: w / v
  A: pi * d^2 / 4
  N: 2 * alpha * q * A / 1000
  Nn: 2 * alpha * q * A
prompt: |
  A launcher of diameter ${{d}}\,\text{m}$ is flying at ${{v}}\,\text{m/s}$ where the air density is ${{rho}}\,\text{kg/m}^3$, and it meets a ${{w}}\,\text{m/s}$ crosswind. Estimate the sideways aerodynamic force. Take $C_{N\alpha} = 2$ per radian on the body cross-section and $\alpha \approx w/v$.
answer: N
unit: kN
hints:
  - Find $q = \tfrac12\rho v^2$ first, then the angle of attack $\alpha = w/v$, in radians.
  - The force is $N = C_{N\alpha}\,\alpha\,q\,A$, and $A$ is the circle $\pi d^2/4$.
solution: |
  The force is $N = C_{N\alpha}\,\alpha\,q\,A$, so we need the three pieces. The dynamic pressure is $q = \tfrac12 \times {{rho}} \times {{v}}^2 = {{q:int}}\,\text{Pa}$, the angle of attack is $\alpha = {{w}}/{{v}} = {{alpha}}\,\text{rad}$, and the reference area is $A = \pi \times {{d}}^2/4 = {{A:5}}\,\text{m}^2$. Multiply them together with the slope of 2, and divide by 1,000 to go from newtons to kilonewtons:

  $$N = 2 \times {{alpha}} \times {{q:int}} \times {{A:5}} \approx {{Nn:3}}\,\text{N} = {{N:3}}\,\text{kN}$$
```

## Relieving the load

Nobody can switch off the jet stream. But the load is $q\,\alpha$, and the vehicle has some say over both factors. There are three things it can do.

The first is to pick a trajectory that keeps $\alpha$ small to begin with. In a [gravity turn](lesson:ascent-trajectories) the thrust is kept pointing along the velocity, so the rocket always flies nose-first into its own airstream, and in still air $\alpha$ is zero. Many launchers fly this way through the dense air and add a deliberate steering program above it. The ascent we build [later in this part](lesson:ascent-trajectories) is organized around that.

The second is to give way to the wind. Before a launch, balloons are sent up to measure the winds aloft, and the steering program can be biased ahead of time so that the rocket meets those winds at a small angle. That deals with the winds you know about. For the ones you don't, the vehicle can look after itself in flight: accelerometers feel the sideways load, and the flight computer turns the nose partly into the relative wind to bring $q\alpha$ down. This is called [[load-relief]], and it isn't free. The more the vehicle is allowed to weathervane into the wind, the further it drifts off the path that was planned for it, and the guidance has to make up the difference later.

The third goes after $q$ itself, and it's the one we saw coming: $q_{\max} = \rho_0 aH/e$ is proportional to the acceleration, so if the engines are throttled down while the rocket is in the thick air, the peak is lower. Launchers do this on purpose, and the dip it leaves in the plot of thrust against time is called the [[throttle-bucket]]. The Space Shuttle's main engines came down to roughly two thirds of full thrust around this point, and the Falcon 9 throttles through this phase too. You can try it in the figure above: switch it to the real rocket and throttle down to 80% between 4 and 15 km, and that modest cut takes roughly a third off the peak.

:::rule[Why the throttle bucket costs little]
Throttling isn't free either. The vehicle takes a little longer to reach orbit, and every extra second spent fighting gravity is extra gravity loss. But the throttled stretch is short, about half a minute, and the propellant that wasn't burned then isn't wasted. It's burned later, when the vehicle is lighter and the air is thin. The penalty is typically some tens of m/s, out of the roughly 9,400 it takes to reach orbit. Against that, a lower peak $q$ lets the structure be lighter, and that's worth far more. (This is an order-of-magnitude statement. The exact trade is a design choice, made differently for each vehicle.)
:::

Max-Q isn't the only hard moment in this part of the flight, and its neighbor comes very close to it. Around the speed of sound, from about Mach 0.8 to 1.2, the vehicle is in the [[transonic|transonic]] range, where shock waves form on the body and shift about. The drag coefficient climbs steeply, the flow is unsteady, and the airframe shakes. Why it does all that is the subject of [the next lesson](lesson:supersonic-shocks). The Falcon 9 goes through Mach 1 shortly before Max-Q, so the buffeting and the peak pressure arrive within seconds of each other.

```problem
id: design-limit
level: 3
params:
  qlim: {range: [15, 30], step: 1}
  Hkm: {choice: [7, 7.5, 8]}
derived:
  Hm: Hkm * 1000
  a: qlim * 1000 * exp(1) / (1.225 * Hkm * 1000)
  tw: 1 + a / g0
prompt: |
  A structure can take a dynamic pressure of at most ${{qlim}}\,\text{kPa}$. In the constant-acceleration model, with $H = {{Hkm}}\,\text{km}$ and $\rho_0 = 1.225\,\text{kg/m}^3$, what is the largest constant acceleration the rocket can have through the climb? Give your answer as the thrust-to-weight ratio, $F/(mg_0)$, that a vehicle flying at that acceleration would need (take $g$ constant at $g_0$ and neglect drag).
answer: tw
hints:
  - Turn $q_{\max} = \rho_0 a H/e$ around to get $a$.
  - The thrust has to hold the weight up as well as accelerate the rocket, so $F/m = a + g_0$.
solution: |
  Start from the peak, $q_{\max} = \rho_0 a H/e$, and solve it for the acceleration. With the limit in pascals and $H$ in meters,

  $$a = \frac{e\,q_{\max}}{\rho_0 H} = \frac{2.718 \times {{qlim}}{,}000}{1.225 \times {{Hm}}} \approx {{a:3}}\,\text{m/s}^2$$

  That's the net acceleration. The thrust has to hold the weight up as well, so $F/m = a + g_0$, and dividing by $g_0$ gives $F/(mg_0) = 1 + a/g_0 \approx {{tw:3}}$.

  Real launchers lift off at modest thrust-to-weight ratios, roughly 1.2 to 1.5, and throttle through Max-Q. The pressure the structure can take sets a cap on how hard they can accelerate while they're in the dense air.
```

```problem
id: loadrelief-self
type: self
level: 2
prompts:
  - |
    A launch team sees that a strong jet stream is forecast at 11 km on launch day. Describe two things they might do in the flight software or the trajectory to protect the vehicle, and say what each one costs.
  - |
    Explain, in four or five sentences, why a launcher is throttled down near Max-Q even though that makes the ascent take a little longer.
rubric:
  - The load depends on q·α (or on q itself); the aim is to reduce one factor at the moment the other is large
  - Names concrete measures, such as a throttle bucket or lower acceleration, a wind-biased trajectory, load-relief steering into the wind, or a lofted or shallower profile
  - States a cost (extra gravity loss, trajectory error or propellant) and notes that it is small compared with the structural saving
solution: |
  The sideways load is proportional to $q\alpha$, so the aim is to bring down $q$ or $\alpha$ at the moment the other one is large. Throttling down near Max-Q goes after $q$. It lowers the acceleration, and in the simple model the peak $q$ is proportional to the acceleration, so the peak comes down with it. It costs some tens of m/s of extra gravity loss. That's small beside the mass saved by a structure that doesn't have to survive the higher load.

  Two other measures go after $\alpha$. One is to bias the steering program using the balloon wind data. That keeps $\alpha$ small, though it may cost some trajectory accuracy. The other is load relief, where the vehicle steers partly into the relative wind. That cuts the bending moment, and the price is that the vehicle drifts off its planned path.
```

:::recap
- The dynamic pressure rises because $v^2$ grows, then falls because $\rho$ drops exponentially. The peak is Max-Q.
- For constant acceleration the peak is at one scale height, with $q_{\max} = \rho_0 a H/e$ at $t = \sqrt{2H/a}$.
- For any history of acceleration, Max-Q occurs when $v^2 = 2aH$. A real rocket, which accelerates harder as it lightens, reaches its peak higher up, faster and under a bigger load.
- For the Falcon 9 the peak is about 30 to 35 kPa near 12 km, at about Mach 1.5, seconds after it passes Mach 1.
- The sideways load on the airframe is $N = C_{N\alpha}\,\alpha\,q\,A$. Engineers manage $q\alpha$ with wind-biased steering, load relief and the throttle bucket.
:::
