---
id: entry-guidance
title: "Entry Guidance: Flying a Hypersonic Glider"
summary: How a vehicle coming in from orbit is steered to its landing site by rolling its lift from one side to the other.
tier: deep
minutes: 33
prereqs:
  - reentry
  - gnc-architecture
exercises:
  - reentry
objectives:
  - Explain how the bank angle sets the vertical lift and so the range, and compute the bank that holds an equilibrium glide
  - Explain bank reversals and how they control the cross-range
  - Describe drag-profile tracking guidance and compute the range flown on a stretch of constant drag
  - Relate Starship's flaps to its control of drag and attitude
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

Why would the vertical part decide where the vehicle lands? Look at the forces along the vertical on a vehicle flying nearly level, at speed $v$ and a distance $r$ from Earth's center. To hold its height it has to go around a circle of radius $r$, and that takes an inward acceleration of exactly $v^2/r$, the [[centripetal-acceleration]] of [circular motion](lesson:circular-motion). Gravity pulls inward with $g$ per kilogram, the vertical lift pushes outward with $(L/m)\cos\varphi$, and the difference has to be what the circle needs:

$$g - \frac{L}{m}\cos\varphi = \frac{v^2}{r} \qquad\Longrightarrow\qquad \frac{L}{m}\cos\varphi = g - \frac{v^2}{r}$$

Every term is an acceleration, in m/s². A vehicle that holds this balance neither dives nor climbs, and it's said to be flying an **equilibrium glide**.

The $v^2/r$ is the part of the weight that the curving path takes care of. A vehicle this fast is partly in orbit, [falling around the planet](lesson:gravitation) while the ground curves away beneath it, and lift only has to make up the rest. At orbital speed $v^2/r = g$ and no lift is needed at all, which is just what an orbit is. At low speed lift has to carry nearly the whole weight, as an airliner's wings do. And as the entry bleeds the speed away, the right-hand side grows, so the vertical lift has to grow with it. The right half of the drawing shows the balance for the numbers of the example below.

::figure[Left: the lift seen along the velocity. Rolling to a bank angle φ splits it into a vertical part L cos φ and a sideways part L sin φ, and banking the other way gives the same vertical part. Right: the equilibrium glide, in which the relief from flying a curved path and the vertical lift together match gravity.]{src="figures/entry-guidance-bank.svg" alt="Left: the vehicle seen along its velocity, with the lift vector L rolled by a bank angle phi from the vertical, resolved into a vertical part L cos phi and a sideways part L sin phi; a dashed mirror vector at minus phi has the same vertical part and the opposite sideways part. Right: the vehicle seen from the side on a path curving with Earth. Gravity of 9.6 meters per second squared points down; pointing up, the relief from the curved path, v squared over r equal to 5.6, and the vertical lift, 4.0, add up to match it."}

Now bank a little less than the balance asks. There's more vertical lift than the glide needs, so the vehicle climbs into thinner air, where the drag is weaker, loses its speed more gently and travels farther. Bank a little more and it sinks into denser air, brakes harder and comes down short. So the bank angle controls the range: roll toward wings-level to stretch it, farther over to cut it short.

:::example[Banking to hold a glide]
A glider like the Shuttle ($L/D = 1$) is at $70\,\text{km}$, moving at $6{,}000\,\text{m/s}$, with a drag deceleration of $8\,\text{m/s}^2$. Take $g = 9.6\,\text{m/s}^2$ at that altitude and $r = 6{,}441\,\text{km}$. What bank angle gives an equilibrium glide?

---

Start with the part of the weight the curving path takes care of, $v^2/r = 6{,}000^2/(6.441\times10^6) = 5.59\,\text{m/s}^2$. That's more than half of $g$ already, so lift only has to supply the rest, $9.6 - 5.59 = 4.0\,\text{m/s}^2$.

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

The ground range is $s = \int v\,dt$, an integral over time, and we'd rather have it in terms of speed, which falls steadily all the way down. So change the variable. The equation above says $dt = -dv/D$, and as time runs forward the speed falls from $v_0$ to $v_f$:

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
  An entry vehicle holds a constant drag deceleration `D` while it slows from `v0` to `vf`, and drag is the only significant force along its path. Write the ground range it covers.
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

## Tracking a drag profile

Not every curve of drag against speed is allowed. The profile has to stay inside a corridor in the plane of drag against speed, with a ceiling over it and a floor under it.

The ceiling comes from the limits on heating, deceleration and dynamic pressure. Each caps how dense the air may be at a given speed, and since drag goes with density, each becomes a cap on $D$. Heating is the interesting one. From [reentry](lesson:reentry), the heat flux at the [[stagnation-point-heating|stagnation point]] and the drag deceleration are

$$\dot q = k\sqrt{\frac{\rho}{r_n}}\,v^3, \qquad D = \frac{\rho v^2}{2\beta}$$

with $r_n$ the nose radius and $\beta$ the [[ballistic-coefficient]], both fixed for a given vehicle. So the heating goes as $\sqrt\rho\,v^3$ and the drag as $\rho v^2$. Hold the heating exactly at its limit. Then $\sqrt\rho\,v^3$ is constant, so $\sqrt\rho \propto v^{-3}$, and squaring, $\rho \propto v^{-6}$. The drag at that density is

$$D_{\max} \propto \rho v^2 \propto v^{-6}\,v^2 = v^{-4}$$

At twice the speed, a sixteenth of the drag, so the heating ceiling is lowest when the vehicle is fastest and lifts steeply as it slows. The other two limits are simpler. A deceleration limit caps $D$ directly. And the dynamic pressure is $q = \tfrac12\rho v^2$, which makes $D = q/\beta$, so a limit on $q$ is a fixed cap on $D$ as well.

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

:::rule[Why drag tracking works well]
- The accelerometers measure the drag deceleration directly, so the loop needs no model of the air density to know where it stands.
- The corridor limits (heating, deceleration, dynamic pressure) all map onto drag, so tracking a profile that lies inside the corridor keeps the vehicle within them by construction.
- The range is an integral of $v/D$, so range errors are corrected by gentle, continuous changes of drag, without sudden maneuvers.
:::

## Starship: steering with flaps

Starship comes in belly-first, at a high angle of attack, with its broad side to the flow, which is the attitude with the most drag. In the terms of [reentry](lesson:reentry) that gives it a low ballistic coefficient, so it slows down high up, in thin air, and spreads the heating over the tiles of its windward side. It isn't a glider the way the Shuttle was: its $L/D$ is modest, though not zero.

In place of wings and their control surfaces it has **four flaps**, two near the nose and two near the tail, and each one changes how much drag acts at its own end of the body.

Pitch comes from the balance between the ends, because whichever end has more drag gets pushed downstream harder. Putting the forward flaps further into the flow than the aft ones swings the nose back and raises the angle of attack, and the opposite swings the tail back and lowers it. Where the drag fore and aft balances about the center of mass is the angle the ship trims at.

Roll and yaw come from left against right. Setting the left flaps differently from the right makes the drag lopsided, which rolls or yaws the vehicle, and that gives it the authority to bank its small lift vector and trim out disturbances.

So Starship's entry is steered by changing its drag and its attitude, without a large lift vector to swing around. The bank-angle ideas still apply to whatever lift there is, and the ship still has to make its range inside a corridor set by heating and load. Its entry guidance hasn't been published, so how it trades these off on board isn't publicly known. What you can see, on the flights that have come all the way down, is the end of it: a subsonic fall, belly-first, to a precise point, then a flip and a [landing burn](lesson:booster-recovery), which is a job for powered-landing guidance of the kind in the [convex landing](lesson:convex-landing) lesson.

:::recap
- At a fixed trim angle, an entry vehicle steers by rolling its lift: the vertical part $L\cos\varphi$ sets the range and the sideways part $L\sin\varphi$ sets the cross-range.
- An equilibrium glide needs $(L/m)\cos\varphi = g - v^2/r$. More vertical lift flies farther, less flies shorter.
- Bank reversals flip the sign of $\varphi$ when the cross-range error leaves a deadband that narrows as the vehicle slows, which gives the Shuttle's S-turns.
- The range is $\int v/D\,dv$, so choosing a profile of drag against speed chooses the range. Shuttle guidance tracked such a profile inside a corridor set by heating, load and the equilibrium glide.
- Starship comes in belly-first and uses four flaps to shift its drag fore and aft and left and right, which controls its attitude and its modest lift. Its actual guidance isn't public.
:::
