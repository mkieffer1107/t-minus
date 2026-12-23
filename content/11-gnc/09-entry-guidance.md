---
id: entry-guidance
title: "Entry Guidance: Flying a Hypersonic Glider"
summary: How a vehicle coming in from orbit is steered to its landing site by rolling its lift from one side to the other.
tier: deep
minutes: 110
prereqs:
  - reentry
  - gnc-architecture
  - rotational-dynamics
exercises:
  - reentry
  - circular-motion
  - rotational-dynamics
objectives:
  - Explain how the bank angle sets the vertical lift and so the range, and compute the bank that holds an equilibrium glide
  - Explain bank reversals and how they control the cross-range, and judge whether a landing site can be reached
  - Describe drag-profile tracking guidance, derive the range from the drag, and find the edges of the corridor
  - Explain how Starship's flaps control its attitude, and find how far its center of mass may move before they can't
practice:
  - time-to-reverse
  - how-far-is-a-glide
  - two-piece-profile
  - this-pass-or-the-next
  - pinch-point
  - cargo-in-the-nose
  - why-reverse
terms:
  - bank-angle-modulation
  - cross-range
  - entry-guidance
  - drag-reference-profile
  - bank-reversal
notes: L cos φ vertical, L sin φ lateral. Shuttle's S-turns; Apollo and MSL guided entries. Starship's four
  flaps as drag surfaces controlling pitch/roll/yaw while belly-first. Deep dive, no widget; about 2,200 words.
  Starship entry guidance is not public, so hedged throughout.
---

Every Mars lander before 2012 came in unguided. Once it reached the top of the atmosphere it went wherever its speed and the air took it, so the mission had to find a patch of Mars that was safe to land on everywhere inside an ellipse of the order of a hundred kilometers long.

Curiosity, in August 2012, steered. Its capsule had its center of mass set off to one side, so it flew slightly cocked, at an angle, and that gave it a little lift. By rolling that lift from side to side on the way down, it shrank its landing ellipse to about 20 km by 7 km, small enough to fit inside Gale Crater, beside the mountain it had come to climb.

Its algorithm descended from the one that brought the Apollo capsules home, and the Space Shuttle used a more elaborate relative of it. All three rest on one idea: in [[atmospheric-entry]] a vehicle can't change how much lift it has, but it can choose which way the lift points. Making that choice, moment by moment, is [[entry-guidance]]. Starship does something different again, and we'll come to it at the end.

## Rolling the lift vector

A vehicle coming in at hypersonic speed flies at a fixed angle of attack, its trim angle, which is set by the offset of its center of mass if it's a capsule or by its control surfaces if it has wings. With the angle fixed, the vehicle has no say over how big its lift and drag are at any instant, and their ratio, the [[lift-to-drag-ratio]] $L/D$, stays put:

| Vehicle | $L/D$ at hypersonic speed |
|---|:--:|
| Apollo capsule | roughly 0.3 |
| Curiosity's capsule | about 0.24 |
| Space Shuttle | about 1 |

What the vehicle can change, quickly, with small thrusters, is its **bank angle** $\varphi$, the angle it has rolled through about its velocity. The lift is always square to the velocity, so as the vehicle rolls, the lift swings around the velocity like the hand of a clock, and it splits into a vertical part and a sideways part:

$$\text{vertical lift} = L\cos\varphi, \qquad \text{sideways lift} = L\sin\varphi$$

Steering this way is [[bank-angle-modulation]]. At $\varphi = 0$ all of the lift holds the vehicle up, at $90°$ all of it pushes sideways, and at $180°$ the vehicle is upside down and its lift pushes it down. The left half of the drawing below shows the lift as you'd see it looking along the velocity, split into its two parts.

Why would the vertical part decide where the vehicle lands? Look at the forces along the vertical on a vehicle flying nearly level, at speed $v$ and a distance $r$ from Earth's center. To hold its height it has to go around a circle of radius $r$, and that takes an inward acceleration of exactly $v^2/r$, the [[centripetal-acceleration]] of [circular motion](lesson:circular-motion).

:::think
Gravity and the lift are the only forces along the vertical. How much vertical lift does each kilogram of the vehicle need?

```formula
lhs: \frac{L}{m}\cos\varphi
answer: g - v^2 / r
vars: [g, v, r]
catch:
  - answer: g
    say: That's for something flying slowly, or over a flat Earth. This path curves downward all the time. What makes it curve?
  - answer: g + v^2 / r
    say: Then the net force would point away from the Earth. Which way does it have to point on a circle?
  - answer: v^2 / r - g
    say: Check the sign. At a low speed the lift has to point up.
```

---

Gravity pulls inward with $g$ per kilogram, the vertical lift pushes outward with $(L/m)\cos\varphi$, and the difference has to be what the circle needs:

$$g - \frac{L}{m}\cos\varphi = \frac{v^2}{r} \qquad\Longrightarrow\qquad \frac{L}{m}\cos\varphi = g - \frac{v^2}{r}$$
:::

Every term is an acceleration, in m/s². A vehicle that holds this balance neither dives nor climbs, and it's said to be flying an **equilibrium glide**.

The $v^2/r$ is the part of the weight that the curving path takes care of. A vehicle this fast is partly in orbit, [falling around the planet](lesson:gravitation) while the ground curves away beneath it, and lift only has to make up the rest. At orbital speed $v^2/r = g$ and no lift is needed at all, which is just what an orbit is. At low speed lift has to carry nearly the whole weight, as an airliner's wings do. And as the entry bleeds the speed away, the right-hand side grows, so the vertical lift has to grow with it. The right half of the drawing shows the balance for the numbers of the example below.

::figure[Left: the lift seen along the velocity. Rolling to a bank angle φ splits it into a vertical part L cos φ and a sideways part L sin φ, and banking the other way gives the same vertical part. Right: the equilibrium glide, in which the relief from flying a curved path and the vertical lift together match gravity.]{src="figures/entry-guidance-bank.svg" alt="Left: the vehicle seen along its velocity, with the lift vector L rolled by a bank angle phi from the vertical, resolved into a vertical part L cos phi and a sideways part L sin phi; a dashed mirror vector at minus phi has the same vertical part and the opposite sideways part. Right: the vehicle seen from the side on a path curving with Earth. Gravity of 9.6 meters per second squared points down; pointing up, the relief from the curved path, v squared over r equal to 5.6, and the vertical lift, 4.0, add up to match it."}

Now bank a little less than the balance asks. There's more vertical lift than the glide needs, so the vehicle climbs into thinner air, where the drag is weaker, loses its speed more gently and travels farther. Bank a little more and it sinks into denser air, brakes harder and comes down short. So the bank angle controls the range: roll toward wings-level to stretch it, farther over to cut it short.

:::example[Banking to hold a glide]
A glider like the Shuttle ($L/D = 1$) is at $70\,\text{km}$, moving at $6{,}000\,\text{m/s}$, with a drag deceleration of $8\,\text{m/s}^2$. Take $g = 9.6\,\text{m/s}^2$ at that altitude and $r = 6{,}441\,\text{km}$. What bank angle gives an equilibrium glide?

---

The glide balance ties the bank to three things: gravity, the speed and the lift. The first two are given and the lift isn't, but we have the drag and $L/D$, so we can get it. Start with the part of the weight the curving path takes care of, $v^2/r = 6{,}000^2/(6.441\times10^6) = 5.59\,\text{m/s}^2$. That's more than half of $g$ already, so lift only has to supply the rest, $9.6 - 5.59 = 4.0\,\text{m/s}^2$.

How much lift is there? It's $L/D$ times the drag, and the drag per kilogram is just the deceleration the vehicle feels, so

$$\frac{L}{m} = \frac{L}{D}\cdot\frac{D}{m} = 1 \times 8 = 8\,\text{m/s}^2$$

and the bank has to tip just enough of that upward:

$$\cos\varphi = \frac{4.0}{8} = 0.50 \quad\Longrightarrow\quad \varphi = 60°$$

Half the lift holds the glide. The other component, $8\sin 60° = 6.9\,\text{m/s}^2$, pushes sideways, and it's bigger than the part holding the vehicle up. It doesn't go away, and dealing with it is the next section.
:::

```problem
id: glide-bank
level: 2
quick: true
params:
  V: {range: [4000, 7000], step: 250}
  D: {range: [5, 15], step: 1}
  ld: {range: [0.8, 1.2], step: 0.1}
derived:
  r: 6441000
  cen: V^2 / r
  need: 9.6 - cen
  lift: ld * D
  phi: acosd(need / lift)
require: need < 0.95 * lift
prompts:
  - |
    A glider with $L/D = {{ld}}$ is flying at $70\,\text{km}$ ($r = 6{,}441\,\text{km}$, $g = 9.6\,\text{m/s}^2$) at ${{V}}\,\text{m/s}$, and its drag deceleration is ${{D}}\,\text{m/s}^2$. What bank angle, in degrees, holds it in an equilibrium glide?
  - |
    An entry vehicle with $L/D = {{ld}}$ is moving at ${{V}}\,\text{m/s}$ at $70\,\text{km}$ altitude ($r = 6{,}441\,\text{km}$, local $g = 9.6\,\text{m/s}^2$) and feels a drag deceleration of ${{D}}\,\text{m/s}^2$. Find the bank angle at which it neither climbs nor dives.
answer: phi
unit: °
tolerance: 0.03
hints:
  - The vertical lift per kilogram has to make up what the curving path leaves of gravity, $g - v^2/r$.
  - The lift per kilogram is $L/D$ times the drag deceleration.
solution: |
  First find how much of the weight the curving path takes care of, and what that leaves for lift to carry:

  $$\frac{v^2}{r} = \frac{ {{V}}^2 }{6.441\times10^6} = {{cen:3}}\,\text{m/s}^2, \qquad g - \frac{v^2}{r} = {{need:3}}\,\text{m/s}^2$$

  The lift available is $L/D$ times the drag deceleration, ${{ld}} \times {{D}} = {{lift:3}}\,\text{m/s}^2$, and the bank has to tip just enough of it upward:

  $$\cos\varphi = \frac{ {{need:3}} }{ {{lift:3}} } \quad\Longrightarrow\quad \varphi = {{phi:3}}°$$

  As the vehicle slows, $v^2/r$ shrinks, so it needs more vertical lift, and $\varphi$ has to come down toward zero.
```

```problem
id: lateral-accel
level: 1
params:
  ld: {range: [0.2, 1.2], step: 0.1}
  D: {range: [5, 20], step: 1}
  phi: {range: [20, 75], step: 5}
derived:
  vert: ld * D * cosd(phi)
  lat: ld * D * sind(phi)
prompts:
  - |
    An entry vehicle with $L/D = {{ld}}$ is decelerating at ${{D}}\,\text{m/s}^2$ from drag and flying at a bank angle of ${{phi}}°$. What sideways acceleration does its lift give it?
  - |
    The bank angle is ${{phi}}°$, $L/D = {{ld}}$, and the drag deceleration is ${{D}}\,\text{m/s}^2$. Find the lateral (sideways) acceleration from the lift.
answer: lat
unit: m/s²
hint: The lift per kilogram is $L/D$ times the drag deceleration, and the sideways part of it is that times $\sin\varphi$.
solution: |
  The lift per kilogram is $L/D$ times the drag deceleration, $(L/D)(D/m)$. At a bank of ${{phi}}°$ the sideways share of it is the sine:

  $$a_{\text{side}} = \frac{L}{D}\cdot\frac{D}{m}\sin\varphi = {{ld}} \times {{D}} \times \sin {{phi}}° = {{lat:3}}\,\text{m/s}^2$$

  The vertical part is ${{vert:3}}\,\text{m/s}^2$. Rolling moves lift from one part to the other and never changes the total.
```

## Bank reversals and cross-range

The sideways push in the example, $6.9\,\text{m/s}^2$, lasts as long as the bank does. In one minute it moves the vehicle $\tfrac12 \times 6.9 \times 60^2 \approx 12{,}400\,\text{m}$, about 12 km, off its original ground track, and the drift grows as the square of the time. But guidance can put it to use, because the sign of the bank is free: since $\cos\varphi = \cos(-\varphi)$, banking left or right by the same angle gives the same vertical lift and opposite sideways pushes.

:::think
Say the guidance has picked $|\varphi|$ to get the range right. How should it pick the sign, so that it also ends up on target sideways?

---

It banks toward the side the target is on and lets the drift build up. The drift carries the vehicle across the line that leads to the target, and when the [[cross-range]] error on the far side passes a threshold, the vehicle rolls through wings-level to the same bank on the other side, a [[bank-reversal]], and drifts back. The threshold, called a deadband, is made narrower as the vehicle slows, so the zigzag closes in on that line as the energy runs out.

Each reversal costs something. The roll passes through $\varphi \approx 0$ (or is flown the other way around, through $180°$), so for some seconds the vertical lift isn't what the range needs, and guidance keeps the number of reversals small.
:::

The Space Shuttle's entries show this plainly: a handful of large S-turns, typically about four reversals, each a roll from a steep bank on one side to a steep bank on the other. The steep banks do a second job, too. With less of its lift holding it up, the vehicle sinks into denser air and brakes harder, so the S-turns also get rid of energy a winged vehicle doesn't need.

How far sideways a vehicle can reach depends steeply on $L/D$. A capsule returning from orbit can steer a few tens of kilometers, or more than a hundred with an $L/D$ of 0.3. The Shuttle was designed for about 2,000 km, so that it could return to its launch site after one orbit from a polar launch, and that requirement shaped its large delta wing. The number is easy to check. A polar launch would have left from Vandenberg, at about $35°$ north. During one orbit, about 90 minutes, the Earth turns $22.5°$ under the orbit, and at that latitude $22.5°$ of longitude is about 2,000 km of ground between the track and the launch site.

```problem
id: time-to-reverse
level: 2
params:
  V: {range: [5500, 7000], step: 100}
  D: {range: [6, 10], step: 0.5}
  ld: {range: [0.9, 1.2], step: 0.05}
  c: {range: [10, 40], step: 5}
derived:
  cen: V^2 / 6441000
  need: 9.6 - cen
  lift: ld * D
  cosphi: need / lift
  phi: acosd(cosphi)
  side: lift * sind(phi)
  t: sqrt(2000 * c / side)
  dv: D * t
require: [cosphi < 0.8, cosphi > 0.45, dv < 0.14 * V, abs(phi - 45) > 2]
prompt: |
  This one is half done, and you finish it.

  A winged vehicle with $L/D = {{ld}}$ is gliding at $70\,\text{km}$, where $r = 6{,}441\,\text{km}$ and $g = 9.6\,\text{m/s}^2$. It's doing ${{V}}\,\text{m/s}$, the drag slows it at ${{D}}\,\text{m/s}^2$, and it's heading straight for its runway. Now it rolls to the bank that holds its height. How many seconds later is it ${{c}}\,\text{km}$ off its line, which is where the guidance is set to roll it over to the other side?

  **First,** the vertical lift it needs, for each kilogram:

  $$g - \frac{v^2}{r} = 9.6 - \frac{ {{V}}^2 }{6.441\times10^6} \approx {{need:4}}\,\text{m/s}^2$$

  **Second,** the lift it has, $ {{ld}} \times {{D}} = {{lift:4}}\,\text{m/s}^2$. So $\cos\varphi \approx {{cosphi:3}}$.

  **Third,** the rest of the lift pushes it off the line. Take that push as steady while it lasts.
answer: t
unit: s
tolerance: 0.03
hints:
  - The sideways part goes with $\sin\varphi$.
  - It starts with no sideways speed.
solution: |
  The bank is $\varphi = \arccos {{cosphi:3}} \approx {{phi:3}}°$, and the part of the lift that's left over for pushing sideways is

  $$ {{lift:4}} \times \sin {{phi:3}}° \approx {{side:3}}\,\text{m/s}^2$$

  Starting with no sideways speed, it covers a distance $y = \tfrac12at^2$, so

  $$t = \sqrt{\frac{2y}{a}} = \sqrt{\frac{2 \times {{c}} \times 1{,}000}{ {{side:3}} }} \approx {{t:3}}\,\text{s}$$

  In that time the drag takes about ${{dv:2}}\,\text{m/s}$ off the speed, a small part of it, so treating the push as steady was fair. Rolling over at that moment doesn't stop the drift. The vehicle is moving sideways by now, and it goes on out for as long again before it starts back, so the guidance has to act well before the error is as large as it's allowed to get.
```

```problem
id: this-pass-or-the-next
level: 3
cases:
  - {lat: 28.5}
  - {lat: 34.9}
  - {lat: 40}
  - {lat: 46}
params:
  T: {range: [89, 96], step: 1}
  X: {range: [400, 1600], step: 50}
  C: {range: [400, 900], step: 50}
derived:
  vg: 2 * pi * 6371000 * cosd(lat) / 86400
  shift: vg * T * 60 / 1000
  next: shift - X
  best: min(X, abs(next))
  margin: C - best
  far: abs(margin)
  sep: abs(X - next)
require: [next > 100, far > 60, sep > 100]
prompt: |
  A winged spacecraft is in an orbit that passes over both poles, and it goes around once in ${{T}}$ minutes. It's to land at a runway at latitude ${{lat}}°$ north, on a pass on which it's heading due north. During the entry it can steer up to ${{C}}\,\text{km}$ to either side of the line it would otherwise follow.

  If the crew comes down on this pass, the runway will lie ${{X}}\,\text{km}$ to the west of that line. They could also stay up for one more orbit and come down on the next pass instead. How much cross-range will the vehicle have in hand if they choose the better of the two? If neither pass can reach the runway, give what's missing on the better one as a negative number.
answer: margin
unit: km
abs: 20
hints:
  - The orbit stays where it is while the Earth turns under it. How far does the runway move in one orbit, and which way?
  - The speed of the ground at that latitude is worked out in [circular motion](lesson:circular-motion).
solution: |
  The plane of the orbit stays put and the Earth turns beneath it, so between one pass and the next it's the runway that moves, toward the east. The ground at ${{lat}}°$ goes around a circle of radius $R\cos {{lat}}°$ once a day ([circular motion](lesson:circular-motion)):

  $$\frac{2\pi \times 6.371\times10^6 \times \cos {{lat}}°}{86{,}400} \approx {{vg:3}}\,\text{m/s}$$

  and in ${{T}}$ minutes that carries the runway about ${{shift:4}}\,\text{km}$ east. It's ${{X}}\,\text{km}$ west of the line now, so on the next pass it will be ${{shift:4}} - {{X}} \approx {{next:4}}\,\text{km}$ to the east.

  The better pass needs ${{best:4}}\,\text{km}$ of cross-range, and the vehicle has ${{C}}$, so it has ${{margin:3}}\,\text{km}$ in hand. If that's negative they need another runway, or a wait of about half a day until the runway comes around under the other side of the orbit.
```

```problem
id: why-reverse
type: self
level: 2
prompts:
  - |
    A student proposes flying the entry at zero bank angle all the way down, "so all the lift is used to stay up". Explain what goes wrong with range control, and how real entry guidance uses the bank angle instead.
  - |
    Explain why entry guidance banks the vehicle at all, why it flies bank *reversals* instead of holding one constant bank angle, and what decides when a reversal happens.
rubric:
  - The lift magnitude is fixed by the trim angle of attack; the bank angle sets only its direction, with L cos φ vertical (range) and L sin φ lateral (cross-range)
  - Flying at φ = 0 gives maximum vertical lift and so a fixed (maximum) range, with no way to shorten it to reach the target
  - Any φ ≠ 0 produces sideways drift; the sign of φ is free since cos φ = cos(−φ), so guidance reverses the bank when the cross-range error leaves a deadband that narrows as the speed falls
  - (Bonus) Drag-profile tracking chooses |φ| to hold the drag that gives the right range
solution: |
  At a fixed trim angle of attack the vehicle can't change how much lift it has, only which way it points. Flying at $\varphi = 0$ puts all of it into the vertical, which gives the longest possible glide. But that pins the range at its maximum and leaves nothing to correct it with. Real guidance chooses $|\varphi|$ so that the *vertical* part, $L\cos\varphi$, gives the right range, for example by tracking a drag profile.

  Any bank other than zero also pushes sideways with $L\sin\varphi$, so the vehicle drifts off its track. Since $\cos\varphi$ is the same for $+\varphi$ and $-\varphi$, guidance is free to flip the sign without touching the range. It does so whenever the cross-range error leaves a deadband that narrows as the vehicle slows, and that produces the Shuttle's S-turns and brings the vehicle onto the line to the target.
```

## Choosing the drag chooses the range

That leaves the size of the bank. How does the guidance decide what $|\varphi|$ should be? Apollo's guidance, which Curiosity reused, steered to a reference trajectory worked out beforehand. The Shuttle's method is the easiest to follow on paper, and we can rebuild the heart of it.

For most of an entry, drag is by far the biggest force along the path (gravity's share along a nearly level path is small), so the vehicle slows at the rate its drag sets. From here on I'll use $D$ for the drag deceleration, the drag force per kilogram, in m/s², so that

$$\frac{dv}{dt} \approx -D$$

The ground range is $s = \int v\,dt$, an integral over time, and we'd rather have it in terms of speed, which falls steadily all the way down.

:::think
Take one small step of the way, in which the vehicle loses a little speed, $\delta v$, while the drag is $D$. How much ground does it cover?

```formula
lhs: \delta s
answer: v * dv / D
vars: [v, dv, D]
symbols: {dv: \delta v}
catch:
  - answer: dv / D
    say: That's how long it takes. How far does it get in that time?
  - answer: v * D * dv
    say: Then more drag would carry it farther. How long does it take to lose that speed?
```

---

At the rate $D$, losing $\delta v$ takes a time $\delta v/D$, and in that time the vehicle covers $v$ times as much ground, $\delta s = v\,\delta v/D$. (Losing a meter per second takes the same time at any speed if the drag is the same, but it's done over more ground when the vehicle is fast.)
:::

Now add up the steps. The equation above says $dt = -dv/D$, and as time runs forward the speed falls from $v_0$ to $v_f$:

$$s = \int v\,dt = \int_{v_0}^{v_f} v\left(-\frac{dv}{D}\right) = \int_{v_f}^{v_0} \frac{v}{D(v)}\,dv$$

The minus sign got used up turning the limits around, and the range comes out positive, as it has to.

Now read the result backward. If you decide in advance what the drag should be at every speed, you've decided the range. High drag stops the vehicle in a short distance, and low drag lets it run on a long way.

The simplest case is a stretch flown at constant drag. Then $D$ comes out of the integral, the integral of $v$ is $v^2/2$, and

$$s = \frac{1}{D}\left[\frac{v^2}{2}\right]_{v_f}^{v_0} = \frac{v_0^2 - v_f^2}{2D}$$

which is the familiar $v^2 = v_0^2 - 2as$ of uniform deceleration, as it should be. For a feel of the size, slowing from 6,000 to 3,000 m/s at a steady $8\,\text{m/s}^2$ covers $(6{,}000^2 - 3{,}000^2)/(2 \times 8) = 1.69\times10^6\,\text{m}$, or 1,690 km. Double the drag and that's halved.

So the Shuttle's guidance planned a [[drag-reference-profile]] $D_{\text{ref}}(v)$, a curve of drag against speed built from a few simple pieces, whose range integral matched the distance it still had to fly.

```problem
id: range-constant-drag
type: expression
level: 1
vars: {v0: [3000, 7500], vf: [500, 2900], D: [3, 25]}
prompt: |
  An entry vehicle holds a constant drag deceleration $D$ while it slows from $v_0$ to $v_f$, and drag is the only significant force along its path. Write the ground range it covers.
lhs: s
symbols: {v0: v_0, vf: v_f}
catch:
  - answer: (v0 - vf)^2 / (2*D)
    say: The difference of the squares isn't the square of the difference.
  - answer: (v0^2 - vf^2) / D
    say: Look for the one-half that comes out of the integral of v.
answer: (v0^2 - vf^2) / (2*D)
answerTex: \frac{v_0^2 - v_f^2}{2D}
solution: |
  Drag alone slows the vehicle, so $dv/dt = -D$, and the range is $s = \int v\,dt$. Changing the variable to speed with $dt = -dv/D$ turns that into $s = \int_{v_f}^{v_0} \frac{v}{D}\,dv$. With $D$ constant it comes out of the integral, and the integral of $v$ is $v^2/2$:

  $$s = \frac{v_0^2 - v_f^2}{2D}$$

  Double the drag and the range is halved, and that's the handle drag-profile guidance uses.
```

```problem
id: drag-for-range
level: 2
params:
  V0: {range: [5000, 7000], step: 250}
  Vf: {range: [2000, 3500], step: 250}
  R: {range: [600, 1600], step: 100}
derived:
  D: (V0^2 - Vf^2) / (2 * R * 1000)
  Dg: D / 9.81
prompt: |
  The guidance has to cover ${{R}}\,\text{km}$ of range while the vehicle slows from ${{V0}}\,\text{m/s}$ to ${{Vf}}\,\text{m/s}$. What constant drag deceleration, in m/s², should the reference profile hold over this stretch?
answer: D
unit: m/s²
hint: Turn $s = (v_0^2 - v_f^2)/(2D)$ around to give $D$, and put the range in meters.
solution: |
  Solve the constant-drag range for $D$, with the range in meters so that the answer comes out in m/s²:

  $$D = \frac{v_0^2 - v_f^2}{2s} = \frac{ {{V0}}^2 - {{Vf}}^2 }{2 \times {{R}} \times 10^3} = {{D:3}}\,\text{m/s}^2 \approx {{Dg:2}}\,g$$

  For comparison, Shuttle entries held drag decelerations from about a third of a $g$ to about one $g$ through much of the hypersonic phase, so an answer well above $1\,g$ is more drag than the Shuttle held. If the heating or $g$ limits forbid that much drag at these speeds, this stretch has to run longer than planned, and another part of the profile has to take more drag to make up for it.
```

```problem
id: how-far-is-a-glide
level: 3
params:
  k: {range: [0.9, 1.3], step: 0.05}
  v0: {range: [7000, 7500], step: 50}
  vf: {range: [800, 1500], step: 100}
  f: {range: [0.45, 0.8], step: 0.01}
derived:
  gr: 9.6 * 6441000
  gr7: gr / 1e7
  A: gr - vf^2
  B: gr - v0^2
  L: ln(A / B)
  smax: k * 6441 / 2 * L
  X: round(f * smax, -2)
  c: X / smax
  phi: acosd(c)
prompt: |
  The simplest entry a winged vehicle can fly is an equilibrium glide from beginning to end, at one bank angle. It doesn't make the best use of the heat shield, but it tells you how far a glider can get, and you can do it on one page.

  Keep $g$ and $r$ constant, and take drag as the only force that matters along the path.
steps:
  - ask: |
      A vehicle with lift-to-drag ratio $k$ holds the glide at a bank angle $\varphi$. How large is the drag deceleration when its speed is $v$?
    lhs: D
    answer: (g - v^2 / r) / (k * cos(phi))
    vars: {g: [9.5, 9.8], v: [1000, 7500], r: [6400000, 6500000], k: [0.8, 1.5], phi: [0.1, 1.2]}
    symbols: {phi: \varphi}
    catch:
      - {answer: g - v^2 / r, say: "That's the vertical lift it needs. How much drag comes with it?"}
      - {answer: k * (g - v^2 / r) / cos(phi), say: "Which is larger on this vehicle, the lift or the drag? Check which way the ratio goes."}
    hints:
      - The vertical lift per kilogram has to be $g - v^2/r$.
      - The lift per kilogram is $k$ times the drag deceleration.
    solution: |
      The lift per kilogram is $kD$, and its vertical part has to carry what the curving path leaves of the weight:

      $$kD\cos\varphi = g - \frac{v^2}{r} \qquad\Longrightarrow\qquad D = \frac{g - v^2/r}{k\cos\varphi}$$

      Holding the glide leaves no choice about the drag. It's small at first and grows as the vehicle slows.
  - ask: |
      Now hold the wings level, $\varphi = 0$, and find the ground covered while the speed falls from $v_0$ to $v_f$.
    lhs: s
    answer: k * r / 2 * ln((g * r - vf^2) / (g * r - v0^2))
    vars: {k: [0.8, 1.5], r: [6400000, 6500000], g: [9.7, 9.8], v0: [6000, 7600], vf: [500, 3000]}
    symbols: {v0: v_0, vf: v_f}
    catch:
      - {answer: k * r / 2 * ln((g * r - v0^2) / (g * r - vf^2)), say: "This comes out negative. Look at the limits, or at the sign that comes with the substitution."}
      - {answer: k * r * ln((g * r - vf^2) / (g * r - v0^2)), say: "Nearly. The derivative of the square of v brings a 2 with it."}
    hints:
      - Each small loss of speed $\delta v$ covers $v\,\delta v/D$.
      - The top is, but for a constant, the derivative of the bottom. Try $u = g - v^2/r$.
    solution: |
      Put $D = (g - v^2/r)/k$ into the range integral:

      $$s = \int_{v_f}^{v_0}\frac{v}{D}\,dv = k\int_{v_f}^{v_0}\frac{v}{g - v^2/r}\,dv$$

      With $u = g - v^2/r$ we have $du = -2v\,dv/r$, so $v\,dv = -\tfrac12r\,du$, and what's left is the integral of $1/u$:

      $$s = \frac{kr}{2}\ln\frac{g - v_f^2/r}{g - v_0^2/r} = \frac{kr}{2}\ln\frac{gr - v_f^2}{gr - v_0^2}$$
  - ask: |
      A vehicle with $L/D = {{k}}$ begins its glide at ${{v0}}\,\text{m/s}$ and is down to ${{vf}}\,\text{m/s}$ when it starts to line up with the runway. Take $g = 9.6\,\text{m/s}^2$ and $r = 6{,}441\,\text{km}$. What's the farthest it can glide?
    answer: smax
    unit: km
    tolerance: 0.03
    solution: |
      With $gr = 9.6 \times 6.441\times10^6 \approx {{gr7:5}}\times10^7\,\text{m}^2/\text{s}^2$,

      $$s = \frac{ {{k}} \times 6{,}441}{2} \times \ln\frac{ {{gr7:5}}\times10^7 - {{vf}}^2 }{ {{gr7:5}}\times10^7 - {{v0}}^2 } \approx {{smax:3}}\,\text{km}$$

      Most of that is covered at the start, when the path itself carries nearly the whole weight and the vehicle needs hardly any lift. A small error in the starting speed changes the answer a good deal, for the same reason.
  - ask: |
      The runway is only ${{X}}\,\text{km}$ ahead. What single bank angle, held all the way, would bring the vehicle to it?
    answer: phi
    unit: °
    abs: 1.5
    hints:
      - How does the bank angle come into the drag, and what does that do to the range?
    solution: |
      In the first part $\cos\varphi$ stands beside $k$, and nowhere else. So banking does to the range just what a smaller $L/D$ would do, and the range is $s_{\max}\cos\varphi$:

      $$\cos\varphi = \frac{ {{X}} }{ {{smax:4}} } \approx {{c:3}} \qquad\Longrightarrow\qquad \varphi \approx {{phi:3}}°$$

      The rest of the lift pushes sideways, so in practice that bank would be flown to one side and then the other.
```

```problem
id: two-piece-profile
level: 2
params:
  v0: {range: [6200, 6900], step: 100}
  vb: {range: [4800, 5400], step: 100}
  vf: {range: [2400, 3000], step: 100}
  D1: {range: [4, 6.5], step: 0.5}
  s2t: {range: [600, 1100], step: 20}
  lim: {range: [10, 15], step: 0.5}
derived:
  s1: (v0^2 - vb^2) / (2 * D1) / 1000
  R: round(s1 + s2t, -1)
  s2: R - s1
  D2: (vb^2 - vf^2) / (2 * s2 * 1000)
  margin: lim - D2
  far: abs(margin)
require: [far > 0.8, D2 > D1 + 1]
prompt: |
  A winged vehicle is coming in at ${{v0}}\,\text{m/s}$. In ${{R}}\,\text{km}$ it has to be down to ${{vf}}\,\text{m/s}$, where the last phase of guidance takes over.

  Until it has slowed to ${{vb}}\,\text{m/s}$ the heat shield won't allow a drag deceleration of more than ${{D1}}\,\text{m/s}^2$. After that the heating is no longer the trouble, and the airframe is good for ${{lim}}\,\text{m/s}^2$. The planner wants to brake as hard as the heat shield allows first, and then hold one steady drag for the rest of the way.

  By how much does that second drag stay under the airframe's limit? Give a negative number if it's over.
answer: margin
unit: m/s²
abs: 0.35
hints:
  - How much of the distance is used up before the heating stops being a worry?
solution: |
  The distance is what ties the two pieces together, so see how much of it the first one uses. At a steady ${{D1}}\,\text{m/s}^2$, going from ${{v0}}$ to ${{vb}}\,\text{m/s}$ takes

  $$s_1 = \frac{ {{v0}}^2 - {{vb}}^2 }{2 \times {{D1}} } \approx {{s1:4}}\times10^3\,\text{m}$$

  That leaves ${{R}} - {{s1:4}} \approx {{s2:4}}\,\text{km}$ to get from ${{vb}}$ down to ${{vf}}\,\text{m/s}$, and that takes a drag of

  $$D_2 = \frac{ {{vb}}^2 - {{vf}}^2 }{2 \times {{s2:4}} \times 10^3 } \approx {{D2:3}}\,\text{m/s}^2$$

  The airframe allows ${{lim}}$, so the margin is ${{margin:.1f}}\,\text{m/s}^2$. If it's negative the vehicle is going to overshoot. It's already braking as hard as it may in the first piece, so there's nothing left to change except the distance: aim for a runway farther on, or leave orbit earlier the next time. Even a positive margin needs to be large enough for the guidance to add drag when the air turns out thinner than expected.
```

## Tracking a drag profile

Not every curve of drag against speed is allowed. The profile has to stay inside a corridor in the plane of drag against speed, with a ceiling over it and a floor under it.

The ceiling comes from the limits on heating, deceleration and dynamic pressure. Each caps how dense the air may be at a given speed, and since drag goes with density, each becomes a cap on $D$. Heating is the interesting one. From [reentry](lesson:reentry), the heat flux at the [[stagnation-point-heating|stagnation point]] and the drag deceleration are

$$\dot q = k\sqrt{\frac{\rho}{r_n}}\,v^3, \qquad D = \frac{\rho v^2}{2\beta}$$

with $r_n$ the nose radius and $\beta$ the [[ballistic-coefficient]], both fixed for a given vehicle, and $k$ the constant that goes with air.

:::think
Hold the heating exactly at its limit, $\dot q_{\lim}$. How much drag may the vehicle have at the speed $v$?

```formula
lhs: D_{\max}
answer: qd^2 * rn / (2 * beta * k^2 * v^4)
vars: [qd, rn, beta, k, v]
symbols: {qd: "\\dot q_{\\lim}", rn: r_n, beta: \beta}
catch:
  - answer: qd^2 * rn / (k^2 * v^6)
    say: That's the density at which the heating is at its limit. How much drag does it give?
  - answer: qd * sqrt(rn) / (2 * beta * k * v)
    say: Look at the density again. The heating has its square root in it.
  - answer: qd^2 / (2 * beta * k^2 * rn * v^4)
    say: Where does the nose radius go? A blunter nose is heated less, so it should allow more drag.
```

---

The two have the density in common, so get it from the first and put it into the second. The heating is at its limit when

$$\sqrt{\frac{\rho}{r_n}} = \frac{\dot q_{\lim}}{k\,v^3} \qquad\Longrightarrow\qquad \rho = \frac{\dot q_{\lim}^2\,r_n}{k^2v^6}$$

and the drag at that density is

$$D_{\max} = \frac{\rho v^2}{2\beta} = \frac{\dot q_{\lim}^2\,r_n}{2\beta k^2v^4}$$
:::

Everything in that is fixed for a given vehicle except the speed, so the ceiling goes as $v^{-4}$. At twice the speed, a sixteenth of the drag, so the heating ceiling is lowest when the vehicle is fastest and lifts steeply as it slows. The other two limits are simpler. A deceleration limit caps $D$ directly. And the dynamic pressure is $q = \tfrac12\rho v^2$, which makes $D = q/\beta$, so a limit on $q$ is a fixed cap on $D$ as well.

The floor is the equilibrium glide. Less drag means flying higher, in thinner air, and above some height even all the lift pointed straight up can't hold the vehicle. To find it, go back to the glide balance,

$$\frac{L}{m}\cos\varphi = g - \frac{v^2}{r}$$

put in $\varphi = 0$, so all the lift is vertical, and write the lift per kilogram as $L/m = (L/D)\,D$. That gives the smallest drag at which the vehicle can still hold its height,

$$D_{\min} = \frac{g - v^2/r}{L/D}$$

and as the vehicle slows, $v^2/r$ shrinks and the floor rises.

:::think
The drawing below shows the corridor from the side, as a band of altitude the vehicle has to stay inside. Which edge of that band is the ceiling on drag?

---

The bottom edge. More drag at a given speed means denser air, and denser air is lower down. So the ceiling on drag is a floor on altitude, below which the air would overload the heat shield or the structure. And the floor on drag, the equilibrium glide, is a ceiling on altitude, above which the air is too thin to hold the vehicle up.
:::

::figure[The entry corridor, schematically. Above the upper edge even full upward lift cannot hold the vehicle up; below the lower edge heating, deceleration or dynamic pressure exceed their limits. Guidance keeps the path inside by banking less to climb and more to sink.]{src="figures/entry-guidance-corridor.svg" alt="A side view, not to scale, of a band of altitude descending from left to right above the curved ground, as the vehicle's speed falls. Above the band the vehicle is too high: even with all its lift pointing up it cannot hold its altitude. Below the band it is too low: heating, deceleration or dynamic pressure would exceed their limits. A dotted guided path enters from the left and stays inside the band, with gentle undulations; arrows show that less bank makes it climb toward less drag and more bank makes it sink toward more drag."}

Now the tracking. The accelerometers measure the drag deceleration directly. If it's above $D_{\text{ref}}$, the vehicle is in air that's too dense, which means it's too low, so guidance takes off some bank to give it more vertical lift, and it climbs. If the drag is below $D_{\text{ref}}$, the vehicle is too high, and guidance banks more steeply to let it sink. The command adjusts $\cos\varphi$ with gains on the drag error and on its rate of change, which makes it a [state-feedback](lesson:state-feedback) loop, and the rate term is what lets the vehicle settle onto the profile instead of swinging up and down across it.

And as the flight goes on, the guidance measures the range still to go and rescales the profile to match, so the loop is closed on range as well.

```problem
id: pinch-point
level: 3
params:
  Tn: {range: [1750, 1950], step: 25}
  rn: {range: [0.6, 1.0], step: 0.1}
  ld: {range: [0.9, 1.2], step: 0.05}
  phi: {range: [40, 55], step: 5}
  CA: {range: [180, 240], step: 10}
  x: {range: [10, 30], step: 5}
derived:
  q: sig(0.85 * 5.67e-8 * Tn^4, 3)
  q5: q / 1e5
  v: sqrt(2 * 9.6 * 6441000 / 3)
  rho: rn * (q / (1.74e-4 * v^3))^2
  rho4: rho * 1e4
  dyn: 0.5 * rho * v^2
  need: 9.6 - v^2 / 6441000
  dlow: need / (ld * cosd(phi))
  beta: dyn / dlow
  m: beta * CA / 1000
  fac: 1 + x / 100
  T2: Tn * fac^(1/8)
  dT: T2 - Tn
require: [m > 40, m < 180]
prompt: |
  Early in an entry the corridor has a narrow place. The heating keeps the vehicle high and the glide keeps it low, and if the two edges meet there's no way through. A designer wants to know where the narrow place is, and how heavy the vehicle may be.
steps:
  - ask: |
      The heating limit allows a drag that goes as $v^{-4}$, and the glide needs a drag that goes as $g - v^2/r$. Call the first divided by the second the room in the corridor. At what speed is the room smallest?
    lhs: v
    answer: sqrt(2 * g * r / 3)
    vars: {g: [9, 10], r: [6000000, 7000000]}
    catch:
      - {answer: sqrt(g * r), say: "At that speed the vehicle is in orbit and needs no lift at all, so there's plenty of room."}
      - {answer: 2 * g * r / 3, say: "That's the square of it."}
    hints:
      - The room is smallest where $v^4\,(g - v^2/r)$ is largest.
    solution: |
      The room goes as $1/\big(v^4(g - v^2/r)\big)$, so it's smallest where $v^4\,(g - v^2/r) = gv^4 - v^6/r$ is largest. Differentiate and set it to zero:

      $$4gv^3 - \frac{6v^5}{r} = 0 \qquad\Longrightarrow\qquad v = \sqrt{\tfrac23\,gr}$$

      That's 82% of the speed of a circular orbit at that height, whatever the vehicle is like.
  - ask: |
      The vehicle has $L/D = {{ld}}$, a nose radius of ${{rn}}\,\text{m}$ and $C_DA = {{CA}}\,\text{m}^2$. Its nose can take ${{q5:3}}\times10^5\,\text{W/m}^2$. At the narrow place it must be able to hold its glide while banked at ${{phi}}°$, so that it can still steer. How heavy may it be? Use $g = 9.6\,\text{m/s}^2$, $r = 6{,}441\,\text{km}$, and $k = 1.74\times10^{-4}$ in SI units for the heating.
    answer: m
    unit: t
    tolerance: 0.04
    hints:
      - Work out the density at which the nose is at its limit, and the drag the glide needs. The weight is in what ties them together.
      - The drag deceleration is $\rho v^2/(2\beta)$, with $\beta = m/(C_DA)$.
    solution: |
      The narrow place is at $v = \sqrt{\tfrac23 \times 9.6 \times 6.441\times10^6} \approx {{v:4}}\,\text{m/s}$. The nose is at its limit there when the density is

      $$\rho = r_n\left(\frac{\dot q}{k\,v^3}\right)^2 = {{rn}} \times \left(\frac{ {{q5:3}}\times10^5 }{1.74\times10^{-4} \times {{v:4}}^3}\right)^2 \approx {{rho4:3}}\times10^{-4}\,\text{kg/m}^3$$

      The glide needs $g - v^2/r = {{need:3}}\,\text{m/s}^2$ of vertical lift, and banked at ${{phi}}°$ that takes a drag of

      $$D = \frac{ {{need:3}} }{ {{ld}} \times \cos {{phi}}° } \approx {{dlow:3}}\,\text{m/s}^2$$

      The densest air it may fly in has to give it at least that. Since $D = \rho v^2/(2\beta)$,

      $$\beta = \frac{\rho v^2}{2D} \approx \frac{ {{dyn:3}} }{ {{dlow:3}} } \approx {{beta:3}}\,\text{kg/m}^2, \qquad m = \beta\,C_DA \approx {{m:3}}\,\text{t}$$

      A heavier vehicle would have to fly in denser air to hold itself up, and its nose wouldn't stand it.
  - ask: |
      The customer wants to bring home cargo that would make it ${{x}}\,\%$ heavier than that. The shape can't be changed, and neither can the ${{phi}}°$. The nose gets rid of its heat by glowing, and ${{Tn}}\,\text{K}$ is what it can stand today. How many kelvins hotter would a new material have to be able to run?
    answer: dT
    unit: K
    abs: 4
    hints:
      - Follow the weight back through the last part. How does the mass go with the heat flux that's allowed?
      - A glowing surface sheds heat as the fourth power of its temperature.
    solution: |
      The mass is proportional to the density allowed, and the density to the square of the heat flux. The flux that the nose can radiate goes as $T^4$. So the mass goes as $T^8$, and

      $$T = {{Tn}} \times {{fac}}^{1/8} \approx {{T2:4}}\,\text{K}$$

      which is ${{dT:2}}\,\text{K}$ hotter. That isn't much for ${{x}}\,\%$ more vehicle. It works the other way as well. If the nose turns out to run a few percent hotter than the wind tunnel said, a large part of the payload goes with it.
```

:::rule[Why drag tracking works well]
- The accelerometers measure the drag deceleration directly, so the loop needs no model of the air density to know where it stands.
- The corridor limits (heating, deceleration, dynamic pressure) all map onto drag, so tracking a profile that lies inside the corridor keeps the vehicle within them by construction.
- The range is an integral of $v/D$, so range errors are corrected by gentle, continuous changes of drag, without sudden maneuvers.
:::

## Starship: steering with flaps

Starship comes in belly-first, at a high angle of attack, with its broad side to the flow, which is the attitude with the most drag. In the terms of [reentry](lesson:reentry) that gives it a low ballistic coefficient, so it slows down high up, in thin air, and spreads the heating over the tiles of its windward side. It isn't a glider the way the Shuttle was: its $L/D$ is modest, though not zero.

In place of wings and their control surfaces it has **four flaps**, two near the nose and two near the tail, and each one changes how much drag acts at its own end of the body.

:::think
The ship is falling belly-first and you'd like a higher angle of attack, with the nose swung farther back from the direction of flight. Which flaps do you put farther out into the flow? And when does the ship stop turning?

---

The forward ones. Pitch comes from the balance between the ends, because whichever end has more drag gets pushed downstream harder. Putting the forward flaps further into the flow than the aft ones swings the nose back and raises the angle of attack, and the opposite swings the tail back and lowers it. The ship settles where the drag fore and aft balances about the center of mass, and that's the angle it trims at.
:::

Roll and yaw come from left against right. Setting the left flaps differently from the right makes the drag lopsided, which rolls or yaws the vehicle, and that gives it the authority to bank its small lift vector and trim out disturbances.

So Starship's entry is steered by changing its drag and its attitude, without a large lift vector to swing around. The bank-angle ideas still apply to whatever lift there is, and the ship still has to make its range inside a corridor set by heating and load. Its entry guidance hasn't been published, so how it trades these off on board isn't publicly known. What you can see, on the flights that have come all the way down, is the end of it: a subsonic fall, belly-first, to a precise point, then a flip and a [landing burn](lesson:booster-recovery), which is a job for powered-landing guidance of the kind in the [convex landing](lesson:convex-landing) lesson.

```problem
id: cargo-in-the-nose
level: 3
params:
  M: {range: [110, 150], step: 5}
  x0: {range: [20, 21.5], step: 0.5}
  xb: {range: [22.5, 23.5], step: 0.5}
  B: {range: [2000, 3000], step: 100}
  Ff: {range: [250, 400], step: 10}
  xf: {range: [39, 42], step: 1}
  xa: {range: [5, 8], step: 1}
  xn: {range: [33, 37], step: 1}
derived:
  Fa: Ff + 150
  xc: (Ff * xf + B * xb) / (Ff + B)
  mc: M * (xc - x0) / (xn - xc)
  room: xc - x0
  mb: M * (xb - x0) / (xn - xb)
require: [mc > 15, mc < 90, Fa * (x0 - xa) > 1.15 * B * (xb - x0)]
prompt: |
  A ship about the size of Starship, $50\,\text{m}$ long, is falling belly-first at a steady angle. Nobody has published its real figures, so suppose these. Distances are measured along the ship from its tail, and forces are what the air does at right angles to the hull at the moment that matters most.

  | | Force | Acts at |
  |:--|:--:|:--:|
  | Hull | ${{B}}\,\text{kN}$ | ${{xb}}\,\text{m}$ |
  | Forward flaps, spread fully | ${{Ff}}\,\text{kN}$ | ${{xf}}\,\text{m}$ |
  | Aft flaps, spread fully | ${{Fa}}\,\text{kN}$ | ${{xa}}\,\text{m}$ |

  A flap can be folded back until it does practically nothing. Empty, the ship has a mass of ${{M}}\,\text{t}$, with its center of mass at ${{x0}}\,\text{m}$. Somebody wants to bring cargo home in the nose, with its own center of mass at ${{xn}}\,\text{m}$. What's the heaviest cargo with which the ship can still hold its angle?
answer: mc
unit: t
tolerance: 0.04
hints:
  - Which way does the ship start to turn as the center of mass moves toward the nose? Which flaps can stop that, and what should the others be doing?
  - It holds its angle as long as the torques about the center of mass add up to zero.
solution: |
  Cargo in the nose moves the center of mass forward. Once it's ahead of the point where the hull's force acts, the air pushes the tail back harder than the nose, and the nose drops into the flow. The forward flaps work against that and the aft flaps make it worse. So the limit comes with the forward flaps spread fully and the aft ones folded away.

  At that limit the torques about the center of mass, at $x_c$, just balance ([rotational dynamics](lesson:rotational-dynamics)):

  $$ {{Ff}}\,({{xf}} - x_c) = {{B}}\,(x_c - {{xb}}) \qquad\Longrightarrow\qquad x_c = \frac{ {{Ff}} \times {{xf}} + {{B}} \times {{xb}} }{ {{Ff}} + {{B}} } \approx {{xc:4}}\,\text{m}$$

  The center of mass may go that far forward and no farther. With a cargo $m_c$ at ${{xn}}\,\text{m}$ it's at $x_c = ({{M}} \times {{x0}} + m_c \times {{xn}})/({{M}} + m_c)$, and solving for the cargo,

  $$m_c = {{M}} \times \frac{ {{xc:4}} - {{x0}} }{ {{xn}} - {{xc:4}} } \approx {{mc:3}}\,\text{t}$$

  At that load the forward flaps have nothing left to steer with, so I wouldn't allow nearly so much. The aft flaps' ${{Fa}}\,\text{kN}$ never came into it. They matter for the opposite case, an empty ship with its heavy engines pulling the center of mass toward the tail.
```

:::recap
- At a fixed trim angle, an entry vehicle steers by rolling its lift: the vertical part $L\cos\varphi$ sets the range and the sideways part $L\sin\varphi$ sets the cross-range.
- An equilibrium glide needs $(L/m)\cos\varphi = g - v^2/r$. More vertical lift flies farther, less flies shorter.
- Bank reversals flip the sign of $\varphi$ when the cross-range error leaves a deadband that narrows as the vehicle slows, which gives the Shuttle's S-turns.
- The range is $\int v/D\,dv$, so choosing a profile of drag against speed chooses the range. Shuttle guidance tracked such a profile inside a corridor set by heating, load and the equilibrium glide.
- Starship comes in belly-first and uses four flaps to shift its drag fore and aft and left and right, which controls its attitude and its modest lift. Its actual guidance isn't public.
:::
