---
id: oberth-plane-changes
title: The Oberth Effect and Plane Changes
summary: Why a burn is worth more deep in a gravity well, and why changing the inclination of an orbit is so expensive.
minutes: 95
prereqs:
  - orbital-maneuvers
  - orbital-elements
exercises:
  - vis-viva
  - rocket-equation
  - orbital-maneuvers
objectives:
  - Explain the Oberth effect with an energy argument and put a number on it
  - Compute the Δv of a pure plane change
  - Combine a plane change with an apogee burn to save Δv
  - Explain how the latitude of the launch site sets the lowest inclination you can reach
practice:
  - brake-at-mars
  - two-degrees-at-perigee
  - dive-first
  - where-did-the-rest-go
  - can-this-pad-do-it
  - turn-it-farther-out
  - a-new-plane-for-sale
terms:
  - oberth-effect
  - plane-change
  - combined-maneuver
  - geostationary-transfer-orbit
  - vector-delta-v
notes: "dε = v·dv. Plane change Δv = 2 v sin(Δi/2): 28.5° at LEO costs ~3.8 km/s, at GEO apogee far less. Why
  GTO from Kourou beats the Cape. Law of cosines for combined burns. Earth R = 6378 km (equatorial)."
---

Suppose a satellite is in low Earth orbit, inclined at 28.5° because that's the latitude of Cape Canaveral, where it was launched, and you want to tip its orbit over onto the equator. You don't want it any higher or any faster. You just want the plane turned. That costs about 3.8 km/s, which is nearly as much as the whole trip from low orbit up to geostationary altitude: [the last lesson](lesson:orbital-maneuvers) put that at 3.85 km/s. Do the same rotation 36,000 km up and it costs less than half as much.

There's a second oddity of the same kind. A burn of a given size made close to a planet can leave you with several times as much speed far away as the same burn made out in deep space, where nothing is pulling on you.

Both come from the same place. A $\Delta v$ is a change in a vector, and what we want from it is usually either more energy or a new direction. How much of either a meter per second buys depends on how fast the spacecraft is already going: the faster it moves, the more energy each meter per second adds, and the less each one turns it.

## Where a burn is worth the most

Start from the [[specific-orbital-energy]], the energy per kilogram of the spacecraft, kinetic plus potential:

$$\varepsilon = \frac{v^2}{2} - \frac{\mu}{r}$$

:::think
In an impulsive burn the velocity $\mathbf v$ changes by a small $d\mathbf v$ while $r$ stays put. How much does $\varepsilon$ change? And what does that tell you about *where* on an orbit you'd want to make a prograde burn?

---

Only the kinetic term changes. Write $v^2$ as $\mathbf v\cdot\mathbf v$; its differential is $2\,\mathbf v\cdot d\mathbf v$, and half of that is

$$d\varepsilon = \mathbf v \cdot d\mathbf v$$

For a prograde burn, $d\mathbf v$ points along $\mathbf v$ and this is just $v\,dv$. So a given $dv$ buys energy in proportion to the speed you already have, and you want to burn where you're fastest: at periapsis, as deep in the gravity well as you can get.
:::

Notice that gravity has dropped out of that calculation altogether. An instantaneous burn is over before the spacecraft has moved anywhere, so $r$ is the same before and after, the potential energy $-\mu/r$ can't change, and everything happens in the kinetic term $\tfrac12 v^2$. Plot that term against $v$ and you get a parabola, whose slope at any point is $v$ itself. Near $v = 0$ the curve is almost flat, so a small kick in speed barely raises it. Far out along it, the same kick climbs a steep stretch of the curve and buys a lot of energy. That's all the [[oberth-effect]] is, and the gravity well comes into it only because the bottom of the well is where a spacecraft moves fastest.

A real burn isn't infinitesimal, but we can handle a big one exactly, without any calculus. Take a burn $\Delta v$ along the velocity and just subtract the kinetic energies before and after: $\tfrac12(v + \Delta v)^2 - \tfrac12 v^2$. Expand the square, $\tfrac12 v^2 + v\,\Delta v + \tfrac12\Delta v^2$, and the $\tfrac12 v^2$ cancels, leaving the exact gain

$$\Delta\varepsilon = v\,\Delta v + \tfrac12\Delta v^2$$

The first term is the Oberth part, growing with the speed you already have. The second is what the burn would give you from rest. You can see both as areas in the drawing, if you draw each speed as the side of a square.

::figure[The same 1 km/s burn at two speeds, with each speed drawn as the side of a square so that the area is twice the kinetic energy per kilogram. From rest the burn adds one small square; at 10.85 km/s it adds the thin L-shaped strip around a large square, almost 23 times as much.]{src="figures/oberth-plane-changes-squares.svg" alt="The same one kilometer per second burn made at two speeds, with each speed drawn as the side of a square, so that twice the kinetic energy per kilogram is the square's area. Far from the planet the spacecraft is almost at rest, and the burn adds only a small square of side 1. At periapsis the spacecraft already moves at 10.85 km/s, a large pale square, and the same burn widens it to 11.85 km/s; the energy gained is the thin L-shaped strip around the old square, which is about 23 times the small square."}

Where this matters most is in leaving a planet. What you care about then is the speed you still have once you're far away, the [[hyperbolic-excess-velocity]] $v_\infty$, and energy conservation hands it to you. Once the engine stops, the energy per kilogram stays fixed, so its value just after the burn, $\tfrac12 v^2 - \mu/r$, is the same as its value far away, where the potential term has gone to zero and only $\tfrac12 v_\infty^2$ is left:

$$\frac{v^2}{2} - \frac{\mu}{r} = \frac{v_\infty^2}{2}$$

Multiply through by 2, and notice that $2\mu/r$ is the square of the [[escape-velocity|escape speed]] at that radius, $v_\text{esc}^2$, as in [vis-viva](lesson:vis-viva). So at any radius on the way out,

$$v_\infty^2 = v^2 - v_\text{esc}^2$$

The climb out of the well costs every kilogram the same $\tfrac12 v_\text{esc}^2$, and whatever kinetic energy it has left after paying that is what it arrives with far away.

:::think
Take a spacecraft that's going at exactly the escape speed $v_\text{esc}$, so that it would get away with nothing left over. It burns $\Delta v$ forward. How fast is it going when it's far away?

```formula
lhs: v_\infty
answer: sqrt(2 * vesc * dv + dv^2)
vars: [vesc, dv]
symbols: {vesc: "v_{\\text{esc}}", dv: \Delta v}
catch:
  - answer: dv
    say: That would be right far from the planet, where nothing pulls. Here the squares of the speeds subtract, not the speeds.
  - answer: vesc + dv
    say: That's the speed right after the burn. The climb out still has to be paid for.
  - answer: sqrt(2 * vesc * dv)
    say: That's very close for a small burn. You've dropped a term when you squared the bracket.
```

---

Right after the burn it's going at $v_\text{esc} + \Delta v$. Square that and take off $v_\text{esc}^2$:

$$v_\infty^2 = (v_\text{esc} + \Delta v)^2 - v_\text{esc}^2 = 2v_\text{esc}\,\Delta v + \Delta v^2 \qquad\Longrightarrow\qquad v_\infty = \sqrt{2v_\text{esc}\,\Delta v + \Delta v^2}$$

Without the planet it would have been $\sqrt{\Delta v^2}$, just $\Delta v$. The term with $v_\text{esc}$ in it is what the well adds, and since $v_\text{esc}$ is usually many times $\Delta v$, it's by far the bigger of the two.
:::

:::example[One kilometer per second, spent in two places]
A spacecraft is coasting on a parabolic escape trajectory: it's going just fast enough to leave the Earth, and it will arrive "at infinity" with zero speed. It has propellant for one burn of $1\,\text{km/s}$. Compare making the burn at periapsis, 400 km up, with making it far away.

---

Far away, the spacecraft is barely moving at all, so the burn simply gives it $v_\infty = 1\,\text{km/s}$ and that's what it leaves with.

At periapsis, $r = 6{,}778\,\text{km}$, and on a parabolic trajectory the speed there is exactly the escape speed:

$$v_\text{esc} = \sqrt{\frac{2\mu}{r}} = \sqrt{\frac{2 \times 398{,}600}{6{,}778}} = 10.85\,\text{km/s}$$

After the burn it has $11.85\,\text{km/s}$ at the same radius, so

$$v_\infty = \sqrt{11.85^2 - 10.85^2} = \sqrt{22.7} = 4.76\,\text{km/s}$$

The same propellant gives nearly **five times** the departure speed. That's why [interplanetary departures](lesson:interplanetary) start from low parking orbits, and why a close [gravity assist](lesson:gravity-assist) with a burn at closest approach works so well.
:::

:::intuition[Where the extra energy comes from]
Energy is conserved, so the spacecraft's extra energy has to come from somewhere, and it comes from the propellant. That propellant was carried down into the gravity well and was moving at 10.85 km/s along with the spacecraft. Burned there, with an exhaust velocity of about 3 km/s, it leaves the nozzle at about $10.85 - 3 \approx 8\,\text{km/s}$ in the planet's frame, still going forward, instead of being flung out at high speed from a spacecraft at rest. So the exhaust ends up with less kinetic energy than it brought down with it, and the difference has gone into the spacecraft.
:::

```problem
id: oberth-vinf
level: 2
cases:
  - {body: Earth, mu: 398600, R: 6378}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  z: {range: [200, 600], step: 50}
  dv: {range: [0.5, 2], step: 0.1}
derived:
  r: R + z
  vesc: sqrt(2 * mu / r)
  vnew: vesc + dv
  vinf: sqrt(vnew^2 - vesc^2)
  gain: vinf / dv
prompts:
  - |
    A probe passes periapsis ${{z}}\,\text{km}$ above {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$) on a parabolic trajectory, that is, at exactly the escape speed. It makes a ${{dv}}\,\text{km/s}$ prograde burn there. With what hyperbolic excess speed does it leave, in km/s?
  - |
    A spacecraft at escape speed passes ${{z}}\,\text{km}$ above {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$) and makes a ${{dv}}\,\text{km/s}$ burn along its velocity at closest approach. Find $v_\infty$ in km/s.
answer: vinf
unit: km/s
hints:
  - Energy conservation on the way out gives $v_\infty^2 = v^2 - v_\text{esc}^2$, with both speeds taken at the radius of the burn.
  - Before the burn $v = v_\text{esc}$; after it, $v = v_\text{esc} + \Delta v$.
solution: |
  The burn radius is measured from the center, $r = {{R}} + {{z}} = {{r}}\,\text{km}$, and there the escape speed is $v_\text{esc} = \sqrt{2\mu/r} = {{vesc:.3f}}\,\text{km/s}$. The spacecraft starts at that speed, so after the burn it has $v = {{vnew:.3f}}\,\text{km/s}$, and

  $$v_\infty = \sqrt{ {{vnew:.3f}}^2 - {{vesc:.3f}}^2 } \approx {{vinf:3}}\,\text{km/s}$$

  That's about ${{gain:2}}$ times the burn itself, which is the Oberth effect at work. The deeper the well, and so the faster the spacecraft at periapsis, the bigger that multiplier gets.
```

```problem
id: brake-at-mars
level: 2
params:
  vi: {range: [2.4, 3.6], step: 0.1}
  z: {range: [250, 500], step: 50}
  za: {range: [15000, 45000], step: 2500}
derived:
  mu: 42830
  rp: 3390 + z
  ra: 3390 + za
  ve: sqrt(2 * mu / rp)
  vh: sqrt(vi^2 + ve^2)
  a: (rp + ra) / 2
  vp: sqrt(mu * (2 / rp - 1 / a))
  dv: 1000 * (vh - vp)
prompt: |
  This one is half done, and you finish it.

  A probe comes in to Mars from far away, where it was moving at ${{vi:.1f}}\,\text{km/s}$ relative to the planet. It'll pass ${{z}}\,\text{km}$ above the surface, and at that point it has to brake hard enough to be caught, on an ellipse whose far end is ${{za}}\,\text{km}$ up. How big is the burn, in m/s? For Mars, $R = 3{,}390\,\text{km}$ and $\mu = 42{,}830\,\text{km}^3/\text{s}^2$.

  **First,** the escape speed at the lowest point, $r_p = {{rp}}\,\text{km}$, is $\sqrt{2\mu/r_p} = {{ve:.4f}}\,\text{km/s}$.

  **Second,** the energy of the fall. The relation $v_\infty^2 = v^2 - v_\text{esc}^2$ holds on the way in just as it does on the way out, so the probe gets there at

  $$v = \sqrt{ {{vi:.1f}}^2 + {{ve:.4f}}^2 } \approx {{vh:.4f}}\,\text{km/s}$$

  **Third,** decide what speed it should have there after the burn.
answer: dv
unit: m/s
tolerance: 0.02
hints:
  - After the burn, this point is the periapsis of an ellipse. How long is that ellipse?
  - The [vis-viva equation](lesson:vis-viva) gives the speed on it.
solution: |
  After the burn the probe is at the lowest point of an ellipse from ${{rp}}\,\text{km}$ out to ${{ra}}\,\text{km}$, so $a = {{a}}\,\text{km}$. [Vis-viva](lesson:vis-viva) says how fast that is:

  $$v_p = \sqrt{\mu\left(\frac{2}{r_p} - \frac1a\right)} = {{vp:.4f}}\,\text{km/s}$$

  The engine takes off the difference, ${{vh:.4f}} - {{vp:.4f}}\,\text{km/s}$, which is about ${{dv:.0f}}\,\text{m/s}$.

  Far from Mars, stopping relative to the planet would have taken the full ${{vi:.1f}}\,\text{km/s}$. Braking down where the probe is fast takes off the same energy for much less, which is the Oberth effect used in the other direction.
```

```problem
id: dive-first
level: 3
params:
  rh: {range: [30000, 90000], step: 5000}
  vi: {range: [2, 5.5], step: 0.1}
  zp: {range: [250, 500], step: 50}
derived:
  mu: 398600
  rp: 6378 + zp
  vc: sqrt(mu / rh)
  veh: sqrt(2 * mu / rh)
  A: sqrt(vi^2 + 2 * mu / rh) - vc
  a: (rp + rh) / 2
  va: sqrt(mu * (2 / rh - 1 / a))
  vp: sqrt(mu * (2 / rp - 1 / a))
  b1: vc - va
  vout: sqrt(vi^2 + 2 * mu / rp)
  b2: vout - vp
  B: b1 + b2
  save: A - B
require: abs(save) > 0.15
prompt: |
  A probe is being put together at a station on a circular orbit $r = {{rh}}\,\text{km}$ from the Earth's center. It has to leave the Earth and still be moving at ${{vi:.1f}}\,\text{km/s}$ once it's far away.

  One plan is to light the engine at the station and go. The other is to brake first, drop to a point ${{zp}}\,\text{km}$ above the ground, and make the big burn down there. The second plan sounds perverse, since it begins by slowing down.

  How many km/s does the dive save? Make the answer negative if it costs more than going straight from the station. Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}378\,\text{km}$, and ignore the change of direction.
answer: save
unit: km/s
abs: 0.03
hints:
  - Whichever way it leaves, energy fixes the speed it must have right after the last burn, at the place where that burn is made.
  - The dive has two burns. The first puts it on an ellipse from the station down to the low point.
solution: |
  What's wanted is a speed far away, so work back from it. At any radius the probe has to leave with $v = \sqrt{v_\infty^2 + 2\mu/r}$.

  **Straight from the station.** It needs $\sqrt{ {{vi:.1f}}^2 + {{veh:.4f}}^2 }\,\text{km/s}$ and has the circular speed, ${{vc:.4f}}$. That's a burn of ${{A:.3f}}\,\text{km/s}$.

  **By the dive.** The ellipse down to $r_p = {{rp}}\,\text{km}$ has $a = {{a}}\,\text{km}$, and at its top the speed is ${{va:.4f}}$, so the braking burn is ${{b1:.4f}}\,\text{km/s}$. At the bottom the probe is going ${{vp:.4f}}$ and needs ${{vout:.4f}}\,\text{km/s}$, another ${{b2:.4f}}$. Together that's ${{B:.3f}}\,\text{km/s}$.

  So the dive saves ${{save:.2f}}\,\text{km/s}$ (negative means it loses). Going down costs a fixed amount, and what you get back is the speed at the bottom, which makes every meter per second of the last burn worth more. The faster the departure and the higher the station, the more likely the dive is to pay.
```

```problem
id: oberth-energy
type: expression
level: 2
vars: {v: [1, 12], dv: [0.05, 2]}
prompt: |
  A spacecraft moving at speed $v$ makes an impulsive prograde burn of size $\Delta v$. Write the exact change in its specific orbital energy.
lhs: \Delta\varepsilon
symbols: {dv: \Delta v}
catch:
  - {answer: v * dv, say: "That's right for a very small burn. The question asks for the exact change."}
  - {answer: dv^2 / 2, say: "That's what the burn would add from rest."}
answer: v * dv + dv^2 / 2
answerTex: v\,\Delta v + \tfrac12 \Delta v^2
solution: |
  The radius doesn't change during an impulsive burn, so of $\varepsilon = v^2/2 - \mu/r$ only the kinetic term moves. Subtract its value before the burn from its value after and expand the square:

  $$\Delta\varepsilon = \frac{(v + \Delta v)^2}{2} - \frac{v^2}{2} = v\,\Delta v + \frac{\Delta v^2}{2}$$

  For a small burn the first term is the big one, so the energy you gain is proportional to the speed you already had.
```

## Rotating the orbital plane

Now the opposite job. Here we don't want any more energy at all; we want to point the velocity somewhere else. To change the [[inclination]], the velocity vector has to be turned out of the old [[orbital-plane]] and into the new one, and its length should stay the same.

:::think
A spacecraft on a circular orbit moves at speed $v$, and you want to rotate its velocity through an angle $\Delta i$ without changing its size. Draw the velocity before and after, tail to tail. How long is the $\Delta\mathbf v$ that joins their tips?

```formula
lhs: \Delta v
answer: 2 * v * sin(di / 2)
vars: [v, di]
symbols: {di: \Delta i}
catch:
  - answer: v * di
    say: That's the length of the arc from one tip to the other, and it's a good estimate for a small angle. The burn goes straight across.
  - answer: v * sin(di)
    say: That's the height of one tip above the other arrow. The two arrows are equally long, so cut the triangle in half.
  - answer: v * sin(di / 2)
    say: That's half of it.
```

---

Tail to tail, the old and new velocities are two sides of length $v$ with the angle $\Delta i$ between them, and the burn is the third side, the one joining their tips. So the three make an isosceles triangle. Now draw the line that bisects the apex angle. It meets the third side at a right angle and cuts it exactly in half, which splits the triangle into two right triangles, each with hypotenuse $v$ and the angle $\Delta i/2$ at the apex. Each half of the burn is the side opposite that angle, $v\sin(\Delta i/2)$, and the whole burn is twice that:

$$\Delta v = 2 v \sin\frac{\Delta i}{2}$$

Try 60°. The triangle is then equilateral, and $\Delta v = v$: the burn is as big as the whole orbital speed.
:::

The geometry really is the whole argument, and the left half of the drawing below is that same triangle. For small angles there's an even simpler way to see it. When $\Delta i$ is small, $\sin(\Delta i/2) \approx \Delta i/2$ in radians, so the formula becomes $v\,\Delta i$, and that's just the length of the arc the tip of the velocity vector sweeps out as it swings through $\Delta i$ on a circle of radius $v$.

::figure[Velocity triangles. Left: a pure plane change turns a velocity of fixed length through $\Delta i$, and the burn is the base of an isosceles triangle. Right, to scale for a transfer orbit from Cape Canaveral: one combined burn at apogee (1.82 km/s) against a speed change followed by a rotation (dashed, 2.97 km/s).]{src="figures/oberth-plane-changes-triangles.svg" alt="Two velocity triangles. On the left, a pure plane change: the old and new velocities have the same length v and differ in direction by the angle delta i; the burn delta v joins their tips, forming an isosceles triangle, and the line that bisects the apex angle cuts delta v into two halves of v sin of delta i over 2. On the right, drawn to scale for a transfer orbit from Cape Canaveral, the velocity at apogee of 1.62 km/s must become the geostationary velocity of 3.07 km/s, turned through 28.5 degrees. One combined burn, the straight side joining the two tips, is 1.82 km/s. Doing it as a speed change of 1.46 km/s followed by a rotation of 1.51 km/s, the dashed path, costs 2.97 km/s."}

This is the simplest case of [[vector-delta-v]]. The engine has to supply the *vector* difference between the velocity you have and the one you want, and what that costs depends on the angle between them as well as on their lengths. Here the lengths are equal and the whole bill is for the angle.

:::key[Pure plane change]
$$\Delta v = 2 v \sin\frac{\Delta i}{2}$$

The cost is proportional to the speed at the moment of the burn. In LEO, at $7.67\,\text{km/s}$, a 28.5° [[plane-change]] costs $2 \times 7.67 \times \sin 14.25° = 3.78\,\text{km/s}$.
:::

That's the 3.8 km/s from the start, and now you can see why it's so big: the whole orbital speed sits in front of the sine. Two practical points go with it.

The first is where you can burn at all. Both planes pass through the planet's center, so they meet along a line through it, and only where the orbit crosses that line is the spacecraft in both planes at once. Burn anywhere else and you've made some other orbit. If all you want to change is the inclination, with the node left where it is, the two planes meet along the line of nodes, so the burn goes at the [[ascending-node]] or at the descending node.

The second is that you'd like $v$ to be as small as possible when you do it, since the cost is proportional to $v$. On a circle every point is the same, but on an ellipse the slowest point is apoapsis. And for a big enough rotation it can even pay to go out of your way: raise the apoapsis first, do the rotation out there where you're crawling, and then come back down. One of this lesson's problems puts numbers on it.

:::rule[A degree in low orbit]
In low orbit each degree of plane change costs about $v \times \pi/180 \approx 130\,\text{m/s}$. The Space Shuttle's orbital maneuvering engines carried a few hundred m/s in total, enough for a couple of degrees. So spacecraft are put into the right plane by the launch vehicle, not afterward.
:::

```problem
id: plane-change-dv
level: 1
quick: true
cases:
  - {body: Earth, mu: 398600, R: 6378}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  z: {range: [200, 1000], step: 50}
  di: {range: [5, 40], step: 1}
derived:
  r: R + z
  v: sqrt(mu / r)
  half: di / 2
  dv: 2 * v * sind(di / 2)
prompts:
  - |
    A spacecraft is on a circular orbit ${{z}}\,\text{km}$ above {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$). What $\Delta v$, in km/s, changes its inclination by ${{di}}°$ without changing its speed?
  - |
    How much $\Delta v$ (in km/s) does a pure ${{di}}°$ plane change cost on a ${{z}}\,\text{km}$ circular orbit around {{body}}? ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$.)
answer: dv
unit: km/s
hint: Get the circular speed first, then use the isosceles triangle.
solution: |
  The circular speed at $r = {{r}}\,\text{km}$ is $v = \sqrt{\mu/r} = \sqrt{ {{mu}} / {{r}} } = {{v:5}}\,\text{km/s}$. The burn is the base of the isosceles triangle with that speed for its sides:

  $$\Delta v = 2v\sin\frac{\Delta i}{2} = 2 \times {{v:5}} \times \sin {{half}}° = {{dv:3}}\,\text{km/s}$$
```

```problem
id: plane-change-angle
level: 1
params:
  z: {range: [300, 800], step: 50}
  dvm: {range: [100, 800], step: 50}
derived:
  r: 6378 + z
  v: sqrt(398600 / r)
  dvk: dvm / 1000
  di: 2 * asind(dvk / (2 * v))
prompt: |
  A satellite on a ${{z}}\,\text{km}$ circular Earth orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$) has ${{dvm}}\,\text{m/s}$ of $\Delta v$ left. If it spent all of it on a pure plane change, through how many degrees could it rotate its orbit?
answer: di
unit: °
hint: Turn $\Delta v = 2v\sin(\Delta i/2)$ around to give $\Delta i$.
solution: |
  First the circular speed, $v = \sqrt{398{,}600/{{r}}} = {{v:5}}\,\text{km/s}$. Then divide the plane-change formula by $2v$, take the arcsine and double it, remembering to put the $\Delta v$ in km/s to match:

  $$\Delta i = 2\arcsin\frac{\Delta v}{2v} = 2\arcsin\frac{ {{dvk}} }{2 \times {{v:5}} } = {{di:3}}°$$

  That's roughly $130\,\text{m/s}$ per degree, and it's why plane changes are among the most expensive things a satellite can do.
```

```problem
id: a-new-plane-for-sale
type: self
level: 2
prompt: |
  Your company runs small satellites that take pictures from circular orbits $400\,\text{km}$ up. Each has about $200\,\text{m/s}$ of $\Delta v$ left. The sales department writes: "A customer wants one of them moved into an orbit tilted $10°$ from the one it's in. It's at the same height, so it can't cost much. We'd like to promise it by Friday."

  Write the reply. Say what the move would cost and how far your satellite could really go, why it's so expensive when nothing gets higher or faster, and what you could offer instead with the propellant there is. (Circular speed there is $7.67\,\text{km/s}$.)
rubric:
  - The move costs $2 \times 7.67 \times \sin 5° \approx 1.34\,\text{km/s}$, nearly seven times what's aboard, and $200\,\text{m/s}$ turns the plane by only about 1.5°
  - The whole orbital velocity has to be swung around, so the cost goes with the full 7.67 km/s, about 130 m/s a degree, though the energy at the end is the same
  - Offers something that fits in 200 m/s, such as a change of height (roughly 350 km of it) or of the timing along the same orbit, or a new satellite launched into the right plane
solution: |
  We can't do this one. Turning the plane by 10° takes

  $$\Delta v = 2v\sin\frac{\Delta i}{2} = 2 \times 7.67 \times \sin 5° \approx 1.34\,\text{km/s}$$

  and the satellite has 0.2. If it spent everything, it could turn $2\arcsin\big(0.2/(2 \times 7.67)\big) \approx 1.5°$ and would then have nothing left for the rest of its life.

  It's true that it ends up no higher and no faster. But it's moving at 7.67 km/s in one direction and we'd need it to move at 7.67 km/s in another, and the engine has to supply the difference between those two arrows. In low orbit that comes to about 130 m/s for every degree.

  What $200\,\text{m/s}$ does buy is movement within the plane it's in. We could raise the whole orbit by some 350 km, or change when the satellite comes over a given place by moving it along its orbit, which costs only a few m/s if there's no hurry. If the customer has to have that plane, it should be launched into it.
```

```problem
id: three-burn-plane-change
level: 3
params:
  di: {choice: [60, 75, 90]}
  k: {choice: [5, 10, 20]}
derived:
  mu: 398600
  r1: 6778
  v1: sqrt(mu / r1)
  direct: 2 * v1 * sind(di / 2)
  ra: k * r1
  a: (r1 + ra) / 2
  vp: sqrt(mu * (2 / r1 - 1 / a))
  va: sqrt(mu * (2 / ra - 1 / a))
  dvr: vp - v1
  half: di / 2
  three: 2 * dvr + 2 * va * sind(di / 2)
  save: direct - three
prompt: |
  A spacecraft on a 400 km circular Earth orbit ($r_1 = 6{,}778\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$) must change its inclination by ${{di}}°$ and end up back on the same circular orbit. Option A is a single pure plane change made immediately. Option B is a prograde burn to raise the apoapsis to ${{k}}\,r_1$, the plane change at apoapsis, and a burn at periapsis to lower the apoapsis again. How many km/s does option B save?
answer: save
unit: km/s
hints:
  - "Option B has three burns: the apoapsis raise, the plane change at apoapsis (at the slow apoapsis speed), and a retrograde burn the same size as the first."
  - The apoapsis raise is the first burn of a Hohmann transfer to $r_a = {{k}}\,r_1$.
solution: |
  **Option A.** The circular speed is $v_1 = {{v1:.4f}}\,\text{km/s}$, so the direct rotation costs $\Delta v = 2 v_1 \sin({{di}}°/2) = {{direct:.3f}}\,\text{km/s}$.

  **Option B.** The intermediate ellipse runs from $r_1$ out to $r_a = {{ra}}\,\text{km}$, so $a = {{a}}\,\text{km}$, and the vis-viva equation, $v = \sqrt{\mu\,(2/r - 1/a)}$, gives its speed at periapsis ($r = r_1$), $v_p = {{vp:.4f}}\,\text{km/s}$, and at apoapsis ($r = r_a$), $v_a = {{va:.4f}}\,\text{km/s}$. We pay $v_p - v_1$ to get onto the ellipse and the same again to get off it, plus a plane change at the slow end:

  $$\Delta v_B = 2(v_p - v_1) + 2 v_a \sin\frac{\Delta i}{2} = 2({{dvr:.4f}}) + 2({{va:.4f}})\sin {{half}}° \approx {{three:.3f}}\,\text{km/s}$$

  So option B saves ${{save:3}}\,\text{km/s}$. For big plane changes it pays to travel somewhere slow to do the rotation; for small ones (below roughly 40–50°) the climb costs more than it saves.
```

## Two jobs in one burn

A satellite bound for geostationary orbit usually isn't taken all the way there by its launch vehicle. It's let go on a [[geostationary-transfer-orbit]] (GTO): perigee a few hundred kilometers up, apogee at geostationary altitude, and an inclination roughly equal to the latitude of the launch site. When it reaches apogee it has two things to do. It has to speed up from about $1.6$ to $3.07\,\text{km/s}$, the same speed-up as the second burn of [the last lesson's](lesson:orbital-maneuvers) Hohmann transfer, and it has to swing its orbital plane down onto the equator.

You could do those one after the other, and then you'd pay the sum of the two $\Delta v$'s. But the engine doesn't care what you call the jobs. All it has to do is take you from the velocity you have to the velocity you want, and if you do both at once that's a single vector, the third side of a triangle. The right half of the velocity-triangle drawing in the last section shows it to scale.

:::think
Let's get the length of that third side. Call the velocity before the burn $\mathbf v_1$ and after it $\mathbf v_2$, with an angle $\Delta i$ between them. The burn is $\Delta\mathbf v = \mathbf v_2 - \mathbf v_1$. How big is it?

```formula
lhs: \Delta v
answer: sqrt(v1^2 + v2^2 - 2 * v1 * v2 * cos(di))
vars: [v1, v2, di]
symbols: {di: \Delta i}
catch:
  - answer: sqrt(v1^2 + v2^2 + 2 * v1 * v2 * cos(di))
    say: That's the length of the sum. Try it with no angle at all, where the burn is only the difference of the speeds.
  - answer: sqrt(v1^2 + v2^2)
    say: That's for a right angle.
  - answer: (v2 - v1) + 2 * v2 * sin(di / 2)
    say: That's the two jobs done one after the other. Go straight from one tip to the other.
```

---

The easy way to get the length of a vector is to dot it with itself:

$$\Delta v^2 = (\mathbf v_2 - \mathbf v_1)\cdot(\mathbf v_2 - \mathbf v_1) = v_1^2 + v_2^2 - 2\,\mathbf v_1\cdot\mathbf v_2$$

The dot product of the two velocities is $v_1 v_2\cos\Delta i$. Put that in and take the square root, and you have the law of cosines:

$$\Delta v = \sqrt{v_1^2 + v_2^2 - 2 v_1 v_2 \cos\Delta i}$$
:::

Let's make sure it does what we already know. With $\Delta i = 0$ the cosine is 1, what's under the root is $(v_2 - v_1)^2$, and the formula gives $|v_2 - v_1|$, an ordinary change of speed. With $v_1 = v_2 = v$ it's $\sqrt{2v^2(1 - \cos\Delta i)}$, and since $1 - \cos\Delta i = 2\sin^2(\Delta i/2)$ that's $2v\sin(\Delta i/2)$, the pure plane change again. And because one side of a triangle is never longer than the other two put together, a [[combined-maneuver]] never costs more than doing its parts one after the other, and usually it costs a lot less.

:::example[Cape Canaveral and Kourou compared]
A GTO with a 400 km perigee arrives at apogee ($42{,}164\,\text{km}$) at $v_1 = 1.618\,\text{km/s}$. GEO needs $v_2 = 3.075\,\text{km/s}$ in the equatorial plane. Compare a GTO reached by a launch due east from Cape Canaveral ($i = 28.5°$) with one from Kourou ($i = 5.2°$).

---

There's a change of speed and a change of direction to be made at the same place, so this is a job for the triangle, with the two speeds as its sides. Before calculating, a guess. With no plane change at all, the burn would just be the difference of the two speeds, $3.075 - 1.618 = 1.46\,\text{km/s}$. Kourou is only 5° off the equator, so its burn should cost barely more than that. The Cape's 28.5° ought to show.

**Cape Canaveral, combined burn.**

$$\Delta v = \sqrt{1.618^2 + 3.075^2 - 2(1.618)(3.075)\cos 28.5°} = 1.82\,\text{km/s}$$

**Cape Canaveral, separate burns.** Circularizing costs the 1.46 km/s of the guess, and then rotating the plane in GEO costs $2 \times 3.075 \times \sin 14.25° = 1.51$, so $2.97\,\text{km/s}$ in all. Doing it in one burn saves more than 1.1 km/s.

**Kourou, combined burn.** The same formula with $5.2°$ gives $1.47\,\text{km/s}$, hardly more than the coplanar $1.46$, as we guessed.

What does that difference mean for the satellite? It makes this burn with its own apogee engine, and I'll give it one of $320\,\text{s}$, so $v_e = I_{sp}\,g_0 = 3.14\,\text{km/s}$. By the [[rocket-equation|rocket equation]] the fraction of its mass it keeps is $m_f/m_0 = e^{-\Delta v/v_e}$. Launched from Kourou that's $e^{-1.47/3.14} = 63\%$; launched from the Cape, $e^{-1.82/3.14} = 56\%$. So the site near the equator delivers about 12% more satellite to GEO. Real missions from the Cape claw some of this back, by doing a couple of degrees of the rotation at perigee, or by flying to a higher, supersynchronous apogee where the rotation is cheaper still.
:::

```problem
id: combined-apogee
level: 2
cases:
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Kourou, lat: 5.2}
  - {site: Tanegashima, lat: 30.4}
params:
  zp: {range: [200, 600], step: 50}
derived:
  mu: 398600
  rp: 6378 + zp
  ra: 42164
  a: (rp + ra) / 2
  v1: sqrt(mu * (2 / ra - 1 / a))
  v2: sqrt(mu / ra)
  dv: sqrt(v1^2 + v2^2 - 2 * v1 * v2 * cosd(lat))
  sep: (v2 - v1) + 2 * v2 * sind(lat / 2)
prompts:
  - |
    A satellite is launched due east from {{site}} (latitude ${{lat}}°$) into a GTO with perigee altitude ${{zp}}\,\text{km}$ and apogee at $42{,}164\,\text{km}$ radius, inclined at ${{lat}}°$. What single apogee burn places it on an equatorial geostationary orbit? Answer in km/s. ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$.)
  - |
    A GTO from {{site}} has perigee altitude ${{zp}}\,\text{km}$, apogee radius $42{,}164\,\text{km}$ and inclination ${{lat}}°$. Find the $\Delta v$ (in km/s) of one combined burn at apogee that circularizes the orbit and removes all of the inclination. ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$.)
answer: dv
unit: km/s
hints:
  - The vis-viva equation gives the speed on the GTO at apogee; the speed you want is the circular speed at $42{,}164\,\text{km}$.
  - The two velocity vectors are ${{lat}}°$ apart. Use the law of cosines.
solution: |
  The perigee radius is $r_p = {{rp}}\,\text{km}$, so the transfer orbit's semi-major axis is $a = {{a}}\,\text{km}$. Vis-viva at apogee gives the speed the satellite arrives with, and the circular speed at the same radius is what it needs:

  $$v_1 = \sqrt{\mu\left(\frac{2}{r_a} - \frac1a\right)} = {{v1:.4f}}\,\text{km/s}, \qquad v_2 = \sqrt{\frac{\mu}{r_a}} = {{v2:.4f}}\,\text{km/s}$$

  The two are ${{lat}}°$ apart, so the burn is the third side of the triangle:

  $$\Delta v = \sqrt{v_1^2 + v_2^2 - 2v_1v_2\cos {{lat}}°} = {{dv:3}}\,\text{km/s}$$

  For comparison, the same change made as two separate burns would cost ${{sep:3}}\,\text{km/s}$.
```

```problem
id: two-degrees-at-perigee
level: 3
cases:
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Tanegashima, lat: 30.4}
  - {site: Baikonur, lat: 45.9}
params:
  zp: {range: [200, 400], step: 50}
  al: {choice: [1.5, 2, 2.5]}
derived:
  mu: 398600
  rp: 6378 + zp
  ra: 42164
  a: (rp + ra) / 2
  v1: round(sqrt(mu / rp), 3)
  v2: round(sqrt(mu * (2 / rp - 1 / a)), 3)
  va: round(sqrt(mu * (2 / ra - 1 / a)), 3)
  vg: 3.075
  D: v2 - v1
  k: v1 * v2 / (2 * D)
  rad1: rad(al)
  extra: 1000 * k * rad1^2
  exk: extra / 1000
  full: sqrt(va^2 + vg^2 - 2 * va * vg * cosd(lat))
  rest: lat - al
  part: sqrt(va^2 + vg^2 - 2 * va * vg * cosd(rest))
  won: 1000 * (full - part)
  net: won - extra
  slope: va * vg * sind(lat) / full
  s1: 1000 * slope * pi / 180
  k1: 1000 * k * (pi / 180)^2
  best: s1 / (2 * k1)
require: net > 5
prompt: |
  A satellite bound for geostationary orbit starts on a low circle inclined at ${{lat}}°$, the latitude of {{site}}. The rocket's upper stage makes the first burn, at perigee, and the satellite makes the second, at apogee. We've been saying that all of the turning should be left to the second one, where the satellite is slow. But a little of it could be slipped into the first.
steps:
  - ask: |
      A burn takes the speed from $v_1$ up to $v_2$, and we have it turn the velocity through a small angle $\alpha$ as well. How much **more** does it cost than the same burn without the turn? Give the first term that isn't zero, for small $\alpha$ in radians.
    answer: v1 * v2 * alpha^2 / (2 * (v2 - v1))
    vars: {v1: [7.6, 7.8], v2: [10, 10.3], alpha: [0.01, 0.05]}
    symbols: {alpha: \alpha}
    catch:
      - {answer: v2 * alpha, say: "That's a turn made on its own, after the burn. Here it's folded into a burn that's being made anyway."}
      - {answer: v1 * v2 * alpha^2 / (v2 - v1), say: "Nearly. Look at how the square root expands."}
      - {answer: v2 - v1 + v1 * v2 * alpha^2 / (2 * (v2 - v1)), say: "That's the whole burn. How much of it is due to the turn?"}
    hints:
      - Put $\cos\alpha \approx 1 - \alpha^2/2$ into the law of cosines. What's under the root is then $(v_2 - v_1)^2$ and something small.
      - For small $x$, $\sqrt{D^2 + x} \approx D + x/2D$.
    solution: |
      With $\cos\alpha \approx 1 - \alpha^2/2$ the law of cosines becomes

      $$\Delta v = \sqrt{v_1^2 + v_2^2 - 2v_1v_2 + v_1v_2\alpha^2} = \sqrt{(v_2 - v_1)^2 + v_1v_2\,\alpha^2} \approx (v_2 - v_1) + \frac{v_1 v_2\,\alpha^2}{2(v_2 - v_1)}$$

      The extra goes as the *square* of the angle, so a small enough turn is nearly free.
  - ask: |
      At perigee the burn takes the satellite from ${{v1:.3f}}$ to ${{v2:.3f}}\,\text{km/s}$. How many m/s more does it cost if it also turns the plane by ${{al:.1f}}°$?
    answer: extra
    unit: m/s
    tolerance: 0.03
    solution: |
      In radians the angle is ${{rad1:.5f}}$, and

      $$\frac{ {{v1:.3f}} \times {{v2:.3f}} \times {{rad1:.5f}}^2 }{2 \times ({{v2:.3f}} - {{v1:.3f}})} \approx {{exk:.4f}}\,\text{km/s}$$

      or about ${{extra:3}}\,\text{m/s}$.
  - ask: |
      At apogee the satellite arrives at ${{va:.3f}}\,\text{km/s}$ and needs $3.075\,\text{km/s}$ in the plane of the equator. Counting both burns, how many m/s are saved by turning the first ${{al:.1f}}°$ at perigee, compared with turning all ${{lat}}°$ at apogee?
    answer: net
    unit: m/s
    abs: 1.5
    hints:
      - Work out the apogee burn twice, for ${{lat}}°$ and for ${{rest:.1f}}°$, and keep the fourth decimal.
    solution: |
      The apogee burn is the third side of the triangle. For ${{lat}}°$ it's ${{full:.4f}}\,\text{km/s}$ and for the remaining ${{rest:.1f}}°$ it's ${{part:.4f}}$, so ${{won:.2f}}\,\text{m/s}$ are saved there. The perigee burn gives back ${{extra:.2f}}$ of them:

      $$ {{won:.2f}} - {{extra:.2f}} \approx {{net:.1f}}\,\text{m/s}$$
  - ask: |
      Roughly what angle would be best to turn at perigee, in degrees?
    answer: best
    unit: °
    tolerance: 0.12
    hints:
      - You know how the cost at perigee grows with the angle. For a few degrees, what the apogee burn saves goes up in proportion to the angle.
      - A straight line less a parabola has its highest point where the slopes are equal.
    solution: |
      Near ${{lat}}°$, the apogee burn shrinks by $\dfrac{v_a v_g\sin\Delta i}{\Delta v}$ for each radian taken off its turn (that's the slope of the law of cosines, with $v_a$ and $v_g$ the two speeds there), which comes to about ${{s1:3}}\,\text{m/s}$ a degree. At perigee the cost is about ${{k1:3}}\,\text{m/s}$ times the square of the angle in degrees, which rises at $2 \times {{k1:3}}\,\alpha$. The two match at

      $$\alpha = \frac{ {{s1:3}} }{2 \times {{k1:3}} } \approx {{best:2}}°$$

      Near the best angle the curve is flat, so nobody has to be exact about it. Launches to geostationary orbit from high latitudes really are flown this way, with a couple of degrees taken out at perigee.
```

```problem
id: where-did-the-rest-go
level: 3
params:
  zp: {range: [250, 600], step: 50}
  zq: {range: [15000, 32000], step: 1000}
  tn: {range: [8, 27], step: 1}
derived:
  mu: 398600
  ra: 42164
  rp: 6378 + zp
  a1: (rp + ra) / 2
  v1: sqrt(mu * (2 / ra - 1 / a1))
  rq: 6378 + zq
  a2: (rq + ra) / 2
  v2: sqrt(mu * (2 / ra - 1 / a2))
  dvm: round(1000 * sqrt(v1^2 + v2^2 - 2 * v1 * v2 * cosd(tn)))
  dv: dvm / 1000
  c: (v1^2 + v2^2 - dv^2) / (2 * v1 * v2)
  turn: acosd(c)
  gain: 1000 * (v2 - v1)
  miss: dvm - gain
require: miss > 30
prompt: |
  A satellite was on a transfer orbit with its perigee ${{zp}}\,\text{km}$ up and its apogee at $42{,}164\,\text{km}$ from the Earth's center. It ran its engine for a while at apogee. The accelerometers on board added up a burn of ${{dvm}}\,\text{m/s}$, all in one direction.

  Radar then finds the perigee at ${{zq}}\,\text{km}$ altitude, with the apogee where it was. That's a smaller gain in speed than ${{dvm}}\,\text{m/s}$, and somebody suspects the accelerometers. Nobody has measured the new inclination yet. If the accelerometers are right, by how many degrees has the plane of the orbit turned? Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}378\,\text{km}$.
answer: turn
unit: °
abs: 0.5
hints:
  - The accelerometers measure the size of the change in velocity. What does the radar tell you about the velocity before and after?
  - You know all three sides of a triangle.
solution: |
  A change in velocity can go into speed or into direction, and the radar has only told us about the speed. [Vis-viva](lesson:vis-viva) gives it before and after, both at apogee, with $a = {{a1}}$ and ${{a2}}\,\text{km}$:

  $$v_1 = {{v1:.4f}}\,\text{km/s}, \qquad v_2 = {{v2:.4f}}\,\text{km/s}$$

  That's a gain of ${{gain:.0f}}\,\text{m/s}$, out of a burn of ${{dvm}}$. At an apogee both velocities are horizontal, so if they differ in direction the plane has turned. The three speeds are the sides of a triangle, and the law of cosines run backward gives the angle between $v_1$ and $v_2$:

  $$\cos\theta = \frac{v_1^2 + v_2^2 - \Delta v^2}{2v_1v_2} = {{c:.4f}} \quad\Longrightarrow\quad \theta \approx {{turn:3}}°$$

  Nothing has to be wrong with the accelerometers. A measurement of the inclination will settle it.
```

```problem
id: turn-it-farther-out
level: 3
cases:
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Tanegashima, lat: 30.4}
  - {site: Satish Dhawan, lat: 13.7}
  - {site: Baikonur, lat: 45.9}
params:
  zp: {range: [200, 400], step: 50}
  rb: {range: [60000, 110000], step: 5000}
  m1: {range: [3000, 6000], step: 100}
  k: {range: [0.86, 0.96], step: 0.01}
  isp: {range: [310, 325], step: 5}
derived:
  mu: 398600
  m2: round(m1 * k, -1)
  rp: 6378 + zp
  rg: 42164
  a: (rp + rg) / 2
  va: sqrt(mu * (2 / rg - 1 / a))
  vg: sqrt(mu / rg)
  A: sqrt(va^2 + vg^2 - 2 * va * vg * cosd(lat))
  a1: (rp + rb) / 2
  w1: sqrt(mu * (2 / rb - 1 / a1))
  a2: (rg + rb) / 2
  w2: sqrt(mu * (2 / rb - 1 / a2))
  b1: sqrt(w1^2 + w2^2 - 2 * w1 * w2 * cosd(lat))
  vin: sqrt(mu * (2 / rg - 1 / a2))
  b2: vin - vg
  B: b1 + b2
  ve: isp * 9.80665 / 1000
  f1: m1 * exp(-A / ve)
  f2: m2 * exp(-B / ve)
  gain: f2 - f1
require: abs(gain) > 40
prompt: |
  A rocket flying due east from {{site}}, at latitude ${{lat}}°$, is to send a satellite on its way to geostationary orbit, at $42{,}164\,\text{km}$ from the Earth's center. It can let go of the satellite on either of two ellipses, both with the perigee ${{zp}}\,\text{km}$ up:

  | | Apogee, from the Earth's center | Most it can carry there |
  |:--|:--:|:--:|
  | the usual one | $42{,}164\,\text{km}$ | ${{m1}}\,\text{kg}$ |
  | the long one | ${{rb}}\,\text{km}$ | ${{m2}}\,\text{kg}$ |

  The satellite's own engine, with $I_{sp} = {{isp}}\,\text{s}$, does everything after that, and the satellite is filled up to whatever the rocket can carry. How many more kilograms will there be in geostationary orbit if you take the long ellipse? Make it negative if the usual one is better. Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}378\,\text{km}$.
answer: gain
unit: kg
abs: 15
hints:
  - What does the satellite have to do at the usual apogee? One burn is enough.
  - From the long ellipse it first turns and raises its perigee to $42{,}164\,\text{km}$, in one burn, and then falls back in. What's left to do down there?
  - The rocket equation says how much of each satellite is left.
solution: |
  Launched due east, the orbit is inclined at the site's latitude, so either way there are ${{lat}}°$ to take out. Find what each route costs the satellite, and then what it leaves.

  **The usual ellipse.** The satellite arrives at $42{,}164\,\text{km}$ with ${{va:.4f}}$ and needs ${{vg:.4f}}\,\text{km/s}$, turned by ${{lat}}°$. One combined burn does it, the third side of the triangle: ${{A:.4f}}\,\text{km/s}$.

  **The long ellipse.** It arrives at the top with ${{w1:.4f}}\,\text{km/s}$. To bring its perigee up to $42{,}164\,\text{km}$ it needs the apogee speed of the ellipse between the two, ${{w2:.4f}}$, turned by the same angle, and that's a burn of ${{b1:.4f}}$. Then it falls in and gets to $42{,}164\,\text{km}$ at ${{vin:.4f}}$, too fast for the circle by ${{b2:.4f}}$. The two make ${{B:.4f}}\,\text{km/s}$.

  With $v_e = I_{sp}\,g_0 = {{ve:.4f}}\,\text{km/s}$, what's left in geostationary orbit is

  $$ {{m1}} \times e^{-{{A:.4f}}/{{ve:.4f}} } \approx {{f1:.0f}}\,\text{kg} \quad\text{and}\quad {{m2}} \times e^{-{{B:.4f}}/{{ve:.4f}} } \approx {{f2:.0f}}\,\text{kg}$$

  So the long ellipse gains ${{gain:.0f}}\,\text{kg}$ (negative means it loses that much). It always saves the satellite some $\Delta v$, because the turning gets cheap out there and the rocket has paid for the climb. What decides it is how much the rocket has to leave behind to throw the satellite so far.
```

## The launch latitude sets a lower limit

We've been taking it for granted that a GTO launched from the Cape comes out inclined at 28.5°, which is the Cape's own latitude. Why should the place a rocket starts from have anything to do with the tilt of the orbit it ends up in?

Every orbit's plane passes through the center of the Earth, since that's what the satellite is falling around. And when the vehicle reaches orbit it's still roughly above its launch site, at latitude $\phi$, so the plane has to pass through that point too. I'm being a little loose there, because by then the rocket is well downrange. But it got there by climbing along the plane without turning aside, so the plane passed through the launch site at the moment of launch all the same, even though the turning Earth carries the site out of it straight afterward. Now think about what inclination means on the ground: an orbit inclined at $i$ swings north and south of the equator but never gets past latitude $i$. If it's to pass over a site at latitude $\phi$, then $i$ can't be less than $\phi$.

So from latitude $\phi$ you can reach any inclination from $i = \phi$, by launching due east, up to $180° - \phi$, by launching due west, but nothing below $\phi$ unless something turns the plane. That turn can be made during the ascent, as a so-called dogleg, which wastes some of the rocket's performance, or in orbit at the prices we've just worked out.

The [next lesson](lesson:launch-windows) turns this argument into an equation between the inclination and the direction you launch in, the [[launch-azimuth]], and it has to give back $i = \phi$ for a launch due east.

```problem
id: latitude-floor
type: self
level: 2
prompts:
  - |
    Explain why a satellite launched from Baikonur (45.9° N) can't be placed directly into an orbit inclined at 20°, and what the options are.
  - |
    Explain why geostationary satellites launched from Cape Canaveral need more $\Delta v$ from their own engines than identical satellites launched from Kourou, even though both reach the same final orbit.
rubric:
  - The orbital plane always contains the Earth's center, and at the moment of launch it contains the launch site, so a direct launch cannot reach an inclination below the site's latitude
  - Getting lower means turning the plane, either by a dogleg during the ascent, which costs the launch vehicle performance, or by a plane change in orbit costing $2v\sin(\Delta i/2)$
  - A plane change costs least where the speed is lowest, and less again when it is folded into a burn that is needed anyway (by the law of cosines), like the apogee burn into GEO; even there, the more degrees it removes, the more it costs
solution: |
  The orbital plane has to contain both the center of the Earth and the point where the vehicle reaches orbit, and since the rocket climbs to that point from the launch site without turning aside, it also contained the launch site at the moment of launch. An orbit inclined at $i$ never gets to latitudes above $i$, so from latitude $\phi$ the lowest inclination you can reach is $\phi$, by launching due east.

  To get any lower, something has to rotate the plane. A dogleg during the ascent spends the launch vehicle's performance, and a plane change in orbit costs $2v\sin(\Delta i/2)$, which is very large in LEO and smallest where the spacecraft is slowest. On the way to GEO, the cheap place to do it is the apogee of the transfer orbit, folded into the circularizing burn. From the Cape that combined burn comes to about 1.82 km/s; from Kourou, near the equator, about 1.47 km/s.
```

```problem
id: can-this-pad-do-it
level: 2
cases:
  - {lat: 45.9, ilo: 22, ihi: 40}
  - {lat: 28.5, ilo: 5, ihi: 24}
  - {lat: 31.2, ilo: 8, ihi: 26}
  - {lat: 28.5, ilo: 32, ihi: 58}
  - {lat: 5.2, ilo: 12, ihi: 30}
params:
  i: {range: [5, 58], step: 1}
  z: {range: [450, 650], step: 50}
  m: {range: [1200, 4000], step: 100}
  isp: {range: [300, 325], step: 5}
derived:
  v: sqrt(398600 / (6378 + z))
  need: max(0, lat - i)
  half: need / 2
  dv: 2 * v * sind(half)
  ve: isp * 9.80665 / 1000
  keep: exp(-dv / ve)
  mp: m * (1 - keep)
require: [i >= ilo, i <= ihi]
prompt: |
  A small space telescope needs a circular orbit ${{z}}\,\text{km}$ up, inclined at ${{i}}°$. The cheapest rocket on offer flies from a site at latitude ${{lat}}°$. It can go in whatever direction is wanted, but it has no propellant to spare for swerving on the way up, and it lets go of its passengers at the right height.

  The telescope has an engine of its own with $I_{sp} = {{isp}}\,\text{s}$, and it weighs ${{m}}\,\text{kg}$ when the rocket lets go of it. How many kilograms of propellant must it burn to get into its orbit? Answer 0 if it doesn't need to. Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}378\,\text{km}$.
answer: mp
unit: kg
tolerance: 0.02
hints:
  - Which inclinations can the rocket reach by choosing its direction?
  - If something is left to turn, the turn costs meters per second, and the [rocket equation](lesson:rocket-equation) says what those weigh.
solution: |
  The first thing to settle is whether the rocket can get there by itself. From latitude $\phi$ it reaches every inclination from $\phi$ upward by choosing its direction, and none below. Here that's ${{lat}}°$ and up, and the telescope wants ${{i}}°$, so what's left to turn is ${{need}}°$ (0 if the rocket can do it all, and then the answer is 0 too).

  The best the rocket can do is to launch due east and leave as little as possible. The turn is made on the circular orbit, where $v = {{v:.4f}}\,\text{km/s}$:

  $$\Delta v = 2v\sin\frac{ {{need}}° }{2} \approx {{dv:.4f}}\,\text{km/s}$$

  The [rocket equation](lesson:rocket-equation) with $v_e = I_{sp}\,g_0 = {{ve:.4f}}\,\text{km/s}$ turns that into propellant:

  $$m_p = {{m}} \times \left(1 - e^{-{{dv:.4f}}/{{ve:.4f}} }\right) \approx {{mp:.0f}}\,\text{kg}$$
```

:::recap
- An impulsive burn changes the energy by $d\varepsilon = \mathbf v\cdot d\mathbf v$, so a prograde burn is worth most where the spacecraft is fastest. This is the Oberth effect.
- After a prograde burn $\Delta v$ made at escape speed, $v_\infty = \sqrt{(v_\text{esc} + \Delta v)^2 - v_\text{esc}^2}$. A 1 km/s burn at the periapsis of a parabolic trajectory 400 km up gives about 4.8 km/s of excess speed.
- A pure plane change costs $2v\sin(\Delta i/2)$: about 130 m/s per degree in LEO, and 3.8 km/s for 28.5°. It's made at a node, preferably one where $v$ is small.
- Combined with a change of speed, it costs $\Delta v = \sqrt{v_1^2 + v_2^2 - 2v_1v_2\cos\Delta i}$. GTO to GEO costs about 1.82 km/s from the Cape and 1.47 km/s from Kourou.
- The latitude of the launch site is the lowest inclination you can reach without a plane change.
:::
