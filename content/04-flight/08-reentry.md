---
id: reentry
title: Reentry and Aerodynamic Heating
summary: How a returning vehicle gets rid of its orbital energy, how hard it's slowed and heated on the way down, and why the shape that survives is a blunt one.
minutes: 46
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

Now integrate from the top of the atmosphere, where there's no air and $v = v_E$, down to wherever the body is now. The left side gives $\ln v - \ln v_E = \ln(v/v_E)$. On the right, the integral of $e^{-h/H}$ with respect to $h$ is $-H e^{-h/H}$, which is zero at the top where $h$ is very large, so all that's left is its value at the body's own height, $-H\rho_0 e^{-h/H}$. And that's just $-H\rho$, with $\rho$ the density where the body is. So

$$\ln\frac{v}{v_E} = -\frac{\rho H}{2\beta\sin\gamma}$$

$$v = v_E\exp\!\left(-\frac{\rho H}{2\beta\sin\gamma}\right)$$

and the second form comes from taking the exponential of both sides.

Let's read it. The speed stays close to $v_E$ as long as the exponent is small, and it collapses once $\rho H/(\beta\sin\gamma)$ gets to be about 1. Both halves of that ratio mean something. The product $\rho H$ is the mass of air in the column above each square meter at that height. And $\beta\sin\gamma$ is the vehicle's mass per unit of drag area, scaled by the slant of the path, because on a shallow path the vehicle has to push through more air to get down to a given height. So the vehicle begins to slow when it has run into a mass of air comparable to its own. Before that point very little happens, and after it the speed falls away within a couple of scale heights.

## The peak deceleration

How rough is the ride? The deceleration is $a = \rho v^2/(2\beta)$, and there are two things pulling against each other in it. It needs air, and there's more of that the lower the vehicle gets. It also needs speed, and the air is taking the speed away. High up the vehicle has all its speed and no air to speak of, low down it has plenty of air and no speed left, so the worst of it has to come somewhere in between. We met the same shape on the way up, with the dynamic pressure in [the Max-Q lesson](lesson:max-q).

To find the peak we need $a$ in terms of one variable, and the Allen–Eggers result lets us use the density. Squaring $v$ doubles its exponent, so $v^2 = v_E^2\exp(-\rho H/(\beta\sin\gamma))$. The combination $\beta\sin\gamma/H$ is going to keep turning up, so I'll give it a name, $\rho_c = \beta\sin\gamma/H$. It's the density at which the vehicle has met a column of air comparable to its own mass. With it, $v^2 = v_E^2 e^{-\rho/\rho_c}$, and

$$a(\rho) = \frac{v_E^2}{2\beta}\;\rho\,e^{-\rho/\rho_c}$$

which is a rising factor $\rho$ times a falling exponential.

:::think
At what density is $a(\rho)$ largest, and how big is it there? Before you do the algebra, make a guess: which gets the rougher ride, a heavy compact vehicle (large $\beta$) or a light broad one?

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
prompt: |
  Write the Allen–Eggers peak deceleration, in $\text{m/s}^2$, in terms of the entry speed `vE`, the entry angle `gam` (radians) and the scale height `H`.
answer: vE^2 * sin(gam) / (2 * exp(1) * H)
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
Does the heating peak before the deceleration does, or after it? Find the density where $\sqrt{\rho}\;e^{-3\rho/(2\rho_c)}$ is largest.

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
