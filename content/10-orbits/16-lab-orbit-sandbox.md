---
id: lab-orbit-sandbox
title: "Lab: Orbit Sandbox and Mission Planner"
summary: A simulator lab in which you fly a Hohmann transfer by hand, catch a target that's ahead of you, and plan a transfer from the Earth to Mars.
kind: lab
minutes: 115
prereqs:
  - rendezvous
  - interplanetary
  - numerical-integration
exercises:
  - orbital-maneuvers
  - rendezvous
  - interplanetary
  - two-body-problem
  - numerical-integration
objectives:
  - Predict how a prograde, retrograde or radial burn reshapes an orbit, and check the prediction in a live propagator
  - Fly a two-burn transfer, compare its Δv with the ideal Hohmann value, and say how exact the first burn has to be
  - Rendezvous with a target spacecraft by means of a phasing orbit, and correct the approach when it misses
  - Choose a departure date and burn for an Earth–Mars transfer, and find the launch window
  - Watch energy being conserved, and work out what a poor integrator does to it
practice:
  - read-the-panel
  - price-of-a-bad-step
  - near-enough
  - one-more-lap
  - missed-mars
  - straight-up
terms:
  - osculating-orbit
notes: SIM LAB. Widgets orbit-sandbox (Earth-centered propagator; exact universal-variable Kepler arcs between impulsive
  burns, plus RK4/Euler for comparison; missions free / hohmann / rendezvous) and orbit-mission-planner (Sun-centered,
  circular coplanar Earth and Mars, prograde v∞ departure from Earth's center). Achievements apoapsis-raised,
  hohmann-done, hohmann-efficient, rendezvous-done, mars-arrival. Physics checked in tests/orbit-lab.test.ts.
---

In June 1965 Jim McDivitt, flying Gemini 4, tried to hold his capsule next to the spent upper stage of his own rocket, which was drifting along close by. He pointed the capsule at it and thrust toward it, and the stage drifted farther away. So he thrust harder, and it moved farther away still. By the time he'd used a large share of his maneuvering propellant, mission control told him to stop.

Nothing was broken. McDivitt was flying the way a pilot flies, and in orbit a pilot's instincts are wrong. Thrusting toward something ahead of you raises your orbit, and a higher orbit is a slower one, so the harder you chase, the more you fall behind. The [rendezvous](lesson:rendezvous) lesson showed this on paper. Here you get to feel it with your own hands on the controls.

There are three missions in a live simulator: a Hohmann transfer up to a higher orbit, a rendezvous with a spacecraft a little way ahead of you, and a transfer from the Earth to Mars. Before each burn I'll ask you to predict what it will do, and then the simulator will tell you whether you were right.

## Burns and the shape of an orbit

The sandbox puts the spacecraft in the course's reference orbit: 400 km up, circular, moving at $7.67\,\text{km/s}$ and taking about 92 minutes per lap. (The sandbox measures altitude from the Earth's mean radius, 6,371 km, as the first orbit lessons did, so this orbit's radius is 6,771 km, not the 6,778 km of the last few lessons.) The Earth is drawn to scale, which is worth a look on its own, because a low orbit turns out to be a thin skin wrapped around the planet.

The solid curve is the [[osculating-orbit]]. It's the conic the spacecraft would follow from this instant on if nothing but the Earth's gravity acted on it, and between burns it doesn't change at all. The burns here are [[impulsive-maneuver|impulsive]], meaning each one changes the velocity instantly and leaves the position where it was. So every burn starts a new conic, and that new conic has to pass *through the point where the burn was made*. Keep that in mind, because it decides the answer to the first question.

::::step[Prograde raises the other side]{auto="apoapsis-raised"}
:::think
You're in the circular 400 km orbit and you make a short [[prograde]] burn of 100 m/s. Which part of the orbit goes up: the part where you are, or somewhere else? And where's the new [[periapsis]]?

---

During an instantaneous burn the altitude can't change, so you're still at 400 km. And right after a prograde burn your velocity still points horizontally, because you only added speed along the direction you were already going. A horizontal velocity means you're at an apsis, the highest or lowest point of the orbit. Which one? You're now going faster than the circular speed for this radius, too fast to stay at this height, so from here the orbit can only climb. This point is the *lowest* point of the new orbit, the periapsis, still at 400 km. The energy you added shows up half an orbit away, where the apoapsis rises, to about 765 km for 100 m/s, the kind of number you'll work out for yourself in the quick check after this step.
:::

:::sim[Try it]
Leave the propagator on Kepler. Set prograde and a Δv, press **Burn now**, and watch where the "Ap" marker appears. The step is done when you've raised the far side to 1,000 km or more while keeping periapsis at 400 km. Then try radial out and radial in. You'll see that these tilt the orbit's long axis and move both apsides at once, which makes them a poor way to change altitude.
:::

::widget{name="orbit-sandbox"}
::::

```problem
id: apo-after-prograde
level: 2
quick: true
params:
  dv: {range: [50, 400], step: 25}
derived:
  mu: 398600
  r: 6371 + 400
  vc: sqrt(mu / r)
  vp: vc + dv / 1000
  a: 1 / (2 / r - vp^2 / mu)
  ra: 2 * a - r
  za: ra - 6371
  raKm: round(ra, 0)
  zaKm: round(za, 0)
prompts:
  - |
    You're in a 400 km circular orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$) and you burn ${{dv}}\,\text{m/s}$ prograde. Predict the new apoapsis altitude, then fly the burn and compare.
  - |
    A ${{dv}}\,\text{m/s}$ prograde burn is made from the 400 km circular parking orbit. To what altitude does the opposite side of the orbit rise? Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$.
answer: za
unit: km
hints:
  - The burn point becomes the periapsis. Find the new speed there, then get the semi-major axis from [[vis-viva-equation|vis-viva]], $v^2 = \mu(2/r - 1/a)$.
  - $r_a = 2a - r_p$.
solution: |
  Start with the speed you have. The circular speed at $r = {{r}}\,\text{km}$ is $v_c = \sqrt{\mu/r} = {{vc:5}}\,\text{km/s}$, and the burn adds to it, so right afterward $v_p = {{vp:5}}\,\text{km/s}$.

  Now we need the size of the new orbit, and vis-viva, $v^2 = \mu(2/r - 1/a)$, connects the speed at a point to the semi-major axis. Divide by $\mu$ and rearrange so that $1/a$ stands alone, $1/a = 2/r - v_p^2/\mu$, then turn both sides upside down:

  $$a = \frac{1}{2/r - v_p^2/\mu} \approx {{a:5}}\,\text{km}$$

  The burn point is the periapsis, and the two apsides together span the major axis, $r_p + r_a = 2a$. So $r_a = 2a - r \approx {{raKm}}\,\text{km}$, which is an altitude of $z_a = {{zaKm}}\,\text{km}$. At this height the first 100 m/s added at the bottom lifts the top by about 365 km, and each 100 m/s after that lifts it a little more than the one before. The simulator's readout should agree with you to within the rounding of the slider.
```

::::step[Watch the energy]
The panel shows the [[specific-orbital-energy|specific energy]] $\varepsilon = v^2/2 - \mu/r$ to six figures, and the bottom right corner of the drawing shows the [[specific-angular-momentum|specific angular momentum]] $h$ and how far the energy has drifted since the last burn. Between burns the two-body problem conserves both $\varepsilon$ and $h$ exactly, and the default propagator gets that right for a simple reason: it doesn't integrate anything. It solves [[keplers-equation|Kepler's equation]], in its universal-variable form (which covers hyperbolas too), straight from the state at the last burn to the current time. So a thousand orbits cost the same as one, and there's no error to pile up.

The other two propagators are [[euler-method|Euler's method]] and [[runge-kutta|RK4]], which you met in [numerical integration](lesson:numerical-integration). They do what most simulations do, which is to take small steps in time and add up the motion step by step. That's where errors creep in, and it's worth seeing how.

:::sim[Break it on purpose]
In free flight, switch the propagator to **Euler** (20 s steps) at 300× and watch for a few orbits. Then try **RK4** with the same step, and finally go back to **Kepler**.
:::

:::think
Euler's method makes the orbit grow on every lap, with no burn at all. Why should it grow, and not shrink or wobble? Compare the direction the velocity has at the start of each step with the direction it ought to be turning toward during the step.

---

Euler's method moves the spacecraft along the velocity it had at the *start* of the step, which is a straight line tangent to the orbit. But a tangent line always leaves a circle on the outside. So every step lands a little too high, and it arrives there carrying the speed the spacecraft should only have had lower down. Both the energy and the angular momentum creep upward, step after step, and the orbit spirals out.

How bad is it? With the same 20 s step, Euler's method gains nearly 20% in energy on the first lap alone, which is more than a thousand kilometers of height. RK4 samples the force at four points within each step and cancels the error up to fourth order, and at 20 s steps its drift is about one part in $10^9$ per orbit, far too small to see in the orbit itself. An exact step like the Kepler one works only while a perfectly round Earth does all the pulling. Mission tools have to add the bulge, the drag and the Moon, so they integrate, with high-order methods that adjust their own step, and very long runs use a [[symplectic-integrator|symplectic integrator]], which keeps the energy error bounded however long you run it.
:::
::::

```problem
id: read-the-panel
level: 2
params:
  dv: {range: [160, 600], step: 20}
  al: {range: [15, 70], step: 1}
derived:
  mu: 398600
  r: 6771
  vc: sqrt(mu / r)
  vt0: vc + dv / 1000 * cosd(al)
  vr0: dv / 1000 * sind(al)
  h: round(r * vt0, 1)
  eps: round((vt0^2 + vr0^2) / 2 - mu / r, 5)
  ek: abs(eps)
  vt: h / r
  f: 1000 * (vt - vc)
  v2: 2 * (eps + mu / r)
  vr: sqrt(v2 - vt^2)
  vrm: 1000 * vr
  ans: atan2(vrm, f) * 180 / pi
require: [vr0 > 0.12]
prompt: |
  This one is half done, and you finish it.

  A friend made one burn from the 400 km circular orbit and swears it was prograde. But the panel shows the low point of the orbit under 400 km, so it can't have been. Say the simulator also kept a log, with more digits than the panel, and that it has this for the moment after the burn: $\varepsilon = -{{ek:.5f}}\,\text{km}^2/\text{s}^2$ and $h = {{h:.1f}}\,\text{km}^2/\text{s}$. As the burn ended the spacecraft began to climb. Which way did the burn point?

  **First,** the horizontal part. The burn didn't change the radius, $6{,}771\,\text{km}$, and only the horizontal part of the velocity counts in $h$. So the horizontal speed is now $h/r = {{vt:.5f}}\,\text{km/s}$. It was $\sqrt{\mu/r} = {{vc:.5f}}$ before, so the burn added ${{f:.1f}}\,\text{m/s}$ forward.

  **Second,** find the vertical part, which $h$ knows nothing about. That's yours, with $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.

  How many degrees above the horizontal did the burn point?
answer: ans
unit: °
abs: 1.5
hints:
  - The energy doesn't care about direction. What speed does it give at this radius?
  - You have the whole speed and its horizontal part. Keep all the digits, because their squares are nearly equal.
solution: |
  The [[specific-orbital-energy|energy]] $\varepsilon = v^2/2 - \mu/r$ holds the whole speed, whichever way it points, so that's where to look for the part that $h$ leaves out:

  $$v^2 = 2\left(\varepsilon + \frac{\mu}{r}\right) = 2\left(-{{ek:.5f}} + \frac{398{,}600}{6{,}771}\right) \approx {{v2:.5f}}\,\text{km}^2/\text{s}^2$$

  Take away the square of the horizontal part and the root of what's left is the vertical speed:

  $$v_r = \sqrt{ {{v2:.5f}} - {{vt:.5f}}^2 } \approx {{vr:.4f}}\,\text{km/s}$$

  There was no vertical speed on the circle, so all of that, about ${{vrm:.0f}}\,\text{m/s}$, came from the burn. With ${{f:.1f}}\,\text{m/s}$ forward, the burn pointed

  $$\arctan\frac{ {{vrm:.0f}} }{ {{f:.1f}} } \approx {{ans:.0f}}°$$

  above the horizontal. The square alone doesn't tell above from below, and a burn pointing that far below would have left the same $\varepsilon$ and $h$. That's why you had to be told that the spacecraft was climbing.
```

```problem
id: price-of-a-bad-step
level: 3
params:
  d: {range: [20, 200], step: 10}
  D: {range: [20, 90], step: 5}
  S: {range: [10, 60], step: 5}
  w: {range: [6, 14], step: 1}
derived:
  r: 6771
  v: 7.6726
  fake: d / 10
  rate: fake / 86400
  dt: rate * r * 1000 / (2 * (v * 1000)^2)
  us: dt * 1e6
  secs: D * 86400
  steps: secs / dt
  run: steps / (S * 1e6) / 3600
  ans: w - run
  sz: abs(ans)
require: [run < 24, sz > 1.2]
prompt: |
  A small satellite in the 400 km circular orbit sinks a little every day because of the drag of the thin air up there. A student wants to simulate that, and has written a propagator with Euler's method. But you've seen what Euler's method does to an orbit with no drag at all: it climbs. How small must the step be, before the false climb stops hiding the true descent?
steps:
  - ask: |
      Start with one step on a circular orbit of radius $r$ and speed $v$, with no drag. Euler's method moves the spacecraft $v\,\Delta t$ along the tangent, and adds the acceleration it had at the start, $v^2/r$ toward the center, times $\Delta t$ to the velocity. How much energy per kilogram does the step add? The step is short, so keep the lowest power of $\Delta t$ that survives.
    lhs: \Delta\varepsilon
    answer: v^4 * dt^2 / r^2
    vars: {v: [5, 9], r: [5, 9], dt: [0.1, 0.5]}
    symbols: {dt: \Delta t}
    catch:
      - {answer: v^4 * dt^2 / (2 * r^2), say: "That's half of it. The step raises the speed and it raises the height too. Have you counted both?"}
      - {answer: v^4 * dt^2 / (4 * r^2), say: "Each part, the kinetic and the potential, comes to more than that. Go over the squares again."}
    hints:
      - Both changes are at right angles to what was there, so use Pythagoras for the new distance and for the new speed.
      - "The kinetic part is quick. For the potential part, the new distance is $r\\sqrt{1 + (v\\,\\Delta t/r)^2}$. Expand its inverse, and remember that $\\mu = v^2r$ on a circle."
    solution: |
      The kick is at right angles to the velocity, so the new speed comes from Pythagoras, $v'^2 = v^2 + (v^2\Delta t/r)^2$, and the kinetic energy goes up by

      $$\frac12\,\frac{v^4\Delta t^2}{r^2}$$

      The move is at right angles to the radius, so $r' = r\sqrt{1 + (v\,\Delta t/r)^2}$, and $1/r' \approx (1/r)\left(1 - \tfrac12 v^2\Delta t^2/r^2\right)$. The potential energy $-\mu/r$ goes up by

      $$\frac{\mu}{r} \times \frac12\,\frac{v^2\Delta t^2}{r^2} = \frac12\,\frac{v^4\Delta t^2}{r^2}$$

      since $\mu/r = v^2$ on a circle. The two are equal, and together they make $\Delta\varepsilon = v^4\Delta t^2/r^2$. It's a square, so it's positive every time, and nothing ever cancels it.
  - ask: |
      The real satellite sinks ${{d}}\,\text{m}$ a day. The student will put up with a false climb of a tenth of that. How long may the step be, in microseconds? Take $r = 6{,}771\,\text{km}$ and $v = 7.6726\,\text{km/s}$.
    answer: us
    unit: µs
    tolerance: 0.03
    hints:
      - Turn the energy gained in a step into a gain in radius. On a circle $\varepsilon = -v^2/2$, and $a = -\mu/2\varepsilon$, so a small fractional change in one is the same fraction of the other.
      - How many steps are there in a second?
    solution: |
      The size of an orbit goes as $1/|\varepsilon|$, so the radius grows by the same fraction as the energy changes. On a circle $|\varepsilon| = v^2/2$, so one step adds

      $$\Delta r = r\,\frac{\Delta\varepsilon}{v^2/2} = \frac{2v^2\Delta t^2}{r}$$

      There are $1/\Delta t$ steps in a second, so the false climb goes at $2v^2\Delta t/r$. It may be ${{fake}}\,\text{m}$ in 86,400 s, which is ${{rate:3}}\,\text{m/s}$, and in meters and seconds

      $$\Delta t = \frac{ {{rate:3}} \times 6.771\times10^6 }{2 \times 7{,}672.6^2} \approx {{dt:3}}\,\text{s}$$

      or ${{us:3}}$ microseconds.
  - ask: |
      The computer takes ${{S}}$ million steps a second. The run has to cover ${{D}}$ days in orbit, and it's wanted in ${{w}}$ hours. How many hours are there to spare? Make it negative if the run will be late.
    answer: ans
    unit: h
    abs: 0.7
    hints:
      - How many steps are there in the whole run?
    solution: |
      ${{D}}$ days are ${{secs:int}}\,\text{s}$, and at ${{us:3}}$ microseconds a step that's about ${{steps:3}}$ steps. At ${{S}}$ million a second they take ${{run:.1f}}$ hours, out of ${{w}}$. That leaves ${{ans:.1f}}$ hours.

      Even if it would be done in time, I wouldn't run it. Adding up that many tiny steps brings in rounding errors of its own, and [RK4](lesson:numerical-integration) with a step of a few seconds does the same job before you've let go of the key.
```

```problem
id: straight-up
type: self
level: 3
prompt: |
  A colleague is about to fly the sandbox from the 400 km circular orbit to a 1,000 km circular orbit, and writes: "I want to go up, so I'll point the engine straight down and burn 300 m/s. That sends me up to 1,000 km, and I'll sort out the rest when I'm there."

  Write back before they press the button. Tell them what orbit they'd really get, with the heights of its highest and lowest points (the speed on the 400 km circle is $7.673\,\text{km/s}$, and the Earth's radius is $6{,}371\,\text{km}$). Say what would happen to a real spacecraft on it. Then tell them what to fly instead, with the numbers they need to set.
rubric:
  - A burn straight up leaves h as it was and hardly changes the energy, so the orbit keeps nearly the same size and gets lopsided
  - The heights are about 675 km at the top and about 145 km at the bottom (within 15 km or so)
  - At 145 km a real spacecraft meets enough air to come down within a short time
  - "Recommends two prograde burns half a lap apart, about 161 m/s and then about 158 m/s, about 319 m/s in all"
solution: |
  You won't get to 1,000 km that way. A burn straight up has no sideways part, so $h$ stays what it was, and the speed only goes from $7.673$ to $\sqrt{7.673^2 + 0.3^2} \approx 7.679\,\text{km/s}$, which is hardly any energy. The orbit stays about the size it was and gets lopsided. Its eccentricity is the upward speed over the circular speed, $e = 0.3/7.673 \approx 0.0391$, and with $h$ unchanged $h^2/\mu$ is still $6{,}771\,\text{km}$. So the apsides are at

  $$\frac{6{,}771}{1 - 0.0391} \approx 7{,}047\,\text{km} \qquad\text{and}\qquad \frac{6{,}771}{1 + 0.0391} \approx 6{,}516\,\text{km}$$

  That's 676 km up at the top and 145 km up at the bottom, three quarters of a lap after your burn. The simulator has no air in it and will let you go around forever. A real spacecraft would lose height at every pass through the air down there, and it would come down within weeks.

  Burn forward instead. Set 161 m/s prograde and press **Burn now**, and the far side of the orbit goes up to 1,000 km while this side stays at 400. Then set 158 m/s, prograde again, and press **At apoapsis**. That's 319 m/s for the whole trip, hardly more than the 300 you were going to spend on getting less than halfway.

  (If you got the two heights by way of $\varepsilon$ and $a$, that's as good.)
```

## A Hohmann transfer by hand

Now for a real job. You're in the 400 km circular orbit and you want to be in a circular orbit at some higher altitude, anywhere up to geostationary, and you want to get there on as little Δv as you can. The benchmark is the [[hohmann-transfer]] from [orbital maneuvers](lesson:orbital-maneuvers), and the first step of this lab has already shown you why it works. One prograde burn here stretches the orbit until its far side touches the target altitude. Then, half an orbit later at that apoapsis, a second prograde burn brings you up to circular speed for the new radius, and the orbit rounds out.

Each burn makes up the difference between the speed you have and the speed you need, and the [[vis-viva-equation|vis-viva equation]] from [orbital energy](lesson:vis-viva) gives every one of those speeds. It needs just two things, how far out you are and the orbit's semi-major axis:

$$v^2 = \mu\left(\frac{2}{r} - \frac{1}{a}\right)$$

On a circle $a = r$, and it comes down to the circular speed $\sqrt{\mu/r}$, as it should. Now call your starting radius $r_1$ and the target's $r_2$. The transfer ellipse touches both circles, so its long axis reaches from one to the other and its semi-major axis is their average, $a_t = (r_1 + r_2)/2$. At the bottom you're moving at the circular speed for $r_1$, and you need the ellipse's speed there, which is higher. At the top the ellipse delivers you at its own speed for $r_2$, which is too slow for a circular orbit at that height, and the second burn makes up the shortfall:

$$
\begin{aligned}
\Delta v_1 &= \sqrt{\mu\left(\frac{2}{r_1} - \frac{1}{a_t}\right)} - \sqrt{\frac{\mu}{r_1}} \\
\Delta v_2 &= \sqrt{\frac{\mu}{r_2}} - \sqrt{\mu\left(\frac{2}{r_2} - \frac{1}{a_t}\right)}
\end{aligned}
$$

Between the two burns you coast for half the period that [[keplers-third-law|Kepler's third law]] gives the transfer ellipse, $\pi\sqrt{a_t^3/\mu}$.

You need the size of the first burn before you can fly it.

```problem
id: hohmann-first-burn
level: 1
cases:
  - {z2: 1000, name: "a 1,000 km circular orbit"}
  - {z2: 5000, name: "a 5,000 km circular orbit"}
  - {z2: 20200, name: "the GPS altitude of 20,200 km"}
  - {z2: 35786, name: "geostationary altitude (35,786 km)"}
derived:
  mu: 398600
  r1: 6371 + 400
  r2: 6371 + z2
  a: (r1 + r2) / 2
  v1: sqrt(mu / r1)
  vp: sqrt(mu * (2 / r1 - 1 / a))
  dv1: 1000 * (vp - v1)
prompts:
  - |
    You'll fly a Hohmann transfer from the 400 km circular orbit to {{name}}. How large is the first (prograde) burn? Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$, and give the answer in m/s, ready to set in the sandbox.
  - |
    Before you fly mission A to {{name}}, work out the size of the first burn of the Hohmann transfer that starts from the 400 km circular orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$). Give it in m/s.
answer: dv1
unit: m/s
hints:
  - The transfer ellipse has $r_p = {{r1}}\,\text{km}$ and $r_a = {{r2}}\,\text{km}$, so $a = (r_p + r_a)/2$.
solution: |
  The transfer ellipse touches the starting orbit at $r_1 = {{r1}}\,\text{km}$ and the target at $r_2 = {{r2}}\,\text{km}$, and its semi-major axis is the average of the two, $a = {{a}}\,\text{km}$.

  Right now you're moving at the circular speed, $v_1 = \sqrt{\mu/r_1} = {{v1:5}}\,\text{km/s}$. What you need is the speed at the periapsis of the transfer ellipse, and vis-viva gives it from $r_1$ and the ellipse's $a$:

  $$v_p = \sqrt{\mu\left(\frac{2}{r_1} - \frac{1}{a}\right)} = {{vp:5}}\,\text{km/s}$$

  The burn is the difference, $\Delta v_1 = v_p - v_1$, which comes to ${{dv1}}\,\text{m/s}$, prograde.
```

::::step[Fly the Hohmann]{auto="hohmann-done"}
:::sim[Mission A]
Pick a target altitude. Start with 1,000 km, then try GEO. Work out $\Delta v_1$ by hand, set it, and press **Burn now**. (The slider covers everything from 0.1 to 3,000 m/s, so a big burn is hard to set exactly. Drag it close, then hold **+** or **−** to walk to your number.) Then work out $\Delta v_2$, set it, and press **At apoapsis**: that schedules the burn for the exact moment and marks it with a diamond. Turn up the time warp and watch the burn happen. The step is done when both apsides are within 1% of the target radius. If you miss, a small correction burn at an apsis will tidy the orbit up.
:::

::widget{name="orbit-sandbox" mission="hohmann"}
::::

::::step[Match the ideal]{auto="hohmann-efficient"}
The panel compares your total Δv with the ideal Hohmann value. From 400 km to GEO that's 3,857 m/s, made of 2,399.4 m/s for the first burn and 1,457.2 m/s for the second, with about 5 h 17 min of coasting in between. The step is done if you arrive within 5% of the ideal.

::measure{id="hohmann-dv" label="Your total Δv to the target orbit" unit="m/s"}

:::think
Suppose you get the first burn right but fire the second one 20 minutes *early*, still prograde and still the right size. Do you end up in a circular orbit at the target altitude? What would it take to fix the orbit afterward, and why would that cost more?

---

No. Twenty minutes before apoapsis you're still below the target altitude and still climbing, so your velocity isn't horizontal. Add speed along that sloping velocity and you get an orbit whose apoapsis is higher, somewhere ahead of you, and whose periapsis is lower, somewhere behind: an ellipse, not the circle you wanted.

You can fix it with one burn, made where the new orbit crosses the target altitude, but almost all of that burn goes into turning the velocity back to horizontal, and Δv spent turning the velocity, instead of lengthening it, does nothing for the energy. If you were going to GEO, it costs about 370 m/s. Two smaller burns at the new apsides, one to raise the low side and one to lower the high side, do the same job for about half that, and either way it's Δv the ideal transfer never spends. That's why the Hohmann burns sit at the apsides. There the velocity is horizontal, so every meter per second goes straight into moving the far side of the orbit. The [[oberth-effect]] helps too: the first burn is made where the spacecraft is moving fastest, which is where a given Δv adds the most energy.
:::
::::

```problem
id: near-enough
level: 3
cases:
  - {z2: 1000}
  - {z2: 2000}
  - {z2: 5000}
  - {z2: 10000}
  - {z2: 20200}
  - {z2: 35786}
params:
  p: {choice: [1, 1.5, 2, 3]}
  s: {range: [3, 45], step: 1}
derived:
  mu: 398600
  r1: 6771
  r2: 6371 + z2
  rl: r2 * (1 - p / 100)
  vc: 1000 * sqrt(mu / r1)
  vg: 1000 * sqrt(mu * (2 / r1 - 2 / (r1 + r2)))
  vl: 1000 * sqrt(mu * (2 / r1 - 2 / (r1 + rl)))
  room: vg - vl
  ans: room - s
  sz: abs(ans)
require: [sz > 2.5, sz < 16]
prompt: |
  In the sandbox the engine gives you exactly the Δv you set. A real one doesn't. This one, on the first burn of a transfer from the 400 km circular orbit to a circular orbit at ${{z2}}\,\text{km}$, may quit early and leave you up to ${{s}}\,\text{m/s}$ short. It never gives too much.

  The customer accepts a circular orbit whose radius is up to ${{p}}\%$ smaller than the one ordered, and the second burn can round out the orbit wherever the first one takes you. Can you do without a correction burn on the way? Answer with the margin in m/s: how much larger the shortfall could be before the customer said no. Make it negative if you do need the correction.

  Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$.
answer: ans
unit: m/s
abs: 1
hints:
  - The customer talks about a radius and the engine about a speed. Which burn decides how far out you get, and what does it have to be for the lowest orbit they'd take?
  - Work out the speed at the bottom of the transfer ellipse twice, once for each radius. The two are close together, so keep them to a tenth of a meter per second.
solution: |
  The first burn decides how high the far side of the orbit goes, so turn the customer's radius into a first burn, and do it twice. The radius ordered is ${{r2}}\,\text{km}$, and the smallest they'll take is ${{p}}\%$ less, ${{rl:.0f}}\,\text{km}$. Vis-viva at the bottom, with $a = (r_1 + r_2)/2$, gives the speed each of them needs at $r_1 = 6{,}771\,\text{km}$:

  $$v = \sqrt{398{,}600\left(\frac{2}{6{,}771} - \frac{2}{6{,}771 + r_2}\right)}$$

  That's ${{vg:.1f}}\,\text{m/s}$ for the full radius and ${{vl:.1f}}\,\text{m/s}$ for the smallest one. So the burn may fall short by ${{room:.1f}}\,\text{m/s}$, and the engine may fall short by ${{s}}$, which leaves a margin of ${{ans:.1f}}\,\text{m/s}$.

  It isn't ${{p}}\%$ of the burn. For a low target the burn is small and the slack is several times that, and for a high one the burn is large and the slack is well under it, because out there a meter per second at the bottom moves the top by tens of kilometers.
```

## Rendezvous by phasing

Mission B puts a target in your own 400 km orbit, a few degrees ahead of you. McDivitt's instinct says speed up and close the gap. But speeding up raises your orbit and makes your period longer, so the target, still going around at the old rate, pulls away. That's exactly what happened to him.

The way out, from [rendezvous](lesson:rendezvous), is a [[phasing-orbit]], and it works backward from instinct. You make a small retrograde burn, which drops you into a slightly lower orbit. A lower orbit has a shorter period, so you come back around to the burn point a little early, and if you've picked the burn right, "a little early" is exactly when the target, still on its old period, arrives at that same point. Then a prograde burn of the same size puts you back in the circular orbit, right beside it.

The strip below the main view shows where you are as seen from the target, in its [[lvlh-frame]]. Along-track runs horizontally, with the direction of flight to the right, and "up" runs vertically. The curves are the same loops and drifts that the [[clohessy-wiltshire-equations]] gave in the rendezvous lesson, only now they're driven by your own burns.

How big should the burn be? The trick is to ask how long the phasing lap must take, and work back from that. The lap time fixes the size of the phasing orbit, because by Kepler's third law, $T = 2\pi\sqrt{a^3/\mu}$, the period depends on nothing but the semi-major axis. The size then fixes the speed the phasing orbit has at your position, by vis-viva, $v^2 = \mu(2/r - 1/a)$, and the burn is the difference between that speed and the one you have now.

```problem
id: phasing-burn
level: 2
params:
  theta: {choice: [2, 3, 4, 5]}
derived:
  mu: 398600
  r: 6371 + 400
  T: 2 * pi * sqrt(r^3 / mu)
  Tph: T * (1 - theta / 360)
  aph: cbrt(mu * (Tph / (2 * pi))^2)
  v1: sqrt(mu / r)
  va: sqrt(mu * (2 / r - 1 / aph))
  dv: 1000 * (v1 - va)
  zp: 2 * aph - r - 6371
prompt: |
  A target is ${{theta}}°$ ahead of you in the same 400 km circular orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$). You want to meet it after exactly one lap of a phasing orbit that starts and ends at your present position. How large is the retrograde burn that puts you into the phasing orbit, in m/s?
answer: dv
unit: m/s
hints:
  - In one lap of the phasing orbit the target has to cover $360° - {{theta}}°$, so the phasing period is $T(1 - \theta/360°)$.
  - Get the phasing orbit's $a$ from Kepler's third law, $T = 2\pi\sqrt{a^3/\mu}$, then its speed at your position, which is its apoapsis, from vis-viva, $v^2 = \mu(2/r - 1/a)$.
solution: |
  First the period of the orbit you're in now: $T = 2\pi\sqrt{r^3/\mu} = {{T:5}}\,\text{s}$. The target is ${{theta}}°$ ahead of the meeting point, so while you fly one full lap it has to cover only $360° - {{theta}}°$. Your lap must therefore be that fraction of a full period. Kepler's third law, $T = 2\pi\sqrt{a^3/\mu}$, solved for $a$, then gives the size of the phasing orbit:

  $$T_\text{ph} = T\left(1 - \frac{ {{theta}} }{360}\right) \approx {{Tph:5}}\,\text{s}, \qquad a_\text{ph} = \sqrt[3]{\mu\left(\frac{T_\text{ph}}{2\pi}\right)^2} \approx {{aph:5}}\,\text{km}$$

  Your present position becomes the apoapsis of the phasing orbit, since you slow down there and drop below it everywhere else. Vis-viva at that point gives $v_a = \sqrt{\mu(2/r - 1/a_\text{ph})} = {{va:5}}\,\text{km/s}$, against the $v_1 = {{v1:5}}\,\text{km/s}$ you have now, so the burn is $\Delta v = {{dv:3}}\,\text{m/s}$ retrograde, and the same again, prograde, one lap later. It's worth checking the bottom of the phasing orbit: its periapsis is at ${{zp:3}}\,\text{km}$, safely above the dense atmosphere.
```

::::step[Catch the target]{auto="rendezvous-done"}
:::sim[Mission B]
Keep the target 3° ahead. Work out the phasing burn, make it retrograde with **Burn now**, then schedule the same Δv prograde **At apoapsis**, one lap later. Watch the strip: you drop below the target, slide ahead of where you were relative to it, and come back up beside it. The step is done when you're within 2 km of the target and moving at less than 2 m/s relative to it. If the first pass leaves you a few kilometers short, repeat the maneuver with a burn of a few tenths of a m/s; the shortcut just after this step tells you how much.
:::

::widget{name="orbit-sandbox" mission="rendezvous"}

:::think
Right after the retrograde burn, the strip shows you moving *backward* along-track, away from a target that's ahead of you, before you start to gain on it. Why does slowing down make you fall behind first, and then let you catch up?

---

For the first few moments you're simply slower than the target, so the gap opens. But the lower speed isn't enough to hold your altitude, so you start falling toward the Earth, and the fall trades potential energy for speed. Within a quarter of an orbit you're below the target and moving *faster* than it, and on average you go around the planet in less time, because lower orbits are faster orbits. Over a whole lap what you gain outweighs what you lost at the start, which is why the loop on the strip curls back and you arrive on time.
:::
::::

Suppose the first pass leaves you a few kilometers behind. You could work out a fresh phasing orbit from scratch, but for a gap this small there's a shortcut. In the rendezvous lesson, a small push $\delta v$ along the track shifted the chaser by $6\pi\,\delta v/n$ every lap, where $n$ is the rate at which the orbit turns, in radians per second.

:::think
You're a distance $d$ behind the target, and you want to be beside it one lap from now. How large a retrograde burn does that take? Write it with the period $T$ of the orbit.

```formula
lhs: \delta v
answer: d / (3 * T)
vars: [d, T]
catch:
  - answer: d / T
    say: That's the speed for crossing the gap in a straight line, with nothing else going on. In orbit the push also changes how long your lap takes, and that does more.
  - answer: d / (6 * pi * T)
    say: The rate n isn't 1/T. How many radians are there in a lap?
  - answer: 2 * d / (3 * T)
    say: Look at n again. A whole lap is 2π radians, so n = 2π/T.
```

---

The orbit turns through $2\pi$ radians in a period, so $n = 2\pi/T$, and the shift in one lap is

$$\frac{6\pi\,\delta v}{n} = 3T\,\delta v$$

It has to equal the gap, so

$$\delta v = \frac{d}{3T}$$

You make that burn retrograde, and undo it with the same burn prograde one lap later. At 400 km it's only 0.6 m/s for a 10 km gap, which is why rendezvous thrusters are so feeble.
:::

```problem
id: trim-drift
level: 3
params:
  d: {range: [2, 20], step: 1}
derived:
  mu: 398600
  r: 6371 + 400
  T: 2 * pi * sqrt(r^3 / mu)
  dv: 1000 * d / (3 * T)
prompt: |
  After phasing, you're ${{d}}\,\text{km}$ behind the target in the same 400 km circular orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$). For a small retrograde burn $\delta v$, the period changes by $\Delta T/T = 3\,\delta v/v$. What burn, in m/s, closes the gap in exactly one orbit?
answer: dv
unit: m/s
hints:
  - Over one lap you gain the distance the target covers in the time $\Delta T$ that you save, $v\,\Delta T$.
  - Substitute $\Delta T = 3T\,\delta v / v$, and the speed $v$ cancels.
solution: |
  First, where does the factor $3\,\delta v/v$ come from? Two small steps. A small tangential burn changes your speed without moving you, so hold $r$ fixed and differentiate vis-viva, $v^2 = \mu(2/r - 1/a)$. The $2/r$ term doesn't change, and on a circular orbit $\mu/a = v^2$, so

  $$2v\,\delta v = \frac{\mu}{a^2}\,\delta a = v^2\,\frac{\delta a}{a} \qquad\Longrightarrow\qquad \frac{\delta a}{a} = \frac{2\,\delta v}{v}$$

  And the period goes as $T \propto a^{3/2}$, so a small fractional change in $a$ changes $T$ by one and a half times as much: $\Delta T / T = \tfrac32\,\delta a/a = 3\,\delta v / v$.

  Now the gain. You come around $\Delta T$ sooner than the target, and in that time the target covers $v\,\Delta T$, which is the distance you've gained on it. Put in $\Delta T = 3T\,\delta v/v$ and the speed cancels, leaving a gain of $3T\,\delta v$ per lap. Set that equal to the gap $d$ and solve for $\delta v$. With $T = {{T}}\,\text{s}$,

  $$\delta v = \frac{d}{3T} = \frac{ {{d}} \times 1{,}000 }{3 \times {{T}} } \approx {{dv:3}}\,\text{m/s}$$

  Burn it retrograde, coast one lap, and burn it again prograde. A few tenths of a meter per second moves you by kilometers, and that's why proximity operations use small thrusters fired in short pulses, and why McDivitt's hard pushes went so badly.
```

```problem
id: catch-up-slow-down
type: self
level: 2
prompts:
  - |
    A friend watching the replay of your mission B says: "You wanted to catch something ahead of you, so why did you fire *backward*?" Answer in three or four sentences, without equations.
  - |
    Explain why a spacecraft that wants to catch a target ahead of it in the same circular orbit burns retrograde, and why burning toward the target, as Gemini 4 did, makes the gap grow.
rubric:
  - A retrograde burn lowers the orbit, and a lower orbit has a shorter period, so the chaser completes laps faster
  - The initial loss of speed is temporary, because falling inward converts height into speed
  - Burning toward the target (prograde) raises the orbit and lengthens the period, so the target pulls ahead
  - A matching burn in the other direction, once the gap is closed, restores the original orbit
solution: |
  Firing backward lowers the orbit a little. In the lower orbit the spacecraft falls closer to the Earth, picks up speed as it falls, and goes around in less time than the target, so after a lap or two it has caught up. Then a second burn, the opposite way, puts it back in the target's orbit right beside the target. Firing toward the target does the reverse: it raises the orbit, which is bigger and slower, so the target pulls away. That's what happened on Gemini 4. At the moment of the burn "faster" and "higher" go together, and a higher orbit is a slower one.
```

```problem
id: one-more-lap
level: 3
cases:
  - {side: ahead of you, s: 1, back: retrograde, why: "It's still ahead, so you have to gain on it, and that takes an orbit entered from the circle by a retrograde burn"}
  - {side: ahead of you, s: 1, back: retrograde, why: "It's still ahead, so you have to gain on it, and that takes an orbit entered from the circle by a retrograde burn"}
  - {side: behind you, s: -1, back: prograde, why: "You've gone past it, so you have to let it gain on you, and that takes an orbit entered from the circle by a prograde burn"}
params:
  b: {range: [5, 18], step: 0.5}
  g: {range: [20, 260], step: 5}
derived:
  mu: 398600
  r: 6771
  T: 2 * pi * sqrt(r^3 / mu)
  k: 3 * T / 1000
  need: g / k
  tot: s * need
  ans: b - tot
  extra: k * b
  sz: abs(ans)
require: [sz > 1.5, sz < 22, need > 1.5, "abs(need - b) > 1.5", "s > 0 || g < k * b - 40"]
prompt: |
  You're flying mission B, in the 400 km circular orbit with a period of ${{T:int}}\,\text{s}$. You burned ${{b}}\,\text{m/s}$ retrograde, went around once, and you've just come back to the place where you burned. But the first burn was the wrong size. The strip shows the target ${{g}}\,\text{km}$ {{side}}, at your own height, and you haven't touched the engine since.

  You'll make one burn now, coast for one more lap, and then round out your orbit beside the target. What should the burn be right now, in m/s? Make it positive for prograde and negative for retrograde.
answer: ans
unit: m/s
abs: 0.4
hints:
  - What orbit are you in at this moment? It isn't the target's.
  - First work out how far your speed here should be from the circular speed for the coming lap. Then compare it with how far it is now.
solution: |
  The shortcut $\delta v = d/(3T)$ counts from the circular orbit, and you aren't in it. You're still ${{b}}\,\text{m/s}$ slower than circular at this point. So work out how the coming lap should differ from circular, and then take account of where you already are.

  {{why}}. To shift by ${{g}}\,\text{km}$ in a lap, its size would be

  $$\frac{d}{3T} = \frac{ {{g}} \times 1{,}000 }{3 \times {{T:int}} } \approx {{need:.1f}}\,\text{m/s}$$

  {{back}}.

  You want to go from ${{b}}\,\text{m/s}$ under the circular speed to ${{need:.1f}}\,\text{m/s}$ on the {{back}} side of it, and with prograde counted as positive that's a burn of ${{ans:.1f}}\,\text{m/s}$.

  If you'd burned as though you were starting from the circle, the ${{b}}\,\text{m/s}$ from last time would have carried you about ${{extra:.0f}}\,\text{km}$ too far forward.
```

## To Mars

The second simulator zooms out until the Sun is in the middle. The Earth and Mars go around it on circular orbits in the same plane. That's a simplification: the real orbits are slightly eccentric (Mars's has $e = 0.093$) and tilted to each other by 1.85°, and that's why no two real windows are quite alike.

You get two controls. One is the **departure day**, which sets how far Mars is ahead of the Earth when you leave (the phase angle $\varphi$). The other is the **departure** [[hyperbolic-excess-velocity|$v_\infty$]], the speed you have left over once you've climbed out of the Earth's gravity, which is added along the Earth's direction of motion. The planets' own gravity is left out entirely. Is that fair? In the reasoning of [[patched-conics]], the departure hyperbola at the Earth and the arrival hyperbola at Mars both lie inside the planets' [[sphere-of-influence|spheres of influence]], and at this scale those are dots. So from out here the trip is just an ellipse around the Sun.

The question to settle before launching is where Mars has to be when you leave. The transfer takes you halfway around the Sun, and Mars keeps moving the whole time, so it has to start ahead of you by just the right amount to be at the far end when you get there.

```problem
id: mars-phase
level: 2
cases:
  - {body: Mars, a2: 1.524}
  - {body: Ceres, a2: 2.766}
  - {body: Jupiter, a2: 5.203}
derived:
  at: (1 + a2) / 2
  tof: 0.5 * at^1.5
  days: 365.26 * tof
  T2: a2^1.5
  phi: 180 - 360 * tof / T2
prompt: |
  Plan a Hohmann transfer from the Earth (circular orbit, 1 AU) to {{body}} (circular orbit, ${{a2}}\,\text{AU}$). In years and AU, Kepler's third law reads $T = a^{3/2}$. How many degrees ahead of the Earth must {{body}} be at departure?
answer: phi
unit: °
abs: 1
hints:
  - The transfer takes half the period of an ellipse with $a = (1 + {{a2}})/2\,\text{AU}$.
  - During the flight {{body}} moves $360° \times t/T_2$, and it has to end up where you arrive, 180° from where you left.
solution: |
  The transfer ellipse stretches from 1 AU out to ${{a2}}\,\text{AU}$, so its semi-major axis is the average, $a_t = (1 + {{a2}})/2 = {{at}}\,\text{AU}$. You fly only the outbound half of it, so the flight takes half its period:

  $$t = \tfrac12 a_t^{3/2} \approx {{tof}}\,\text{yr} \approx {{days:int}}\,\text{days}$$

  Meanwhile {{body}} is going around on its own orbit, with period $T_2 = {{a2}}^{3/2} = {{T2}}\,\text{yr}$, so during the flight it moves through $360° \times {{tof}}/{{T2}}$. You arrive 180° from where you left, and {{body}} has to be there too. So it has to start that far short of 180°:

  $$\varphi = 180° - 360° \times \frac{ {{tof}} }{ {{T2}} } \approx {{phi:int}}°$$

  ahead of the Earth. (For Mars, the interplanetary lesson found 259 days and about 44°.)
```

::::step[Fly the Hohmann to Mars]{auto="mars-arrival"}
:::sim[Plan, then launch]
From [interplanetary transfers](lesson:interplanetary), the Hohmann figures are $v_\infty \approx 2.94\,\text{km/s}$, about 259 days in flight, and Mars about 44° ahead at departure. Set the $v_\infty$, then move the departure day until the phase angle matches, and press **Launch**. The dashed curve is the planned path and the dashed ring marks where Mars will be at closest approach, so line the two up. The step is done when the spacecraft passes within Mars's sphere of influence, about 577,000 km. The departure day moves in half-day steps and Mars covers about 2 million km a day, so expect to fiddle with both controls.
:::

::widget{name="orbit-mission-planner"}

::measure{id="mars-day-vinf" label="Departure day and v∞ that reached Mars" unit="day, km/s"}
::::

::::step[Find the window]
Switch on **Show me the window**. The strip plots, for every departure day, how close the current $v_\infty$ brings the spacecraft to Mars, and the dips are the launch windows. The green bands mark departures that pass within 2 million km of Mars, which is close enough for a small mid-course correction to finish the job.

:::sim[Explore]
Raise $v_\infty$ to 4 km/s and then to 5 km/s. The window moves a little later and gets *narrower*, because the path now cuts across Mars's orbit instead of just grazing it, so the timing has to be more exact. Look also for a second, slower dip, where the spacecraft would meet Mars on its way back inward. Whenever you reach Mars, note the time of flight and the arrival $v_\infty$, and record the fastest transfer you can make reach it.
:::

::measure{id="fast-transfer" label="Fastest transfer that reached Mars, and its v∞" unit="days, km/s"}

:::think
The dips in the strip come back about every 780 days, whatever $v_\infty$ you pick. Where does that number come from, and why is it longer than either planet's year?

---

A window needs a particular phase angle, so it comes back whenever the Earth has gained one full lap on Mars. The Earth goes around once in 365.26 days, which is $0.986°$ a day, and Mars once in 687.0 days, which is $0.524°$ a day. The two go around the same way at not very different rates, so the Earth gains on Mars by only about $0.462°$ a day, and a whole lap of 360° takes $360/0.462 \approx 780$ days to build up, or about 26 months. In letters, the Earth gains $360°/T_E - 360°/T_M$ a day, and dividing that into 360° gives the [[synodic-period]]:

$$T_\text{syn} = \frac{1}{1/T_E - 1/T_M} = \frac{1}{1/365.26 - 1/687.0} \approx 780\ \text{days}$$

A faster transfer changes *where in the cycle* the window falls (and, in this model with a tangential burn, makes it narrower), but it can't shorten the cycle. And speed has a real price. A higher $v_\infty$ means a bigger [[trans-mars-injection]] burn at the Earth, and it means arriving faster at Mars, which a [[capture-burn]] or aerobraking then has to soak up.
:::
::::

```problem
id: missed-mars
level: 3
cases:
  - {side: ahead of, s: 1, big: large, when: later}
  - {side: behind, s: -1, big: small, when: earlier}
params:
  X: {range: [8, 70], step: 1}
derived:
  aM: 228.0
  ang: 2 * asind(X / (2 * aM))
  gain: 360 / 365.26 - 360 / 687.0
  days: ang / gain
  ans: s * days
prompt: |
  You launch for Mars in the planner with the Hohmann $v_\infty$ of $2.94\,\text{km/s}$, on a day you picked by eye. After 259 days the spacecraft just touches Mars's orbit, on the far side of the Sun from where it left, exactly as it should. But Mars isn't there. It's ${{X}}$ million km {{side}} the spacecraft, measured straight across.

  You'd like to hit it on the next try, with the same $v_\infty$. By how many days should you move the departure? Make it positive for later and negative for earlier. (Mars's orbit has a radius of $228$ million km and a period of $687.0$ days. The Earth's period is $365.26$ days.)
answer: ans
unit: days
tolerance: 0.03
hints:
  - If you leave a day later, does the spacecraft still arrive in the same place? What moves, besides Mars?
  - Everything about the flight stays the same except the angle by which Mars leads the Earth on the day you go. How fast does that angle change, and which way?
solution: |
  It's tempting to divide the miss by Mars's speed. But if you leave a day later, the Earth has moved on as well, and the whole transfer ellipse turns with it, so the arrival point moves too. What counts is Mars's lead over the Earth at departure, and a miss at the far end is the error in that lead, degree for degree.

  Seen from the Sun, ${{X}}$ million km across at a radius of 228 million km is

  $$2\arcsin\frac{ {{X}} }{2 \times 228} \approx {{ang:.2f}}°$$

  Mars was {{side}} the spacecraft, so its lead was too {{big}} by that much. The Earth goes around faster, so it eats into the lead, by $360°/365.26 - 360°/687.0 \approx {{gain:.4f}}°$ a day. To set it right you leave

  $$\frac{ {{ang:.2f}} }{ {{gain:.4f}} } \approx {{days:.1f}}\,\text{days}$$

  {{when}}, which makes the answer ${{ans:.1f}}$.
```

:::recap
- An impulsive burn changes the orbit *on the other side*: a prograde burn raises the far apsis, a retrograde burn lowers it, and radial burns mostly rotate the orbit. Burns are best made at the apsides, where the velocity is horizontal.
- Between burns the two-body problem conserves $\varepsilon$ and $h$ exactly. An analytic Kepler step preserves them, forward Euler spirals outward, and RK4 with small steps is adequate for a while.
- A Hohmann transfer to a higher orbit is two prograde burns, one at periapsis and one half an orbit later at apoapsis, and costs 3.86 km/s from 400 km to GEO.
- To catch a target ahead, the chaser first slows down: a retrograde burn enters a phasing orbit with a shorter period, and $\delta v = d/(3T)$ closes a small gap $d$ in one lap.
- The Earth–Mars Hohmann transfer needs $v_\infty \approx 2.94\,\text{km/s}$ and 259 days, with Mars 44° ahead at departure, and a window comes about every 780 days.
:::
