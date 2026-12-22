---
id: supersonic-shocks
title: Supersonic Flight and Shock Waves
summary: What happens to the air when a vehicle outruns its own pressure waves. Mach cones, shock waves, and the drag that comes with them.
minutes: 44
prereqs:
  - compressible-flow
  - aero-forces
exercises:
  - compressible-flow
objectives:
  - Compute the Mach angle and explain the Mach cone
  - Use the normal-shock relations to find the downstream Mach number, pressure and temperature
  - Explain oblique shocks, bow shocks and expansion fans, and why the entropy condition requires shocks to compress
  - Explain why drag peaks near Mach 1, and compare pointed and blunt noses
terms:
  - shock-wave
  - mach-cone
  - normal-shock
  - oblique-shock
  - wave-drag
  - bow-shock
  - expansion-fan
notes: "sin μ = 1/M by the envelope of sound circles. Normal shock relations are derived in a collapsible block from mass, momentum and energy (quadratic in density ratio, trivial root r = 1). Entropy increase forbids expansion shocks (callback to thermo-processes). Oblique shock via the normal component M sin β; θ-β-M relation stated. Wave drag qualitatively plus Newtonian C_D = 2 sin² δ for a hypersonic cone. No widget: the budget of new figures went to stability, the gravity turn and entry."
---

When a Falcon 9 booster comes back to land, people nearby hear a sharp triple crack, and by the time it reaches them the stage is already on the ground, or very nearly. It isn't engine noise. The booster was falling faster than its own sound, and what reaches the ground is its shock waves, trailing behind it the way a wake trails behind a boat.

On the way up, the same rocket is doing about Mach 1.5 when the air loads on it are at their highest, at [Max-Q](lesson:max-q). Up to now we've taken it for granted that air flows smoothly around a body and starts getting out of the way well before the body arrives. Above Mach 1 neither of those is true, and I want to find out what the air does instead.

## Moving faster than your own sound

How does air know that something is coming? The only messenger it has is pressure. A body pushing through air sends out small pressure waves, and they travel at the speed of sound $a$. If the body is subsonic, the waves run on ahead of it, the air out in front feels them and starts to move aside, and by the time the nose gets there the streamlines have already bent gently around it.

Above Mach 1 the body is moving faster than its own messengers, so the air in front gets no warning at all. To see where the waves do go, let's shrink the body to a point that gives off a small pulse of sound at every instant while it moves in a straight line at speed $v$.

Freeze the picture at some moment and pick out one pulse, the one sent a time $\tau$ ago. Since then it has spread into a sphere of radius $a\tau$ around the place where it was sent. The body hasn't waited for it. It has moved on a distance $v\tau$, and since $v$ is bigger than $a$ it's now outside that sphere, out in front of it.

Now do the same for every earlier $\tau$. The older pulses are bigger spheres centered farther back, the recent ones are small spheres just behind the body, and together they fill a cone with the body at its tip. Outside the cone no pulse has arrived yet and nothing can be heard. This is the [[mach-cone]]. The figure draws three of the spheres, as circles, for a body at Mach 2.

::figure[Sound pulses sent by a body moving at twice the speed of sound, each drawn as a circle centered where the body was when it sent it. Every circle touches the same two lines from the body, the edges of the Mach cone; the colored right triangle gives the cone's half-angle.]{src="figures/supersonic-shocks-mach-cone.svg" alt="A small body moving to the right at twice the speed of sound. Circles show the sound pulses it sent out at earlier moments, each centered where the body was when it sent it. Their envelope is a cone with the body at its tip. One right triangle is picked out: the body has traveled v tau since sending a pulse, the pulse has spread to radius a tau, and the half-angle mu of the cone satisfies sin mu = a tau over v tau = 1/M."}

How wide is the cone? The colored triangle in the figure has the answer in it. Its corners are the point where a pulse was sent, the body's position now, and the point where the cone's edge touches that pulse's circle. The edge is tangent to the circle there, and a tangent meets the radius at a right angle, so this is a right triangle with the right angle at the point of contact.

:::think
The hypotenuse runs from the point of emission to the body, so its length is $v\tau$. The side opposite the cone's half-angle $\mu$ is the circle's radius, $a\tau$. What is $\sin\mu$ in terms of the Mach number? What happens to the cone as $M \to 1$, and what does your formula say for $M < 1$?

---

Opposite over hypotenuse:

$$\sin\mu = \frac{a\tau}{v\tau} = \frac{a}{v} = \frac{1}{M}$$

Look at what happened to $\tau$. It canceled, so the angle is the same whichever pulse we pick, and that's why every circle in the figure touches the same two lines.

At $M = 1$ we get $\sin\mu = 1$, so $\mu = 90^\circ$ and the cone has opened out into a flat plane square to the motion. The body is keeping exactly level with its own pulses, and they all pile up on one front that travels along with it. For $M < 1$ the formula asks for a sine bigger than 1, and there's no such angle. That's the mathematics telling us there isn't a cone, because the waves are getting out ahead of the body.
:::

Here is the angle at a few speeds:

| Mach number | 1.2 | 1.5 | 2 | 3 | 5 |
|:--:|:--:|:--:|:--:|:--:|:--:|
| Mach angle $\mu$ | 56° | 42° | 30° | 19° | 12° |

The faster the vehicle, the narrower the cone. If you're standing on the ground you hear nothing at all until the cone sweeps over you, and then you hear everything at once, and that's a sonic boom. It's easy to think of the boom as a noise the vehicle makes at the moment it passes Mach 1. But the cone travels with the vehicle for as long as it's supersonic, so the boom is a continuous track laid along the ground, and everyone under the flight path hears it in turn.

```problem
id: mach-angle
level: 1
quick: true
params:
  M: {choice: [1.2, 1.5, 2, 2.5, 3, 4, 5]}
derived:
  mu: asind(1 / M)
prompts:
  - |
    A vehicle flies at Mach ${{M}}$. What is the half-angle of its Mach cone?
  - |
    The half-angle of a small probe's Mach cone is given by $\sin\mu = 1/M$. Find $\mu$ for $M = {{M}}$.
answer: mu
unit: degrees
hint: Take the inverse sine of $1/M$, and give it in degrees.
solution: |
  The cone's half-angle has a sine of $1/M$, so we take the inverse sine:

  $$\mu = \arcsin\frac{1}{M} = \arcsin\frac{1}{ {{M}} } = {{mu:3}}^\circ$$
```

I've cheated a little, and I should say how. The cone with $\sin\mu = 1/M$ is what you get from very weak disturbances, the kind that travel at exactly the speed of sound. A body with real thickness shoves the air hard, and its disturbances aren't weak. They steepen into **shock waves**, which are always somewhat stronger than a Mach cone and lean somewhat more steeply to the flow. They're what the rest of this lesson is about.

## The normal shock

A [[shock-wave]] is a very thin sheet in the gas, only a few molecular mean free paths thick (of order $10^{-7}$ m at sea level). On one side of it the air is undisturbed. On the other side the pressure, the density and the temperature are all higher and the flow is slower, and the whole change happens within that sheet.

Why would a gas do anything so abrupt? Because it wasn't warned. A supersonic stream heading for a blunt body can't be told the body is there, so it can't start slowing down and turning aside in advance the way a subsonic stream does. It has to adjust anyway, since the air can't go through the body, and so the adjustment happens all at once. When the sheet stands square to the flow it's called a [[normal-shock]], and that's the simplest case, so we'll start there.

We don't need to know anything about what goes on inside the sheet to find out what comes out the other side. Whatever happens in there, the gas can't create or destroy mass, momentum or energy on the way through, and those three conservation laws fix the jump completely. Call the state ahead of the shock 1 and the state behind it 2. No heat gets in or out in such a short distance, so the shock is adiabatic, and that means the [[stagnation-temperature]] is the same on both sides.

Before the algebra, let's work out what the answer has to look like. Behind the shock there are three unknowns, the speed, the pressure and the density, and we have three conservation laws, so the state upstream should settle the state downstream with nothing left over. The things we'll solve for are ratios like $p_2/p_1$, which are pure numbers, so for a perfect gas they can only depend on the pure numbers we put in, and there are just two of those: the upstream Mach number $M_1$ and the heat-capacity ratio $\gamma$ (both from [the compressible-flow lesson](lesson:compressible-flow)). At $M_1 = 1$ the flow is right on the boundary between needing a jump and not needing one, so every ratio should come out as 1 there. And the faster the stream, the harder the stop, so the pressure rise should grow with $M_1$.

## The shock relations

Here's what the three conservation laws give. The derivation is in the block further down, with every step.

:::key[Normal-shock relations]
$$
\begin{aligned}
M_2^2 &= \frac{(\gamma-1)M_1^2 + 2}{2\gamma M_1^2 - (\gamma-1)} \\[6pt]
\frac{p_2}{p_1} &= 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right) \\[6pt]
\frac{\rho_2}{\rho_1} &= \frac{(\gamma+1)M_1^2}{(\gamma-1)M_1^2 + 2} \\[6pt]
\frac{T_2}{T_1} &= \frac{p_2/p_1}{\rho_2/\rho_1}
\end{aligned}
$$
:::

The temperature ratio is just the ideal gas law, $p = \rho R T$, used on each side: $T = p/(\rho R)$, so the ratio of temperatures is the ratio of pressures divided by the ratio of densities.

For air $\gamma = 1.4$, and the two we'll use most become $M_2^2 = (0.4M_1^2 + 2)/(2.8M_1^2 - 0.4)$ and $p_2/p_1 = 1 + 1.167(M_1^2 - 1)$.

Did we get what we expected? Put $M_1 = 1$ into the air versions. The pressure ratio is $1 + 0$, the density ratio is $2.4/2.4$, and $M_2^2 = 2.4/2.4$, so every ratio is 1 and there's no jump. And the pressure rise grows as $M_1^2$, which makes sense, because that's how the momentum flux $\rho u^2$ grows, and the momentum of the stream is what the shock is taking away.

:::derivation[Where the shock relations come from]
Stand at the shock and watch the gas come through it. Let $u$ be the flow speed, $u_1$ coming in and $u_2$ going out, and let $r = \rho_2/\rho_1$ be the density ratio, which is the thing we'll solve for.

Mass first. The mass crossing each square meter of the sheet every second is $\rho u$, and whatever goes in must come out:

$$\rho_1u_1 = \rho_2u_2 \quad\Longrightarrow\quad u_2 = \frac{u_1}{r}$$

So the gas slows down by exactly the factor it's compressed by.

Momentum next. The pressure pushes on the gas and the gas carries momentum $\rho u^2$ through each square meter per second, and the sum is the same on both sides, $p_1 + \rho_1u_1^2 = p_2 + \rho_2u_2^2$. In the last term write $\rho_2u_2^2$ as $(\rho_2u_2)\,u_2$. The bracket is $\rho_1u_1$ by mass conservation, and $u_2 = u_1/r$, so the term is $\rho_1u_1^2/r$ and

$$p_2 - p_1 = \rho_1u_1^2\left(1 - \frac1r\right)$$

Energy last. With no heat added, the enthalpy plus the kinetic energy of each kilogram is the same on both sides, $h_1 + \tfrac12u_1^2 = h_2 + \tfrac12u_2^2$. For a perfect gas $h = c_pT$ with $c_p = \gamma R/(\gamma-1)$, and $RT = p/\rho$, so $h = \frac{\gamma}{\gamma-1}\frac{p}{\rho}$.

Now it's a matter of getting everything in terms of $r$. There's a lot of clutter, so I'll use three abbreviations: $x = 1/r$, $k = \gamma/(\gamma - 1)$, and $P = 1/(\gamma M_1^2)$. The last one is there because $a_1^2 = \gamma p_1/\rho_1$ and $u_1 = M_1a_1$, which together give $p_1/\rho_1 = u_1^2/(\gamma M_1^2) = P\,u_1^2$. That lets us measure everything in units of $u_1^2$.

The energy equation needs $p_2/\rho_2$. From momentum, $p_2 = p_1 + \rho_1u_1^2(1 - x)$, and from the definition of $x$, $1/\rho_2 = x/\rho_1$. Multiply them:

$$\frac{p_2}{\rho_2} = x\left(\frac{p_1}{\rho_1} + u_1^2(1 - x)\right) = x\,(P + 1 - x)\,u_1^2$$

Also $u_2^2 = x^2u_1^2$. Put all of this into the energy equation and divide through by $u_1^2$:

$$kP + \tfrac12 = k\,x\,(P + 1 - x) + \tfrac12 x^2$$

That's a quadratic in $x$, which is a little alarming, but watch what happens when we bring everything to the left and group it. The two terms with $kP$ make $kP(1 - x)$, the other term from the bracket is $-kx(1 - x)$, and the halves make $\tfrac12(1 - x^2)$:

$$kP(1 - x) - kx(1 - x) + \tfrac12(1 - x^2) = 0$$

Since $1 - x^2 = (1 - x)(1 + x)$, every term has a factor of $(1 - x)$ in it. One root of the quadratic is $x = 1$, which is $r = 1$, no change in density, no shock at all. Of course that satisfies the conservation laws: gas that carries on undisturbed conserves everything. Divide that factor out and what's left is linear, $kP - kx + \tfrac12(1 + x) = 0$, or, putting the symbols back,

$$\frac{\gamma}{\gamma-1}\left[\frac1r - \frac{1}{\gamma M_1^2}\right] = \frac12\left(1 + \frac1r\right)$$

To solve it, collect the $x$ terms on one side, $x\,(k - \tfrac12) = kP + \tfrac12$, and work out the two pieces:

$$k - \frac12 = \frac{\gamma+1}{2(\gamma-1)}, \qquad kP + \frac12 = \frac{1}{(\gamma-1)M_1^2} + \frac12 = \frac{(\gamma-1)M_1^2 + 2}{2(\gamma-1)M_1^2}$$

Dividing the second by the first, the $2(\gamma - 1)$ cancels and

$$\frac1r = \frac{(\gamma-1)M_1^2 + 2}{(\gamma+1)M_1^2}$$

Turn it upside down and that's the density ratio in the box.

The other two follow quickly. Divide the momentum result by $p_1$, and use $\rho_1u_1^2/p_1 = \gamma M_1^2$, to get $p_2/p_1 = 1 + \gamma M_1^2(1 - 1/r)$. From the line above, $1 - 1/r = 2(M_1^2 - 1)/\big((\gamma+1)M_1^2\big)$, and the $M_1^2$ cancels to leave the pressure ratio in the box. For the downstream Mach number, $M_2^2 = u_2^2/(\gamma p_2/\rho_2)$, and substituting $u_2 = u_1/r$ and $\rho_2 = r\rho_1$ turns that into $M_2^2 = M_1^2\,(1/r)\,/\,(p_2/p_1)$, which is built from the same two ratios.
:::

## The shock in numbers

Formulas like these are hard to judge until there are numbers in them. Here they are for air, at the same Mach numbers as before. The last column is the ratio of stagnation pressures across the shock, and I'll say in a moment where it comes from.

| $M_1$ | $M_2$ | $p_2/p_1$ | $\rho_2/\rho_1$ | $T_2/T_1$ | $p_{0,2}/p_{0,1}$ |
|:--:|:--:|:--:|:--:|:--:|:--:|
| 1.2 | 0.84 | 1.51 | 1.34 | 1.13 | 0.99 |
| 1.5 | 0.70 | 2.46 | 1.86 | 1.32 | 0.93 |
| 2 | 0.58 | 4.50 | 2.67 | 1.69 | 0.72 |
| 3 | 0.48 | 10.3 | 3.86 | 2.68 | 0.33 |
| 5 | 0.42 | 29.0 | 5.00 | 5.80 | 0.062 |

Read down the $M_2$ column first. Every entry is below 1. The flow behind a normal shock is always subsonic, however fast it came in, and $M_2$ doesn't go to zero either: as $M_1$ becomes infinite it settles toward $0.378$.

The pressure and temperature columns just keep climbing. Both grow as $M_1^2$ at high Mach number and there's no ceiling on them. The density column is different, and I wouldn't have guessed it. It's leveling off, and the formula says where: for very large $M_1$ the 2 in the denominator stops mattering and $\rho_2/\rho_1$ tends to $(\gamma+1)/(\gamma-1)$, which is 6 for air. However strong the shock, it can't squeeze the gas more than sixfold, because most of the energy of the stream goes into heating the gas, and hot gas resists being compressed.

What about the stagnation quantities? Recall from [the compressible-flow lesson](lesson:compressible-flow) that they're what the gas would have if it were brought gently to rest:

$$\frac{T_0}{T} = 1 + \frac{\gamma-1}{2}M^2, \qquad \frac{p_0}{p} = \left(1 + \frac{\gamma-1}{2}M^2\right)^{\gamma/(\gamma-1)}$$

The stagnation temperature is the same on both sides, as it has to be in an adiabatic process, since it's the total energy written as a temperature.

The [[stagnation-pressure]] doesn't survive, and that's the last column. Take the Mach 2 row. For air the bracket is $1 + 0.2M^2$ and the exponent is 3.5, so $p_{0,1}/p_1 = 1.8^{3.5} = 7.82$ ahead of the shock, and behind it, at $M_2 = 0.58$, $p_{0,2}/p_2 = 1.067^{3.5} = 1.25$, where the static pressure is 4.50 times higher. So $p_{0,2}/p_{0,1} = 4.50 \times 1.25/7.82 = 0.72$. More than a quarter of the stagnation pressure is gone. In an isentropic flow $p_0$ is conserved, so losing it is the mark of an irreversible process, and we can make that exact.

The entropy of a perfect gas is $s = c_p\ln T - R\ln p + \text{const}$. Use it on the stagnation states on either side of the shock. They have the same stagnation temperature, so the $c_p\ln T$ terms cancel in the difference, and all that's left is

$$s_2 - s_1 = -R\ln\frac{p_{0,2}}{p_{0,1}}$$

So a loss of stagnation pressure is a gain of entropy.

:::think
The conservation laws don't care which side we call 1. Why can't there be a "reverse shock", where a subsonic flow suddenly speeds up, expands and goes supersonic? Use the entropy formula above. What does the second law require of $p_{0,2}/p_{0,1}$, and what do the shock relations give if you put in $M_1 < 1$?

---

The [[entropy]] of gas in an adiabatic flow can't go down, so $s_2 \geq s_1$, and then the formula needs $p_{0,2} \leq p_{0,1}$. The table agrees with that: the stagnation pressure falls for every $M_1 > 1$.

Now put $M_1 < 1$ into the same relations. The pressure ratio $1 + 1.167(M_1^2 - 1)$ comes out below 1, so this would be an expansion, and if you carry the calculation through, the stagnation pressure *rises*. That's entropy going down in a gas nobody is cooling, and it can't happen.

So the conservation laws allow two jumps, a compression and an expansion, and the second law throws one of them out. Shocks always compress the gas, slow it down and lose stagnation pressure. The stagnation pressure they lose is what pays for wave drag, which is where this lesson ends up.
:::

:::example[The air ahead of a Falcon 9 nose at Max-Q]
At Max-Q the vehicle is flying at Mach 1.56 at 12 km, where the ambient pressure is 19.4 kPa and the temperature is 217 K. The tip of the nose is rounded, so a curved shock stands a little way ahead of it, and straight ahead of the tip that shock is square to the flow: a normal shock. What are the pressure and temperature just behind it there?

---

At Mach 1.5 the table gave a pressure ratio of about 2.5 and a temperature ratio of about 1.3, so we expect a little more than that. The pressure ratio, with $\gamma = 1.4$, is

$$\begin{aligned} \frac{p_2}{p_1} &= 1 + 1.167\,(1.56^2 - 1) \\ &= 1 + 1.167 \times 1.434 = 2.67 \end{aligned}$$

so $p_2 = 2.67 \times 19.4 = 52\,\text{kPa}$.

For the temperature we need the density ratio as well. With $M_1^2 = 2.434$ it's $2.4 \times 2.434/(0.4 \times 2.434 + 2) = 1.96$, so the temperature ratio is $2.67/1.96 = 1.36$, and $T_2 = 217 \times 1.36 = 295\,\text{K}$, or 22 °C.

The Mach number behind the shock is $0.68$, and the stagnation pressure falls by only about 9%.

So at Mach 1.5 the shock is a gentle one. The pressure goes up by a factor of 2.7 and the air warms by nearly 80 K, from the cold of 12 km to about room temperature. That's nothing next to what we'll meet in [reentry](lesson:reentry), where the Mach number is more than ten times higher and an ideal-gas shock would raise the temperature by a factor of more than a hundred. The mild heating on the way up is one reason launchers can be built of aluminum or stainless steel and don't have to be covered in ceramic tiles.
:::

```problem
id: shock-pressure
level: 1
params:
  M1: {range: [1.3, 4], step: 0.1}
  p1: {range: [5, 50], step: 1}
derived:
  ratio: 1 + 2 * 1.4 / 2.4 * (M1^2 - 1)
  p2: ratio * p1
prompts:
  - |
    A normal shock forms in air ($\gamma = 1.4$) flowing at Mach ${{M1}}$ with a static pressure of ${{p1}}\,\text{kPa}$. What is the static pressure behind the shock?
  - |
    Air at ${{p1}}\,\text{kPa}$ and Mach ${{M1}}$ crosses a normal shock. Find the static pressure downstream of it.
answer: p2
unit: kPa
hint: Use $p_2/p_1 = 1 + \frac{2\gamma}{\gamma+1}(M_1^2 - 1)$. For air, $2\gamma/(\gamma+1) = 1.167$.
solution: |
  The pressure ratio depends only on the upstream Mach number. For air,

  $$\frac{p_2}{p_1} = 1 + \frac{2.8}{2.4}\left({{M1}}^2 - 1\right) = {{ratio}}$$

  Multiply the upstream pressure by that ratio:

  $$p_2 = {{ratio}} \times {{p1}} \approx {{p2:3}}\,\text{kPa}$$
```

```problem
id: shock-mach
level: 2
quick: true
params:
  M1: {range: [1.2, 5], step: 0.1}
derived:
  num: 0.4 * M1^2 + 2
  den: 2.8 * M1^2 - 0.4
  M2: sqrt(num / den)
prompt: |
  A normal shock stands in air ($\gamma = 1.4$) at an upstream Mach number of ${{M1}}$. What is the Mach number just behind it?
answer: M2
hint: For air, $M_2^2 = \dfrac{0.4M_1^2 + 2}{2.8M_1^2 - 0.4}$.
solution: |
  Put $M_1 = {{M1}}$ into the relation for air:

  $$M_2^2 = \frac{0.4 \times {{M1}}^2 + 2}{2.8 \times {{M1}}^2 - 0.4} = \frac{ {{num}} }{ {{den}} }$$

  Take the square root and $M_2 = {{M2:3}}$. It's subsonic, as it has to be behind a normal shock.
```

```problem
id: shock-temperature
level: 2
params:
  M1: {range: [1.5, 4], step: 0.25}
  T1: {range: [210, 290], step: 10}
derived:
  pr: 1 + 2.8 / 2.4 * (M1^2 - 1)
  rr: 2.4 * M1^2 / (0.4 * M1^2 + 2)
  T2: T1 * pr / rr
prompt: |
  Air at ${{T1}}\,\text{K}$ flowing at Mach ${{M1}}$ crosses a normal shock. What is the static temperature behind it? ($\gamma = 1.4$)
answer: T2
unit: K
hints:
  - There's no direct formula for the temperature here. Find the pressure ratio and the density ratio from the shock relations first.
  - From $p = \rho R T$, the temperature ratio is $(p_2/p_1)/(\rho_2/\rho_1)$.
solution: |
  The temperature comes from the ideal gas law, so we need the pressure ratio and the density ratio first.

  The pressure ratio is $p_2/p_1 = 1 + \tfrac{2.8}{2.4}({{M1}}^2 - 1) = {{pr}}$.

  The density ratio is $\rho_2/\rho_1 = \dfrac{2.4 \times {{M1}}^2}{0.4 \times {{M1}}^2 + 2} = {{rr}}$.

  Since $T = p/(\rho R)$, the temperature goes up by the first ratio divided by the second:

  $$T_2 = T_1\,\frac{p_2/p_1}{\rho_2/\rho_1} = {{T1}} \times \frac{ {{pr}} }{ {{rr}} } \approx {{T2:3}}\,\text{K}$$
```

```problem
id: density-ratio-expression
type: expression
level: 2
vars: {M: [1.2, 5]}
prompt: |
  Write the density ratio $\rho_2/\rho_1$ across a normal shock in air ($\gamma = 1.4$) as a function of the upstream Mach number, written `M`.
answer: 2.4 * M^2 / (0.4 * M^2 + 2)
answerTex: \frac{2.4\,M_1^2}{0.4\,M_1^2 + 2}
hints:
  - Put $\gamma = 1.4$ into $\dfrac{(\gamma+1)M_1^2}{(\gamma-1)M_1^2 + 2}$.
solution: |
  Start from the general relation and put in $\gamma = 1.4$, so that $\gamma + 1 = 2.4$ and $\gamma - 1 = 0.4$:

  $$\frac{\rho_2}{\rho_1} = \frac{(\gamma+1)M_1^2}{(\gamma-1)M_1^2 + 2} = \frac{2.4\,M_1^2}{0.4\,M_1^2 + 2}$$

  For large $M_1$ the 2 in the denominator stops mattering and this tends to $2.4/0.4 = 6$.
```

## Oblique shocks

A normal shock is the strongest kind there is, and it isn't what forms in front of a pointed nose. A wedge or a cone only asks the flow to turn through a small angle $\theta$, and the air can manage that with something milder: an [[oblique-shock]], a straight sheet that leans back from the tip at an angle $\beta$ to the oncoming flow. That angle is always larger than the Mach angle $\mu$ and smaller than $90^\circ$.

We can turn this into the problem we've just solved. Split the velocity of the oncoming air into two components, one running along the sheet and one going straight across it. Across a shock the pressure changes only in the direction through the sheet, so there's no force on the gas along the sheet, and the component along it goes through untouched. The component across it sees a sheet standing square to it, with a jump in pressure, and that's a normal shock. So all we need is the part of the upstream Mach number that points across the sheet:

$$M_{n,1} = M_1\sin\beta$$

::figure[An oblique shock on a wedge, drawn for Mach 3 and a 15° wedge. The oncoming flow splits into a part along the sheet, which goes through unchanged, and a part across it, which is the part that sees a normal shock.]{src="figures/supersonic-shocks-oblique.svg" alt="A wedge in a supersonic stream. A straight shock leans back from the tip at angle beta, steeper than the wedge angle theta. The oncoming velocity M1 is split at the shock into a component along the sheet and a component across it, M1 sine beta. Behind the shock the flow runs along the face of the wedge at M2."}

Feed $M_{n,1}$ into the normal-shock relations in place of $M_1$, and out come $p_2/p_1$, $\rho_2/\rho_1$ and $T_2/T_1$ for the oblique shock. For air, the pressure ratio is $1 + 1.167\,(M_1^2\sin^2\beta - 1)$.

The downstream Mach number takes one more step. The normal-shock formula for $M_2$, given $M_{n,1}$, returns only the normal component behind the sheet, $M_{n,2}$. Behind the shock the flow runs along the face of the wedge, which makes an angle $\beta - \theta$ with the sheet, so its normal component is its whole Mach number times $\sin(\beta - \theta)$. Turn that around and $M_2 = M_{n,2}/\sin(\beta - \theta)$.

This would all be fine if we knew $\beta$, but what a designer knows is the wedge angle $\theta$. To connect them, call the tangential velocity $w$, the same on both sides. Ahead of the sheet the flow makes an angle $\beta$ with it, so its normal component is $w\tan\beta$. Behind, the angle is $\beta - \theta$ and the normal component is $w\tan(\beta - \theta)$. Mass conservation, $\rho_1u_1 = \rho_2u_2$ for the normal components, says the normal velocity falls by the density ratio, and the density ratio is the normal-shock one at $M_{n,1}$:

$$\frac{\tan\beta}{\tan(\beta - \theta)} = \frac{\rho_2}{\rho_1} = \frac{(\gamma+1)M_1^2\sin^2\beta}{(\gamma-1)M_1^2\sin^2\beta + 2}$$

Some trigonometry (it's in the block below) turns this into an expression for the wedge angle on its own,

$$\tan\theta = \frac{2\cot\beta\,\left(M_1^2\sin^2\beta - 1\right)}{M_1^2(\gamma + \cos 2\beta) + 2}$$

It goes the wrong way for us: put in $\beta$ and it hands back $\theta$. Nobody inverts it by hand. You solve it numerically for $\beta$, or read $\beta$ off a chart. But we can see its shape from the two ends. At $\beta = \mu$, where $M_1\sin\beta = 1$, the bracket in the numerator is zero and $\theta = 0$. That's a Mach wave, the infinitely weak shock from an infinitely thin wedge. At $\beta = 90^\circ$ the cotangent is zero and $\theta = 0$ again. That's the normal shock, which slows the flow without turning it. In between, $\theta$ rises to a maximum and falls back.

:::derivation[The trigonometry]
Write $r$ for the density ratio, so the relation above is $\tan(\beta - \theta) = \tan\beta/r$. The wedge angle is the difference of two angles, $\theta = \beta - (\beta - \theta)$, and the formula for the tangent of a difference gives

$$\tan\theta = \frac{\tan\beta - \tan(\beta-\theta)}{1 + \tan\beta\,\tan(\beta-\theta)} = \frac{\tan\beta\,(1 - 1/r)}{1 + \tan^2\beta/r} = \frac{\tan\beta\,(r - 1)}{r + \tan^2\beta}$$

Now put in $r$. Write $D = (\gamma-1)M_1^2\sin^2\beta + 2$ for its denominator, so that $r = (\gamma+1)M_1^2\sin^2\beta/D$ and $r - 1 = 2(M_1^2\sin^2\beta - 1)/D$. The $D$ cancels between top and bottom:

$$\tan\theta = \frac{2\tan\beta\,(M_1^2\sin^2\beta - 1)}{(\gamma+1)M_1^2\sin^2\beta + \tan^2\beta\,\big[(\gamma-1)M_1^2\sin^2\beta + 2\big]}$$

Divide top and bottom by $\tan^2\beta$. On top that leaves $\cot\beta$. Underneath, $\sin^2\beta/\tan^2\beta = \cos^2\beta$, so the denominator becomes $(\gamma+1)M_1^2\cos^2\beta + (\gamma-1)M_1^2\sin^2\beta + 2$. Collect the $\gamma$ terms, which have $\cos^2\beta + \sin^2\beta = 1$, and the rest, which have $\cos^2\beta - \sin^2\beta = \cos 2\beta$, and it's $M_1^2(\gamma + \cos 2\beta) + 2$.
:::

:::example[A 10° wedge at Mach 2]
Air at Mach 2 meets a wedge that turns the flow by $10^\circ$. Compare the pressure rise with that of a normal shock at the same Mach number.

---

The Mach angle at Mach 2 is $30^\circ$, so $\beta$ has to be more than that, and for a gentle wedge probably not a lot more. Solving the relation above numerically gives $\beta = 39.3^\circ$. (That's the weak solution. There's a second, much stronger one close to $90^\circ$, and it isn't the one that forms on a wedge in a free stream.) The normal component is $M_{n,1} = 2\sin 39.3^\circ = 1.267$, so

$$\frac{p_2}{p_1} = 1 + 1.167\,(1.267^2 - 1) = 1.71$$

A normal shock at Mach 2 gave 4.5 in the table. So the oblique shock raises the pressure by 71% where the normal shock raised it by 350%.

For the Mach number downstream, the normal-shock formula at 1.267 gives $M_{n,2} = 0.803$, and the flow leaves at $\beta - \theta = 29.3^\circ$ to the sheet, so $M_2 = 0.803/\sin 29.3^\circ = 1.64$. The flow is still supersonic. Only its normal component had to go subsonic.
:::

Now we can say why supersonic noses are pointed. A slender cone turns the flow through a small angle, so its shock is oblique and weak, little stagnation pressure is lost in it, and the drag is low.

```problem
id: oblique-pressure
level: 2
params:
  M1: {choice: [2, 3, 4]}
  beta: {range: [35, 60], step: 1}
require:
  - M1 * sind(beta) > 1.1
derived:
  Mn: M1 * sind(beta)
  pr: 1 + 2.8 / 2.4 * (Mn^2 - 1)
prompt: |
  An oblique shock at Mach ${{M1}}$ makes an angle $\beta = {{beta}}^\circ$ with the oncoming flow. By what factor does the static pressure rise? (Air, $\gamma = 1.4$.)
answer: pr
hints:
  - Only the velocity component normal to the shock is changed by it. Find the normal Mach number, $M_1\sin\beta$.
  - Use the normal-shock pressure ratio with that Mach number in place of $M_1$.
solution: |
  The shock only acts on the component of the flow that crosses it, so first find the normal Mach number:

  $$M_{n,1} = M_1\sin\beta = {{M1}} \times \sin {{beta}}^\circ = {{Mn:5}}$$

  Then use the normal-shock pressure ratio for air with $M_{n,1}$ in place of $M_1$:

  $$\frac{p_2}{p_1} = 1 + \frac{2.8}{2.4}\left(M_{n,1}^2 - 1\right) = 1 + \frac{2.8}{2.4}\left({{Mn:5}}^2 - 1\right) = {{pr:3}}$$
```

## Bow shocks and expansion fans

::figure[A pointed nose and a blunt one in the same supersonic stream. The cone's shock is straight, weak and attached to its tip; the blunt face is too steep for any attached shock, so a curved bow shock stands off in front of it.]{src="figures/supersonic-shocks-two-noses.svg" alt="Two noses in the same supersonic stream. Top: a slender cone carries a straight oblique shock attached to its tip, and the flow turns and expands through a fan of waves at the shoulder. Bottom: a blunt heat shield cannot be reached by an attached shock; a curved bow shock stands off ahead of it, normal to the flow on the axis, with a layer of slowed, hot gas between the shock and the face."}

We saw that as the shock angle $\beta$ goes from the Mach angle up to $90^\circ$, the turning angle $\theta$ rises from zero to a maximum and falls back to zero. That maximum is a real limit, and it decides what the two noses in the figure do. At each Mach number there's a largest angle $\theta_{\max}$ that an attached shock can turn the flow through:

| Mach number | 2 | 3 | 5 |
|:--:|:--:|:--:|:--:|
| $\theta_{\max}$ for air, about | 23° | 34° | 41° |

What if the wedge is steeper than that? Then no straight shock sitting on the tip can do the job, and the shock lets go of the nose. It detaches and stands a little way ahead of the body as a curved [[bow-shock]]. Right on the axis the bow shock is square to the flow, so there it's a normal shock and the gas just behind it is subsonic. Subsonic gas can feel the body and flow around it, which is how the air gets past a face too steep for an attached shock. Farther out from the axis the bow shock leans back and weakens into an oblique shock, and far enough out into a Mach wave. A blunt body, such as a capsule's heat shield, is past the limit at any Mach number, so it always has a bow shock.

So far every surface has turned *into* the flow. At the shoulder, where a nose cone meets the body tube, the surface turns *away* from it, and the flow does the opposite of what it does at a shock. It expands. It speeds up, and its pressure and temperature fall, through a fan of Mach waves spreading from the corner, which is called an **[[expansion-fan]]**. We showed that an expansion can't happen in a single jump, so it's spread out over the fan, and that makes it smooth and reversible. No stagnation pressure is lost in a fan.

Those three structures between them account for the pressure forces on the vehicle. The pressure is high on the faces of the nose that meet the flow, behind the oblique shocks, and low where the flow has expanded around a corner. Add up high pressure on the front and low pressure behind and you get a net force pushing backward, and that force is the wave drag.

## Wave drag, and the shapes of noses

[The aero-forces lesson](lesson:aero-forces) wrote the drag as $D = C_D\,q\,A$, with $q = \tfrac12\rho v^2$ the dynamic pressure, and warned that the drag coefficient $C_D$ isn't constant with Mach number. Now we can say what it does. Follow a slender launcher as it accelerates:

- At low subsonic speed, $C_D \approx 0.3$.
- Near Mach 0.8 the air speeding up over the shoulder of the nose first reaches $M = 1$ locally, although the vehicle itself is still subsonic, and small patches of shock appear. The drag starts to climb.
- Through [[transonic|transonic]] speeds, Mach 0.8 to 1.2, the shocks grow and move about. The bow shock forms, and the drag coefficient reaches its peak, roughly double the subsonic value.
- Beyond Mach 1.2 the shocks lean back toward the Mach cone and the coefficient falls, toward a value somewhat above the subsonic one.

The extra drag is called [[wave-drag]]. It's pressure drag: the pressure on the front faces, where the shocks have compressed the air, is higher than the pressure at the back. The work the vehicle does against it goes into heating the air in the shocks, and the entropy produced there is the loss of stagnation pressure we saw in the table. It has nothing to do with viscosity, and at speeds too low for shocks there isn't any.

For a pointed nose we can estimate it, with an idea that goes back to Newton. At hypersonic speed the shock lies so close to the surface that the air behaves almost like a stream of separate particles. Each one flies straight until it hits the surface, loses the part of its momentum that's normal to the surface, and keeps the part along it. This is called Newtonian theory, and the bookkeeping is the same as for dynamic pressure in [the aero-forces lesson](lesson:aero-forces).

Take one square meter of surface tilted at an angle $\delta$ to the stream. Seen from upstream it looks smaller, an area of only $\sin\delta$, so the air that hits it each second is $\rho v\sin\delta$ kilograms. Each of those kilograms arrives with a velocity $v\sin\delta$ normal to the surface and loses all of it. The momentum taken out per second, per square meter, is the pressure rise on the surface:

$$\begin{aligned} p - p_\infty &= (\rho v\sin\delta)(v\sin\delta) \\ &= \rho v^2\sin^2\delta = 2q\sin^2\delta \end{aligned}$$

Here $p_\infty$ is the pressure of the undisturbed air. Divide by $q$ and we have a pressure coefficient:

$$C_p = \frac{p - p_\infty}{q} = 2\sin^2\delta$$

The sine is squared because tilting the surface does two things at once. Less air hits it, and each kilogram hits less hard.

To get from pressure to drag we need the part of the force that points along the axis. On a cone every bit of surface is at the same angle $\delta$, so the pressure is the same all over it, and a uniform pressure pushes along the axis with a force equal to the pressure times the surface's projected area in that direction. For a cone the projected area is its base. So the drag coefficient, based on the base area, is $2\sin^2\delta$ as well:

| Nose | $\delta$ | $C_D \approx 2\sin^2\delta$ |
|---|:--:|:--:|
| Slender cone | 10° | 0.06 |
| Cone | 15° | 0.13 |
| Cone | 20° | 0.23 |
| Hemisphere (blunt) | varies | 1.0 |

Don't trust these to two figures. The Newtonian result is a hypersonic limit, and at Mach 2 to 3 the real numbers are different. The trend is reliable, though: a slender cone has a small fraction of the pressure drag of a hemisphere, and so rockets, missiles and bullets have long, pointed noses.

```problem
id: newtonian-nose
level: 2
params:
  delta: {range: [8, 25], step: 1}
  q: {range: [10, 40], step: 2}
  d: {choice: [1.2, 3.66, 5.2]}
derived:
  cd: 2 * sind(delta)^2
  A: pi * d^2 / 4
  D: cd * q * A
prompt: |
  Estimate the pressure drag of a conical nose of half-angle ${{delta}}^\circ$ on a vehicle of diameter ${{d}}\,\text{m}$ at a dynamic pressure of ${{q}}\,\text{kPa}$. Use the Newtonian result $C_D = 2\sin^2\delta$, based on the base area.
answer: D
unit: kN
hint: Find $C_D$ first, then the base area $\pi d^2/4$, then $D = C_D\,q\,A$.
solution: |
  The drag is $D = C_D\,q\,A$, so we need the coefficient and the area. The coefficient is $C_D = 2\sin^2({{delta}}^\circ) = {{cd:4}}$ and the base area is $A = \pi \times {{d}}^2/4 = {{A:5}}\,\text{m}^2$. With $q$ in kilopascals and $A$ in square meters the product comes out in kilonewtons:

  $$D = C_D\,q\,A = {{cd:4}} \times {{q}} \times {{A:5}} \approx {{D:3}}\,\text{kN}$$
```

Then why does anybody build a blunt nose? Because drag isn't the only thing a shock does. Behind a strong shock the air is hot, and a blunt body holds its shock off at a distance, which keeps the hottest gas away from the surface. We'll see how much that matters in [reentry](lesson:reentry). A launcher spends very little time at hypersonic speed in dense air, and what it needs is low drag, so it gets a slender nose. A capsule coming back at Mach 25 needs to survive, and it wants the drag anyway, so it gets a blunt one.

:::rule[Rules of thumb for the Mach range]
- Below $M \approx 0.3$ treat air as incompressible; above it, use the compressible relations.
- Expect the drag coefficient of a launcher to rise by a factor of about 2 between $M = 0.8$ and 1.2.
- Behind a normal shock the pressure ratio is about $1.17M^2 - 0.17$, and the temperature rise is large only for $M \gtrsim 3$.
- Use a slender, pointed nose for ascent and a blunt body for return.
:::

```problem
id: nose-self
type: self
level: 2
prompts:
  - |
    A rocket's nose is a slender cone. A capsule's heat shield is a nearly flat disk with rounded edges. Using what you know about shocks, explain in four or five sentences why one is pointed and the other is blunt. Then explain in a few more why the rocket's drag coefficient peaks near Mach 1 and doesn't just keep increasing with speed.
  - |
    Explain in four or five sentences why the drag coefficient of a launcher peaks near Mach 1 and doesn't just keep increasing with speed. Then use what you know about shocks to say, in a few more, why the launcher's nose is a slender cone while a capsule's heat shield is blunt.
rubric:
  - A pointed body produces a weak oblique shock attached to the nose, so little stagnation pressure is lost and the pressure drag is low
  - A blunt body has a detached bow shock with a normal portion, which gives high drag but keeps hot shock-layer gas off the surface (relevant to reentry heating)
  - "The shape matches the mission: ascent needs low drag, return needs survival and deceleration"
  - For the peak near Mach 1, shocks form and grow through the transonic range, then lean back toward the Mach cone and weaken in relative strength as speed rises
solution: |
  A launcher is only in the atmosphere for a short time and wants as little drag as it can get, so it has a slender cone. The air only has to turn through a small angle, so an oblique shock forms attached to the tip. That shock is weak, and little stagnation pressure is lost in it.

  A capsule needs to slow down and to survive. Its blunt face is too steep for an attached shock, so it has a detached bow shock, normal on the axis, and a lot of drag. The drag slows the vehicle while it's still high up in thin air, and because the shock stands off from the face, the hottest gas is kept at a distance from the wall.

  As for the peak near Mach 1: below about Mach 0.8 there are no shocks and the drag coefficient is roughly constant. Through the transonic range pockets of supersonic flow appear on the body and end in shocks, the shocks grow, and wave drag is added to the rest, so $C_D$ climbs steeply. Once the whole flow is supersonic the shocks lean back toward the Mach cone as the speed rises, and the pressure rise across them gets smaller in proportion to the dynamic pressure. The drag force keeps growing with speed, but $C_D$, which is the drag divided by $qA$, falls from its peak.
```

:::recap
- Above Mach 1, disturbances are confined to a Mach cone of half-angle $\mu$, with $\sin\mu = 1/M$.
- A normal shock slows the flow to subsonic speed and raises $p$, $\rho$ and $T$ by amounts fixed by $M_1$. The density jump is limited to $(\gamma+1)/(\gamma-1) = 6$.
- Shocks always compress, because the entropy can't go down across them. The entropy they add shows up as a loss of stagnation pressure.
- An oblique shock is a normal shock acting on $M_1\sin\beta$, and so is much weaker. A blunt body has a detached bow shock, and a convex corner produces an expansion fan.
- Wave drag peaks in the transonic range. Noses are slender for ascent and blunt for reentry.
:::
