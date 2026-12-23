---
id: reentry
title: Reentry and Aerodynamic Heating
summary: How a returning vehicle gets rid of its orbital energy, how hard it's slowed and heated on the way down, and why the shape that survives is a blunt one.
minutes: 90
prereqs:
  - supersonic-shocks
  - work-energy
exercises:
  - aero-forces
  - atmosphere
  - work-energy
objectives:
  - Compute the energy a returning vehicle must dissipate
  - Derive the Allen–Eggers result for ballistic entry and use it to find the peak deceleration and its altitude
  - Explain why blunt bodies stay cooler and estimate the stagnation heat flux
  - Compare ballistic, lifting and high-drag belly-first entries
practice:
  - heaviest-on-tiles
  - who-takes-the-heat
  - time-for-a-parachute
  - steep-or-slippery
  - reentry-self
  - angle-window
  - lighter-capsule
terms:
  - atmospheric-entry
  - blunt-body
  - stagnation-point-heating
  - entry-corridor
  - peak-deceleration
  - lift-to-drag-ratio
  - heat-load
notes: "Orbital KE ≈ 29 MJ/kg (33 MJ/kg including the climb from the ground). Allen–Eggers derived fully: v = vE exp(−ρH/(2β sinγ)), a_max = vE² sinγ/(2eH), independent of β, at ρ = β sinγ/H and v = 0.61 vE. Sutton–Graves q = k√(ρ/rn) v³ with k ≈ 1.74e-4 SI quoted, not derived; heat flux peak at ρ = β sinγ/(3H); heat load k vE² √(π H β/(rn sinγ)). Widget ballistic-entry compares the numerical integration with Allen–Eggers. Starship numbers are illustrative assumptions."
---

A satellite in low orbit moves at $7.67\,\text{km/s}$, and at that speed each kilogram of it carries about $29\,\text{MJ}$ of kinetic energy. Coming home, which is called [[atmospheric-entry]], means getting rid of all of it.

To get a feel for how much that is, here it is next to two other things you can do to a kilogram of matter.

| | Energy per kilogram |
|---|:--:|
| Moving at orbital speed | about 29 MJ |
| Aluminum taken from room temperature through melting to vapor | about 14 MJ |
| TNT, detonated | 4.2 MJ |

So if the energy of the orbit ended up in the vehicle, there'd be enough to boil the whole thing away two or three times over. Capsules come back with their crews alive, so the energy must be going somewhere else. And the shape that gets through best is a blunt one, flown flat face first, which is about the last thing you'd draw if somebody asked you for something to go through air at Mach 25. We'll find out why.

## Thirty megajoules per kilogram

Let's get the number properly first. The kinetic energy of one kilogram is $\tfrac12 v^2$, and at $7{,}670\,\text{m/s}$ that's $\tfrac12 (7{,}670)^2 = 29.4\times10^6\,\text{J/kg}$, or $29.4\,\text{MJ/kg}$. That isn't quite all of it, because the vehicle is also $400\,\text{km}$ above the ground, and on the way down it gives up about $3.7\,\text{MJ/kg}$ of gravitational potential energy, which has to be got rid of as well. Call it $33\,\text{MJ/kg}$ in all. (The Earth's rotation and the exact orbit move this by up to ten percent.)

Where does it go? Almost all of it goes into the air. A vehicle moving at Mach 25 squeezes the air ahead of it through a strong shock, as we saw in [the lesson on shocks](lesson:supersonic-shocks), and the air behind that shock is as hot as the surface of the Sun, or hotter. The vehicle shoves this hot air aside and leaves it behind as a glowing wake, and most of the energy stays in the wake. What stays with the vehicle is a small fraction, a few percent or less for a well-designed shape, and that fraction is the heating the heat shield has to handle.

So the design problem is **to make the air take the energy and leave the vehicle with as little of it as possible.** Two choices decide how that goes. One is how much drag the vehicle has, which sets how high up it does its slowing. The other is its shape, which sets how much of the heat gets to the surface. We'll take them in that order.

```problem
id: entry-energy
level: 1
quick: true
params:
  v: {range: [7000, 8000], step: 100}
derived:
  ke: 0.5 * v^2 / 1e6
  tnt: ke / 4.2
prompts:
  - |
    A satellite in low orbit moves at ${{v}}\,\text{m/s}$. What kinetic energy per kilogram must be dissipated, in $\text{MJ/kg}$, to bring it to rest?
  - |
    How much kinetic energy per kilogram, in MJ/kg, does a vehicle returning at ${{v}}\,\text{m/s}$ have?
answer: ke
unit: MJ/kg
hint: The kinetic energy of one kilogram is $\tfrac12 v^2$.
solution: |
  Each kilogram carries $\tfrac12 v^2$. With $v$ in m/s that comes out in joules per kilogram, and dividing by $10^6$ turns it into megajoules:

  $$e = \tfrac12 v^2 = \tfrac12 \times {{v}}^2 = {{ke:3}}\times10^6\,\text{J/kg} = {{ke:3}}\,\text{MJ/kg}$$

  That's ${{tnt:2}}$ times what the same mass of TNT releases ($4.2\,\text{MJ/kg}$).
```

```problem
id: who-takes-the-heat
level: 2
cases:
  - {z: 300, v: 7730}
  - {z: 400, v: 7670}
  - {z: 500, v: 7610}
  - {z: 800, v: 7450}
params:
  M: {range: [2800, 6000], step: 200}
  mb: {range: [40, 150], step: 5}
  hb: {range: [22, 34], step: 2}
derived:
  ke: 0.5 * v^2 / 1e6
  r: R_earth / 1000 + z
  pe: mu_earth * (1 / 6.371e6 - 1 / (r * 1000)) / 1e6
  each: ke + pe
  total: M * each
  totG: total / 1000
  took: mb * hb
  pct: 100 * took / total
  pk: 100 * took / (M * ke)
prompt: |
  A capsule has just come home from a circular orbit ${{z}}\,\text{km}$ up, where it was moving at ${{v}}\,\text{m/s}$. It had a mass of ${{M}}\,\text{kg}$ when it left orbit. Its heat shield is made of a material that chars and blows away, and when the shield was weighed after the landing it was ${{mb}}\,\text{kg}$ lighter. Tests on the material say that each kilogram lost carries off ${{hb}}\,\text{MJ}$.

  The supplier claims that the shield had to deal with less than 2% of the energy the capsule brought down. What percentage was it? (Leave out the Earth's rotation.)
answer: pct
unit: "%"
tolerance: 0.03
hints:
  - The speed isn't the only energy the capsule had to lose.
solution: |
  Two energies are being compared, so get each of them. The shield's share is the easy one: ${{mb}}\,\text{kg}$ at ${{hb}}\,\text{MJ/kg}$ is ${{took}}\,\text{MJ}$.

  What the capsule brought down has two parts. Each kilogram had $\tfrac12 \times {{v}}^2 \approx {{ke:4}}\times10^6\,\text{J}$ of kinetic energy. It was also ${{z}}\,\text{km}$ up, and coming down from there releases (from [gravitation](lesson:gravitation))

  $$\mu\left(\frac1R - \frac1r\right) = 3.986\times10^{14}\left(\frac{1}{6.371\times10^6} - \frac{1}{ {{r}}\times10^3 }\right) \approx {{pe:3}}\times10^6\,\text{J/kg}$$

  That's ${{each:4}}\,\text{MJ/kg}$ altogether, and for ${{M}}\,\text{kg}$ about ${{totG:4}}\,\text{GJ}$, which is ${{total:int}}\,\text{MJ}$. So the shield took

  $$\frac{ {{took}} }{ {{total:int}} } \approx {{pct:3}}\,\%$$

  Compare that with the claim. Leave out the height and you'd get ${{pk:3}}\,\%$, which overstates it. Either way the air took nearly everything. This count leaves out what the shield radiated away as it glowed and what soaked into the structure, so I'd ask the supplier which of those the claim includes.
```

## Ballistic entry and the Allen–Eggers result

Start with the simplest way to come home: a body with no lift and nothing to steer with, which falls into the atmosphere and is slowed by drag alone. That's called a *ballistic* entry. Say the body arrives at the top of the atmosphere at speed $v_E$, on a path that slants down at an angle $\gamma$ below the horizontal. What we'd like to know is its speed at every altitude on the way down.

We need two things from earlier lessons. The first is that the air thins out exponentially with height, $\rho = \rho_0 e^{-h/H}$, where $\rho_0$ is the density at the ground and $H$ is the [[scale-height|scale height]], about 7 km ([the atmosphere lesson](lesson:atmosphere)). The second is the drag force, $\tfrac12\rho v^2 C_D A$. Divide it by the body's mass $m$ and you have the rate at which drag slows the body down:

$$\dot v = -\frac{\rho v^2}{2\beta}, \qquad \beta = \frac{m}{C_D A}$$

Here $\beta$ is the [[ballistic-coefficient]] from [the aero-forces lesson](lesson:aero-forces), in kg/m². It's the body's mass per square meter of effective frontal area. A high $\beta$ means a heavy, compact body that goes through the air easily, and a low one means something light and broad that the air stops quickly.

I've left gravity out of that equation, and I should say why I'm allowed to. Entry at orbital speed is so fast that, over the part of the flight that matters, gravity is a small correction to drag (we're about to find decelerations of many $g$), and the path hardly bends. H. Julian Allen and Alfred Eggers, working in the 1950s, took that at face value. They ignored gravity and treated the path as a straight line at a constant angle $\gamma$. Once we have a result we'll come back and ask how much that costs.

On a straight slanted path the body loses height at the rate $\dot h = -v\sin\gamma$. So now we have two rates, one for $v$ and one for $h$, and both are rates in time, which we don't care about. We want speed against altitude. Divide one equation by the other and the time drops out:

$$\frac{dv}{dh} = \frac{\dot v}{\dot h} = \frac{-\rho v^2/(2\beta)}{-v\sin\gamma} = \frac{\rho\,v}{2\beta\sin\gamma}$$

The sign is what it should be. The slope is positive, so $v$ is smaller where $h$ is smaller, and the body is slower the lower it gets.

This equation is separable, like the ones in [first-order ODEs](lesson:first-order-odes): everything about $v$ can go on one side and everything about $h$ on the other. Divide by $v$, multiply by $dh$, and write the density out as $\rho_0 e^{-h/H}$:

$$\frac{dv}{v} = \frac{\rho_0\,e^{-h/H}}{2\beta\sin\gamma}\,dh$$

Now integrate from the top of the atmosphere, where there's no air and $v = v_E$, down to wherever the body is now.

:::think
Do that, and find the speed. When the integral on the right comes out, look for the density at the body's own height in it. Neither $\rho_0$ nor $h$ is needed in the answer.

```formula
lhs: v
answer: vE * exp(-rho * H / (2 * beta * sin(gam)))
vars: [vE, rho, H, beta, gam]
symbols: {vE: v_E, rho: \rho, beta: \beta, gam: \gamma}
catch:
  - answer: vE * exp(rho * H / (2 * beta * sin(gam)))
    say: This one gets faster as the air gets denser. Check the sign of the integral of exp(−h/H).
  - answer: vE * exp(-rho * H / (beta * sin(gam)))
    say: Nearly. The drag law had a one-half in it.
  - answer: vE - rho * H / (2 * beta * sin(gam))
    say: That's how much the logarithm of the speed goes down by, not the speed itself.
```

---

The left side gives $\ln v - \ln v_E = \ln(v/v_E)$. On the right, the integral of $e^{-h/H}$ with respect to $h$ is $-H e^{-h/H}$, which is zero at the top where $h$ is very large, so all that's left is its value at the body's own height, $-H\rho_0 e^{-h/H}$. And that's just $-H\rho$, with $\rho$ the density where the body is. So

$$\ln\frac{v}{v_E} = -\frac{\rho H}{2\beta\sin\gamma}$$

Take the exponential of both sides and you have the speed itself:

$$v = v_E\exp\!\left(-\frac{\rho H}{2\beta\sin\gamma}\right)$$
:::

Let's read it. The speed stays close to $v_E$ as long as the exponent is small, and it collapses once $\rho H/(\beta\sin\gamma)$ gets to be about 1. Both halves of that ratio mean something. The product $\rho H$ is the mass of air in the column above each square meter at that height. And $\beta\sin\gamma$ is the vehicle's mass per unit of drag area, scaled by the slant of the path, because on a shallow path the vehicle has to push through more air to get down to a given height. So the vehicle begins to slow when it has run into a mass of air comparable to its own. Before that point very little happens, and after it the speed falls away within a couple of scale heights.

```problem
id: time-for-a-parachute
level: 3
params:
  beta: {range: [50, 220], step: 10}
  gam: {range: [11, 14], step: 1}
  vE: {range: [5400, 6000], step: 100}
  v: {range: [400, 500], step: 25}
  need: {range: [5, 9], step: 1}
  CA: {choice: [14, 16, 20, 25]}
derived:
  sg: sind(gam)
  L: ln(vE / v)
  rho: 2 * beta * sg * L / 11000
  h: 11 * ln(0.015 / rho)
  rhon: 0.015 * exp(-need / 11)
  bmax: rhon * 11000 / (2 * sg * L)
  m: bmax * CA
  far: abs(h)
require: far > 0.6
prompt: |
  A parachute tears if it's opened too fast, and it's no use if it's opened too low. So whoever designs an entry has to know how high the vehicle will be when it has slowed to the speed the parachute can take. We'll use the Allen–Eggers model for that, on Mars, where it decides how much you can land.
steps:
  - ask: |
      A ballistic body enters at $v_E$ on a path at an angle $\gamma$ below the horizontal. At what air density has it slowed to a speed $v$?
    lhs: \rho
    answer: 2 * beta * sin(gam) * ln(vE / v) / H
    vars: {beta: [50, 500], gam: [0.05, 0.4], vE: [5000, 8000], v: [300, 1000], H: [6000, 12000]}
    symbols: {beta: \beta, gam: \gamma, vE: v_E}
    catch:
      - {answer: 2 * beta * sin(gam) * ln(v / vE) / H, say: "That's a negative density. Which of the two speeds is the larger?"}
      - {answer: beta * sin(gam) * ln(vE / v) / H, say: "You've lost a factor of 2 on the way. Write the exponent out again."}
    hints:
      - Start from $v = v_E\,e^{-\rho H/(2\beta\sin\gamma)}$ and undo the exponential.
    solution: |
      The speed and the density are tied together by $v = v_E\,e^{-\rho H/(2\beta\sin\gamma)}$. Take the logarithm of both sides and solve for the density:

      $$\ln\frac{v_E}{v} = \frac{\rho H}{2\beta\sin\gamma} \qquad\Longrightarrow\qquad \rho = \frac{2\beta\sin\gamma}{H}\,\ln\frac{v_E}{v}$$
  - ask: |
      A capsule with $\beta = {{beta}}\,\text{kg/m}^2$ arrives at Mars at ${{vE}}\,\text{m/s}$, ${{gam}}^\circ$ below the horizontal. Its parachute can be opened at ${{v}}\,\text{m/s}$. The air at the surface of Mars has a density of about $0.015\,\text{kg/m}^3$, and the scale height is $11\,\text{km}$. How high is the capsule when it can open the parachute? If the model says it hits the ground first, your answer will come out negative.
    answer: h
    unit: km
    abs: 0.2
    hints:
      - Find the density first, then the altitude where the Martian air has that density.
    solution: |
      The density comes from the formula, with $H$ in meters:

      $$\rho = \frac{2 \times {{beta}} \times \sin {{gam}}^\circ}{11{,}000} \times \ln\frac{ {{vE}} }{ {{v}} } \approx {{rho:4}}\,\text{kg/m}^3$$

      Then turn $\rho = \rho_0\,e^{-h/H}$ around to find where the air is that dense:

      $$h = 11 \times \ln\frac{0.015}{ {{rho:4}} } \approx {{h:3}}\,\text{km}$$

      On the Earth, where the air is some eighty times denser, any of these capsules would be down to that speed more than 20 km up. On Mars the ground is in the way, and a negative answer means there isn't enough air above it to stop the capsule.
  - ask: |
      The parachute and the landing engines need ${{need}}\,\text{km}$ of height to do their part. The heat shield, which is as large as the launcher can carry, has $C_D A = {{CA}}\,\text{m}^2$. The entry speed, the angle and the parachute stay the same. What's the heaviest capsule that can land?
    answer: m
    unit: kg
    tolerance: 0.03
    hints:
      - Now the height is given. Which quantity in the formula is the unknown?
      - The mass is in $\beta = m/(C_D A)$.
    solution: |
      Run it backward. At ${{need}}\,\text{km}$ the air has a density of $0.015\,e^{-{{need}}/11} \approx {{rhon:4}}\,\text{kg/m}^3$, and the capsule has to be down to ${{v}}\,\text{m/s}$ by then. Solve the formula for $\beta$:

      $$\beta = \frac{\rho H}{2\sin\gamma\,\ln(v_E/v)} = \frac{ {{rhon:4}} \times 11{,}000 }{2 \times \sin {{gam}}^\circ \times \ln({{vE}}/{{v}})} \approx {{bmax:4}}\,\text{kg/m}^2$$

      and the mass is $\beta\,C_D A \approx {{bmax:4}} \times {{CA}} \approx {{m:3}}\,\text{kg}$.

      That's for the whole capsule, heat shield and parachute included, so what's left for the lander is a good deal less. It's the reason Mars landers were so small for so long. The model leaves out gravity, which is no longer negligible at a few hundred meters per second, so take this as a first estimate. A real design would fly with some lift to stay high for longer.
```

## The peak deceleration

How rough is the ride? The deceleration is $a = \rho v^2/(2\beta)$, and there are two things pulling against each other in it. It needs air, and there's more of that the lower the vehicle gets. It also needs speed, and the air is taking the speed away. High up the vehicle has all its speed and no air to speak of, low down it has plenty of air and no speed left, so the worst of it has to come somewhere in between. We met the same shape on the way up, with the dynamic pressure in [the Max-Q lesson](lesson:max-q).

To find the peak we need $a$ in terms of one variable, and the Allen–Eggers result lets us use the density. Squaring $v$ doubles its exponent, so $v^2 = v_E^2\exp(-\rho H/(\beta\sin\gamma))$. The combination $\beta\sin\gamma/H$ is going to keep turning up, so I'll give it a name, $\rho_c = \beta\sin\gamma/H$. It's the density at which the vehicle has met a column of air comparable to its own mass. With it, $v^2 = v_E^2 e^{-\rho/\rho_c}$, and

$$a(\rho) = \frac{v_E^2}{2\beta}\;\rho\,e^{-\rho/\rho_c}$$

which is a rising factor $\rho$ times a falling exponential.

:::think
Before you do any algebra, make a guess: which gets the rougher ride, a heavy compact vehicle (large $\beta$) or a light broad one? Then find the density at which $a(\rho)$ is largest, and how big it is there. Write $\rho_c$ back out at the end.

```formula
lhs: a_{\max}
answer: vE^2 * sin(gam) / (2 * exp(1) * H)
vars: [vE, gam, H, beta]
symbols: {vE: v_E, gam: \gamma, beta: \beta}
catch:
  - answer: vE^2 * sin(gam) / (2 * H)
    say: That has the right density in it, but the vehicle still going at its entry speed. What has the exponential come down to by then?
  - answer: vE^2 * sin(gam) / (exp(1) * H)
    say: Look at the one-half in the drag law. It should still be there.
```

---

Differentiate the product $\rho\,e^{-\rho/\rho_c}$ with respect to $\rho$:

$$\frac{d}{d\rho}\left(\rho\,e^{-\rho/\rho_c}\right) = e^{-\rho/\rho_c}\left(1 - \frac{\rho}{\rho_c}\right)$$

The exponential is never zero, so the derivative vanishes where the bracket does, at $\rho = \rho_c$. The peak is at the density $\rho^* = \beta\sin\gamma/H$, and the product there is $\rho_c\,e^{-1}$. Put that back into $a$:

$$a_{\max} = \frac{v_E^2}{2\beta}\cdot\frac{\beta\sin\gamma}{H}\cdot e^{-1} = \frac{v_E^2\sin\gamma}{2\,e\,H}$$

Look at what happened to $\beta$. It canceled. The peak deceleration doesn't depend on the vehicle at all, so neither of them gets the rougher ride. What $\beta$ does decide is where the peak comes: a heavier body (larger $\beta$) reaches it at a higher density, which means lower in the atmosphere.
:::

I wouldn't have guessed that, and here's how to see it without the algebra. A heavier vehicle needs denser air to slow it, and it finds that air lower down. When it gets there, it feels the same deceleration the lighter one felt higher up.

Two more things come out of the same formula. At the peak, the exponent in $v = v_E\exp(-\rho H/(2\beta\sin\gamma))$ is $-\rho_c H/(2\beta\sin\gamma) = -\tfrac12$, so the speed has fallen to $v_E e^{-1/2} = 0.61\,v_E$, whatever the vehicle. And the units check: $v_E^2/H$ is $(\text{m/s})^2/\text{m} = \text{m/s}^2$.

::figure[Every ballistic entry has this shape once height is measured from the altitude of the peak, in scale heights. The speed is still 61% of the entry speed at the peak, and nearly all of the slowing happens within a few scale heights of it.]{src="figures/reentry-allen-eggers.svg" alt="Speed as a fraction of entry speed and deceleration as a fraction of its peak, against height in scale heights from the peak. The speed curve stays near 1 high up, passes 0.61 at the peak and falls to almost nothing two scale heights below. The deceleration curve is a hump about four scale heights tall."}

:::key[Allen–Eggers ballistic entry]
$$
\begin{aligned}
a_{\max} &= \frac{v_E^2\sin\gamma}{2eH} \\[8pt]
v_{\text{at peak}} &= \frac{v_E}{\sqrt e} = 0.61\,v_E \\[8pt]
\rho^* &= \frac{\beta\sin\gamma}{H}
\end{aligned}
$$

The [[peak-deceleration]] depends only on the entry speed and angle, and not on the mass, size or shape of the vehicle. A heavier body reaches its peak lower down.
:::

So a heavy capsule and a light one entering at the same angle feel the *same* peak deceleration, and what differs is where they feel it. To get the altitude, turn $\rho = \rho_0 e^{-h/H}$ around into $h = H\ln(\rho_0/\rho)$ and put in $\rho^*$:

$$h^* = H\ln\frac{\rho_0 H}{\beta\sin\gamma}$$

The $\beta$ sits inside a logarithm, so it takes a big change to move the peak much. Multiplying $\beta$ by 30 lowers it by $H\ln 30 \approx 24\,\text{km}$. That still matters a good deal for the heating, as we'll see, because lower means denser air and denser air means more heating.

```problem
id: allen-eggers-expression
type: expression
level: 2
vars: {vE: [7000, 11000], gam: [0.05, 0.3], H: [6500, 7500]}
symbols: {vE: v_E, gam: \gamma}
lhs: a_{\max}
prompt: |
  Write the Allen–Eggers peak deceleration in terms of the entry speed $v_E$, the entry angle $\gamma$ and the scale height $H$.
answer: vE^2 * sin(gam) / (2 * exp(1) * H)
catch:
  - {answer: vE^2 * sin(gam) / (2 * H), say: "By the time of the peak the vehicle has slowed down. A factor for that is missing."}
answerTex: \frac{v_E^2\sin\gamma}{2eH}
hint: It's the largest value that $a(\rho) = \dfrac{\rho v^2}{2\beta}$ takes over the whole entry, and the ballistic coefficient isn't in it.
solution: |
  The deceleration $a(\rho) = \rho v^2/(2\beta)$ is largest at the density $\rho^* = \beta\sin\gamma/H$, where $v^2 = v_E^2/e$. Put those in and $\beta$ cancels:

  $$a_{\max} = \frac{v_E^2\sin\gamma}{2eH}$$

  The units are $\text{m}^2\text{s}^{-2}/\text{m} = \text{m/s}^2$.
```

## A capsule at six degrees

:::example[A capsule entering at 6 degrees]
A ballistic capsule enters from low orbit at $v_E = 7{,}800\,\text{m/s}$ and $\gamma = 6^\circ$, with $\beta = 400\,\text{kg/m}^2$. Use $H = 7\,\text{km}$ and $\rho_0 = 1.225\,\text{kg/m}^3$. Find the peak deceleration and its altitude.

---

The peak deceleration needs only the speed, the angle and the scale height, with $H$ in meters:

$$
\begin{aligned}
a_{\max} &= \frac{7{,}800^2 \times \sin 6^\circ}{2e \times 7{,}000} = \frac{6.08\times10^7 \times 0.1045}{3.81\times10^4} \\[8pt]
&= 167\,\text{m/s}^2 = 17\,g_0
\end{aligned}
$$

To find where that happens we need the density at the peak first, and this is where $\beta$ comes in: $\rho^* = \beta\sin\gamma/H = 400 \times 0.1045/7{,}000 = 5.97\times10^{-3}\,\text{kg/m}^3$. Then the exponential atmosphere, turned around, gives the altitude with that density:

$$h^* = H\ln(\rho_0/\rho^*) = 7 \times \ln(205) = 37\,\text{km}$$

By then the capsule is down to $7.8/\sqrt e = 4.7\,\text{km/s}$, which is about Mach 15.

So the hardest slowing happens 37 km up, in air two hundred times thinner than the air at the ground. And 17 g is more than a crew can tolerate comfortably. Crewed capsules are flown at shallower angles, or with lift, to bring the peak down to 3 to 8 g. The interactive figure further on lets you try other angles and other vehicles.
:::

How far can we trust the model? I made three approximations to get it: a straight path at a constant $\gamma$, no gravity, and a single scale height for the whole atmosphere. For steeper entries, above about 5 degrees, the result agrees with a numerical integration of the full equations to within 10 or 20%.

The shallow entries typical of a return from low orbit, at 1 to 3 degrees, are another matter. There the slowing takes long enough for gravity to bend the path downward as the vehicle loses speed, so it meets the dense air more steeply than it came in, and the true peak is higher than the formula gives. In the calculations behind the interactive figure the true peak is about one and a half times the formula's at 2 degrees, and about three times it at 1 degree. What does survive is the scaling: the peak deceleration hardly depends on $\beta$.

```problem
id: peak-g
level: 2
quick: true
params:
  vE: {range: [7000, 11000], step: 500}
  gam: {range: [3, 12], step: 1}
  Hkm: {choice: [6.5, 7, 7.5]}
derived:
  Hm: Hkm * 1000
  a: vE^2 * sind(gam) / (2 * exp(1) * Hkm * 1000)
  ag: a / g0
prompt: |
  A ballistic body enters the atmosphere at ${{vE}}\,\text{m/s}$ on a path ${{gam}}^\circ$ below the horizontal. Use the Allen–Eggers result with $H = {{Hkm}}\,\text{km}$ to estimate its peak deceleration, in multiples of $g_0$.
answer: ag
unit: g
hints:
  - The peak is $a_{\max} = v_E^2\sin\gamma/(2eH)$. Notice that you weren't told the body's mass or shape, and you don't need them.
solution: |
  The peak deceleration depends only on the entry speed, the angle and the scale height. Put $H$ in meters, ${{Hm}}\,\text{m}$, and then divide the result by $g_0 = 9.80665\,\text{m/s}^2$ to get it in $g$:

  $$a_{\max} = \frac{ {{vE}}^2\,\sin {{gam}}^\circ }{2e \times {{Hm}}} = {{a:4}}\,\text{m/s}^2 = {{ag:3}}\,g_0$$
```

```problem
id: peak-altitude
level: 2
params:
  beta: {log: [50, 5000], sig: 2}
  gam: {range: [3, 10], step: 1}
  Hkm: {choice: [7, 7.5]}
derived:
  Hm: Hkm * 1000
  rhoStar: beta * sind(gam) / (Hkm * 1000)
  h: Hkm * ln(1.225 / rhoStar)
prompt: |
  A ballistic capsule with $\beta = {{beta}}\,\text{kg/m}^2$ enters at ${{gam}}^\circ$ below the horizontal. Using $\rho_0 = 1.225\,\text{kg/m}^3$ and $H = {{Hkm}}\,\text{km}$, at what altitude does the peak deceleration occur?
answer: h
unit: km
hints:
  - The peak comes where the density is $\rho^* = \beta\sin\gamma/H$.
  - Turn $\rho = \rho_0 e^{-h/H}$ around to get the altitude that has that density.
solution: |
  First find the density at which the deceleration peaks, with $H$ in meters:

  $$\rho^* = \frac{\beta\sin\gamma}{H} = \frac{ {{beta}} \times \sin {{gam}}^\circ }{ {{Hm}} } = {{rhoStar:4}}\,\text{kg/m}^3$$

  Then ask how high up the air has that density. Solving $\rho = \rho_0 e^{-h/H}$ for $h$ gives

  $$h^* = H\ln\frac{\rho_0}{\rho^*} = {{Hkm}} \times \ln\frac{1.225}{ {{rhoStar:4}} } = {{h:3}}\,\text{km}$$

  A heavier body does its slowing lower down, in denser air, although the peak deceleration is the same.
```

```problem
id: steep-or-slippery
level: 3
cases:
  - {dg: 1.5, kb: 1, why: "So the capsule had the ballistic coefficient it was built with, and the angle was wrong. I'd look at the deorbit burn, which is what sets the angle."}
  - {dg: 2, kb: 1, why: "So the capsule had the ballistic coefficient it was built with, and the angle was wrong. I'd look at the deorbit burn, which is what sets the angle."}
  - {dg: 0, kb: 1.6, why: "So the angle was right, and the capsule had much less drag than it should have had. I'd look for a reason it wasn't flying with its flat face forward."}
  - {dg: 0, kb: 2.2, why: "So the angle was right, and the capsule had much less drag than it should have had. I'd look for a reason it wasn't flying with its flat face forward."}
  - {dg: 1.5, kb: 1.6, why: "So both groups are right. The capsule came in too steep, and it also had less drag than it should have had. Two faults at once usually have one cause, and I'd look at the attitude control first."}
params:
  g1: {range: [5, 7], step: 0.5}
  b1: {range: [300, 500], step: 20}
derived:
  ap: round(7800^2 * sind(g1) / (2 * exp(1) * 7000 * g0), 1)
  hp: round(7 * ln(1.225 * 7000 / (b1 * sind(g1))), 1)
  g2: g1 + dg
  b2: b1 * kb
  ar: round(7800^2 * sind(g2) / (2 * exp(1) * 7000 * g0), 1)
  hr: round(7 * ln(1.225 * 7000 / (b2 * sind(g2))), 1)
  sg: 2 * exp(1) * 7000 * ar * g0 / 7800^2
  gf: asind(sg)
  rs: 1.225 * exp(-hr / 7)
  bf: rs * 7000 / sg
prompt: |
  An uncrewed test capsule did its slowing lower down than it was supposed to. It had no lift and entered at $7{,}800\,\text{m/s}$, as planned. The recorder survived.

  | | Planned | Recorded |
  |:--|:--:|:--:|
  | Entry angle | ${{g1:.1f}}^\circ$ | not measured |
  | Ballistic coefficient | ${{b1}}\,\text{kg/m}^2$ | not measured |
  | Peak deceleration | ${{ap:.1f}}\,g_0$ | ${{ar:.1f}}\,g_0$ |
  | Altitude of the peak | ${{hp:.1f}}\,\text{km}$ | ${{hr:.1f}}\,\text{km}$ |

  One group says it came in too steep. Another says it flew tilted over and never presented its broad face to the air, so it had much less drag than it was designed for. What ballistic coefficient did it really fly with? The plan was made with $\rho_0 = 1.225\,\text{kg/m}^3$ and $H = 7\,\text{km}$, and you can use the same model.
answer: bf
unit: kg/m²
tolerance: 0.04
hints:
  - Two things may be wrong and you have two readings. Is there one of them that depends on only one of the suspects?
  - The size of the peak gives the angle, whatever the drag was. Then its altitude gives the ballistic coefficient.
solution: |
  Either fault makes the peak come lower, so the altitude can't settle it by itself. The size of the peak can. It depends on the angle and not on the ballistic coefficient, so it tells us how steep the entry was:

  $$\sin\gamma = \frac{2eH\,a_{\max}}{v_E^2} = \frac{2e \times 7{,}000 \times {{ar:.1f}} \times 9.80665}{7{,}800^2} \approx {{sg:4}} \qquad\Longrightarrow\qquad \gamma \approx {{gf:3}}^\circ$$

  against a planned ${{g1:.1f}}^\circ$. Now the altitude can be used. The peak came where the density was $\rho^* = 1.225\,e^{-{{hr:.1f}}/7} \approx {{rs:4}}\,\text{kg/m}^3$, and $\rho^* = \beta\sin\gamma/H$, so

  $$\beta = \frac{\rho^* H}{\sin\gamma} = \frac{ {{rs:4}} \times 7{,}000 }{ {{sg:4}} } \approx {{bf:3}}\,\text{kg/m}^2$$

  where the plan had ${{b1}}$. {{why}}
```

```problem
id: corridor-angle
level: 3
params:
  glim: {range: [4, 10], step: 1}
  vE: {choice: [7800, 11000]}
  Hkm: {choice: [7, 7.5]}
derived:
  Hm: Hkm * 1000
  s: 2 * exp(1) * Hkm * 1000 * glim * g0 / vE^2
  gam: asind(s)
prompt: |
  A crew can tolerate at most ${{glim}}\,g_0$ during a ballistic entry at ${{vE}}\,\text{m/s}$. Use the Allen–Eggers result with $H = {{Hkm}}\,\text{km}$ to find the steepest entry angle, in degrees below the horizontal, that keeps the peak deceleration within that limit.
answer: gam
unit: degrees
hints:
  - Set $a_{\max} = v_E^2\sin\gamma/(2eH)$ equal to the limit and solve for $\sin\gamma$.
solution: |
  The peak deceleration is $a_{\max} = v_E^2\sin\gamma/(2eH)$, and the steepest angle allowed is the one that puts it exactly at the limit, $a_{\text{lim}} = {{glim}} \times 9.80665\,\text{m/s}^2$. Solve for $\sin\gamma$, with $H$ in meters:

  $$\sin\gamma = \frac{2eH\,a_{\text{lim}}}{v_E^2} = \frac{2e \times {{Hm}} \times {{glim}} \times 9.80665}{ {{vE}}^2 } = {{s:4}}$$

  so $\gamma = {{gam:3}}^\circ$. The angles that are allowed are small, a degree or a few degrees, which is why entry guidance has to be precise. (Don't lean on the number, though. The formula leaves out gravity and the curve of the Earth, and at angles this shallow both matter. From low orbit the full equations give a peak well above the formula's, as we saw. At lunar-return speed a ballistic path this shallow isn't captured at all, and it skips back out.)
```

## Heating at the stagnation point

Now for the heat. On a blunt body the hottest place is the **stagnation point**, the spot in the middle of the face where the oncoming flow is brought to rest against the surface. The air that gets there has passed through a normal shock and then been slowed almost to a stop, so nearly all of its kinetic energy has become heat.

Before any formula, what should the heating depend on? Each kilogram of air that the vehicle stops was carrying $\tfrac12v^2$ of kinetic energy, and the vehicle sweeps up air at $\rho v$ kilograms per second for every square meter of its face. So energy arrives at the face at a rate of order $\tfrac12\rho v^3$ per square meter. Only a small fraction of that reaches the wall. It has to be carried there by conduction, across a thin layer of gas next to the surface, and how thin that layer is decides the fraction.

The [[stagnation-point-heating]] rate per unit area has a form that engineers have confirmed by testing and in flight:

$$\dot q = k\sqrt{\frac{\rho}{r_n}}\;v^3$$

This is the Sutton–Graves correlation for air. Here $r_n$ is the radius of curvature of the nose at the stagnation point, and $k \approx 1.74\times10^{-4}$ in SI units (it gives watts per square meter, with $\rho$ in kg/m³, $r_n$ in meters and $v$ in m/s). I'm quoting it, not deriving it. It's an engineering fit, good to some tens of percent, and it covers only the convective heating of the surface by the hot boundary layer. At lunar-return speeds, above about 10 km/s, the hot gas also radiates onto the surface, and that adds a large further share which doesn't follow this law.

Let's read it one factor at a time. The $v^3$ is the one we guessed, and it's fierce: halve the speed and the heating drops eightfold. The density comes in as $\sqrt\rho$, where our estimate of the arriving energy had $\rho$, so the heating does grow as the air gets denser, but more slowly than the energy coming at the face. And the heating falls as the square root of the nose radius. That last factor is the only place the vehicle's shape appears, and it's the reason entry vehicles are blunt.

:::derivation[Where the factors in the heating law come from]
The full result comes out of the theory of the boundary layer at a stagnation point, which this book doesn't develop. But a scaling argument will show us where each factor comes from, though not the constant.

Near the stagnation point the gas behind the shock is hot, at a temperature that corresponds to an enthalpy of about $\tfrac12v^2$ per kilogram, and the wall is cold by comparison. Heat crosses a layer of thickness $\delta$ by conduction, so the flux is of order $\kappa\,\Delta T/\delta$, where $\kappa$ is the conductivity of the gas. Now, the conductivity of a gas is its viscosity $\mu$ times its specific heat, up to a number of order 1, and specific heat times $\Delta T$ is the enthalpy difference, about $v^2$. So $\kappa\,\Delta T \sim \mu\,v^2$.

That leaves $\delta$. Why is the layer thin? Because the gas doesn't stay long. It flows away from the stagnation point along the face, covering a distance comparable to the nose radius $r_n$ at a speed comparable to $v$, so it lingers for a time of order $r_n/v$. In that time viscosity spreads its influence over a distance $\delta \sim \sqrt{(\mu/\rho)\,(r_n/v)}$. A blunter nose gives the gas longer to linger, and that makes a thicker layer and less heating.

Put the two together:

$$\dot q \sim \frac{\mu v^2}{\delta} \sim v^2\sqrt{\frac{\rho\,\mu\,v}{r_n}} = \sqrt{\frac{\rho}{r_n}}\;\sqrt{\mu}\;v^{5/2}$$

The $\sqrt{\rho/r_n}$ of the correlation is there already. We're half a power of the speed short, and we have no constant. Both come from the properties of air at these temperatures: the viscosity of the gas behind the shock rises as the gas gets hotter, and the faster the vehicle goes, the hotter that gas is. Sutton and Graves fitted the combined effect for air, which is why their law is a correlation and why it holds only for the gas it was fitted to.
:::

## Why blunt bodies stay cooler

The factor $1/\sqrt{r_n}$ says that a rounder, broader nose is heated less. If you came to this from airplanes that sounds the wrong way around, so here is the picture behind it.

:::intuition[Why a blunt body stays cooler]
A sharp nose turns the flow through a small angle, and the shock lies close to the surface. The hot layer is thin, the temperature gradient at the wall is steep, and heat flows in quickly. A blunt face pushes a strong, curved bow shock well out ahead of the body. Much of the energy goes into the shock layer and gets left behind in the wake, and the hot gas the wall does meet is farther away and moving slowly. In the formula all of this is the factor $1/\sqrt{r_n}$. Going from a rounded tip of radius 5 cm to a heat shield of radius 5 m cuts the stagnation heating by a factor of 10. A [[blunt-body]] also has high drag, so it slows down higher, in thinner air.
:::

:::example[Heating of a capsule]
At 70 km the air density is $8.3\times10^{-5}\,\text{kg/m}^3$. A capsule whose heat shield has a nose radius of 4.7 m flies there at $7{,}500\,\text{m/s}$. Estimate the stagnation heat flux, and the temperature at which a radiating surface with emissivity 0.85 settles.

---

The heat flux is the Sutton–Graves law with the numbers in, all in SI units:

$$
\begin{aligned}
\dot q &= 1.74\times10^{-4}\sqrt{\frac{8.3\times10^{-5}}{4.7}}\;(7{,}500)^3 \\[8pt]
&= 1.74\times10^{-4} \times 4.2\times10^{-3} \times 4.22\times10^{11} \\[8pt]
&= 3.1\times10^5\,\text{W/m}^2
\end{aligned}
$$

That's $31\,\text{W/cm}^2$, the unit heat-shield people usually quote. Compare it with the energy arriving at the face, $\tfrac12\rho v^3 = \tfrac12 \times 8.3\times10^{-5} \times 4.22\times10^{11} \approx 1.8\times10^7\,\text{W/m}^2$. Less than 2% of it gets to the wall, even at the hottest point, which fits the "few percent or less" from the start of the lesson.

Now the temperature. Suppose the wall gets rid of the heat by glowing, and re-radiates all it receives. A surface at temperature $T$ radiates $\varepsilon\sigma T^4$ per square meter, with $\sigma = 5.67\times10^{-8}\,\text{W/(m}^2\text{K}^4)$, so the wall warms up until $\dot q = \varepsilon\sigma T^4$, and

$$
\begin{aligned}
T &= \left(\frac{3.1\times10^5}{0.85 \times 5.67\times10^{-8}}\right)^{1/4} \\[8pt]
&= (6.4\times10^{12})^{1/4} \approx 1{,}600\,\text{K}
\end{aligned}
$$

That's hot, but there are materials that will take it. Now try a sharp tip, $r_n = 5\,\text{cm}$, under the same conditions. The flux is $\sqrt{4.7/0.05} = 9.7$ times larger, about $300\,\text{W/cm}^2$, and the temperature at which the wall can radiate that away rises to about $2{,}800\,\text{K}$, which is above the melting point of most structural materials. So the heat shield is made a broad dish.
:::

```problem
id: heat-flux
level: 2
params:
  alt: {choice: [60, 65, 70, 75, 80]}
  v: {range: [5000, 7500], step: 250}
  rn: {choice: [0.3, 0.5, 1, 2, 4.7]}
derived:
  rho: 1.225 * exp(-alt / 7.2)
  q: 1.74e-4 * sqrt(rho / rn) * v^3 / 1e4
  qSI: q * 1e4
prompt: |
  A vehicle with a nose radius of ${{rn}}\,\text{m}$ flies at ${{v}}\,\text{m/s}$ where the air density is ${{rho:4}}\,\text{kg/m}^3$. Using $\dot q = 1.74\times10^{-4}\sqrt{\rho/r_n}\,v^3$ (SI), what is the stagnation-point heat flux, in $\text{W/cm}^2$?
answer: q
unit: W/cm²
hints:
  - The formula gives W/m². Divide by $10^4$ to get W/cm².
solution: |
  Everything is already in SI units, so the numbers go straight in. The formula gives watts per square meter, and dividing by $10^4$ turns that into watts per square centimeter:

  $$\dot q = 1.74\times10^{-4}\sqrt{\frac{ {{rho:4}} }{ {{rn}} }}\;{{v}}^3 = {{qSI:3}}\,\text{W/m}^2 = {{q:3}}\,\text{W/cm}^2$$

  Halving the nose radius would raise this by a factor of $\sqrt 2$, and doubling the speed would raise it by a factor of 8.
```

```problem
id: wall-temp
level: 2
params:
  q: {range: [20, 200], step: 10}
  eps: {choice: [0.8, 0.85, 0.9]}
derived:
  T: (q * 1e4 / (eps * 5.67e-8))^0.25
prompt: |
  A surface receives a heat flux of ${{q}}\,\text{W/cm}^2$ and re-radiates all of it to space. Its emissivity is ${{eps}}$. What temperature does the surface reach?
answer: T
unit: K
hints:
  - The surface warms up until it radiates as much as it receives, $\dot q = \varepsilon\sigma T^4$, with $\sigma = 5.67\times10^{-8}\,\text{W/(m}^2\text{K}^4)$.
solution: |
  The radiation law wants watts per square meter, so convert first: ${{q}}\,\text{W/cm}^2 = {{q}}\times10^4\,\text{W/m}^2$. Then solve $\dot q = \varepsilon\sigma T^4$ for the temperature:

  $$T = \left(\frac{\dot q}{\varepsilon\sigma}\right)^{1/4} = \left(\frac{ {{q}}\times10^4 }{ {{eps}} \times 5.67\times10^{-8} }\right)^{1/4} = {{T:4}}\,\text{K}$$

  Radiation holds the temperature down very effectively, because the temperature rises only as the fourth root of the flux. But the temperature it settles at still decides which material has to be used.
```

## Heating along the entry

We now know the speed at every density, from Allen and Eggers, and the heating at any speed and density, from Sutton and Graves. Put the first into the second and we can follow the heat flux all the way down. Here are both again, with $\rho_c = \beta\sin\gamma/H$ as before:

$$v = v_E\,e^{-\rho/(2\rho_c)}, \qquad \dot q = k\sqrt{\frac{\rho}{r_n}}\;v^3$$

Cubing $v$ triples its exponent, so

$$\dot q = \frac{k\,v_E^3}{\sqrt{r_n}}\;\sqrt{\rho}\;e^{-3\rho/(2\rho_c)}$$

It's the same contest as in the deceleration, a factor that rises with density against an exponential that falls, but the balance has shifted. The deceleration was $\rho\,e^{-\rho/\rho_c}$. Here the rising factor is only $\sqrt\rho$, which climbs more gently, and the exponential falls half again as fast, because the speed now enters cubed where before it was squared.

:::think
Does the heating peak before the deceleration does, or after it? Say which you expect, and then find the density where $\sqrt{\rho}\;e^{-3\rho/(2\rho_c)}$ is largest.

```formula
lhs: \rho
answer: rhoc / 3
vars: [rhoc]
symbols: {rhoc: \rho_c}
catch:
  - answer: rhoc
    say: That's where the deceleration peaks. Both factors are different now.
  - answer: 2 * rhoc / 3
    say: Look at the derivative of the square root again. It brings down a one-half.
  - answer: 3 * rhoc
    say: Upside down, I think. The exponential falls faster than it did for the deceleration, so which way should the peak move?
```

---

Both changes favor the falling exponential, so the peak should come sooner, at a lower density, and that means higher up. To find it, differentiate:

$$\frac{d}{d\rho}\left(\sqrt{\rho}\;e^{-3\rho/(2\rho_c)}\right) = e^{-3\rho/(2\rho_c)}\left(\frac{1}{2\sqrt\rho} - \frac{3\sqrt\rho}{2\rho_c}\right)$$

The bracket is zero when $1/(2\sqrt\rho) = 3\sqrt\rho/(2\rho_c)$. Divide both sides by $\sqrt\rho$ and it reads $1/(2\rho) = 3/(2\rho_c)$, so the flux is largest at

$$\rho = \frac{\rho_c}{3} = \frac{\beta\sin\gamma}{3H}$$

one third of the density at which the deceleration peaks.
:::

A density three times lower is found $H\ln 3 \approx 8\,\text{km}$ higher. So the heating peaks about 8 km *above* the deceleration, and the vehicle is still moving fast when it gets there: the exponent in $v$ is only $-\tfrac16$, and the speed is $e^{-1/6} \approx 85\%$ of the entry speed. On the way down the crew gets the worst of the heat first and the worst of the $g$ a little later.

For the peak value, put $\rho = \rho_c/3$ back in. The square root becomes $\sqrt{\rho_c/3}$ and the exponential becomes $e^{-1/2} = 1/\sqrt e$, so

$$\dot q_{\max} = k\,v_E^3\sqrt{\frac{\beta\sin\gamma}{3\,e\,H\,r_n}}$$

This time $\beta$ doesn't cancel. The peak heating grows as the square root of the ballistic coefficient. So a heavier body gains nothing in peak deceleration, and it pays for its weight in heating. The figure puts the two peaks on one straight entry path.

::figure[A ballistic entry on its straight path, with the speed drawn as arrows. Heating, which goes as the cube of the speed, peaks first, while the vehicle still has 85% of its entry speed. Deceleration peaks about 8 km lower, at 61%.]{src="figures/reentry-straight-path.svg" alt="A ballistic entry drawn as a straight path descending through the atmosphere at a constant angle. Arrows along the path show the speed: the full entry speed high up, about 0.85 of it where the heating peaks, about 0.61 of it where the deceleration peaks, and little left lower down. The heating peak lies above the deceleration peak by H ln 3, about 8 km."}

```problem
id: heaviest-on-tiles
level: 2
params:
  T: {range: [1700, 1900], step: 50}
  gam: {range: [4, 7], step: 1}
  rn: {range: [2.5, 4.5], step: 0.5}
  D: {range: [2.5, 4], step: 0.5}
derived:
  q: sig(0.85 * 5.67e-8 * T^4, 4)
  qq: q / 1e5
  A: pi * D^2 / 4
  fac: q / (1.74e-4 * 7800^3)
  beta: fac^2 * 3 * exp(1) * 7000 * rn / sind(gam)
  m: beta * 1.3 * A
prompt: |
  This one is half done, and you finish it.

  A small uncrewed capsule will come back from low orbit without lift, at $7{,}800\,\text{m/s}$ and ${{gam}}^\circ$ below the horizontal. Its round heat shield is ${{D}}\,\text{m}$ across, with a nose radius of ${{rn}}\,\text{m}$ and $C_D = 1.3$ based on its frontal area. The owners want to fly it again and again, so the shield is to be covered with tiles that survive ${{T}}\,\text{K}$ and have an emissivity of 0.85. How heavy may the capsule be?

  **First,** a tile at ${{T}}\,\text{K}$ radiates $\varepsilon\sigma T^4 = 0.85 \times 5.67\times10^{-8} \times {{T}}^4 \approx {{qq:4}}\times10^5\,\text{W/m}^2$. If it gets rid of its heat only by glowing, that's the most it can be given.

  **Second,** in a ballistic entry the worst heating is

  $$\dot q_{\max} = k\,v_E^3\sqrt{\frac{\beta\sin\gamma}{3\,e\,H\,r_n}}$$

  with $k = 1.74\times10^{-4}$ in SI units and $H = 7\,\text{km}$. Everything in it is settled except one quantity.

  **Third,** find the value of that quantity that brings the worst heating exactly to the tiles' limit, and turn it into a mass.
answer: m
unit: kg
tolerance: 0.04
hints:
  - It's $\beta$ that isn't settled. Divide by $k\,v_E^3$ first, then square both sides.
  - The ballistic coefficient is $\beta = m/(C_D A)$, and $A$ is the frontal area.
solution: |
  The quantity that isn't settled is $\beta$. Divide both sides by $k\,v_E^3$ to leave the root alone:

  $$\sqrt{\frac{\beta\sin\gamma}{3eHr_n}} = \frac{ {{qq:4}}\times10^5 }{1.74\times10^{-4} \times 7{,}800^3} \approx {{fac:4}}$$

  Square it and solve for $\beta$:

  $$\beta = {{fac:4}}^2 \times \frac{3e \times 7{,}000 \times {{rn}} }{\sin {{gam}}^\circ} \approx {{beta:4}}\,\text{kg/m}^2$$

  The frontal area is $\pi \times {{D}}^2/4 \approx {{A:4}}\,\text{m}^2$, so the mass is $m = \beta\,C_D A \approx {{beta:4}} \times 1.3 \times {{A:4}} \approx {{m:3}}\,\text{kg}$.

  For comparison, a crew capsule comes in at 300 to 400 kg/m² or more, which is well above this ${{beta:3}}$. That's one reason they use shields that char away and don't try to save them. Notice how strongly the answer depends on the tile, too. The mass goes as the square of the flux, and so as the eighth power of the temperature.
```

## The heat load and the corridor

The peak flux tells you how hot the surface gets. It doesn't tell you how thick the heat shield has to be. What sizes the insulation, or the layer of ablator that's allowed to char away, is the total heat taken in per unit area over the whole entry, the [[heat-load]] $Q = \int\dot q\,dt$.

:::derivation[The heat load of a ballistic entry]
We have $\dot q$ as a function of density and not of time, so let's change the variable of integration from $t$ to $\rho$. On the straight path $dh = -v\sin\gamma\,dt$. And differentiating $\rho = \rho_0 e^{-h/H}$ gives $d\rho = -(\rho/H)\,dh$. Eliminate $dh$ between the two and we get $dt = H\,d\rho/(\rho\,v\sin\gamma)$. Put that and $\dot q = k\sqrt{\rho/r_n}\,v^3$ into the integral. One power of $v$ cancels, and $\sqrt\rho/\rho$ leaves $\rho^{-1/2}$:

$$Q = \int\dot q\,dt = \frac{k\,H}{\sqrt{r_n}\,\sin\gamma}\int \rho^{-1/2}\,v^2\,d\rho, \qquad v^2 = v_E^2\,e^{-\rho H/(\beta\sin\gamma)}$$

The integral runs from zero density at the top of the atmosphere to, in effect, infinity, since the exponential has killed the integrand long before the ground. To tidy it up, let $u = \rho H/(\beta\sin\gamma)$ be the exponent. Then $\rho^{-1/2}\,d\rho = \sqrt{\beta\sin\gamma/H}\;u^{-1/2}\,du$, and the integral becomes

$$v_E^2\sqrt{\frac{\beta\sin\gamma}{H}}\int_0^\infty u^{-1/2}e^{-u}\,du = v_E^2\sqrt{\frac{\pi\beta\sin\gamma}{H}}$$

I've used a standard result for the last step: that integral is the gamma function $\Gamma(\tfrac12)$, and its value is $\sqrt\pi$. Multiply by the factor in front and collect the square roots:

$$Q = k\,v_E^2\sqrt{\frac{\pi\,H\,\beta}{r_n\sin\gamma}}$$
:::

The heat load grows as $\sqrt\beta$ and as $1/\sqrt{r_n\sin\gamma}$. Look at where $\sin\gamma$ is. It's underneath, so a steeper entry deposits *less* total heat, because it's over sooner. But we've seen that the steeper entry has the higher peak heating rate and the higher peak deceleration, and both of those go up with $\sin\gamma$.

So the entry angle is a trade with something bad at each end. Come in too steep and the deceleration and the peak flux are too much. Come in too shallow and the heat soaks in for too long, and if the path is shallower still the atmosphere doesn't capture the vehicle at all. The band of entry angles in between, steep enough for the atmosphere to capture the vehicle and shallow enough to stay within the limits on deceleration and heating, is the [[entry-corridor]].

The figure below integrates the full equations, with gravity and a curved path, and draws the Allen–Eggers result beside them. Try a shallow entry and a steep one, and a low $\beta$ and a high one.

::widget{name="ballistic-entry"}

```problem
id: angle-window
level: 3
params:
  glim: {range: [16, 28], step: 1}
  Q: {range: [80, 130], step: 5}
  beta: {range: [160, 240], step: 10}
  rn: {choice: [0.4, 0.5, 0.6]}
derived:
  smax: 2 * exp(1) * 7000 * glim * g0 / 7800^2
  gmax: asind(smax)
  kv: 1.74e-4 * 7800^2
  smin: pi * 7000 * beta / rn * (kv / (Q * 1e6))^2
  gmin: asind(smin)
  w: gmax - gmin
  far: abs(w)
require: [smin > 0.06, smin < 0.22, far > 0.6]
prompt: |
  A small capsule brings back crystals that were grown in orbit. It has no lift, a ballistic coefficient of ${{beta}}\,\text{kg/m}^2$ and a nose radius of ${{rn}}\,\text{m}$, and it meets the atmosphere at $7{,}800\,\text{m/s}$.

  The people who grew the crystals say they'll crack above ${{glim}}\,g_0$. The people who made the heat shield say that at its hottest point it can soak up ${{Q}}\,\text{MJ}$ per square meter over the whole entry, and no more.

  How wide is the band of entry angles you can offer to whoever plans the deorbit burn? Give the steepest angle you can allow less the shallowest, in degrees, and let it come out negative if no angle suits both. Use the ballistic model, with $H = 7\,\text{km}$ and $k = 1.74\times10^{-4}$ in SI units.
answer: w
unit: degrees
abs: 0.15
hints:
  - One of the two limits rules out steep entries and the other rules out shallow ones. Which is which?
  - "The total heat is $Q = k\\,v_E^2\\sqrt{\\pi H\\beta/(r_n\\sin\\gamma)}$. It's derived in the box about the heat load."
solution: |
  A steep entry is violent and short, and a shallow one is gentle and long. So the crystals set the steepest angle and the heat shield sets the shallowest.

  The crystals first. The peak deceleration is $v_E^2\sin\gamma/(2eH)$, and it reaches the limit when

  $$\sin\gamma = \frac{2e \times 7{,}000 \times {{glim}} \times 9.80665}{7{,}800^2} \approx {{smax:4}} \qquad\Longrightarrow\qquad \gamma \approx {{gmax:3}}^\circ$$

  For the shield it's the [[heat-load]] that counts, $Q = k\,v_E^2\sqrt{\pi H\beta/(r_n\sin\gamma)}$. Square it and solve for the angle at which it reaches the limit:

  $$\sin\gamma = \frac{\pi H\beta}{r_n}\left(\frac{k\,v_E^2}{Q}\right)^2 = \frac{\pi \times 7{,}000 \times {{beta}} }{ {{rn}} }\left(\frac{1.74\times10^{-4} \times 7{,}800^2}{ {{Q}}\times10^6 }\right)^2 \approx {{smin:4}} \qquad\Longrightarrow\qquad \gamma \approx {{gmin:3}}^\circ$$

  So the entry must be no steeper than ${{gmax:3}}^\circ$ and no shallower than ${{gmin:3}}^\circ$, and the band is ${{gmax:3}} - {{gmin:3}} \approx {{w:.2f}}$ degrees wide.

  If that's negative the capsule can't fly as it is, and no amount of care with the burn will save it. Something has to give: a lighter capsule, a blunter nose, a thicker shield, or a little lift. Even a positive band has to be wider than the errors of the deorbit burn and of this model, which is good to 10 or 20% at these angles, so I wouldn't be happy with much less than a degree.
```

## Blunt, lifting and belly-first

Everything so far has assumed a ballistic body, and the numbers were severe. A capsule returning from low orbit at a degree or two gets 8 to 9 g in the ballistic case, which is about what a Soyuz capsule gets on a ballistic descent. There are two ways to do better.

The first is to add lift. A capsule whose center of gravity is set a little off its axis flies at a slight angle of attack, and that gives it some lift. The ratio of the lift to the drag is the [[lift-to-drag-ratio]], $L/D$.

| Vehicle | $L/D$ at entry | Peak deceleration |
|---|:--:|:--:|
| Apollo capsule, returning from the Moon | about 0.3 | 5.6 to 7.2 g as flown |
| Space Shuttle | of order 1 | about 1.5 g |

An $L/D$ of 0.3 doesn't sound like much, but the Apollo capsules could steer with it in the vertical plane, by rolling to point the lift vector up or down, and that was enough to hold the deceleration to those few $g$. The Shuttle was a glider at hypersonic speed. It could fly a long path and reach landing sites well off to the side of its track, with a cross-range of more than a thousand kilometers.

Lift also widens the entry corridor, which is drawn in the figure. A ballistic body is committed from the moment of entry: too steep and it exceeds the deceleration limit, too shallow and it skips back out.

::figure[The entry corridor. A path that is too shallow isn't slowed enough in the thin upper air and leaves again, and one that is too steep meets dense air at full speed. Only the narrow band between them brings the vehicle down within its limits.]{src="figures/reentry-corridor.svg" alt="Entry paths arriving from orbit at different angles. The shallowest dips into the top of the atmosphere, is not slowed enough and skips back out to space. The steepest plunges into dense air and suffers too much deceleration and heating. Between them lies a narrow band of acceptable entry angles, the entry corridor, whose paths descend gradually to the ground."}

A lifting body isn't committed. It can point its lift up or down to correct its path as it goes, and it flies a longer, higher and gentler trajectory. The price is a longer time in the hot gas, and so a larger total heat load, even though the peak flux is lower. How such an entry is actually flown is the subject of a later lesson on [entry guidance](lesson:entry-guidance).

The second way is to make the area very large. The ballistic coefficient is $\beta = m/(C_D A)$, so spreading the same mass over a larger area lowers $\beta$. The vehicle then slows higher up, in thinner air, where the heating rate is lower. In the Allen–Eggers results, which were

$$\dot q_{\max} = k\,v_E^3\sqrt{\frac{\beta\sin\gamma}{3\,e\,H\,r_n}}, \qquad a_{\max} = \frac{v_E^2\sin\gamma}{2eH}$$

lowering $\beta$ brings the peak heat flux down as $\sqrt\beta$ and leaves the peak deceleration where it was, only at a greater altitude.

```problem
id: lighter-capsule
type: self
level: 2
prompt: |
  A capsule for bringing sick or injured astronauts home from low orbit comes in on a ballistic path at about 1.5° and peaks at $8.5\,g_0$. The doctors want no more than about $4\,g_0$.

  A colleague proposes a fix: "Keep the same heat shield and take half the mass out of the capsule. That's half the momentum to get rid of, so the air only has to push half as hard, and the ride is half as rough."

  Write your reply. Say what halving the mass would really change, with numbers, and then say what you'd do to get to $4\,g_0$.
rubric:
  - "The peak deceleration doesn't depend on the ballistic coefficient, so it stays at about 8.5 g"
  - "What does change: the peak comes about 5 km higher ($H \\ln 2$), and the peak heating falls by a factor of $\\sqrt2$, about 30%"
  - Recommends lift, for example an offset center of gravity giving an $L/D$ of about 0.3, so that the capsule can stay in thin air for longer
  - (Bonus) Says why a still shallower ballistic entry won't do it, because the path is bent down by gravity in any case, the heat load grows, and too shallow a path skips back out
solution: |
  Halving the mass won't bring the 8.5 down. The peak deceleration of a ballistic entry is $v_E^2\sin\gamma/(2eH)$, and the mass isn't in it. (At an angle this shallow the formula gives too low a number, but the full calculation agrees that the vehicle hardly matters.) The first half of the argument is right. A lighter capsule, with half the $\beta$, is slowed higher up, where the air is thinner, and the air does push on it only half as hard. But it's pushing on half the mass, so the deceleration is the same as before.

  What we would get is a peak about $7 \times \ln 2 \approx 5\,\text{km}$ higher, and about 30% less peak heating, because $\dot q_{\max}$ goes as $\sqrt\beta$. That's worth having, but it isn't what the doctors asked for.

  To get to $4\,g_0$ I'd give the capsule some lift. Set its center of gravity a little to one side so that it flies at a small angle of attack, with a lift-to-drag ratio of about 0.3, and let it roll to point the lift where it's needed. Then it can hold itself up in the thin air and lose its speed over a longer time. Apollo came back from the Moon, at 11 km/s, with that much lift, and stayed near 6 or 7 $g_0$. From low orbit there's far less energy to lose, so 4 is a reasonable thing to aim for. The price is a longer time in the hot gas, so the total heat goes up and the shield has to be thick enough for it.

  I wouldn't try to do it with a shallower ballistic path. We're at 1.5° already, gravity bends the path down as soon as the capsule slows, and much shallower than this it may not be captured at the first pass.
```

## Belly-first entry

The upper stage of Starship is the extreme example. It returns **belly-first**, flying at a large angle of attack (of order 60 degrees or more; the details are still evolving) with its broad side to the flow, and it turns upright just before landing. Some round numbers show why. They're illustrative, for a mass of 150 t.

| | Nose-first | Belly-first |
|---|:--:|:--:|
| Reference area $A$ | about 64 m² (circular cross-section, 9 m diameter) | about 450 m² (its side, 9 m by 50 m) |
| Drag coefficient $C_D$ | about 0.4 | about 1.1 |
| $\beta = m/(C_D A)$ | about 5,900 kg/m² | about 300 kg/m² |

Flown belly-first, the vehicle has a ballistic coefficient some 20 times lower. In the simple model its peak deceleration is unchanged, but it comes $H\ln 20 \approx 21\,\text{km}$ higher, and its peak stagnation heating is smaller by a factor of $\sqrt{20} \approx 4.5$. The heating is also spread over a large windward surface covered with tiles, where nose-first it would be concentrated at the nose. (I chose these numbers to show the trend. The real vehicle is flown with lift and active control, and its published details are still changing.)

Why does a large vehicle need this at all? Because of the square-cube law. Make a vehicle twice as large in every dimension and its mass goes up 8 times while its area goes up only 4 times, so $\beta = m/(C_D A)$ doubles. A big vehicle is hard to slow down high in the atmosphere just because it's big, and turning it broadside to the flow gets back the factor that its size lost.

:::rule[Entry design in three lines]
- **The peak deceleration is set by the entry angle and speed**, not by the vehicle: $a_{\max}\propto v_E^2\sin\gamma$. The angle is chosen within the corridor.
- **The peak heating is set by $\beta$ and the nose radius**: $\dot q_{\max}\propto\sqrt{\beta\sin\gamma/r_n}\;v_E^3$. A lower $\beta$ and a blunter nose both reduce it.
- **The total heat is set by the time spent in the hot gas**: $Q\propto\sqrt{\beta/(r_n\sin\gamma)}$. Lift lengthens the path and raises the total.
:::

```problem
id: heavier-coming-home
level: 2
params:
  T1: {range: [1420, 1520], step: 10}
  m1: {range: [100, 130], step: 5}
  up: {range: [20, 50], step: 5}
  lim: {range: [1500, 1580], step: 10}
derived:
  m2: m1 + up
  rat: m2 / m1
  T2: T1 * rat^0.125
  left: lim - T2
  far: abs(left)
  more: 100 * (sqrt(rat) - 1)
require: [far > 8, lim > T1]
prompt: |
  A winged spacecraft comes home belly-first, with about $450\,\text{m}^2$ facing the flow. On its last flight it entered the atmosphere with a mass of ${{m1}}\,\text{t}$, and the hottest tile reached ${{T1}}\,\text{K}$. The tiles are certified to ${{lim}}\,\text{K}$.

  Next time it's to bring a broken satellite back with it, and it will weigh ${{m2}}\,\text{t}$. It will fly the same entry, at the same speed, angle and attitude. By how many kelvin will the hottest tile stay below its limit? Make the answer negative if it goes over. Assume that a tile gets rid of its heat only by radiating it, and that the peak heating scales as it does in a ballistic entry.
answer: left
unit: K
abs: 4
hints:
  - You can't work out the heating from scratch, and you don't need to. What changes between the two flights, and what does the peak heating do when that changes?
  - Then ask how a radiating tile's temperature follows the heat flux.
solution: |
  Nobody has given us an angle or a nose radius, so there's no way to calculate the heating outright. But we have a measured flight, and only the mass is different, so it's enough to know how things scale.

  The mass comes in through $\beta = m/(C_D A)$. With the same attitude the area and the drag coefficient are the same, so $\beta$ goes up by $ {{m2}}/{{m1}} \approx {{rat:4}}$. The peak heating goes as $\sqrt\beta$. And a tile that radiates what it receives has $\dot q = \varepsilon\sigma T^4$, so its temperature goes as the fourth root of the heating. Together that makes the eighth root of the mass:

  $$T_2 = T_1\left(\frac{m_2}{m_1}\right)^{1/8} = {{T1}} \times {{rat:4}}^{1/8} \approx {{T2:4}}\,\text{K}$$

  so the tile has ${{lim}} - {{T2:4}} \approx {{left:3}}\,\text{K}$ in hand, and a negative number means it's over the limit.

  The eighth root is very forgiving, and that's a good thing for anybody who has to bring a heavy load home. It says nothing about what's under the tile, though. The total heat goes as $\sqrt\beta$, about {{more:2}}% more of it here, and it soaks through toward the structure. I'd check that before I agreed to the flight.
```

```problem
id: reentry-self
type: self
level: 2
prompts:
  - |
    A designer proposes a returning vehicle with a pointed nose "to cut drag and heating". In four or five sentences, explain what is wrong with the idea, using the stagnation heating law and the shock structure.
  - |
    Explain, in four or five sentences, why Starship returns belly-first instead of nose-first, and what the square-cube law has to do with it.
rubric:
  - Stagnation heating goes as $\sqrt{\rho/r_n}\,v^3$, so a small nose radius means a much higher flux and a broad, blunt face a much lower one; a blunt face also stands a strong bow shock off the wall, and most of the energy stays in the air
  - Low drag is not what an entry vehicle wants, since it needs to slow down high up where the air is thin and the heating rate is small (a lower ballistic coefficient $\beta = m/(C_D A)$ puts the peak higher and lowers the peak heating roughly as $\sqrt\beta$)
  - A low-drag shape raises $\beta$, and so does size, because mass grows as $L^3$ and area as $L^2$; flying broadside raises both the area and the drag coefficient and brings $\beta$ back down
solution: |
  Heating at the stagnation point goes as $\sqrt{\rho/r_n}\,v^3$, so a sharp nose with a radius of centimeters takes several times the flux of a broad dish, possibly more than any material can survive. A blunt face also drives a strong detached bow shock that leaves most of the energy in the air. And low drag is the opposite of what a returning vehicle needs. It has to shed its speed high up, where the air is thin and the heating is lower, and for that it needs a low ballistic coefficient, $\beta = m/(C_D A)$. So a pointed, low-drag nose is wrong on both counts.

  Size makes a low $\beta$ harder to get, and that's why Starship comes back belly-first. A large vehicle has a high ballistic coefficient, because its mass grows with the cube of its size and its area only with the square. Flying broadside, at a large angle of attack, increases the drag area and the drag coefficient several times over. That makes $\beta$ much lower, so the slowing happens higher up and the peak heating is smaller, and the heat falls on a broad belly instead of being concentrated at a nose.
```

:::recap
- A vehicle returning from low orbit has about 29 MJ/kg of kinetic energy (33 MJ/kg with the potential energy of its height) to get rid of, about twice the energy needed to vaporize aluminum. The air must take nearly all of it.
- In the Allen–Eggers model of ballistic entry, $v = v_E\exp(-\rho H/(2\beta\sin\gamma))$, and the peak deceleration $a_{\max} = v_E^2\sin\gamma/(2eH)$ doesn't depend on $\beta$. Heavier vehicles reach it lower down.
- Stagnation-point heating goes as $\sqrt{\rho/r_n}\,v^3$, peaks about 8 km above the peak deceleration, and scales as $\sqrt{\beta/r_n}$. A blunt nose reduces it.
- The heat load scales as $\sqrt{\beta/(r_n\sin\gamma)}$. Lift reduces the deceleration and widens the corridor, but lengthens the heating.
- Large vehicles have a high ballistic coefficient, and a belly-first attitude is how Starship brings it down.
:::
