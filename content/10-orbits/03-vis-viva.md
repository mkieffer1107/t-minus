---
id: vis-viva
title: Vis-Viva and Orbital Energy
summary: One equation for the speed at any point of any orbit, the period law that goes with it, and what it means to escape.
minutes: 95
prereqs:
  - conic-orbits
  - rocket-equation
exercises:
  - conic-orbits
  - gravitation
  - rocket-equation
  - momentum-impulse
  - approximations
objectives:
  - Show that orbital energy depends only on the semi-major axis, and use that to say what a burn has done
  - Use the vis-viva equation to find the speed at any radius on any orbit
  - Derive and use Kepler's third law
  - Compute the hyperbolic excess velocity, and the burn that leaves a planet with it or arrives with it
practice:
  - finish-the-mars-capture
  - which-drop-off
  - speed-up-or-slow-down
  - drifting-off-the-slot
  - apogee-from-period
  - how-many-thrusters-fired
  - room-on-the-stage
terms:
  - vis-viva-equation
  - orbital-period
  - keplers-third-law
  - hyperbolic-excess-velocity
  - circular-velocity
  - orbital-energy
notes: "ε = −μ/2a; v² = μ(2/r − 1/a). Reference numbers checked: 400 km LEO → 7.67 km/s and 92.4 min with R =
  6,371 km (92.6 min with the equatorial 6,378 km, said in the text); GEO 42,164 km. Problems parameterized over
  bodies via cases. Widget: conic-explorer with mode=speed."
---

A launch vehicle has just let a communications satellite go on a geostationary transfer orbit, the long ellipse we put numbers on in [the last lesson](lesson:conic-orbits). At perigee, 250 km up, it's moving at 10.2 km/s. About five and a quarter hours later it reaches apogee, almost 36,000 km up, and by then it has slowed to 1.6 km/s, which is less than a quarter of the speed of the International Space Station. To stay out there, going around on the geostationary circle, it needs 3.07 km/s, and its own engine has to make up the difference.

That's odd when you think about it. The satellite has reached the very height it was sent to, and it's moving at about half the speed it needs to stay there. Picture a second satellite, already on the geostationary circle, passing through that same point. Same place, same pull of gravity, and it's going nearly twice as fast. So whatever decides how fast an orbiting body moves, it isn't only where the body is.

What does decide it is one short equation. It says that the speed at any point of any orbit depends on just two numbers, how far the body is from the planet's center and how big its orbit is, and not on the orbit's shape or on the direction of travel. All three speeds above come straight out of it, and the five and a quarter hours come from a law that goes with it. People who work on orbits use it the way electricians use [[ohms-law|Ohm's law]]. The name is old. *Vis viva*, "living force", was Leibniz's word in the seventeenth century for $mv^2$, the quantity that later, with a half in front of it, became kinetic energy.

## Energy depends only on size

Start with the one orbit we already understand completely, the circle. The energy per kilogram of anything coasting under gravity,

$$\varepsilon = \frac{v^2}{2} - \frac{\mu}{r}$$

stays the same all the way around its orbit (it's the [[specific-orbital-energy]] of [the two-body problem](lesson:two-body-problem)), and on a circle of radius $r$ the speed is $v_\text{circ} = \sqrt{\mu/r}$, from [gravitation](lesson:gravitation). So the kinetic term is $v^2/2 = \mu/2r$, exactly half the depth of the well, and the total is

$$\varepsilon = \frac{\mu}{2r} - \frac{\mu}{r} = -\frac{\mu}{2r}$$

On a circle, then, the energy is set by the radius. But an ellipse doesn't have one radius. Its distance from the planet swings between $r_p$ at periapsis and $r_a$ at apoapsis, and yet its energy is a single number, the same everywhere on it. Something about the ellipse has to stand in for $r$. If I had to guess, I'd guess some sort of average distance. But there are plenty of ways to take an average, so let's work it out and see which one the energy picks.

The two ends of the ellipse are the easy places to work, because there the velocity is horizontal, at right angles to the line from the planet's center. That makes the angular momentum per kilogram simply the distance times the speed. It doesn't change along the orbit (it's the [[specific-angular-momentum]] $h$ from the same lesson), so it's the same at both ends:

$$r_p v_p = r_a v_a$$

The energy is the same at both ends too:

$$\frac{v_p^2}{2} - \frac{\mu}{r_p} = \frac{v_a^2}{2} - \frac{\mu}{r_a}$$

There are two speeds in there that we don't know, and we only need one of them.

:::think
Take it from here. Use the first equation to get rid of $v_a$, solve the second for the kinetic energy at periapsis, $v_p^2/2$, and then take off $\mu/r_p$ to get the total. It takes about half a page, and a factor $r_a - r_p$ cancels on the way. What is $\varepsilon$, in terms of $r_p$ and $r_a$?

```formula
lhs: \varepsilon
answer: -mu / (rp + ra)
vars: [mu, rp, ra]
symbols: {rp: r_p, ra: r_a}
catch:
  - answer: mu * ra / (rp * (ra + rp))
    say: That's the kinetic energy at periapsis, and it's right. Now take off the potential term.
  - answer: mu / (rp + ra)
    say: The size is right. Is this orbit bound?
  - answer: -mu / (2 * (rp + ra))
    say: Check the halves. What does this give on a circle, where the two distances are equal?
```

---

The first equation gives $v_a = v_p\,r_p/r_a$, which makes the kinetic term at apoapsis $v_a^2/2 = (v_p^2/2)(r_p^2/r_a^2)$. Put that into the energy equation, then gather the two kinetic terms on the left and the two potential terms on the right:

$$\frac{v_p^2}{2}\left(1 - \frac{r_p^2}{r_a^2}\right) = \mu\left(\frac{1}{r_p} - \frac{1}{r_a}\right)$$

The two brackets share a factor, though you have to put each one over a common denominator to see it. The left one is a difference of two squares, $(r_a - r_p)(r_a + r_p)/r_a^2$, and the right one is $(r_a - r_p)/(r_p r_a)$. Cancel the $r_a - r_p$ (it isn't zero, because an ellipse isn't a circle, and we've done the circle already), then multiply both sides by $r_a^2/(r_a + r_p)$:

$$\frac{v_p^2}{2} = \frac{\mu\,r_a}{r_p\,(r_a + r_p)}$$

That's the kinetic energy per kilogram at periapsis. To get the total, subtract the potential term $\mu/r_p$. Both terms carry a factor $\mu/r_p$, so take it outside, and put what's left inside the bracket over the common denominator $r_a + r_p$:

$$\varepsilon = \frac{\mu}{r_p}\left(\frac{r_a}{r_a + r_p} - 1\right) = \frac{\mu}{r_p}\cdot\frac{-r_p}{r_a + r_p} = -\frac{\mu}{r_p + r_a}$$
:::

What's on the bottom, $r_p + r_a$, is the whole length of the ellipse, twice the [[semi-major-axis]] $a$. So it is an average, and the plainest one there is: $a = (r_p + r_a)/2$, halfway between the nearest distance and the farthest. The energy is $-\mu/2a$, the circle's formula with $a$ in place of $r$.

There's a quicker way, if you remember [the last lesson](lesson:conic-orbits). There we worked the energy out from the shape of the orbit and got

$$\varepsilon = -\frac{\mu}{2p}\,(1 - e^2)$$

and the ellipse relations gave $p = a(1 - e^2)$. Put that in for $p$ and the factor $(1 - e^2)$ cancels top and bottom, which leaves $-\mu/2a$ again.

:::key[Orbital energy]
$$\varepsilon = -\frac{\mu}{2a}$$

The energy per kilogram depends on the semi-major axis and on nothing else.
:::

The eccentricity has dropped out altogether. A circle of radius 20,000 km, and a thin ellipse that comes down to 6,700 km and swings out to 33,300 km, look nothing alike. But the ellipse's semi-major axis is $(6{,}700 + 33{,}300)/2 = 20{,}000\,\text{km}$ as well, so the two have exactly the same [[orbital-energy]],

$$\varepsilon = -\frac{398{,}600}{2 \times 20{,}000} = -9.965\,\text{km}^2/\text{s}^2$$

or about $-10\,\text{MJ/kg}$. (With $\mu$ in km³/s² and lengths in km, energies come out in km²/s², and one km²/s² is $10^6\,\text{m}^2/\text{s}^2$, which is one MJ/kg.)

So if you know an orbit's energy you know its size, and the other way around. Add energy with a burn of the engine and $a$ grows; take energy away and it shrinks. For a given amount of energy, where on the orbit you add it and which way the engine points decide the shape of the new orbit, but not its size.

## The vis-viva equation

We now have the energy of an orbit two ways. At any point it's $v^2/2 - \mu/r$, and for the orbit as a whole it's $-\mu/2a$. Set the two equal,

$$\frac{v^2}{2} - \frac{\mu}{r} = -\frac{\mu}{2a}$$

and the speed is one step away.

:::think
Solve for it. How fast is the spacecraft going when it's at a distance $r$ from the center?

```formula
lhs: v
answer: sqrt(mu * (2 / r - 1 / a))
vars: [mu, r, a]
catch:
  - answer: mu * (2 / r - 1 / a)
    say: That's the square of it.
  - answer: sqrt(mu * (1 / r - 1 / (2 * a)))
    say: Did the ½ on the left get dealt with? Try yours on a circle, where r and a are the same.
  - answer: sqrt(mu * (2 / r + 1 / a))
    say: Look at the sign of the second term. A bound orbit has less energy than one that escapes, so it should be slower.
```

---

Add $\mu/r$ to both sides, which leaves $v^2/2 = \mu/r - \mu/2a$, multiply through by 2, and take the root:

$$v = \sqrt{\mu\left(\frac{2}{r} - \frac{1}{a}\right)}$$
:::

It's usually written for the square of the speed, and it has a name.

:::key[The vis-viva equation]
$$v^2 = \mu\left(\frac{2}{r} - \frac{1}{a}\right)$$

This gives the speed at radius $r$ on any orbit of semi-major axis $a$. For a hyperbola $a$ is negative.
:::

Each of the two terms means something. The $2\mu/r$ is the depth of the well where the spacecraft is right now, doubled because we multiplied through by 2 to clear the half in $\tfrac12 v^2$. The $-\mu/a$ is twice the orbit's total energy, $2\varepsilon$, and the orbit carries that with it everywhere it goes. So the speed squared is a big positive term that depends on where you are, plus a negative one that's the same all the way around and depends only on the size of the orbit. The units work out too: with $\mu$ in km³/s² and lengths in km, each term is in km²/s², a speed squared.

Now notice what isn't in it. Nothing in the equation knows which way the spacecraft is heading, and nothing in it knows the eccentricity. You can see what that means in the drawing, which puts the two orbits of the last section, the 20,000 km circle and the ellipse from 6,700 to 33,300 km, around the Earth to scale. They cross where the ellipse is exactly 20,000 km from the center, at $r = a$. At that point the two spacecraft have the same $r$ and the same $a$, so they have the same speed, $\sqrt{\mu/a} = \sqrt{398{,}600/20{,}000} = 4.46\,\text{km/s}$, even though one is flying level and the other is climbing or diving across the circle.

::figure[A circle and an ellipse with the same semi-major axis, around the Earth to scale. Where they cross, both spacecraft are at the same radius on orbits of the same size, so vis-viva gives them the same speed; only the directions differ.]{src="figures/vis-viva-same-a.svg" alt="Drawn to scale around the Earth: a circular orbit of radius 20,000 km and an ellipse from 6,700 to 33,300 km, which has the same semi-major axis of 20,000 km. The two orbits cross where the ellipse is exactly 20,000 km from the Earth's center, at the ends of its minor axis. At a crossing point both spacecraft move at 4.46 km/s, in different directions, since the speed depends only on the radius and the semi-major axis."}

:::think
Try the [[vis-viva-equation]] on the two speeds we already know from [gravitation](lesson:gravitation). What does it give on a circular orbit, where $r = a$? And what does it give for an orbit so big that $a \to \infty$?

---

On a circle, $v^2 = \mu(2/a - 1/a) = \mu/a$, and with $a = r$ that's $v = \sqrt{\mu/r}$, the [[circular-velocity]].

Let $a$ grow without limit and the $1/a$ term goes away, leaving $v = \sqrt{2\mu/r}$, the [[escape-velocity]]. That's right too. An ellipse stretched until it's infinitely long never comes back, which makes it a parabola, the orbit that escapes with nothing to spare.

Now take any other bound orbit. Wherever it crosses the radius $r$ it's slower than the escape speed there, because $1/a$ is positive. And if you subtract the circular speed squared, $v^2 - \mu/r = \mu(1/r - 1/a)$, you can see that it's faster than circular where $r < a$ and slower where $r > a$.
:::

The figure lets you check that on any orbit you like. Slide the spacecraft around and compare its speed with the circular and escape speeds at the same radius, then push $e$ past 1 and see it beat the escape speed everywhere.

::widget{name="conic-explorer" mode="speed"}

:::example[Finishing a geostationary transfer]
A geostationary transfer orbit has perigee at $r_p = 6{,}621\,\text{km}$ (250 km altitude) and apogee at $r_a = 42{,}164\,\text{km}$. Find the speeds at perigee and at apogee, and the burn at apogee that turns the orbit into the geostationary circle. Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.

---

The opening gave us rough numbers to expect, about 10 km/s at perigee and well under 2 km/s at apogee, so let's see whether vis-viva agrees.

Both speeds depend on the size of the orbit, so find that first. The semi-major axis is the average of the two radii,

$$a = \frac{6{,}621 + 42{,}164}{2} = 24{,}393\,\text{km}, \qquad \frac1a = 4.100\times10^{-5}\,\text{km}^{-1}$$

At perigee the spacecraft is close in, where $2/r$ is large:

$$v_p = \sqrt{398{,}600\left(\frac{2}{6{,}621} - \frac{1}{24{,}393}\right)} = \sqrt{398{,}600 \times 2.611\times10^{-4}} = 10.20\,\text{km/s}$$

At apogee it's the same formula with only $r$ changed:

$$v_a = \sqrt{398{,}600\left(\frac{2}{42{,}164} - \frac{1}{24{,}393}\right)} = \sqrt{398{,}600 \times 6.44\times10^{-6}} = 1.60\,\text{km/s}$$

Both are what we expected. Notice how small the bracket has become at apogee: $2/r_a$ is only a little more than $1/a$, and the speed comes from the small difference, which is why it pays to carry four figures through.

We can check the apogee speed a second way, with angular momentum, since $r_p v_p = r_a v_a$ at the two ends: $v_a = v_p r_p/r_a = 10.20 \times 6{,}621/42{,}164 = 1.60\,\text{km/s}$. The two agree.

Now the burn. On the geostationary circle the spacecraft needs the circular speed, $v = \sqrt{\mu/r} = \sqrt{398{,}600/42{,}164} = 3.075\,\text{km/s}$, so with the apogee speed carried to four figures the engine has to add

$$\Delta v = 3.075 - 1.602 = 1.47\,\text{km/s}$$

pointed along the direction of motion. That also settles the puzzle from the start of the lesson. At apogee the satellite is 42,164 km out, far beyond its orbit's $a$ of 24,393 km, and wherever $r > a$ an orbit is slower than the circle through the same point. The burn makes $a$ equal to $r$.

A real satellite launched from Cape Canaveral needs more, about 1.8 km/s, because the same burn also has to swing the plane of its orbit from 28.5° down onto the equator. That combined maneuver is worked out in [plane changes](lesson:oberth-plane-changes), and the whole sequence of circle, ellipse and circle is the [Hohmann transfer](lesson:orbital-maneuvers).
:::

```problem
id: speed-at-radius
level: 1
quick: true
cases:
  - {body: the Earth, mu: 398600, R: 6371}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  zf: {range: [0.03, 0.2], step: 0.01}
  ka: {range: [1.3, 3], step: 0.1}
derived:
  zp: round(zf * R, -1)
  rp: R + zp
  a: round(ka * rp, -2)
  ra: 2 * a - rp
  fr: 0.3
  r: round(rp + fr * (ra - rp), -1)
  v: sqrt(mu * (2 / r - 1 / a))
prompts:
  - |
    A spacecraft is on an orbit around {{body}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$) with semi-major axis ${{a}}\,\text{km}$. How fast is it moving when it's ${{r}}\,\text{km}$ from the center?
  - |
    An orbiter around {{body}} has $a = {{a}}\,\text{km}$. Find its speed in km/s at $r = {{r}}\,\text{km}$. ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$.)
answer: v
unit: km/s
hint: You don't need the eccentricity or the direction of motion. The radius and the semi-major axis are enough.
solution: |
  The speed depends only on where the spacecraft is and how big its orbit is, so this is the vis-viva equation straight away, with everything in km and km³/s²:

  $$v = \sqrt{\mu\left(\frac2r - \frac1a\right)} = \sqrt{ {{mu}} \left(\frac{2}{ {{r}} } - \frac{1}{ {{a}} }\right)} = {{v:3}}\,\text{km/s}$$
```

```problem
id: speed-up-or-slow-down
type: self
level: 2
prompts:
  - |
    A satellite on a circular orbit fires its engine briefly, pointing forward along its velocity. Using the vis-viva equation and $\varepsilon = -\mu/2a$, explain what happens to its orbit: its size, its period, and where its new nearest and farthest points lie.
  - |
    A spacecraft on a circular orbit makes a short burn directly *backward*, against its motion. Explain with the vis-viva equation how the size and the period of its orbit change, and where its nearest and farthest points now lie.
rubric:
  - The burn changes the speed at a fixed radius, so it changes $v^2/2$ and therefore $\varepsilon$ and $a$ (a forward burn raises both, a backward burn lowers both)
  - The position does not change during the burn and the velocity remains horizontal there, so the burn point becomes an apsis (periapsis for a forward burn, apoapsis for a backward one)
  - The opposite side of the orbit, half a revolution later, is raised (forward burn) or lowered (backward burn); the period, which depends only on $a$, grows or shrinks accordingly
solution: |
  A short burn is over before the satellite has moved any distance worth counting, so $r$ stays put while $v$ changes. Push forward and $v$ goes up, so $\varepsilon = v^2/2 - \mu/r$ goes up, and since $\varepsilon = -\mu/2a$, $a$ goes up with it. At the burn point the velocity is still horizontal, and a point where the velocity is horizontal is an apsis. Which one? The satellite is now faster than circular there, and an orbit is faster than circular only where $r < a$, so the burn point is the **periapsis**. Half an orbit later the satellite reaches the new apoapsis, higher than the old circle, and because $a$ has grown, so has the period.

  A backward burn does all of this in reverse. $a$ shrinks, the burn point becomes the **apoapsis**, the far side of the orbit drops, and the period gets shorter. Every orbit raise, deorbit burn and rendezvous begins with one of these two moves; [orbital maneuvers](lesson:orbital-maneuvers) takes them further.
```

```problem
id: which-drop-off
level: 3
params:
  mA: {range: [4500, 6500], step: 100}
  zA: {range: [200, 350], step: 50}
  zB: {range: [3000, 12000], step: 1000}
  Isp: {range: [310, 325], step: 5}
  d: {choice: [-0.05, -0.04, -0.03, -0.02, 0.02, 0.03, 0.04, 0.05]}
derived:
  mu: 398600
  rg: 42164
  vg: sqrt(mu / rg)
  rA: 6371 + zA
  rB: 6371 + zB
  aA: (rA + rg) / 2
  aB: (rB + rg) / 2
  sA: sqrt(mu * (2 / rg - 1 / aA))
  sB: sqrt(mu * (2 / rg - 1 / aB))
  dA: 1000 * (vg - sA)
  dB: 1000 * (vg - sB)
  ve: Isp * 9.80665
  mB: round(mA * exp((dB - dA) / ve) * (1 + d), -1)
  fA: mA * exp(-dA / ve)
  fB: mB * exp(-dB / ve)
  gain: fB - fA
require: abs(gain) > 50
prompt: |
  You're buying a launch for a communications satellite that will work in geostationary orbit, $42{,}164\,\text{km}$ from the Earth's center. Two companies have made an offer, and both fly from a pad on the equator, so the plane of the orbit is right from the start.

  - Company A will release ${{mA}}\,\text{kg}$ on an orbit whose lowest point is ${{zA}}\,\text{km}$ up and whose highest point is at geostationary height.
  - Company B uses its upper stage for longer. It'll release only ${{mB}}\,\text{kg}$, on an orbit that also reaches geostationary height but comes no lower than ${{zB}}\,\text{km}$.

  Either way the satellite's own engine, with a specific impulse of ${{Isp}}\,\text{s}$, does the rest in one short burn at the top. The satellite hasn't been built yet, and its tanks will be made to suit. What earns money is the mass that's left once it's on station. How many kilograms more of that do you get from company B? Make it negative if A is better. ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$.)
answer: gain
unit: kg
abs: 12
hints:
  - The two offers can't be compared until both satellites are in the same place, doing the same thing.
  - How fast is each one going when it reaches the top, and how fast does it have to go there?
  - Carry the masses to four figures, because you'll be taking one from the other.
solution: |
  The masses on offer are at the bottom of two different jobs, so take each satellite all the way to the geostationary circle and compare them there.

  At $r = 42{,}164\,\text{km}$ the circle needs $\sqrt{\mu/r} \approx {{vg:.4f}}\,\text{km/s}$. What each satellite has when it arrives depends on the size of its orbit, by vis-viva:

  | | $a$ (km) | speed at the top (km/s) | $\Delta v$ (m/s) | mass left (kg) |
  |---|:--:|:--:|:--:|:--:|
  | A | ${{aA}}$ | ${{sA:.4f}}$ | ${{dA:.0f}}$ | ${{fA:.0f}}$ |
  | B | ${{aB}}$ | ${{sB:.4f}}$ | ${{dB:.0f}}$ | ${{fB:.0f}}$ |

  The last column is the [rocket equation](lesson:rocket-equation), $m_f = m_0\,e^{-\Delta v/v_e}$, with $v_e = {{Isp}} \times 9.80665 \approx {{ve:.0f}}\,\text{m/s}$.

  So B leaves ${{gain:.0f}}\,\text{kg}$ more on station than A (fewer, if that's negative). Going by the mass at release you'd have picked A every time. Company B hands over a satellite whose orbit is already bigger, and that saves propellant you'd otherwise have to carry.
```

## Kepler's third law

On a circle the period is easy. It's the distance around divided by the speed, which we worked out in [gravitation](lesson:gravitation):

$$T = \frac{2\pi r}{\sqrt{\mu/r}} = 2\pi\sqrt{\frac{r^3}{\mu}}$$

On an ellipse that doesn't work, because the speed changes the whole way around and there's no one speed to divide by. We'd have to add up the time spent on every little piece of the path, which is an integral I'd rather not do. Fortunately one thing on an ellipse does stay constant, and that's the rate at which the line from the planet to the spacecraft sweeps out area. It's [[keplers-second-law|Kepler's second law]], which we got from angular momentum in [the two-body problem](lesson:two-body-problem):

$$\frac{dA}{dt} = \frac{h}{2}$$

In one period the line sweeps out the whole ellipse exactly once. So the period is the area of the ellipse divided by the rate at which it's swept, and the integral never has to be done.

:::think
You'll need three facts about the ellipse. Its area is $\pi a b$, because it's a circle of radius $a$ squashed in one direction by the factor $b/a$. Its semi-minor axis is $b = a\sqrt{1-e^2}$. And the orbit's angular momentum comes from $p = h^2/\mu$ together with $p = a(1-e^2)$. The last two are from [conic orbits](lesson:conic-orbits). Find the period $T$.

```formula
lhs: T
answer: 2 * pi * sqrt(a^3 / mu)
vars: [a, mu, e]
catch:
  - answer: pi * sqrt(a^3 / mu)
    say: The area is swept at half of h, so a 2 comes in when you divide.
  - answer: 2 * pi * sqrt(a^3 / mu) * sqrt(1 - e^2)
    say: The angular momentum has a root like that in it too. Which way does it go?
  - answer: 2 * pi * sqrt(a^3 / mu) / sqrt(1 - e^2)
    say: The short axis has a root like that in it too. Which way does it go?
```

---

First get $h$ in terms of $a$ and $e$. From $p = h^2/\mu$, $h = \sqrt{\mu p} = \sqrt{\mu a(1-e^2)}$. Now divide the area by the rate, remembering that dividing by $h/2$ is the same as multiplying by $2/h$:

$$T = \frac{\pi a b}{h/2} = \frac{2\pi a \cdot a\sqrt{1-e^2}}{\sqrt{\mu a}\,\sqrt{1-e^2}}$$

The $\sqrt{1-e^2}$ on top cancels the one underneath. That leaves $2\pi a^2/\sqrt{\mu a}$, and since $a^2/\sqrt{a} = a^{3/2}$,

$$T = 2\pi\sqrt{\frac{a^3}{\mu}}$$
:::

The eccentricity has canceled again, and you can see why without the algebra. A thinner ellipse has less area to sweep, smaller by the factor $\sqrt{1-e^2}$ that's in $b$. But its angular momentum carries the same factor, so it sweeps more slowly, in exactly the same proportion. What's left is the circle's formula with $r$ replaced by $a$, which is what happened to the energy too.

:::key[Kepler's third law]
$$T = 2\pi\sqrt{\frac{a^3}{\mu}} \qquad\text{or}\qquad T^2 = \frac{4\pi^2}{\mu}\,a^3$$

The [[orbital-period]] depends only on the semi-major axis. Orbits with the same $a$ have the same period, whatever their eccentricity.
:::

Try it on the transfer orbit from the opening, which has $a = 24{,}393\,\text{km}$:

$$T = 2\pi\sqrt{\frac{24{,}393^3}{398{,}600}} = 37{,}900\,\text{s} \approx 10.5\,\text{h}$$

Perigee to apogee is half an orbit, a little over five and a quarter hours, and that's how long the satellite spent climbing.

Kepler published $T^2 \propto a^3$ in 1619, having found it by comparing the periods and distances of the planets. Newton's version supplies the constant, and it brings a small correction with it. The $\mu$ in [[keplers-third-law|Kepler's third law]] is, strictly, $G(m_1 + m_2)$, as we found in the two-body lesson, so the period depends slightly on the mass of the orbiting body too. For a spacecraft the effect is far too small to see. For Jupiter it's just there: Jupiter's own mass raises the Sun–Jupiter $\mu$ by 0.1%, and so shortens its period by 0.05%. Turned around, the same dependence is how astronomers measure the masses of binary stars. There the two masses are comparable, and timing the orbit and measuring its size gives their sum.

:::rule[Reference orbits]
| Orbit | $r$ (km) | $v$ (km/s) | $T$ |
|---|:--:|:--:|:--:|
| 400 km circular | 6,771 | 7.67 | 92.4 min |
| Geostationary | 42,164 | 3.07 | 86,164 s |
| 100 km lunar orbit | 1,837 | 1.63 | 118 min |

You'll often see 92.6 min quoted for the 400 km orbit. That figure measures the 400 km from the equatorial radius, 6,378 km, where the table uses the mean radius, 6,371 km. The geostationary period is one *sidereal* day, one turn of the Earth relative to the stars, which is about four minutes short of 24 h. Use 86,400 s instead and the orbit comes out 77 km too high.
:::

```problem
id: period-from-altitudes
level: 1
cases:
  - {body: the Earth, mu: 398600, R: 6371}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  f1: {range: [0.03, 0.15], step: 0.01}
  f2: {range: [0.3, 3], step: 0.1}
derived:
  zp: round(f1 * R, -1)
  za: round(f2 * R, -1)
  a: R + (zp + za) / 2
  T: 2 * pi * sqrt(a^3 / mu)
  Th: T / 3600
prompts:
  - |
    An orbit around {{body}} (radius ${{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$) has periapsis altitude ${{zp}}\,\text{km}$ and apoapsis altitude ${{za}}\,\text{km}$. What is its period, in hours?
  - |
    Find the period in hours of a ${{zp}} \times {{za}}\,\text{km}$ orbit (periapsis × apoapsis altitude) around {{body}}, whose radius is ${{R}}\,\text{km}$ and for which $\mu = {{mu}}\,\text{km}^3/\text{s}^2$.
answer: Th
unit: h
hints:
  - The semi-major axis is the average of the two **radii**, not of the two altitudes.
solution: |
  The period needs the semi-major axis, which is the average of the two radii. Each radius is the body's radius plus an altitude, so their average is the body's radius plus the average altitude:

  $$a = \frac{r_p + r_a}{2} = {{R}} + \frac{ {{zp}} + {{za}} }{2} = {{a}}\,\text{km}$$

  Then Kepler's third law, with $a$ in km and $\mu$ in km³/s² so that the period comes out in seconds:

  $$T = 2\pi\sqrt{\frac{a^3}{\mu}} = 2\pi\sqrt{\frac{ {{a}}^3}{ {{mu}} }} = {{T:.0f}}\,\text{s} = {{Th:3}}\,\text{h}$$
```

```problem
id: stationary-orbit
level: 2
cases:
  - {body: the Earth, Body: The Earth, mu: 398600.4, R: 6371, Tsid: 86164.1, name: geostationary}
  - {body: Mars, Body: Mars, mu: 42830, R: 3390, Tsid: 88642.7, name: areostationary}
derived:
  a: (mu * (Tsid / (2 * pi))^2)^(1/3)
  z: a - R
prompts:
  - |
    A satellite in {{name}} orbit stays over one point on {{body}}'s equator by orbiting once per sidereal rotation, ${{Tsid:int}}\,\text{s}$. What is the radius of its circular orbit? ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$.)
  - |
    {{Body}} turns once relative to the stars every ${{Tsid:int}}\,\text{s}$, and $\mu = {{mu}}\,\text{km}^3/\text{s}^2$. Find the radius, in km, of a circular equatorial orbit that keeps pace with that rotation.
answer: a
unit: km
tolerance: 0.005
hints:
  - Turn Kepler's third law around so that it gives $a$.
solution: |
  Turn $T = 2\pi\sqrt{a^3/\mu}$ around to get $a$. Divide by $2\pi$ and square both sides, which gives $a^3/\mu = (T/2\pi)^2$, then multiply by $\mu$ and take the cube root:

  $$a = \left(\mu\left(\frac{T}{2\pi}\right)^2\right)^{1/3} = \left({{mu}} \times \left(\frac{ {{Tsid:int}} }{2\pi}\right)^2\right)^{1/3} = {{a:5}}\,\text{km}$$

  That's an altitude of about ${{z:3}}\,\text{km}$. The period to use is the sidereal day, not the solar day, because the orbit stays fixed relative to the stars, so the planet has to turn once relative to the stars, not relative to the Sun, for the satellite to come around over the same point.
```

```problem
id: apogee-from-period
level: 2
params:
  Th: {range: [3, 14], step: 0.5}
  zp: {range: [300, 1500], step: 100}
derived:
  mu: 398600
  R: 6371
  T: Th * 3600
  a: (mu * (T / (2 * pi))^2)^(1/3)
  rp: R + zp
  ra: 2 * a - rp
  za: ra - R
prompt: |
  A satellite must have an orbital period of ${{Th}}\,\text{h}$ and a perigee altitude of ${{zp}}\,\text{km}$. What apogee altitude does this require? Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$.
answer: za
unit: km
hints:
  - The period fixes $a$, and nothing else.
  - Then $r_a = 2a - r_p$.
solution: |
  The period fixes the semi-major axis and nothing else, so start there, with Kepler's third law turned around and the period in seconds:

  $$a = \left(\mu\left(\frac{T}{2\pi}\right)^2\right)^{1/3} = \left(398{,}600 \times \left(\frac{ {{T}} }{2\pi}\right)^2\right)^{1/3} = {{a:5}}\,\text{km}$$

  The perigee radius is $r_p = {{R}} + {{zp}} = {{rp}}\,\text{km}$, and since $a$ is the average of the two radii, the apogee radius is $r_a = 2a - r_p \approx {{ra:.0f}}\,\text{km}$, an altitude of ${{za:.0f}}\,\text{km}$.

  You could have picked any perigee you liked without changing the period. Molniya satellites use exactly that freedom: their 12-hour orbit is stretched so that the long, slow passage through apogee lies over high northern latitudes.
```

```problem
id: drifting-off-the-slot
level: 3
cases:
  - {way: east, s: -1, expl: "To get ahead to the east it has to go around faster than the Earth turns, so its period must be shorter and its orbit smaller."}
  - {way: west, s: 1, expl: "To drop back to the west it has to go around more slowly than the Earth turns, so its period must be longer and its orbit bigger."}
params:
  X: {range: [4, 40], step: 2}
  D: {range: [12, 60], step: 3}
  N: {range: [30, 90], step: 10}
derived:
  a: 42164
  rel: X / a
  drift: 540 * X / a
  rate: D / N
  size: rate * a / 540
  da: s * size
prompt: |
  A geostationary satellite goes around once while the Earth turns once, and so it hangs over one spot on the equator. Each one is assigned a narrow stretch of longitude, its slot, and has to stay inside it. If the orbit is a little too big, the satellite goes around a little too slowly and the Earth turns ahead of it.
steps:
  - ask: |
      The orbit ought to have a semi-major axis $a$ and a period $T$. It's too big by a small amount $\delta$. By how much is the period too long? Keep only the first power of $\delta$.
    lhs: \Delta T
    answer: 1.5 * T * da / a
    vars: {T: [80000, 90000], da: [50, 400], a: [30000, 50000]}
    symbols: {da: \delta}
    catch:
      - {answer: T * da / a, say: "That would be right if the period grew in proportion to the size. What power of the size is it?"}
      - {answer: T * ((1 + da / a)^1.5 - 1), say: "That's exact. Now use the fact that the error is small compared with the orbit, and keep the first term."}
      - {answer: 3 * T * da / a, say: "That's the power for the square of the period."}
    hints:
      - $T$ goes as $a^{3/2}$. What does a small relative change in $a$ do to it?
    solution: |
      Kepler's third law says $T \propto a^{3/2}$, so with the slightly larger orbit the period is $T(1 + \delta/a)^{3/2}$. For a small $x$, $(1 + x)^{3/2} \approx 1 + \tfrac32x$, which leaves

      $$\Delta T = \frac32\,\frac{\delta}{a}\,T$$

      The period is out by one and a half times the relative error in the size.
  - ask: |
      The right orbit has $a = 42{,}164\,\text{km}$. This satellite's is ${{X}}\,\text{km}$ too big. How many degrees of longitude does it slip in a day?
    answer: drift
    unit: °
    tolerance: 0.03
    hints:
      - By the time the satellite is back where it was, the Earth has been turning for $\Delta T$ longer than it should have. Through what fraction of a turn?
    solution: |
      Each time around, the satellite arrives late by $\Delta T$, and in that time the Earth turns through $360° \times \Delta T/T$. It goes around once a day, near enough, so the slip is

      $$360° \times \frac32 \times \frac{ {{X}} }{42{,}164} \approx {{drift:3}}°\text{ a day}$$

      toward the west. A slot is typically a tenth or two of a degree wide, so an error of a few kilometers matters within days.
  - ask: |
      The operator has sold the satellite's services somewhere else, and it has to be moved ${{D}}°$ to the {{way}} in ${{N}}$ days. How many kilometers bigger than $42{,}164\,\text{km}$ should the semi-major axis be made for the trip? Make it negative if it has to be smaller.
    answer: da
    unit: km
    tolerance: 0.03
    hints:
      - Turn the last part around. How many degrees a day do you need?
      - Then settle the sign by thinking about which way a satellite with a longer period goes.
    solution: |
      The move needs ${{D}}/{{N}} \approx {{rate:3}}°$ a day. Turn the last formula around for the size of the change:

      $$|\delta| = \frac23 \times \frac{ {{rate:3}} }{360} \times 42{,}164 \approx {{size:3}}\,\text{km}$$

      {{expl}} So $\delta \approx {{da:3}}\,\text{km}$. At the other end a second burn puts the orbit back. That's really how these satellites are moved, and a slower move takes less propellant.
```

```problem
id: how-many-thrusters-fired
level: 3
params:
  z: {range: [390, 425], step: 5}
  M: {range: [420, 450], step: 5}
  n: {choice: [5, 6, 7, 8]}
  tb: {range: [900, 1500], step: 50}
  k: {choice: [0.98, 0.99, 1, 1.01, 1.02]}
derived:
  mu: 398600
  a0: 6371 + z
  T1: round(2 * pi * sqrt(a0^3 / mu), 1)
  a1: (mu * (T1 / (2 * pi))^2)^(1/3)
  v: sqrt(mu / a1)
  dv0: n * 130 * k * tb / (M * 1000)
  a2x: a1 + 2 * a1 * dv0 / (1000 * v)
  T2: round(2 * pi * sqrt(a2x^3 / mu), 2)
  a2: (mu * (T2 / (2 * pi))^2)^(1/3)
  dT: T2 - T1
  da: a2 - a1
  e1: -mu / (2 * a1)
  e2: -mu / (2 * a2)
  de: 1000000 * (e2 - e1)
  dv: de / (1000 * v)
  F: M * 1000 * dv / tb
  cnt: F / 130
prompt: |
  A cargo ship docked to a space station has just pushed it into a higher orbit. The ship has eight thrusters for this, of $130\,\text{N}$ each, and they're supposed to fire together. They ran for ${{tb}}\,\text{s}$, straight along the direction of motion. But something looked odd on the video, and the crew asks whether all eight were lit.

  The thrusters have no pressure gauges. What you do have is tracking. Before the burn the station was on a circular orbit with a period of ${{T1:.2f}}\,\text{s}$. Now its period is ${{T2:.2f}}\,\text{s}$. The station and the ship together have a mass of ${{M}}$ metric tons.

  How many thrusters were firing? ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$. Treat the push as a single kick, and carry all the figures your calculator has, because the change is small.)
answer: n
abs: 0.35
hints:
  - Each period tells you something about the size of the orbit, and the size tells you its energy.
  - The burn added kinetic energy at a place where the station was already doing nearly $7.7\,\text{km/s}$. How much speed is that?
  - Force times time is mass times the change in speed.
solution: |
  Work backward from the orbit to the force. A period gives a semi-major axis, a semi-major axis gives an energy, and the change in energy says how much speed was added.

  Kepler's third law turned around, $a = (\mu\,(T/2\pi)^2)^{1/3}$, gives ${{a1:.3f}}\,\text{km}$ before and ${{a2:.3f}}\,\text{km}$ after. With $\varepsilon = -\mu/2a$, the energy went from ${{e1:.5f}}$ to ${{e2:.5f}}\,\text{km}^2/\text{s}^2$. That's a gain of about ${{de:.0f}}\,\text{J}$ for each kilogram.

  The station didn't move noticeably during the kick, so all of the gain is kinetic. It was moving at $\sqrt{\mu/a} \approx {{v:.4f}}\,\text{km/s}$, and for a small change the kinetic energy per kilogram goes up by $v\,\Delta v$:

  $$\Delta v = \frac{ {{de:.0f}} }{ {{v:.4f}} \times 1{,}000 } \approx {{dv:3}}\,\text{m/s}$$

  From [momentum and impulse](lesson:momentum-impulse), the force was

  $$F = \frac{M\,\Delta v}{t} = \frac{ {{M}} \times 1{,}000 \times {{dv:3}} }{ {{tb}} } \approx {{F:3}}\,\text{N}$$

  and ${{F:3}}/130 \approx {{cnt:.1f}}$. So ${{n}}$ of them were firing. A thruster is never exactly at its rated thrust, so don't expect a whole number.

  If you'd rather not carry so many figures, work with the changes. $T \propto a^{3/2}$, so $\Delta a \approx \tfrac23 a\,\Delta T/T$, with $\Delta T = {{dT:.2f}}\,\text{s}$, and the rest follows the same way.
```

## Escape: orbits with positive energy

A period only makes sense for an orbit that comes back, and that means $\varepsilon < 0$. At $\varepsilon = 0$ the orbit is a parabola, the $a \to \infty$ case we tried on the vis-viva equation. Its speed at every point is exactly the local escape speed, so the spacecraft gets "to infinity" with no speed left at all. For $\varepsilon > 0$ the orbit is a hyperbola. Then $\varepsilon = -\mu/2a$ says that $a$ has to be negative, which is odd for a length but is just what the conic formulas needed in [the last lesson](lesson:conic-orbits), and the spacecraft keeps some speed however far it goes.

How much? Far from the planet $\mu/r$ goes to zero, so the energy is all kinetic:

$$\varepsilon = \tfrac12 v_\infty^2$$

That leftover speed is called the [[hyperbolic-excess-velocity]], $v_\infty$, and it's the number interplanetary mission designers ask a launch vehicle to provide. Put it together with $\varepsilon = -\mu/2a$ and you get $v_\infty^2 = -\mu/a$, which is positive, as it has to be, because $a$ is negative. Now look at the vis-viva equation on a hyperbola, $v^2 = 2\mu/r - \mu/a$. Its first term is the square of the escape speed at $r$, since $v_\text{esc} = \sqrt{2\mu/r}$ from [gravitation](lesson:gravitation), and its second term is the $v_\infty^2$ we've just found. So the speed squared splits into those two pieces.

:::key[Hyperbolic excess velocity]
$$v_\infty^2 = 2\varepsilon = -\frac{\mu}{a}, \qquad v^2 = v_\text{esc}^2 + v_\infty^2$$

The second form holds at any radius. It's the vis-viva equation with $-1/a = v_\infty^2/\mu$ and $2\mu/r = v_\text{esc}^2$.
:::

It's the squares of the speeds that add, not the speeds themselves, and that's because energies add. The kinetic energy the spacecraft has at radius $r$, which in practice means just after its departure burn, has to pay for the whole climb out of the well, $\tfrac12 v_\text{esc}^2$ per kilogram, and still leave $\tfrac12 v_\infty^2$ over at the far end.

That makes leaving a planet a good deal cheaper than you might expect. A transfer to Mars needs $v_\infty \approx 2.94\,\text{km/s}$. Say the spacecraft starts from a 400 km parking orbit, at $r = 6{,}771\,\text{km}$, where the escape speed is $\sqrt{2\mu/r} = \sqrt{2 \times 398{,}600/6{,}771} = 10.85\,\text{km/s}$. How much faster than escape does it have to go to have 2.94 km/s left over far away? You'd probably guess 2.94 km/s faster, since that's what has to be left. But it's the squares that add:

$$v = \sqrt{10.85^2 + 2.94^2} = 11.24\,\text{km/s}$$

which is only 0.39 km/s more than the escape speed. Squares that add behave like the sides of a right triangle, and the drawing uses one to show why the extra comes out so small: a short leg set at right angles to a long one barely lengthens the hypotenuse. In its parking orbit the spacecraft already has 7.67 km/s, so the departure burn is $11.24 - 7.67 = 3.57\,\text{km/s}$.

::figure[The arithmetic of a Mars departure as a right triangle, to scale. It is a picture of the sum of squares, not of directions in space: an excess speed of 2.94 km/s lengthens the long leg by only 0.39 km/s.]{src="figures/vis-viva-excess-triangle.svg" alt="A right triangle drawn to scale for a Mars departure from a 400 km orbit: the long leg is the escape speed, 10.85 km/s, the short leg is the excess speed, 2.94 km/s, and the hypotenuse is the speed needed after the burn, 11.24 km/s. Swung down onto the base line, the hypotenuse reaches only 0.39 km/s beyond the escape speed. Along the same line, the circular speed of 7.67 km/s is marked, and the burn of 3.57 km/s spans from it to the end of the hypotenuse."}

The 2.94 km/s of excess speed comes so cheaply because the burn is made deep in the gravity well, where the spacecraft is already moving fast. That's the [Oberth effect](lesson:oberth-plane-changes), and [interplanetary transfers](lesson:interplanetary) are built on it.

```problem
id: departure-burn
level: 2
cases:
  - {body: the Earth, mu: 398600, R: 6371, zlo: 200, zhi: 600, vlo: 2.5, vhi: 4.5}
  - {body: Mars, mu: 42830, R: 3390, zlo: 200, zhi: 500, vlo: 2.2, vhi: 3.5}
  - {body: the Moon, mu: 4903, R: 1737, zlo: 50, zhi: 150, vlo: 0.6, vhi: 1.2}
params:
  u: {range: [0, 1], step: 0.1}
  w: {range: [0, 1], step: 0.1}
derived:
  z: round(zlo + u * (zhi - zlo), -1)
  vinf: round(vlo + w * (vhi - vlo), 2)
  r: R + z
  vc: sqrt(mu / r)
  vesc: sqrt(2 * mu / r)
  vb: sqrt(vesc^2 + vinf^2)
  dv: vb - vc
prompts:
  - |
    A spacecraft in a circular parking orbit ${{z}}\,\text{km}$ above {{body}} (radius ${{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$) must leave with a hyperbolic excess velocity of ${{vinf}}\,\text{km/s}$. What $\Delta v$ must a single short burn along its direction of motion provide?
  - |
    To begin its journey a probe must depart {{body}} with $v_\infty = {{vinf}}\,\text{km/s}$. It is on a circular orbit at ${{z}}\,\text{km}$ altitude ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$). How large is the departure burn?
answer: dv
unit: km/s
hints:
  - Find the circular speed and the escape speed at the radius of the parking orbit.
  - The speed needed just after the burn is $\sqrt{v_\text{esc}^2 + v_\infty^2}$.
solution: |
  Start with the two speeds at the parking orbit's radius, $r = {{R}} + {{z}} = {{r}}\,\text{km}$: the circular speed, which the spacecraft already has, and the escape speed:

  $$v_\text{circ} = \sqrt{\mu/r} = {{vc:.3f}}\,\text{km/s}, \qquad v_\text{esc} = \sqrt{2\mu/r} = {{vesc:.3f}}\,\text{km/s}$$

  A short burn changes the speed without moving the spacecraft, so just after it the spacecraft is still at $r$, and to be left with $v_\infty$ far away it needs

  $$v = \sqrt{v_\text{esc}^2 + v_\infty^2} = \sqrt{ {{vesc:.3f}}^2 + {{vinf}}^2 } \approx {{vb:.3f}}\,\text{km/s}$$

  The burn only has to make up the difference, so $\Delta v = {{vb:.3f}} - {{vc:.3f}} = {{dv:.2f}}\,\text{km/s}$. Set that beside the ${{vinf}}\,\text{km/s}$ of excess speed it buys.
```

```problem
id: flyby-eccentricity
level: 3
cases:
  - {body: Mars, mu: 42830, R: 3390, vlo: 2, vhi: 6}
  - {body: the Earth, mu: 398600, R: 6371, vlo: 3, vhi: 9}
  - {body: the Moon, mu: 4903, R: 1737, vlo: 0.8, vhi: 2.5}
params:
  u: {range: [0, 1], step: 0.1}
  zf: {range: [0.05, 0.5], step: 0.05}
derived:
  vinf: round(vlo + u * (vhi - vlo), 1)
  zp: round(zf * R, -1)
  rp: R + zp
  a: -mu / vinf^2
  e: 1 - rp / a
  turn: 2 * asind(1 / e)
prompt: |
  A probe approaches {{body}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$, radius ${{R}}\,\text{km}$) at ${{vinf}}\,\text{km/s}$ relative to it, and is aimed to pass ${{zp}}\,\text{km}$ above the surface at closest approach. What is the eccentricity of its flyby hyperbola?
answer: e
tolerance: 0.01
hints:
  - The approach speed far from the planet is $v_\infty$, which fixes $a = -\mu/v_\infty^2$.
  - The periapsis is $r_p = a(1 - e)$ for hyperbolas too. Solve for $e$.
solution: |
  Far from the planet the energy is all kinetic, $\varepsilon = \tfrac12 v_\infty^2$, and since $\varepsilon = -\mu/2a$ the approach speed fixes the semi-major axis:

  $$a = -\frac{\mu}{v_\infty^2} = -\frac{ {{mu}} }{ {{vinf}}^2 } = {{a}}\,\text{km}$$

  It's negative, as it should be for a hyperbola. The closest approach is at $r_p = {{R}} + {{zp}} = {{rp}}\,\text{km}$, and $r_p = a(1 - e)$ holds for hyperbolas too, so solve that for $e$:

  $$e = 1 - \frac{r_p}{a} = 1 + \frac{r_p v_\infty^2}{\mu} = {{e:4}}$$

  The asymptotes lie where $\cos\nu = -1/e$, so the probe's direction of travel is turned through $2\arcsin(1/e) \approx {{turn:3}}°$. Slow, close passes turn the path the most, and that turning is what a [gravity assist](lesson:gravity-assist) uses.
```

```problem
id: finish-the-mars-capture
level: 2
params:
  vinf: {range: [2.4, 3.4], step: 0.05}
  z: {range: [250, 500], step: 10}
  Th: {range: [12, 48], step: 3}
derived:
  mu: 42830
  rp: 3390 + z
  T: Th * 3600
  a: (mu * (T / (2 * pi))^2)^(1/3)
  vo: sqrt(mu * (2 / rp - 1 / a))
  ve2: 2 * mu / rp
  vi: sqrt(vinf^2 + ve2)
  dv: vi - vo
  dvm: 1000 * dv
prompt: |
  This one is half done, and you finish it.

  A spacecraft is coming in to Mars. While it's still far away it's moving at ${{vinf}}\,\text{km/s}$ relative to the planet, and it's aimed to pass ${{z}}\,\text{km}$ above the ground at its closest. There it'll fire its engine against its motion, in one short burn, and drop into an orbit that takes ${{Th}}$ hours to go around. How big is the burn? ($\mu = 42{,}830\,\text{km}^3/\text{s}^2$, $R = 3{,}390\,\text{km}$.)

  **First,** the orbit we want. Its period fixes its size:

  $$a = \left(\mu\left(\frac{T}{2\pi}\right)^2\right)^{1/3} \approx {{a:.0f}}\,\text{km}$$

  **Second,** the burn point is on that orbit too, at $r = 3{,}390 + {{z}} = {{rp}}\,\text{km}$, so just *after* the burn the spacecraft must be doing

  $$v = \sqrt{\mu\left(\frac{2}{r} - \frac1a\right)} \approx {{vo:.4f}}\,\text{km/s}$$

  **Third,** find how fast it's going just *before* the burn, and finish.
answer: dvm
unit: m/s
tolerance: 0.02
hints:
  - It isn't going at ${{vinf}}\,\text{km/s}$ anymore. It has been falling toward Mars for days.
  - Its energy per kilogram is still what it was far away.
solution: |
  Before the burn the spacecraft is on its hyperbola, and its energy per kilogram is still the $\tfrac12v_\infty^2$ it had far out. So at $r = {{rp}}\,\text{km}$ its speed is

  $$v = \sqrt{v_\infty^2 + \frac{2\mu}{r}} = \sqrt{ {{vinf}}^2 + \frac{2 \times 42{,}830}{ {{rp}} } } \approx {{vi:.4f}}\,\text{km/s}$$

  and the burn has to take off ${{vi:.4f}} - {{vo:.4f}}$, or about ${{dvm:.0f}}\,\text{m/s}$.

  That's well under the ${{vinf}}\,\text{km/s}$ it arrived with. It doesn't have to stop, and the slowing down is done where it's moving fastest. Asking for a longer orbit makes the burn smaller still.
```

```problem
id: room-on-the-stage
level: 3
cases:
  - {dest: Mars, vinf: 2.95}
  - {dest: Venus, vinf: 2.6}
  - {dest: an asteroid, vinf: 4.2}
params:
  z: {range: [200, 400], step: 20}
  ms: {range: [2000, 2800], step: 100}
  mp: {range: [14000, 20000], step: 500}
  Isp: {range: [445, 460], step: 5}
  d: {choice: [-900, -700, -500, -300, 300, 500, 700, 900]}
derived:
  mu: 398600
  r: 6371 + z
  vc: sqrt(mu / r)
  ve2: 2 * mu / r
  vb: sqrt(vinf^2 + ve2)
  dv: 1000 * (vb - vc)
  c: Isp * 9.80665
  q: exp(dv / c)
  mf: mp / (q - 1)
  m: mf - ms
  now: round(m - d, -2)
  room: m - now
prompt: |
  An upper stage is going to send a probe toward {{dest}} from a circular orbit ${{z}}\,\text{km}$ above the Earth. Empty, the stage has a mass of ${{ms}}\,\text{kg}$. It'll have ${{mp}}\,\text{kg}$ of propellant left for the departure, which it burns in one go, with a specific impulse of ${{Isp}}\,\text{s}$. To get where it's going the probe must still be doing ${{vinf}}\,\text{km/s}$, relative to the Earth, when it's far away.

  The scientists keep asking for more instruments, and the probe has reached ${{now}}\,\text{kg}$. How many kilograms can they still add? Make it negative if some have to come off. ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$.)
answer: room
unit: kg
abs: 80
hints:
  - Which $\Delta v$ does the departure take? The probe's mass isn't in that question.
  - Then the [rocket equation](lesson:rocket-equation) says how heavy everything may be at the end of the burn. Keep four figures.
solution: |
  The trip sets the $\Delta v$, and the $\Delta v$ sets how much mass this much propellant can push. So start with the trip.

  At $r = {{r}}\,\text{km}$ the circular speed is $\sqrt{\mu/r} \approx {{vc:.4f}}\,\text{km/s}$. Just after the burn the stage is still at $r$, and it has to pay for the climb and have ${{vinf}}\,\text{km/s}$ left over:

  $$v = \sqrt{v_\infty^2 + \frac{2\mu}{r}} \approx {{vb:.4f}}\,\text{km/s}, \qquad \Delta v \approx {{dv:.0f}}\,\text{m/s}$$

  Now the rocket equation. The exhaust velocity is ${{Isp}} \times 9.80665 \approx {{c:.0f}}\,\text{m/s}$, so the mass ratio is $e^{ {{dv:.0f}}/{{c:.0f}} } \approx {{q:.4f}}$. The propellant is what's there before and not after, $m_p = m_f\,({{q:.4f}} - 1)$, so what's left at the end can be at most

  $$m_f = \frac{ {{mp}} }{ {{q:.4f}} - 1 } \approx {{mf:.0f}}\,\text{kg}$$

  Of that, ${{ms}}\,\text{kg}$ is the empty stage, which leaves ${{m:.0f}}\,\text{kg}$ for the probe. It's at ${{now}}\,\text{kg}$ now, so there's room for about ${{room:.0f}}\,\text{kg}$ more, and if that's negative, that much has to come off.
```

:::recap
- The orbital energy depends only on the size of the orbit: $\varepsilon = -\mu/2a$.
- The vis-viva equation, $v^2 = \mu(2/r - 1/a)$, gives the speed at any point of any orbit. Setting $r = a$ gives the circular speed, and letting $a \to \infty$ gives the escape speed.
- Kepler's third law, $T = 2\pi\sqrt{a^3/\mu}$, also depends only on $a$. For 400 km LEO: 7.67 km/s and 92.4 min. For GEO: 42,164 km, 3.07 km/s and one sidereal day.
- Unbound orbits have $a < 0$ and keep $v_\infty = \sqrt{-\mu/a}$ far from the planet; at any radius $v^2 = v_\text{esc}^2 + v_\infty^2$.
- A short burn forward or backward on a circular orbit changes $a$, and the burn point becomes the nearest or the farthest point of the new orbit.
:::
