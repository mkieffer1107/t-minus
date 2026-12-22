---
id: gravity-assist
title: Gravity Assists
summary: How a flyby of a planet changes a spacecraft's speed around the Sun without propellant, where the energy comes from, and how much one flyby can give.
minutes: 34
prereqs:
  - interplanetary
exercises:
  - interplanetary
  - vectors-kinematics
objectives:
  - Explain a gravity assist as an elastic collision in the planet's frame
  - Compute the turning angle from $v_\infty$ and the periapsis radius
  - Compute the heliocentric Δv and the speed after a flyby with the velocity triangle
  - Explain what limits the effect of a single flyby
terms:
  - gravity-assist
  - planetary-flyby
  - turning-angle
  - velocity-triangle
notes: "Tennis ball off a moving truck. sin(δ/2) = 1/(1 + r_p v∞²/μ). Voyager 2's grand tour; Parker Solar
  Probe using Venus to lose energy. No widget; static figures of the flyby hyperbola and of the same flyby
  in both frames, with the velocity triangle drawn to scale. Worked example: Hohmann arrival at Jupiter, 10 R_J flyby → aphelion near Uranus."
---

Voyager 2 left the Earth in 1977 with enough energy to reach Jupiter and not much more. Twelve years later it went past Neptune, 30 AU from the Sun, moving fast enough to leave the solar system for good. Its rocket had burned out long before. Every bit of the extra energy came from planets: Jupiter, Saturn and Uranus each took it as it came and sent it on to the next one, faster. That looks like something for nothing, and energy is conserved, so somebody paid. I'd like to find out who, and how much a single flyby can give.

## A tennis ball and a truck

Start with a road. A truck comes toward you at $30\,\text{m/s}$, about highway speed, and you throw a tennis ball at its flat front at $20\,\text{m/s}$.

:::think
The ball bounces elastically off the truck. How fast does it come back to you? (There's one frame in which the bounce is easy.)

---

Ride on the truck. From there the ball comes in at $20 + 30 = 50\,\text{m/s}$, and an elastic bounce off something far heavier than the ball just sends it back at the same $50\,\text{m/s}$. Now step back onto the road, which means adding the truck's velocity again: $50 + 30 = 80\,\text{m/s}$.

So the ball went out at 20 and came back at 80. It gained $60\,\text{m/s}$, twice the truck's speed, and the truck slowed down by an amount far too small to measure. And from the truck's point of view nothing much happened at all: the ball left at the speed it arrived with.
:::

A [[gravity-assist]] is the same trick, with gravity doing the job of the bumper. Ride along with the planet and the spacecraft comes in on a hyperbola. Far from the planet on the way in it has some excess speed $v_\infty$ (the [[hyperbolic-excess-velocity]] we met in [interplanetary transfers](lesson:interplanetary)), and far from it on the way out it has the *same* $v_\infty$. That has to be so, because in the planet's frame the planet's gravity is a fixed, conservative field, and the spacecraft climbs out of the well with exactly the energy it fell in with. The only thing that changes is the direction. But the planet isn't standing still. It's going around the Sun at $\mathbf V_p$, so to get the spacecraft's velocity in the Sun's frame we add $\mathbf V_p$ back on, before and after:

$$\mathbf v_\text{in} = \mathbf V_p + \mathbf v_{\infty,\text{in}}, \qquad \mathbf v_\text{out} = \mathbf V_p + \mathbf v_{\infty,\text{out}}$$

Look at what that does. We take two $\mathbf v_\infty$ arrows of the same length, pointing different ways, and add each to the same $\mathbf V_p$, and the two sums can have very different lengths. Point $\mathbf v_\infty$ backward and it subtracts from the planet's speed; point it forward and it adds. The drawing of these sums is called the [[velocity-triangle]], and once you have it you have the whole analysis.

::figure[The Jupiter flyby worked later in this lesson, seen two ways. In Jupiter's frame (left) the spacecraft leaves as fast as it came, turned through 115.9°. In the Sun's frame (right) the same two $\mathbf v_\infty$ vectors are added to Jupiter's velocity, and the speed rises from 7.4 to 16.3 km/s. The dashed side is the change in velocity, 9.6 km/s. The dotted circle holds every possible tip of the outgoing $\mathbf v_\infty$.]{src="figures/gravity-assist-two-frames.svg" alt="One flyby of Jupiter seen two ways. On the left, in Jupiter's frame, the spacecraft swings around behind the planet on a hyperbola, arriving and leaving at the same speed v-infinity, 5.64 kilometers per second; only its direction turns, by 115.9 degrees. On the right, in the Sun's frame, each velocity is Jupiter's orbital velocity, 13.06 kilometers per second, plus the v-infinity vector. Before the flyby v-infinity points backward and the spacecraft moves at 7.4 kilometers per second; after it, v-infinity points forward and up, and the spacecraft moves at 16.3. The change between the two v-infinity vectors closes the triangle. All the possible outgoing v-infinity vectors end on a circle around the tip of Jupiter's velocity."}

Now subtract the two sums. $\mathbf V_p$ is in both, so it cancels, and the change in the spacecraft's heliocentric velocity is just the change in $\mathbf v_\infty$:

$$\Delta\mathbf v = \mathbf v_\text{out} - \mathbf v_\text{in} = \mathbf v_{\infty,\text{out}} - \mathbf v_{\infty,\text{in}}$$

Those two arrows have the same length $v_\infty$ and meet at the [[turning-angle]] $\delta$, the angle the planet turned the path through. So $\Delta\mathbf v$ is the third side of an isosceles triangle. Drop a line from the apex to the middle of that third side and you split it into two right triangles, each with hypotenuse $v_\infty$ and apex angle $\delta/2$, so each half of the base is $v_\infty\sin(\delta/2)$ and the whole base is $2v_\infty\sin(\delta/2)$. The planet can't change $v_\infty$, so the only question left about how much a flyby gives is how far the planet can turn the path. Turn it all the way around, $\delta = 180°$, and the change is $2v_\infty$, the whole relative velocity reversed. That's what the truck did to the tennis ball: its 50 m/s relative to the truck came back the other way, a change of 100 m/s.

And the energy we asked about at the start? It comes from the planet, through its orbit. The spacecraft is pulled by the planet and pulls back on it just as hard, so whatever momentum the spacecraft gains, the planet loses. Losing it slows the planet down a little, and its orbital energy drops by just as much as the spacecraft's rises. A one-metric-ton probe that gains 10 km/s from Jupiter slows Jupiter by about $5\times10^{-21}\,\text{m/s}$, which is why nobody worries about it.

```problem
id: truck-ball
level: 1
quick: true
params:
  V: {range: [10, 40], step: 2}
  u: {range: [5, 30], step: 1}
derived:
  back: u + 2 * V
prompts:
  - |
    A truck drives toward you at ${{V}}\,\text{m/s}$. You throw a ball at its front at ${{u}}\,\text{m/s}$, and it bounces off elastically. How fast, in m/s, does it come back toward you?
  - |
    A ball moving at ${{u}}\,\text{m/s}$ hits the front of a truck coming the other way at ${{V}}\,\text{m/s}$ and bounces elastically. What is the ball's speed afterward, relative to the road?
answer: back
unit: m/s
hint: Work in the truck's frame, where an elastic bounce simply reverses the ball's velocity.
solution: |
  Ride on the truck. From there the ball comes in at ${{u}} + {{V}}\,\text{m/s}$, and the elastic bounce sends it back at that same speed. To get back to the road's frame we add the truck's ${{V}}\,\text{m/s}$ once more:

  $$v = ({{u}} + {{V}}) + {{V}} = {{back}}\,\text{m/s}$$

  The ball picks up twice the truck's speed. A planet does the same thing, except that its gravity turns the velocity through less than 180°, so it gives less than the full doubling.
```

## How far a planet can turn a trajectory

A planet is a soft bumper. It doesn't reverse the spacecraft; it bends the path through some angle $\delta$ less than 180°, and the size of that angle is in the shape of the hyperbola. Back in [conic orbits](lesson:conic-orbits) we wrote the orbit as $r = p/(1 + e\cos\nu)$, where $\nu$ is the [[true-anomaly|true anomaly]], the angle around from periapsis. For a hyperbola, $e > 1$, the denominator reaches zero at the angle $\nu_\infty$ where

$$\cos\nu_\infty = -\frac{1}{e}$$

and there $r$ runs off to infinity. Those are the directions of the two asymptotes, each at $\nu_\infty$ from the periapsis direction, one on either side. Far from the planet the spacecraft is moving along one asymptote coming in and along the other going out, so the angle between them is how far its direction of travel turned.

How big is that angle? Seen from the planet, the two far ends of the path are $\nu_\infty$ either side of periapsis, so measured around through periapsis they're $2\nu_\infty$ apart, and since $\cos\nu_\infty$ is negative, $\nu_\infty$ is more than 90° and $2\nu_\infty$ is more than 180°. Now compare a path with no gravity at all, a straight line past the planet. Its two far ends are exactly 180° apart, in opposite directions. The hyperbola's ends are farther around than that, and the extra is how far the planet has bent the path, the angle marked $\delta$ in the figure:

$$\delta = 2\nu_\infty - 180°$$

::figure[The flyby hyperbola in the planet's frame, drawn for the Jupiter example ($e = 1.18$). Each asymptote makes the angle $\nu_\infty$ with the periapsis direction, and the velocity turns through $\delta = 2\nu_\infty - 180°$.]{src="figures/gravity-assist-hyperbola.svg" alt="The hyperbolic path of a flyby, drawn in the planet's frame. The planet sits at the focus, and the path comes closest to it at the periapsis, one periapsis radius away. Far away the path runs along two straight asymptotes, which cross beyond the periapsis. The spacecraft comes in along one asymptote at speed v-infinity and leaves along the other at the same speed. The angle between the incoming direction, extended, and the outgoing direction is the turning angle delta; each asymptote makes the angle nu-infinity with the periapsis direction, measured at the planet."}

That gives $\delta$ in terms of $e$, but $e$ isn't something a navigator picks. What they pick is how fast to arrive and how close to pass. So we want to trade $e$ for those two.

:::think
Show that $\sin(\delta/2) = 1/e$. Then use $r_p = a(1 - e)$ and $v_\infty^2 = -\mu/a$ to write $e$ in terms of the periapsis radius $r_p$ and $v_\infty$.

---

Halve the turning angle: $\delta/2 = \nu_\infty - 90°$. Taking 90° off an angle turns its sine into minus its cosine, $\sin(\theta - 90°) = -\cos\theta$, so

$$\sin\frac{\delta}{2} = \sin(\nu_\infty - 90°) = -\cos\nu_\infty = \frac{1}{e}$$

That already says something. The more eccentric the hyperbola, the smaller $1/e$, the smaller the turn, and the straighter the path. As $e$ comes down toward 1 the sine goes to 1 and $\delta$ goes to 180°.

Now for $e$. Far from the planet the [[vis-viva-equation|vis-viva equation]], $v^2 = \mu(2/r - 1/a)$ from [vis-viva](lesson:vis-viva), has $r \to \infty$, so the $2/r$ term goes away and

$$v_\infty^2 = -\frac{\mu}{a} \quad\Longrightarrow\quad a = -\frac{\mu}{v_\infty^2}$$

For a hyperbola $a$ is negative, which is what lets $v_\infty^2$ come out positive. The periapsis formula from [conic orbits](lesson:conic-orbits), $r_p = a(1-e)$, still holds with $a < 0$, and putting in $a$:

$$r_p = -\frac{\mu}{v_\infty^2}(1 - e) = \frac{\mu}{v_\infty^2}(e - 1)$$

Multiply through by $v_\infty^2/\mu$ and add 1:

$$e = 1 + \frac{r_p v_\infty^2}{\mu}$$
:::

Put the two halves together and we have the turning angle from the things the navigator chooses, and with it the velocity change.

:::key[Turning angle of a flyby]
$$\sin\frac{\delta}{2} = \frac{1}{1 + r_p v_\infty^2/\mu}, \qquad |\Delta\mathbf v| = 2 v_\infty \sin\frac{\delta}{2}$$

Here $|\Delta\mathbf v|$ is the change in heliocentric velocity, the third side of the isosceles triangle formed by $\mathbf v_{\infty,\text{in}}$ and $\mathbf v_{\infty,\text{out}}$.
:::

Everything about the planet and the approach is in one pure number, $r_p v_\infty^2/\mu$, and it's worth seeing what it is. Per kilogram, the spacecraft's kinetic energy far away is $v_\infty^2/2$, and the depth of the planet's gravity well at periapsis is $\mu/r_p$. Their ratio is $r_p v_\infty^2/(2\mu)$, so our number is twice that: how much energy the spacecraft brings, measured against how deep a hole it's passing through. When it's small, $r_p v_\infty^2 \ll \mu$, the sine goes to 1 and the path doubles back on itself like the tennis ball. That happens for a slow approach, a close pass and a massive planet. When it's large the spacecraft goes through too fast to be bent much. And you can't make $r_p$ as small as you like. The spacecraft can't pass below the cloud tops or through the atmosphere, and at Jupiter it can't pass closer than the radiation belts allow.

```problem
id: turning-angle-calc
level: 1
cases:
  - {planet: Venus, mu: 324860, R: 6052, z: 300}
  - {planet: Earth, mu: 398600, R: 6378, z: 500}
  - {planet: Mars, mu: 42830, R: 3396, z: 300}
  - {planet: Jupiter, mu: 1.267e8, R: 71492, z: 500000}
  - {planet: Saturn, mu: 3.793e7, R: 60268, z: 200000}
params:
  vinf: {range: [3, 12], step: 0.5}
derived:
  rp: R + z
  e: 1 + rp * vinf^2 / mu
  delta: 2 * asind(1 / e)
prompts:
  - |
    A probe flies past {{planet}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$, equatorial radius ${{R}}\,\text{km}$) with $v_\infty = {{vinf}}\,\text{km/s}$, passing ${{z}}\,\text{km}$ above the surface at closest approach. Through what angle, in degrees, is its velocity relative to the planet turned?
  - |
    Find the turning angle, in degrees, of a flyby of {{planet}} with $v_\infty = {{vinf}}\,\text{km/s}$ and a closest approach ${{z}}\,\text{km}$ above the surface. The planet has equatorial radius ${{R}}\,\text{km}$ and $\mu = {{mu}}\,\text{km}^3/\text{s}^2$.
answer: delta
unit: °
hint: The periapsis radius is measured from the planet's center, not from its surface.
solution: |
  First the periapsis radius, which counts from the center: $r_p = {{R}} + {{z}} = {{rp}}\,\text{km}$. That gives the eccentricity of the flyby hyperbola,

  $$e = 1 + \frac{r_p v_\infty^2}{\mu} = 1 + \frac{ {{rp}} \times {{vinf}}^2}{ {{mu}} } = {{e:5}}$$

  and since $\sin(\delta/2) = 1/e$,

  $$\delta = 2\arcsin\frac{1}{e} \approx {{delta:3}}°$$
```

```problem
id: required-periapsis
level: 2
cases:
  - {planet: Venus, mu: 324860, R: 6052}
  - {planet: Earth, mu: 398600, R: 6378}
  - {planet: Jupiter, mu: 1.267e8, R: 71492}
params:
  vinf: {range: [4, 9], step: 0.5}
  delta: {range: [20, 60], step: 5}
derived:
  e: 1 / sind(delta / 2)
  rp: (e - 1) * mu / vinf^2
  z: rp - R
require: z > 200 && rp < 1e7
prompt: |
  A mission plan calls for a flyby of {{planet}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$, equatorial radius ${{R}}\,\text{km}$) that turns $v_\infty = {{vinf}}\,\text{km/s}$ through ${{delta}}°$. At what altitude above the surface, in km, must the spacecraft pass?
answer: z
unit: km
hints:
  - Invert the turning-angle formula to get $e$, then solve $e = 1 + r_p v_\infty^2/\mu$ for $r_p$.
solution: |
  This is the turning-angle formula run backward. The turn fixes the eccentricity:

  $$e = \frac{1}{\sin(\delta/2)} = \frac{1}{\sin({{delta}}°/2)} = {{e:4}}$$

  Then $e = 1 + r_p v_\infty^2/\mu$, solved for $r_p$, gives the periapsis radius:

  $$r_p = \frac{(e - 1)\,\mu}{v_\infty^2} = \left(\frac{1}{\sin({{delta}}°/2)} - 1\right) \times \frac{ {{mu}} }{ {{vinf}}^2} = {{rp:5}}\,\text{km}$$

  That's measured from the center, so the altitude is $r_p - R \approx {{z:4}}\,\text{km}$. Navigators have to hit this aim point to within a few kilometers, because missing it changes the outgoing direction.
```

## The velocity triangle in numbers

Let's do a real one, and the natural place to start is the end of a trip we already know how to plan: a [Hohmann transfer](lesson:interplanetary) from the Earth out to Jupiter.

:::example[A flyby of Jupiter]
A probe arrives at Jupiter on a Hohmann transfer from the Earth. Jupiter moves at $V_J = 13.057\,\text{km/s}$ and the probe at only $7.414\,\text{km/s}$ in the same direction, so Jupiter is catching up with it from behind, and relative to Jupiter the probe's $v_\infty = 5.643\,\text{km/s}$ points backward. It passes at $r_p = 10\,R_J = 714{,}900\,\text{km}$ ($\mu_J = 1.267\times10^8\,\text{km}^3/\text{s}^2$), on the side that swings it forward. What is its heliocentric speed afterward?

---

Before calculating, what should we expect? The probe can't leave Jupiter faster than $13.06 + 5.64 = 18.7\,\text{km/s}$, which would need $\mathbf v_\infty$ turned all the way around to point straight forward. A pass at ten Jupiter radii won't manage that, so the answer should be somewhere between 7.4 and 18.7, probably well up in that range.

First the turning angle. The pure number $r_p v_\infty^2/\mu$ comes out near 0.18, small, so this pass should bend the path a lot:

$$e = 1 + \frac{714{,}900 \times 5.643^2}{1.267\times10^8} = 1.180, \qquad \delta = 2\arcsin\frac{1}{1.180} = 115.9°$$

Now the triangle. The incoming $\mathbf v_\infty$ points straight backward, at 180° from $\mathbf V_J$. Swing it forward by 115.9° and the outgoing $\mathbf v_\infty$ is $180° - 115.9° = 64.1°$ from $\mathbf V_J$. To add two vectors at an angle $\theta$ to each other we use the law of cosines, $|\mathbf A + \mathbf B|^2 = A^2 + B^2 + 2AB\cos\theta$:

$$v_\text{out}^2 = V_J^2 + v_\infty^2 + 2V_J v_\infty\cos 64.1° = 170.5 + 31.8 + 64.4 \quad\Longrightarrow\quad v_\text{out} = 16.3\,\text{km/s}$$

So the probe's speed relative to the Sun went from 7.4 to 16.3 km/s, and it didn't burn a gram of propellant to do it. The vector change is the base of the isosceles triangle, $2 \times 5.64 \times \sin 57.95° = 9.6\,\text{km/s}$. That's a bit more than the 8.9 km/s by which the speed rose, as it should be, since part of the change went into turning the velocity rather than lengthening it.

Where does 16.3 km/s take it? Work out the new orbit around the Sun from that speed and its direction, the size from [[vis-viva-equation|vis-viva]] and the shape from the angular momentum, and it reaches out to about 19 AU, the distance of Uranus. It isn't quite enough to leave the solar system. The [[escape-velocity|escape speed]] from the Sun at Jupiter's distance is $\sqrt2$ times Jupiter's circular speed, $\sqrt2 \times 13.06 = 18.5\,\text{km/s}$, and getting that takes a faster arrival, because even a pass that skimmed the cloud tops would send this probe off at only 18.4.
:::

Look at the dotted circle in the two-frames figure again. Every outgoing $\mathbf v_\infty$ the flyby could produce ends somewhere on that circle, of radius $v_\infty$ around the tip of $\mathbf V_p$. The longest possible sum points $\mathbf v_\infty$ straight along $\mathbf V_p$ and the shortest points it straight against, so after any flyby the heliocentric speed lies between $|V_p - v_\infty|$ and $V_p + v_\infty$.

Whether the flyby speeds the spacecraft up or slows it down depends on which side of the planet it passes. Go *behind* the planet, relative to the way the planet is moving, and its gravity pulls the spacecraft forward along the planet's motion, so it gains energy. Go *in front* and the pull is backward, so it loses energy. You'd think only the first kind is any use, but both are.

Voyager 2 used the first kind at Jupiter, Saturn and Uranus. Its "grand tour" needed Jupiter, Saturn, Uranus and Neptune lined up so that each flyby aimed it at the next, and that arrangement comes around only about once every 175 years. Parker Solar Probe uses the second kind. To fall close to the Sun a spacecraft has to get rid of most of the Earth's orbital speed of 29.8 km/s, and no rocket can take that much off directly. So Parker was launched on one of the most energetic departures ever flown and then made seven flybys of Venus, each one passing in front of the planet to shed speed. By late 2024 its perihelion was about 6 million km above the Sun's surface, and there it was moving at about 190 km/s.

```problem
id: flyby-dv
level: 2
cases:
  - {planet: Venus, mu: 324860, R: 6052, z: 400}
  - {planet: Earth, mu: 398600, R: 6378, z: 300}
  - {planet: Jupiter, mu: 1.267e8, R: 71492, z: 300000}
params:
  vinf: {range: [3, 10], step: 0.5}
derived:
  rp: R + z
  e: 1 + rp * vinf^2 / mu
  dv: 2 * vinf / e
prompt: |
  A spacecraft passes {{planet}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$, equatorial radius ${{R}}\,\text{km}$) at ${{z}}\,\text{km}$ altitude with $v_\infty = {{vinf}}\,\text{km/s}$. What is the magnitude of the change in its heliocentric velocity, in km/s?
answer: dv
unit: km/s
hint: The planet doesn't change the size of $v_\infty$, only its direction. The velocity change is the base of an isosceles triangle whose two equal sides are $v_\infty$ and whose apex angle is $\delta$.
solution: |
  The eccentricity comes from the periapsis radius, counted from the center: $e = 1 + \frac{({{R}} + {{z}}) \times {{vinf}}^2}{ {{mu}} } = {{e:5}}$, and $\sin(\delta/2) = 1/e$. We don't even need $\delta$ itself, because the velocity change only wants its half-angle sine:

  $$|\Delta\mathbf v| = 2v_\infty\sin\frac{\delta}{2} = \frac{2 \times {{vinf}}}{ {{e:5}} } = {{dv:3}}\,\text{km/s}$$

  Getting the same velocity change from a rocket engine would take a large fraction of the spacecraft's mass in propellant.
```

```problem
id: speed-after-flyby
level: 3
params:
  vinf: {range: [3, 9], step: 0.5}
  k: {range: [4, 20], step: 1}
derived:
  VJ: 13.06
  rp: k * 71492
  e: 1 + rp * vinf^2 / 1.267e8
  delta: 2 * asind(1 / e)
  ang: 180 - delta
  vout: sqrt(VJ^2 + vinf^2 + 2 * VJ * vinf * cosd(ang))
  vin: VJ - vinf
prompt: |
  Jupiter overtakes a probe from behind, and the probe arrives with $v_\infty = {{vinf}}\,\text{km/s}$ pointing exactly opposite to Jupiter's orbital velocity ($V_J = 13.06\,\text{km/s}$). It passes at ${{k}}\,R_J$ ($R_J = 71{,}492\,\text{km}$, $\mu_J = 1.267\times10^8\,\text{km}^3/\text{s}^2$), on the side that turns its velocity forward. What is its speed relative to the Sun afterward, in km/s?
answer: vout
unit: km/s
hints:
  - Find the turning angle $\delta$ first.
  - After the flyby $\mathbf v_\infty$ makes an angle $180° - \delta$ with $\mathbf V_J$. Add the two vectors with the law of cosines.
solution: |
  Start with how far Jupiter turns the path. The eccentricity is $e = 1 + \frac{ {{rp}} \times {{vinf}}^2}{1.267\times10^8} = {{e:5}}$, so $\delta = 2\arcsin(1/e) \approx {{delta:.1f}}°$.

  The incoming $\mathbf v_\infty$ pointed straight back, at 180° from $\mathbf V_J$, and it has been swung forward by $\delta$, so the outgoing one makes an angle of $180° - {{delta:.1f}}° = {{ang:.1f}}°$ with $\mathbf V_J$. Adding the two with the law of cosines:

  $$v_\text{out} = \sqrt{V_J^2 + v_\infty^2 + 2V_J v_\infty\cos {{ang:.1f}}°} \approx {{vout:3}}\,\text{km/s}$$

  Compare that with the speed before the flyby, $13.06 - {{vinf}} = {{vin}}\,\text{km/s}$.
```

```problem
id: why-venus-to-the-sun
type: self
level: 2
prompt: |
  Parker Solar Probe flew past Venus seven times to get closer to the Sun. Explain in three or four sentences why a flyby can *reduce* a spacecraft's heliocentric energy, on which side of Venus it must pass, and why the mission did not use a larger rocket instead.
rubric:
  - In the frame of Venus $v_\infty$ is unchanged and only its direction rotates; the heliocentric speed depends on how $\mathbf v_\infty$ adds to the velocity of Venus
  - Passing in front of Venus (ahead of it in its orbit) turns $\mathbf v_\infty$ backward, lowering the heliocentric speed and energy
  - Reaching a perihelion near the Sun means canceling most of the Earth's 29.8 km/s, far beyond any practical launch
  - (Bonus) Each flyby lowers the perihelion a little; the energy goes into the orbit of Venus, which changes by an immeasurably small amount
solution: |
  Relative to Venus the probe leaves at the speed it arrived with; all the flyby does is rotate $\mathbf v_\infty$. When the probe passes in front of Venus, the planet's gravity pulls it backward against the planet's motion, so once the velocity of Venus is added back on, the probe is moving more slowly around the Sun and its perihelion drops. Getting close to the Sun means getting rid of most of the 29.8 km/s the probe inherits from the Earth, tens of km/s that no rocket could take off directly. Each of the seven flybys removed a few km/s without propellant, and Venus paid for it with a change in its orbit far too small to measure.
```

## What limits a single flyby

A flyby costs nothing, but there's only so much it can do, and the limits come straight out of what we've derived.

First, it can't change $v_\infty$. Relative to the planet the spacecraft leaves exactly as fast as it came, so the most any flyby can do is turn that one fixed arrow. If you want more, you have to come back with a bigger $v_\infty$, and that usually means visiting some other planet first.

Second, it can't turn the path by more than some $\delta_\text{max}$, and that's set by the lowest periapsis $r_p$ you dare fly: the cloud tops, the atmosphere, the rings, or the radiation.

Third, and less obviously, for a given periapsis there's a best $v_\infty$. Look at $|\Delta\mathbf v| = 2v_\infty\sin(\delta/2)$ and try the two extremes. A slow arrival gets turned through a big angle, but there's very little velocity to turn, so $2v_\infty$ is small. A fast arrival has plenty of velocity, but it's barely bent, so the sine is small. Somewhere in between the product is largest.

:::think
For a fixed periapsis $r_p$, write $|\Delta\mathbf v| = 2v_\infty/(1 + r_p v_\infty^2/\mu)$ and find the $v_\infty$ that maximizes it. What is the maximum?

---

The expression has $v_\infty$ in two places, and it's tidier to measure $v_\infty$ in units that fit the planet. Let $x = v_\infty\sqrt{r_p/\mu}$, so that $v_\infty = x\sqrt{\mu/r_p}$ and $r_p v_\infty^2/\mu = x^2$. Then

$$|\Delta\mathbf v| = \frac{2x\sqrt{\mu/r_p}}{1 + x^2} = 2\sqrt{\frac{\mu}{r_p}}\;\frac{x}{1+x^2}$$

and all the dependence on the arrival speed is in $x/(1+x^2)$. Differentiate that with the quotient rule:

$$\frac{d}{dx}\,\frac{x}{1+x^2} = \frac{(1+x^2) - x\cdot 2x}{(1+x^2)^2} = \frac{1 - x^2}{(1+x^2)^2}$$

It's zero at $x = 1$, positive below and negative above, so $x = 1$ is the top of the curve, and there the function equals $\tfrac12$. Going back from $x$ to $v_\infty$, the best arrival speed is $v_\infty = \sqrt{\mu/r_p}$, and

$$|\Delta\mathbf v|_\text{max} = 2\sqrt{\frac{\mu}{r_p}} \times \frac12 = \sqrt{\frac{\mu}{r_p}}$$

That's the speed of a circular orbit at the periapsis radius, both for the best arrival speed and for the largest velocity change. At the optimum $r_p v_\infty^2/\mu = 1$, so $e = 2$, $\sin(\delta/2) = \tfrac12$ and the path turns through 60°.
:::

Since $|\Delta\mathbf v|_\text{max} = \sqrt{\mu/r_p}$ grows as $r_p$ shrinks, the closest pass there could possibly be sets the most a body could ever give, and that makes a handy yardstick:

| Body | Largest $\lvert\Delta\mathbf v\rvert$, grazing pass (km/s) |
|---|:--:|
| Jupiter | 42 |
| Earth | 7.9 |
| Venus | 7.3 |
| Mars | 3.6 |
| Moon | 1.7 |

These are upper limits, for a pass skimming the cloud tops or the ground with exactly the best $v_\infty$, and real flybys get less. Still, it's clear why Jupiter is the planet everyone wants to go past.

:::rule[Gravity-assist rules of thumb]
- Jupiter is the main lever for the outer solar system. Venus and the Earth serve the inner solar system, and are typically worth a few km/s each.
- Sequences such as Venus–Venus–Earth–Jupiter (flown by Cassini) trade years of cruise for metric tons of propellant.
- Every flyby has to be aimed precisely. An error of a few kilometers in periapsis becomes thousands of kilometers at the next planet, so each flyby is followed by trajectory-correction burns of a few m/s.
:::

```problem
id: best-vinf-expression
type: expression
level: 3
vars: {mu: [1e4, 2e8], rp: [3000, 800000]}
prompt: |
  For a flyby with a fixed periapsis radius `rp` around a planet with gravitational parameter `mu`, what is the largest possible heliocentric velocity change $|\Delta\mathbf v|$, over all choices of $v_\infty$?
answer: sqrt(mu / rp)
answerTex: \lvert\Delta\mathbf v\rvert_\text{max} = \sqrt{\mu / r_p}
solution: |
  Write the velocity change in terms of $v_\infty$ alone: $|\Delta\mathbf v| = 2v_\infty/(1 + r_p v_\infty^2/\mu)$. It's a quotient, so differentiate with the quotient rule and set the result to zero, which only needs the numerator to vanish:

  $$\frac{2(1 + r_p v_\infty^2/\mu) - 2v_\infty \cdot 2r_p v_\infty/\mu}{(\ldots)^2} = 0 \quad\Longrightarrow\quad v_\infty^2 = \frac{\mu}{r_p}$$

  With that arrival speed $r_p v_\infty^2/\mu = 1$, so $e = 2$, $\delta = 60°$, $\sin(\delta/2) = \tfrac12$, and $|\Delta\mathbf v| = 2v_\infty \times \tfrac12 = \sqrt{\mu/r_p}$, the circular speed at $r_p$.
```

:::recap
- In the planet's frame a flyby is an elastic deflection: $v_\infty$ is the same in and out, rotated by $\delta$. In the Sun's frame $\mathbf v = \mathbf V_p + \mathbf v_\infty$, and the drawing of this sum is the velocity triangle.
- The turning angle follows from $\sin(\delta/2) = 1/(1 + r_p v_\infty^2/\mu)$, and the velocity change is $2v_\infty\sin(\delta/2)$.
- Passing behind the planet adds heliocentric energy; passing in front removes it.
- A single flyby gives at most $\sqrt{\mu/r_p}$, the circular speed at periapsis: 42 km/s at Jupiter's cloud tops, 7 to 8 km/s at Venus or the Earth. So missions chain several flybys.
:::
