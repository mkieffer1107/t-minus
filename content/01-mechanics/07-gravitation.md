---
id: gravitation
title: Universal Gravitation
summary: Newton's law of gravitation, the potential energy −μm/r, and the two speeds it sets at every radius, the speed of a circular orbit and the speed of escape.
minutes: 34
prereqs:
  - work-energy
  - circular-motion
exercises:
  - work-energy
  - circular-motion
objectives:
  - Compute the gravitational force and $g$ at any altitude, measuring $r$ from the planet's center
  - Use the gravitational parameter $\mu = GM$ in place of $G$ and $M$ separately
  - Derive the circular orbit speed and the escape velocity
  - Use the potential energy $-\mu m/r$ in energy-conservation problems
terms:
  - inverse-square-law
  - gravitational-parameter
  - gravitational-potential-energy
  - escape-velocity
  - shell-theorem
  - circular-orbit-speed
notes: "Emphasize mu over G and M separately (mu known far more precisely). g(h) falls only ~12% at ISS
  altitude: astronauts float because they are falling, not because gravity is gone (think block). Widget:
  gravity well (potential vs r) with energy level slider showing bound vs escape."
---

Four hundred kilometers above the ground, aboard the International Space Station, gravity is still about 89% as strong as it is where you're sitting. That sounds wrong until you remember how big the Earth is. Its radius is 6,371 km, so the station is only a few percent farther from the center of the Earth than you are, and the pull has hardly weakened at all. And yet the crew float. If gravity up there is nearly what it is down here, why aren't they standing on the floor?

The answer comes out of Newton's [[inverse-square-law|law of gravitation]], and so do the two speeds that matter most for leaving the Earth: about 7.7 km/s to stay in a low orbit, going around and around, and about 11 km/s to leave the Earth altogether. On the way we'll meet the one number per planet that the rest of the course leans on, the gravitational parameter.

## The force law

Every mass pulls on every other mass. Take two point masses, $M$ and $m$, a distance $r$ apart. The pull is along the line joining them, and its size is

$$F = \frac{G M m}{r^2}$$

where $G$ is a constant, the same everywhere. The force falls off as the square of the distance, which makes it an [[inverse-square-law]]: double the distance and the force drops to a quarter, triple it and it drops to a ninth.

Newton got the square from the planets, out of the way their periods grow with their distance from the Sun. Then he tested it against the Moon, and his test is one we can repeat with numbers we already have. The Moon is about 60 Earth radii away. If the pull weakens as $1/r^2$, then out there it's $60^2 = 3{,}600$ times weaker than at the ground, and so the Moon should be accelerating toward the Earth 3,600 times more gently than a stone you drop from your hand.

Is it? The Moon goes around the Earth on a nearly circular path, and in [the last lesson](lesson:circular-motion) we saw that anything moving on a circle accelerates toward the center at the [[centripetal-acceleration]], $v^2/r$. For the Moon what we know is the size of the circle and how long a lap takes, so let's write the speed in those terms. It covers the circumference $2\pi r$ in one period $T$, so $v = 2\pi r/T$, and

$$a = \frac{v^2}{r} = \frac{(2\pi r/T)^2}{r} = \frac{4\pi^2 r}{T^2}$$

Now the numbers. The Moon's distance is $r = 384{,}400\,\text{km}$, and its period, measured against the stars, is $T = 27.3$ days, about $2.36\times10^6\,\text{s}$:

$$a = \frac{4\pi^2\,(3.844\times10^8\,\text{m})}{(2.36\times10^6\,\text{s})^2} = 0.00272\,\text{m/s}^2$$

The stone falls at $9.81\,\text{m/s}^2$, and the ratio $9.81/0.00272$ is about 3,610, within one percent of the prediction. So the force that pulls a stone to the ground is the same force that holds the Moon on its path, weakened by the square of the distance.

That's a test of the square, not a reason for it. There is a picture that makes the square feel natural, though it doesn't prove anything: whatever reaches out from the Earth is spread over a sphere around it, and the area of a sphere grows as $r^2$, so at twice the distance the same influence is spread over four times the area.

The two masses enter as a product, and that we can argue for. Every body falls alike: drop a cannonball and a pebble together and they land together. For that to happen the pull on a body has to be proportional to its own mass $m$, so that the acceleration $F/m$ comes out the same for both. And by Newton's third law the Earth is pulled toward the pebble exactly as hard as the pebble is pulled toward the Earth, so running the same argument from the Earth's side, the force must be proportional to $M$ as well.

There's one more thing to settle before this law is any use for planets. It's written for point masses, and the Earth is a ball 12,700 km across. Every piece of it pulls on a satellite from a different distance and a slightly different direction, and you'd expect to have to add all those pulls up. Newton did add them up, and the answer was far simpler than he had any right to expect. The [[shell-theorem]] says that outside a spherically symmetric body the gravity is exactly what it would be if all the mass sat at a single point at the center, and that's exact, not an approximation.

So the distance $r$ is always measured **from the center of the planet**, never from its surface. I'd put forgetting this at the top of the list of mistakes in orbital mechanics. Someone takes a satellite at 400 km, uses $r = 400\,\text{km}$ instead of adding the Earth's radius to it, and gets a gravity nearly three hundred times too strong.

## The gravitational parameter

The force on $m$ is proportional to $m$, so if we divide it out we get the acceleration, and it's the same for anything at that distance, a satellite, a bolt or an astronaut:

$$g(r) = \frac{GM}{r^2} = \frac{\mu}{r^2}$$

Notice that $G$ and $M$ only ever turn up together, as a product. That product, $\mu = GM$, is the planet's [[gravitational-parameter]], and from here on we'll use it instead of $G$ and $M$ separately. This isn't just tidiness. It's about what can be measured. Track a satellite and time its orbit and you've measured $GM$ directly, because, as we'll see in a moment, the motion depends only on the product, and tracking has pinned down the Earth's value to a few parts in a billion. $G$ on its own is a different story. It has to be measured on a laboratory bench, from the tiny pull between masses you can lift, and it's known only to about two parts in 100,000. The Earth's mass in kilograms is $\mu/G$, so nobody has determined it any better than that, and for spaceflight nobody needs to.

| Body | $\mu$ (m³/s²) | Radius $R$ (km) | Surface $g$ (m/s²) |
|---|:--:|:--:|:--:|
| Earth | $3.986\times10^{14}$ | 6,371 | 9.8 |
| Moon | $4.903\times10^{12}$ | 1,737 | 1.6 |
| Mars | $4.283\times10^{13}$ | 3,390 | 3.7 |

Often we know the gravity at the surface and want it at some height. At an altitude $h$ above a planet of radius $R$, the distance from the center is $r = R + h$, and the gravity there is $\mu/(R+h)^2$. Divide that by the surface value, $\mu/R^2$, and the $\mu$ cancels:

$$\frac{g(h)}{g_\text{surface}} = \frac{\mu/(R+h)^2}{\mu/R^2} = \left(\frac{R}{R+h}\right)^2$$

which leaves a form worth remembering, because all it needs is the planet's size:

$$g(h) = g_\text{surface}\left(\frac{R}{R+h}\right)^2$$

On this scale, low orbits are right next to the ground. The figure draws the Earth and the space station's orbit at the same scale, and the orbit is a thin line hugging the surface. 400 km is about 6% of the Earth's radius, so $r$ grows by 6%, and because $g$ goes as $1/r^2$ it falls by roughly twice that.

::figure[The Earth and the space station's orbit, drawn to scale. Because $r$ is measured from the center, 400 km of altitude changes it by only 6%, and gravity at the station is still 89% of its value at the surface.]{src="figures/gravitation-radius-to-scale.svg" alt="The Earth drawn to scale with the orbit of the International Space Station, 400 kilometers up, a thin line hugging the surface. The distance r runs from the center of the Earth. Two arrows compare gravity at the surface, 9.82 meters per second squared, with gravity at the station, 8.69, about 89 percent as long."}

:::think
The ISS orbits about 400 km above the ground. Work out $g$ there as a fraction of its value at the surface. Then, if gravity is still that strong, why do the crew float?

---

Measured from the center, the station is at $r = 6{,}371 + 400 = 6{,}771\,\text{km}$, so

$$\frac{g}{g_\text{surface}} = \left(\frac{6{,}371}{6{,}771}\right)^2 = 0.885$$

That's about $8.7\,\text{m/s}^2$, only 11% weaker than on the ground. If you could build a tower 400 km tall and stand on top of it, you'd weigh 89% of what you weigh now, and you'd certainly feel it.

The crew float because they're *falling*. The station and everything in it are in free fall together, all accelerating toward the Earth at $8.7\,\text{m/s}^2$. Since everything falls at the same rate, nothing presses on anything else: the floor doesn't push up on anyone's feet, so there's no [[normal-force]], and that push from the floor is what we feel as weight. It's what you'd feel in an elevator whose cable had snapped. The difference is that the station never reaches the ground, and what keeps it from getting there is its sideways speed, which is the next section.
:::

:::note
With the table's numbers, $\mu/R^2$ for the Earth comes to $9.82\,\text{m/s}^2$, a little above the standard $g_0 = 9.80665\,\text{m/s}^2$. The standard value is a convention, and it's lower mainly because a person standing on the rotating Earth is being carried around in a circle, which uses up part of the gravitational pull (that's the centrifugal term of [the circular-motion lesson](lesson:circular-motion)). In this course $g_0$ is a fixed conversion constant, and the actual local gravitational acceleration is $g = \mu/r^2$.
:::

```problem
id: g-at-altitude
level: 1
quick: true
cases:
  - {body: Earth, mu: 3.986e14, R: 6371}
  - {body: the Moon, mu: 4.903e12, R: 1737}
  - {body: Mars, mu: 4.283e13, R: 3390}
params:
  h: {range: [100, 2000], step: 50}
derived:
  r: R + h
  rm: r * 1000
  g: mu / rm^2
prompts:
  - |
    What is the gravitational acceleration ${{h}}\,\text{km}$ above the surface of {{body}}? Use $\mu = {{mu:e3}}\,\text{m}^3/\text{s}^2$ and a radius of ${{R}}\,\text{km}$.
  - |
    A spacecraft is ${{h}}\,\text{km}$ above {{body}} (radius ${{R}}\,\text{km}$, $\mu = {{mu:e3}}\,\text{m}^3/\text{s}^2$). Find $g$ at that height.
answer: g
unit: m/s²
hints:
  - Measure the distance from the center of the body, not from its surface, and put it in meters.
solution: |
  The distance in the law is measured from the center, so add the radius to the altitude, and put it in meters to match the units of $\mu$: $r = {{R}} + {{h}} = {{r}}\,\text{km} = {{rm:e3}}\,\text{m}$. Then

  $$g = \frac{\mu}{r^2} = \frac{ {{mu:e3}} }{ \left({{rm:e3}}\right)^2 } = {{g:3}}\,\text{m/s}^2$$
```

```problem
id: altitude-for-g-fraction
level: 2
cases:
  - {body: Earth, R: 6371}
  - {body: the Moon, R: 1737}
  - {body: Mars, R: 3390}
params:
  pct: {choice: [90, 75, 50, 25, 10]}
derived:
  f: pct / 100
  ratio: 1 / sqrt(f)
  r: R * ratio
  h: r - R
prompt: |
  At what altitude above {{body}} (radius ${{R}}\,\text{km}$) has the gravitational acceleration fallen to ${{pct}}\%$ of its surface value?
answer: h
unit: km
hints:
  - Write $g/g_\text{surface} = (R/r)^2$ and solve it for $r$.
  - The question asks for an altitude, so take the radius off at the end.
solution: |
  Gravity goes as $1/r^2$, so the fraction we're given fixes the ratio of the radii. Set it equal and solve for $r$ by taking the square root and turning the fraction over:

  $$\frac{g}{g_\text{surface}} = \left(\frac{R}{r}\right)^2 = {{f}} \qquad\Longrightarrow\qquad r = \frac{R}{\sqrt{ {{f}} }} = {{ratio:5}} \times {{R}} = {{r:int}}\,\text{km}$$

  That's the distance from the center. The altitude is what's left after taking off the radius, $h = r - R = {{r:int}} - {{R}} = {{h:int}}\,\text{km}$.

  We never needed $\mu$. The *fraction* depends only on the geometry, on how many planet radii out you are.
```

## Falling around the planet

Newton's own picture is still the clearest one. Put a cannon on top of a very tall mountain, above the air, and fire a ball horizontally. It falls as it travels and lands some way off. Fire it faster and it lands farther away. But the Earth is round, so the farther the ball goes, the more the ground curves away beneath it, and at some speed the ball falls toward the ground no faster than the ground drops away. Then it never lands. It keeps falling and keeps missing, all the way around the planet and back to the mountain. That's an orbit: free fall in which the falling body continually misses the planet.

::figure[Newton's cannon. Each faster shot lands farther around the planet; the fastest falls just as quickly as the surface curves away, and goes around without landing. On the circle the velocity is sideways and gravity points to the center.]{src="figures/gravitation-newtons-cannon.svg" alt="A planet with a very tall mountain. Three cannonballs fired horizontally from the summit at increasing speeds land farther and farther around the planet. A fourth, fired fast enough, follows a circle around the whole planet; on it the velocity is sideways and gravity points to the center."}

How fast is "fast enough"? In [the circular-motion lesson](lesson:circular-motion) we got a rough answer by pretending $g$ was a constant $9.81\,\text{m/s}^2$ and setting it equal to $v^2/R$ at the surface. Now we can do it properly, at any radius. To stay on a circle of radius $r$ the satellite has to accelerate toward the center at the [[centripetal-acceleration]]

$$a_c = \frac{v^2}{r}$$

and gravity is the only force there is to supply it.

Before we solve, let's guess what should happen. The pull weakens with distance, so a satellite farther out has less force bending its path, and it can only stay on its circle if it's going more slowly. The speed should fall as $r$ grows.

:::think
Set the gravitational acceleration, $\mu/r^2$, equal to the centripetal acceleration and solve for the speed. What's become of the satellite's mass?

---

Gravity supplies $\mu/r^2$ and the circle needs $v^2/r$. Set them equal and multiply both sides by $r$:

$$\frac{\mu}{r^2} = \frac{v^2}{r} \qquad\Longrightarrow\qquad v^2 = \frac{\mu}{r}$$

The satellite's mass dropped out before we even started, back when we divided the force by $m$ to get $g$. So a bolt that drifts away from a space station follows the same orbit, at the same speed, as the station.
:::

:::key[Circular orbit speed]
$$v_\text{circ} = \sqrt{\frac{\mu}{r}}$$

At each radius there is exactly one speed that gives a circular orbit, the [[circular-orbit-speed]], and it does not depend on the mass of the orbiting body.
:::

So the speed does fall as the radius grows, as we guessed, though only as the inverse square root: go four times as far out and you need half the speed. **Higher orbits are slower.** The units work, since m³/s² divided by m leaves m²/s², whose square root is a speed. And at the Earth's surface,

$$v_\text{circ} = \sqrt{\frac{3.986\times10^{14}}{6.371\times10^6}} = 7{,}910\,\text{m/s}$$

which is the same 7.9 km/s we got last time from $\sqrt{gR}$. It had to be, because $\mu/R^2$ is the surface gravity, so $\mu/R$ is just $gR$. That's the first row of the table.

| Orbit | $r$ (km) | $v_\text{circ}$ (km/s) | Period |
|---|:--:|:--:|:--:|
| At the surface (no air, no mountains) | 6,371 | 7.91 | 84 min |
| ISS, 400 km up | 6,771 | 7.67 | 92 min |
| Geostationary | 42,164 | 3.07 | 23 h 56 min |
| The Moon | 384,400 | 1.02 | ≈ 27 days |

The period in the last column is the time to go around once, the circumference divided by the speed. Put in $v_\text{circ} = \sqrt{\mu/r}$ and gather the powers of $r$ under one root:

$$T = \frac{2\pi r}{v_\text{circ}} = \frac{2\pi r}{\sqrt{\mu/r}} = 2\pi\sqrt{\frac{r^3}{\mu}}$$

Square both sides and you get $T^2 = 4\pi^2 r^3/\mu$, so $T^2 \propto r^3$. That's Kepler's third law, for circular orbits; the general version comes in [the vis-viva lesson](lesson:vis-viva). Geostationary orbit is the radius at which $T$ is exactly one rotation of the Earth, the $86{,}164\,\text{s}$ of the last lesson.

:::warning[A slower orbit is not a cheaper one]
A higher orbit has a lower speed, and yet it costs *more* to get there. Speed is only part of the energy you have to supply. The rest goes into climbing out of the gravitational field, and that's the next section.
:::

```problem
id: circular-speed
level: 1
quick: true
cases:
  - {body: Earth, mu: 3.986e14, R: 6371}
  - {body: the Moon, mu: 4.903e12, R: 1737}
  - {body: Mars, mu: 4.283e13, R: 3390}
params:
  h: {range: [150, 1500], step: 50}
derived:
  r: R + h
  rm: r * 1000
  v: sqrt(mu / rm)
  vkm: v / 1000
prompts:
  - |
    How fast must a satellite travel to stay in a circular orbit ${{h}}\,\text{km}$ above {{body}}? ($\mu = {{mu:e3}}\,\text{m}^3/\text{s}^2$, radius ${{R}}\,\text{km}$.)
  - |
    Find the circular orbit speed at an altitude of ${{h}}\,\text{km}$ above {{body}}, whose radius is ${{R}}\,\text{km}$ and whose $\mu$ is ${{mu:e3}}\,\text{m}^3/\text{s}^2$.
answer: vkm
unit: km/s
hints:
  - The radius of the orbit is the radius of the body plus the altitude. Put it in meters.
solution: |
  The orbit's radius is measured from the center, so it's the body's radius plus the altitude, $r = {{R}} + {{h}} = {{r}}\,\text{km} = {{rm:e3}}\,\text{m}$. With $r$ in meters and $\mu$ in m³/s², the speed comes out in m/s:

  $$v_\text{circ} = \sqrt{\frac{\mu}{r}} = \sqrt{\frac{ {{mu:e3}} }{ {{rm:e3}} }} = {{v:4}}\,\text{m/s} = {{vkm:3}}\,\text{km/s}$$
```

```problem
id: orbit-period
level: 2
cases:
  - {body: Earth, mu: 3.986e14, R: 6371}
  - {body: the Moon, mu: 4.903e12, R: 1737}
  - {body: Mars, mu: 4.283e13, R: 3390}
params:
  h: {range: [200, 3000], step: 100}
derived:
  r: R + h
  rm: r * 1000
  v: sqrt(mu / rm)
  T: 2 * pi * rm / v
  Tmin: T / 60
prompt: |
  How many minutes does one revolution of a circular orbit take at an altitude of ${{h}}\,\text{km}$ above {{body}}? ($\mu = {{mu:e3}}\,\text{m}^3/\text{s}^2$, radius ${{R}}\,\text{km}$.)
answer: Tmin
unit: min
hints:
  - Find the circular speed first, then divide the circumference of the orbit by it.
solution: |
  First the speed. The orbit's radius is $r = {{R}} + {{h}} = {{r}}\,\text{km} = {{rm:e3}}\,\text{m}$, so

  $$v_\text{circ} = \sqrt{\frac{\mu}{r}} = {{v:5}}\,\text{m/s}$$

  One revolution covers the circumference $2\pi r$ at that speed, so the time it takes is the distance over the speed:

  $$T = \frac{2\pi r}{v_\text{circ}} = \frac{2\pi \times {{rm:e3}}}{ {{v:5}} } \approx {{T:4}}\,\text{s} = {{Tmin:3}}\,\text{min}$$

  You can get the same thing in one step from $T = 2\pi\sqrt{r^3/\mu}$.
```

## The gravity well

Near the ground, lifting a mass $m$ through a height $h$ stores $mgh$ of [[potential-energy]]. But that formula assumes $g$ stays the same all the way up, and we've just seen that it doesn't: by the height of the space station it has already dropped 11%. For spaceflight we need the exact version. Fortunately we know the force at every radius, so we can get it the honest way, by adding up the work.

Carry a mass $m$ outward from radius $r_1$ to radius $r_2$. At each radius on the way we have to push against a gravitational force $\mu m/r^2$, and over a short step $dr$ that push does work $(\mu m/r^2)\,dr$. Adding up the steps is an integral, and the antiderivative of $1/r^2$ is $-1/r$:

$$W = \int_{r_1}^{r_2} \frac{\mu m}{r^2}\,dr = \mu m\left[-\frac{1}{r}\right]_{r_1}^{r_2} = \mu m\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$$

Now look at what happens when we carry the mass farther and farther, letting $r_2$ grow. The $1/r_2$ shrinks toward zero, and the work doesn't grow without limit. It approaches $\mu m/r_1$, a finite amount, and that's the whole energy it takes to carry the mass from $r_1$ out to any distance you like. That's surprising the first time you see it. Gravity reaches out forever, and yet a finite amount of work gets you away from it, because the force falls off fast enough that the far-off part of the trip costs almost nothing.

Gravity is a [[conservative-force]], so this work is stored as potential energy, and only differences in potential energy mean anything physically. That leaves us free to choose where it's zero. On the ground we'd pick the floor. Here one choice makes the result as simple as it can be: we let the energy be zero when the two bodies are infinitely far apart. Then a mass at radius $r$ sits $\mu m/r$ below zero, because that's exactly the work it would take to lift it out to infinity.

:::key[Gravitational potential energy]
$$U(r) = -\frac{\mu m}{r}$$

It is zero at infinity, negative everywhere else, and more negative the closer the mass is to the planet.
:::

:::think
A negative energy can look strange. What does the minus sign mean? And does the formula agree with $mgh$ for a short climb $h$ up from the surface?

---

The sign comes only from where we put the zero. With $U = 0$ at infinity, an object anywhere nearer has *less* energy than a free object far away, and $|U|$ is the energy it would take to carry it all the way out. That's where the phrase "gravity well" comes from: the [[gravitational-potential-energy]] says how far down the well the object sits.

For the climb, the change in $U$ from $R$ to $R + h$ is $\mu m$ times the difference of the two reciprocals. Put that difference over a common denominator, then pull out a factor of $R^2$ to make $\mu/R^2$ appear, since that's the surface gravity $g$:

$$\Delta U = \mu m\left(\frac{1}{R} - \frac{1}{R+h}\right) = \mu m\,\frac{h}{R(R+h)} = \frac{\mu m}{R^2}\cdot\frac{h}{1 + h/R} = \frac{mgh}{1 + h/R}$$

When $h$ is much smaller than $R$ the denominator is close to 1 and we're back to $mgh$. At 400 km, though, $h/R$ is already 0.06, so the old formula is off by 6%.
:::

## Energy per kilogram

The mass cancels out of every orbit problem, so let's stop carrying it and work per kilogram. In [the energy lesson](lesson:work-energy) we found that when only conservative forces act, the kinetic and potential energy add up to a constant,

$$\tfrac12 m v^2 + U = \text{constant}$$

Put in $U = -\mu m/r$ and divide through by $m$, and the total energy per kilogram is

$$\varepsilon = \frac{v^2}{2} - \frac{\mu}{r}$$

and as long as gravity is the only force acting (engines off, no air), $\varepsilon$ stays constant. This is just [[energy-conservation]], written with the correct potential. It's measured in joules per kilogram, and for orbits megajoules per kilogram is the convenient size. In the Orbits part it gets a name of its own, the [[specific-orbital-energy]].

Let's put numbers on it. At the Earth's surface the potential term is $-\mu/R = -(3.986\times10^{14})/(6.371\times10^{6}) = -6.26\times10^{7}\,\text{J/kg}$, or $-62.6\,\text{MJ/kg}$, and that's the depth of the well. A 400 km orbit is at $r = 6.771\times10^6\,\text{m}$, where the potential term is $-58.9\,\text{MJ/kg}$, and moving at 7.67 km/s gives a kinetic term of $+29.4\,\text{MJ/kg}$. (On a circular orbit the kinetic term is always exactly half the size of the potential term, because $v^2 = \mu/r$ there.)

| | Potential, $-\mu/r$ (MJ/kg) | Kinetic, $v^2/2$ (MJ/kg) | Total $\varepsilon$ (MJ/kg) |
|---|:--:|:--:|:--:|
| At rest on the ground | $-62.6$ | $0$ | $-62.6$ |
| In a 400 km orbit | $-58.9$ | $+29.4$ | $-29.4$ |

Getting from the first row to the second takes $62.6 - 29.4 \approx 33\,\text{MJ/kg}$, the figure from [the energy lesson](lesson:work-energy), and now we can see how it splits: 3.7 to gain the height and 29.4 to gain the speed. Nearly nine tenths of the cost of reaching orbit is horizontal speed, and the climb is the small part.

::widget{name="gravity-well-energy"}

The figure draws the well. Pick a starting altitude and a speed, and it shows how far up the side of the well that kinetic energy carries a body coasting straight up, next to the circular and escape speeds at that height. Set the speed to the escape speed and the coast never ends.

:::example[How high does a sounding rocket coast?]
A sounding rocket is a research rocket that carries instruments straight up and lets them fall back. This one's motor burns out 100 km up, with the rocket climbing vertically at 3.0 km/s. There is almost no air above that height. How high does it go?

---

First a rough guess. With $g$ near $10\,\text{m/s}^2$, the familiar constant-gravity answer $v_0^2/2g$ gives a climb of a few hundred kilometers. Gravity weakens with height, though, so the rocket is pulled back less hard than that formula assumes, and the true climb should be somewhat larger.

With the motor off and no air, nothing but gravity acts, so $\varepsilon$ is the same at every point of the coast. Let's work it out at burnout, where we know both the speed and the radius. Measured from the center, $r_0 = 6{,}371 + 100 = 6{,}471\,\text{km}$, and

$$\varepsilon = \frac{v_0^2}{2} - \frac{\mu}{r_0} = \frac{(3{,}000)^2}{2} - \frac{3.986\times10^{14}}{6.471\times10^{6}} = (4.50 - 61.60)\times10^{6} = -5.710\times10^{7}\,\text{J/kg}$$

At the top of the climb the rocket stops for an instant, so its speed is zero and all of $\varepsilon$ is potential energy, $\varepsilon = -\mu/r_\text{max}$. Solve that for the radius:

$$r_\text{max} = \frac{\mu}{-\varepsilon} = \frac{3.986\times10^{14}}{5.710\times10^{7}} = 6.981\times10^{6}\,\text{m} = 6{,}981\,\text{km}$$

That's measured from the center, so take off the Earth's radius to get an altitude: $h_\text{max} = 6{,}981 - 6{,}371 = 610\,\text{km}$, which is a climb of 510 km above burnout.

How does it compare with the guess? The constant-gravity formula $v_0^2/2g$, using the $g = 9.52\,\text{m/s}^2$ that applies at 100 km, gives a climb of 473 km. The true answer is 8% higher, because gravity weakens on the way up, and that's the direction we expected and about the size.

I kept four significant figures all the way through, and a calculation like this needs them, because the answer is a small difference between two large radii.
:::

```problem
id: coast-altitude
level: 2
params:
  v0: {range: [2, 5], step: 0.25}
  h0: {range: [60, 150], step: 10}
derived:
  r0km: 6371 + h0
  r0: r0km * 1000
  v0m: v0 * 1000
  ke: v0m^2 / 2
  keMJ: ke / 1e6
  peMJ: 3.986e14 / r0 / 1e6
  eps: ke - 3.986e14 / r0
  negeps: -eps
  rmaxkm: 3.986e14 / negeps / 1000
  rmaxm: 3.986e14 / negeps
  hmax: rmaxkm - 6371
  climb: hmax - h0
  gloc: 3.986e14 / r0^2
  flat: ke / gloc / 1000
prompt: |
  A sounding rocket's motor burns out ${{h0}}\,\text{km}$ above the Earth while the rocket is climbing vertically at ${{v0}}\,\text{km/s}$. Ignoring the thin air above that height, what peak altitude does it reach? Use $\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$.
answer: hmax
unit: km
tolerance: 0.03
hints:
  - The energy per kilogram, $\varepsilon = v^2/2 - \mu/r$, is the same at burnout and at the top, where $v = 0$.
  - Keep at least four significant figures, because the altitude is a small difference between two large radii.
solution: |
  Once the motor is off, only gravity acts, so the energy per kilogram stays the same for the whole coast. Work it out at burnout, where $r_0 = 6{,}371 + {{h0}} = {{r0km}}\,\text{km}$:

  $$\varepsilon = \frac{v_0^2}{2} - \frac{\mu}{r_0} = \frac{({{v0m}})^2}{2} - \frac{3.986\times10^{14}}{ {{r0:e3}} } = ({{keMJ:.3f}} - {{peMJ:.3f}})\times10^{6} \approx {{eps:e4}}\,\text{J/kg}$$

  At the top the speed is zero, so the energy is all potential, $\varepsilon = -\mu/r_\text{max}$, and we can solve for the radius:

  $$r_\text{max} = \frac{\mu}{-\varepsilon} = \frac{3.986\times10^{14}}{ {{negeps:e4}} } \approx {{rmaxm:e3}}\,\text{m} = {{rmaxkm:4}}\,\text{km}$$

  That's from the center, so take off the Earth's radius: $h_\text{max} = {{rmaxkm:4}} - 6{,}371 = {{hmax:.0f}}\,\text{km}$.

  As a check, that's a climb of ${{climb:3}}\,\text{km}$ above burnout. The constant-$g$ estimate $v_0^2/2g$ gives only ${{flat:3}}\,\text{km}$, and the true climb is larger because gravity weakens on the way up.
```

## Escape velocity

How fast does something have to be moving to coast away from a planet and never come back?

Never coming back means getting all the way out to $r \to \infty$, with some speed left over when it gets there, or, in the marginal case, none at all. Look at what $\varepsilon$ is out there in that marginal case. The potential term $-\mu/r$ has gone to zero because $r$ is enormous, and the kinetic term is zero because there's no speed left. So $\varepsilon = 0$ at infinity. And $\varepsilon$ doesn't change during a coast, so it must have been zero all along, right back at the start.

:::think
Set $\varepsilon = 0$ at radius $r$ and solve for the speed. How does it compare with the circular orbit speed at the same radius?

---

With $\varepsilon = 0$, the kinetic energy per kilogram has to exactly fill the well. Move the potential term across and multiply by 2:

$$\frac{v^2}{2} - \frac{\mu}{r} = 0 \qquad\Longrightarrow\qquad v = \sqrt{\frac{2\mu}{r}}$$

A circular orbit at the same radius has $v^2 = \mu/r$, so escape needs twice the kinetic energy, and therefore $\sqrt2$ times the speed, 41% more. That holds at any radius, around any body. Put the other way around, a satellite in a circular orbit is already halfway to escape in energy: its kinetic energy is half the depth of the well at its radius.
:::

:::key[Escape velocity]
$$v_\text{esc} = \sqrt{\frac{2\mu}{r}} = \sqrt{2}\;v_\text{circ}$$

Below this speed $\varepsilon < 0$ and the object is bound: it either falls back or stays in orbit. At or above it $\varepsilon \ge 0$ and the object escapes.
:::

For the Earth, the two speeds at the two radii we keep using are these:

| Where | $v_\text{circ}$ (km/s) | $v_\text{esc}$ (km/s) |
|---|:--:|:--:|
| At the surface | 7.91 | 11.2 |
| In a 400 km orbit | 7.67 | 10.85 |

So the [[escape-velocity]] is 11.2 km/s from the ground and 10.85 km/s from a 400 km orbit, and a spacecraft in that orbit already has 7.67 of it. This is a number people get wrong in three ways.

First, it depends on where you are. $v_\text{esc}$ falls with height, as $1/\sqrt r$, so there's no single escape velocity of the Earth, only its value at a given radius.

Second, the direction doesn't matter. We got it from an energy balance, and energy doesn't care which way you're moving, so any direction will do, as long as the path doesn't run into the planet.

Third, it's about coasting. A rocket under thrust keeps adding energy for as long as the engine burns, so it never needs to reach 11.2 km/s near the ground. In principle it could leave at walking pace, climbing steadily the whole way. It would run out of propellant long before it got anywhere, for reasons we'll come to in [Δv budgets](lesson:delta-v-budgets).

What if an object leaves faster than escape speed? Then it arrives far away with something left, and energy conservation tells us how much. At radius $r$ the energy per kilogram is $v^2/2 - \mu/r$. Far away the potential term has vanished and only the kinetic term $v_\infty^2/2$ is left. The two are equal, so multiply both by 2:

$$v^2 - \frac{2\mu}{r} = v_\infty^2$$

and $2\mu/r$ is just $v_\text{esc}^2$, so

$$v_\infty^2 = v^2 - v_\text{esc}^2$$

The speeds don't subtract; their squares do, and that makes a big difference. A spacecraft that leaves a 400 km orbit at 11.24 km/s, only 0.39 km/s above the local escape speed, still has

$$v_\infty = \sqrt{11.24^2 - 10.85^2} = 2.9\,\text{km/s}$$

left when it's far from the Earth. That's roughly the departure speed a trip to Mars needs, and we'll use it again in [interplanetary transfers](lesson:interplanetary).

:::aside[Halfway to anywhere]
The science-fiction writer Robert Heinlein is credited with the remark that once you're in low Earth orbit you're halfway to anywhere in the solar system. In energy it's close to literally true: the 33 MJ/kg it takes to reach a 400 km orbit is 53% of the 62.6 MJ/kg it takes to leave the Earth altogether.
:::

:::recap
- Gravity is $F = \mu m/r^2$ with $r$ measured from the planet's **center**, and $g = \mu/r^2$. We use $\mu = GM$ rather than $G$ and $M$ separately.
- At the altitude of the ISS, $g$ is still 89% of its surface value. An orbit is free fall in which the body continually misses the planet.
- The circular orbit speed is $v_\text{circ} = \sqrt{\mu/r}$: 7.9 km/s at the Earth's surface and 7.67 km/s at 400 km. Higher orbits are slower.
- The potential energy is $U = -\mu m/r$. With the engines off, $\varepsilon = v^2/2 - \mu/r$ is conserved.
- The escape velocity is $v_\text{esc} = \sqrt{2\mu/r} = \sqrt2\,v_\text{circ}$, the speed at which $\varepsilon = 0$. Above it, $v_\infty^2 = v^2 - v_\text{esc}^2$.
:::

```problem
id: speed-far-away
type: expression
level: 2
vars: {v: [12000, 16000], mu: [3.5e14, 4.2e14], r: [6.6e6, 9e6]}
prompt: |
  A probe at distance `r` from the center of a planet with gravitational parameter `mu` is moving at speed `v`, faster than the local escape velocity, with its engine off. Write an expression for its speed once it's very far from the planet.
answer: sqrt(v^2 - 2*mu/r)
answerTex: \sqrt{v^2 - \frac{2\mu}{r}}
hints:
  - The energy per kilogram doesn't change, and far away the potential term is zero.
solution: |
  With the engine off, the energy per kilogram now is the same as the energy per kilogram far away, where $-\mu/r \to 0$ and only the kinetic term is left. Set them equal, multiply by 2 and take the square root:

  $$\frac{v^2}{2} - \frac{\mu}{r} = \frac{v_\infty^2}{2} \qquad\Longrightarrow\qquad v_\infty = \sqrt{v^2 - \frac{2\mu}{r}}$$

  The second term under the root is $v_\text{esc}^2$, so this is $v_\infty^2 = v^2 - v_\text{esc}^2$.
```

```problem
id: departure-burn
level: 3
params:
  h: {range: [200, 1000], step: 50}
  vinf: {range: [1, 5], step: 0.25}
derived:
  rkm: 6371 + h
  r: rkm * 1000
  vc: sqrt(3.986e14 / r) / 1000
  vesc: sqrt(2) * vc
  vneed: sqrt(vinf^2 + vesc^2)
  dv: vneed - vc
  dvesc: vesc - vc
  extra: dv - dvesc
prompt: |
  A spacecraft is in a circular orbit ${{h}}\,\text{km}$ above the Earth. Its mission needs it to be traveling at ${{vinf}}\,\text{km/s}$ relative to the Earth once it's far away, and it will get there with one short burn along its direction of motion. How large must the $\Delta v$ of that burn be? ($\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$.)
answer: dv
unit: km/s
hints:
  - Work backward. What speed must it have at this radius, just after the burn, to be left with ${{vinf}}\,\text{km/s}$ at infinity?
  - It already has the circular speed, so the burn only has to supply the difference.
solution: |
  Start with what the spacecraft has now. At $r = 6{,}371 + {{h}} = {{rkm}}\,\text{km}$ the circular speed, and the escape speed that's $\sqrt2$ times it, are

  $$v_\text{circ} = \sqrt{\frac{\mu}{r}} = {{vc:4}}\,\text{km/s} \qquad v_\text{esc} = \sqrt{\frac{2\mu}{r}} = {{vesc:.3f}}\,\text{km/s}$$

  Now work out what it needs. A short burn changes the speed but not the radius, so just after the burn the spacecraft is still at $r$, and to be left with $v_\infty = {{vinf}}\,\text{km/s}$ far away its speed must satisfy $v^2 = v_\infty^2 + v_\text{esc}^2$:

  $$v = \sqrt{ {{vinf}}^2 + {{vesc:.3f}}^2 } \approx {{vneed:.3f}}\,\text{km/s}$$

  The burn only has to make up the difference between that and the speed it already has:

  $$\Delta v = v - v_\text{circ} = {{vneed:.3f}} - {{vc:4}} = {{dv:3}}\,\text{km/s}$$

  Look at how cheaply the extra speed at infinity came. Bare escape would have cost ${{dvesc:3}}\,\text{km/s}$, and the additional ${{vinf}}\,\text{km/s}$ at infinity cost only ${{extra:2}}\,\text{km/s}$ more. Energy goes as $v^2$, so a small addition to the speed deep in the well is worth a great deal far away. This is the Oberth effect, which has [a lesson of its own](lesson:oberth-plane-changes).
```

```problem
id: escape-is-not-a-barrier
type: self
level: 2
prompts:
  - |
    Someone argues: "Escape velocity is 11.2 km/s, so a rocket that never reaches 11.2 km/s can never leave the Earth." In three or four sentences, explain what is wrong with this argument.
  - |
    Apollo spacecraft left low Earth orbit for the Moon at about 10.8 km/s, below the familiar 11.2 km/s. In three or four sentences, explain why this is not a contradiction, and what escape velocity actually tells us.
rubric:
  - Escape velocity is a criterion for coasting, the speed at which kinetic plus potential energy per kilogram is zero at that radius
  - It depends on distance as $\sqrt{2\mu/r}$; 11.2 km/s is the value at the surface, and it is about 10.9 km/s in low orbit
  - Neither a rocket under thrust (which keeps adding energy) nor a trip to the Moon (which stays inside the Earth's gravity well) needs 11.2 km/s
  - (Bonus) Leaving slowly is allowed by the physics but wastes propellant working against gravity
solution: |
  Escape velocity isn't a barrier. It's the speed at which a *coasting* object has zero total energy, $\varepsilon = v^2/2 - \mu/r = 0$, and it depends on where the object is: $v_\text{esc} = \sqrt{2\mu/r}$ is 11.2 km/s at the surface, only about 10.9 km/s a few hundred kilometers up, and it keeps falling with distance.

  A rocket under power isn't coasting. Its engine adds energy for as long as it burns, so it can climb out at any speed and never needs 11.2 km/s near the ground. (Leaving slowly is a bad idea for a different reason: every second spent holding the vehicle up against gravity costs propellant, and that's the gravity loss of [the Δv budgets lesson](lesson:delta-v-budgets).)

  Apollo makes a second point. Its spacecraft left low Earth orbit for the Moon at about 10.8 km/s, slightly *below* the local escape speed, and that was right, because the Moon itself goes around the Earth well inside the Earth's gravity well. A trip to the Moon needs a long, thin orbit that's still bound to the Earth, not an escape.
```
