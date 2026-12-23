---
id: supersonic-shocks
title: Supersonic Flight and Shock Waves
summary: What happens to the air when a vehicle outruns its own pressure waves. Mach cones, shock waves, and the drag that comes with them.
minutes: 105
prereqs:
  - compressible-flow
  - aero-forces
exercises:
  - compressible-flow
  - aero-forces
objectives:
  - Compute the Mach angle, and use the Mach cone to say when and where a vehicle is heard
  - Use the normal-shock relations to find the downstream Mach number, pressure and temperature, and the stagnation pressure that's lost
  - Treat an oblique shock as a normal shock on part of the flow, and say when a shock lets go of the nose
  - Explain why drag peaks near Mach 1, and choose between pointed and blunt noses
practice:
  - pitot-behind-the-shock
  - boom-delay
  - tip-temperature
  - wedge-photograph
  - tunnel-compressor
  - nose-length
  - nose-self
terms:
  - shock-wave
  - mach-cone
  - normal-shock
  - oblique-shock
  - wave-drag
  - bow-shock
  - expansion-fan
notes: "sin μ = 1/M by the envelope of sound circles. Normal shock relations: mass and momentum in the text (a stop), the energy algebra in a collapsible block (quadratic in density ratio, trivial root r = 1). Entropy increase forbids expansion shocks (callback to thermo-processes). Oblique shock via the normal component M sin β; θ-β-M relation stated. Wave drag qualitatively plus Newtonian C_D = 2 sin² δ for a hypersonic cone. No widget: the budget of new figures went to stability, the gravity turn and entry."
---

When a Falcon 9 booster comes back to land, people nearby hear a sharp triple crack, and by the time it reaches them the stage is already on the ground, or very nearly. It isn't engine noise. The booster was falling faster than its own sound, and what reaches the ground is its shock waves, trailing behind it the way a wake trails behind a boat.

On the way up, the same rocket is doing about Mach 1.5 when the air loads on it are at their highest, at [Max-Q](lesson:max-q). Up to now we've taken it for granted that air flows smoothly around a body and starts getting out of the way well before the body arrives. Above Mach 1 neither of those is true, and I want to find out what the air does instead.

## Moving faster than your own sound

How does air know that something is coming? The only messenger it has is pressure. A body pushing through air sends out small pressure waves, and they travel at the speed of sound $a$. If the body is subsonic, the waves run on ahead of it, the air out in front feels them and starts to move aside, and by the time the nose gets there the streamlines have already bent gently around it.

Above Mach 1 the body is moving faster than its own messengers, so the air in front gets no warning at all. To see where the waves do go, let's shrink the body to a point that gives off a small pulse of sound at every instant while it moves in a straight line at speed $v$.

Freeze the picture at some moment and pick out one pulse, the one sent a time $\tau$ ago. Since then it has spread into a sphere of radius $a\tau$ around the place where it was sent. The body hasn't waited for it. It has moved on a distance $v\tau$, and since $v$ is bigger than $a$ it's now outside that sphere, out in front of it.

Now do the same for every earlier $\tau$. The older pulses are bigger spheres centered farther back, the recent ones are small spheres just behind the body, and together they fill a cone with the body at its tip. Outside the cone no pulse has arrived yet and nothing can be heard. This is the [[mach-cone]]. The figure draws three of the spheres, as circles, for a body at Mach 2.

::figure[Sound pulses sent by a body moving at twice the speed of sound, each drawn as a circle centered where the body was when it sent it. Every circle touches the same two lines from the body, the edges of the Mach cone; the colored right triangle gives the cone's half-angle.]{src="figures/supersonic-shocks-mach-cone.svg" alt="A small body moving to the right at twice the speed of sound. Circles show the sound pulses it sent out at earlier moments, each centered where the body was when it sent it. Their envelope is a cone with the body at its tip. One right triangle is picked out: the body has traveled v tau since sending a pulse, the pulse has spread to radius a tau, and the two lengths are two sides of the triangle that has the half-angle mu of the cone in its corner at the body."}

How wide is the cone? The colored triangle in the figure has the answer in it. Its corners are the point where a pulse was sent, the body's position now, and the point where the cone's edge touches that pulse's circle. The edge is tangent to the circle there, and a tangent meets the radius at a right angle, so this is a right triangle with the right angle at the point of contact.

:::think
You know two sides of that triangle already. Use them to find $\sin\mu$, where $\mu$ is the cone's half-angle, and write it with the Mach number $M = v/a$ alone. Then try your formula at $M = 1$, and below it. What happens to the cone?

```formula
lhs: \sin\mu
answer: 1 / M
vars: [M]
catch:
  - answer: M
    say: A sine can't be bigger than 1, and M is. Which side of the triangle is the longest?
```

---

The hypotenuse runs from the point of emission to the body, so its length is $v\tau$. The side opposite $\mu$ is the circle's radius, $a\tau$. Opposite over hypotenuse:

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

```problem
id: boom-delay
level: 3
params:
  h: {range: [9, 18], step: 0.5}
  a: {choice: [300, 305, 310, 315]}
  Mt: {range: [1.6, 2.8], step: 0.1}
  d: {range: [8, 20], step: 1}
derived:
  T: round(1000 * h * sqrt(Mt^2 - 1) / (Mt * a), 1)
  x: a * T / (1000 * h)
  M: 1 / sqrt(1 - x^2)
  v: M * a
  t2: 1000 * d / v
  ts: 1000 * d / a
  over: 1000 * h / a
prompt: |
  A rocket-powered test vehicle crosses a range in level flight at a steady supersonic speed, and a microphone stands on the ground directly under its path. The range safety office would like to get the vehicle's speed from the microphone, as a check on the radar. Take the speed of sound to be the same all the way down, so that the edges of the Mach cone are straight.
steps:
  - ask: |
      The vehicle flies at height $h$ and Mach number $M$, and the speed of sound is $a$. How long after it has passed directly overhead does the microphone hear the boom?
    lhs: T
    answer: h * sqrt(M^2 - 1) / (M * a)
    vars: {h: [9000, 18000], M: [1.2, 3], a: [295, 320]}
    catch:
      - {answer: h / a, say: "That's how long sound takes to come straight down from overhead. The first sound to arrive was sent from somewhere else."}
      - {answer: h / (M * a * sqrt(M^2 - 1)), say: "Draw the cone at the moment it touches the microphone. Which side of the triangle is the height, and which is the distance flown?"}
      - {answer: h * sqrt(M^2 - 1) / a, say: "You have the distance flown past the microphone. The vehicle covers it at its own speed."}
    hints:
      - Draw the moment when the edge of the cone touches the microphone. How far past it is the vehicle?
      - The triangle whose sides are $1$, $\sqrt{M^2 - 1}$ and $M$ has $\sin\mu = 1/M$ in it, and $\tan\mu$ too.
    solution: |
      Nothing is heard until the edge of the cone sweeps over the microphone, so draw that moment. The vehicle is a distance $vT$ past the microphone and a height $h$ above it, and the line from the vehicle down to the microphone is the edge of the cone, at an angle $\mu$ to the path. So $\tan\mu = h/(vT)$.

      From $\sin\mu = 1/M$ we have $\tan\mu = 1/\sqrt{M^2 - 1}$. Put that in, with $v = Ma$, and solve for $T$:

      $$T = \frac{h}{v\tan\mu} = \frac{h\sqrt{M^2 - 1}}{M\,a}$$

      This is always shorter than $h/a$. The sound sent from straight overhead isn't the first to arrive.
  - ask: |
      One day the vehicle crosses at ${{h}}\,\text{km}$, the speed of sound is ${{a}}\,\text{m/s}$, and the boom comes ${{T:.1f}}\,\text{s}$ after the vehicle was overhead. What Mach number was it flying at?
    answer: M
    tolerance: 0.03
    hints:
      - Divide the $M$ into the root, so that it appears only once.
    solution: |
      Take the $M$ under the root, and it appears only once:

      $$\frac{aT}{h} = \sqrt{1 - \frac{1}{M^2}} \qquad\Longrightarrow\qquad M = \frac{1}{\sqrt{1 - (aT/h)^2}}$$

      The left side is ${{a}} \times {{T:.1f}}/({{h}} \times 1{,}000) = {{x}}$, so

      $$M = \frac{1}{\sqrt{1 - {{x}}^2}} \approx {{M:3}}$$

      The faster the vehicle, the closer the delay creeps to $h/a = {{over:3}}\,\text{s}$, so at high Mach numbers a small error in the timing becomes a large one in the speed. I'd believe this method at Mach 1.5 and not at Mach 5.
  - ask: |
      A second microphone stands ${{d}}\,\text{km}$ farther along the track. How long after the first one does it hear the boom?
    answer: t2
    unit: s
    tolerance: 0.04
    hints:
      - Is it the same sound that both microphones hear?
    solution: |
      The two microphones don't hear the same sound passing from one to the other. The cone travels with the vehicle, and it sweeps along the ground at the vehicle's speed:

      $$\frac{ {{d}} \times 1{,}000 }{ {{M:4}} \times {{a}} } \approx {{t2:3}}\,\text{s}$$

      Sound itself would need ${{ts:3}}\,\text{s}$ to go from one to the other. So two microphones measure the speed better than one does, and they don't need the radar's height.
```

I've cheated a little, and I should say how. The cone with $\sin\mu = 1/M$ is what you get from very weak disturbances, the kind that travel at exactly the speed of sound. A body with real thickness shoves the air hard, and its disturbances aren't weak. They steepen into **shock waves**, which are always somewhat stronger than a Mach cone and lean somewhat more steeply to the flow. They're what the rest of this lesson is about.

## The normal shock

A [[shock-wave]] is a very thin sheet in the gas, only a few molecular mean free paths thick (of order $10^{-7}$ m at sea level). On one side of it the air is undisturbed. On the other side the pressure, the density and the temperature are all higher and the flow is slower, and the whole change happens within that sheet.

Why would a gas do anything so abrupt? Because it wasn't warned. A supersonic stream heading for a blunt body can't be told the body is there, so it can't start slowing down and turning aside in advance the way a subsonic stream does. It has to adjust anyway, since the air can't go through the body, and so the adjustment happens all at once. When the sheet stands square to the flow it's called a [[normal-shock]], and that's the simplest case, so we'll start there.

We don't need to know anything about what goes on inside the sheet to find out what comes out the other side. Whatever happens in there, the gas can't create or destroy mass, momentum or energy on the way through, and those three conservation laws fix the jump completely. Call the state ahead of the shock 1 and the state behind it 2. No heat gets in or out in such a short distance, so the shock is adiabatic, and that means the [[stagnation-temperature]] is the same on both sides.

Before the algebra, let's work out what the answer has to look like. Behind the shock there are three unknowns, the speed, the pressure and the density, and we have three conservation laws, so the state upstream should settle the state downstream with nothing left over. The things we'll solve for are ratios like $p_2/p_1$, which are pure numbers, so for a perfect gas they can only depend on the pure numbers we put in, and there are just two of those: the upstream Mach number $M_1$ and the heat-capacity ratio $\gamma$ (both from [the compressible-flow lesson](lesson:compressible-flow)). At $M_1 = 1$ the flow is right on the boundary between needing a jump and not needing one, so every ratio should come out as 1 there. And the faster the stream, the harder the stop, so the pressure rise should grow with $M_1$.

## The shock relations

Stand at the shock and watch the gas come through it. Let $u$ be the flow speed, $u_1$ coming in and $u_2$ going out, and let $r = \rho_2/\rho_1$ be the density ratio, which is the thing we'll solve for.

Mass first. The mass crossing each square meter of the sheet every second is $\rho u$, and whatever goes in must come out:

$$\rho_1u_1 = \rho_2u_2 \quad\Longrightarrow\quad u_2 = \frac{u_1}{r}$$

So the gas slows down by exactly the factor it's compressed by. That gives us the speed once we have the density, and it says nothing about the pressure. For the pressure we have to ask what slowed the gas down.

:::think
Draw a thin box around the sheet, one square meter in area. Pressure pushes on the gas from both sides, and the stream carries momentum in through one face and out through the other. Nothing else acts on it. By how much must the pressure rise across the shock? Write it in terms of $\rho_1$, $u_1$ and $r$.

```formula
lhs: p_2 - p_1
answer: rho1 * u1^2 * (1 - 1 / r)
vars: [rho1, u1, r]
symbols: {rho1: \rho_1, u1: u_1}
catch:
  - answer: rho1 * u1^2 * (1 / r - 1)
    say: That comes out negative. The gas is being slowed, so on which side does the pressure have to be higher?
  - answer: rho1 * u1^2 * (1 - 1 / r^2)
    say: You've used the upstream density on both sides. The gas behind the sheet is denser by the factor r.
  - answer: rho1 * u1^2 * (1 - 1 / r^2) / 2
    say: That's Bernoulli's equation, and it holds for smooth flow at constant density. Count the momentum going in and out instead.
```

---

Each second $\rho u$ kilograms go through, and each of them carries momentum $u$, so the stream brings in $\rho_1u_1^2$ and takes out $\rho_2u_2^2$. The difference is what the pressures took from it, $p_2 - p_1$, which is the same as saying that $p + \rho u^2$ has one value on both sides:

$$p_1 + \rho_1u_1^2 = p_2 + \rho_2u_2^2$$

In the last term write $\rho_2u_2^2$ as $(\rho_2u_2)\,u_2$. The bracket is $\rho_1u_1$ by mass conservation, and $u_2 = u_1/r$, so the term is $\rho_1u_1^2/r$ and

$$p_2 - p_1 = \rho_1u_1^2\left(1 - \frac1r\right)$$
:::

The pressure rise is a share of the momentum flux the stream came in with, and the harder the gas is squeezed the bigger the share. But we don't know $r$ yet, and that's one equation with two unknowns in it. The third law, energy, has to settle it.

With no heat added, the enthalpy plus the kinetic energy of each kilogram is the same on both sides, $h_1 + \tfrac12u_1^2 = h_2 + \tfrac12u_2^2$. Put the mass and momentum results into that and $r$ is the only unknown left. There's most of a page of algebra on the way, with one nice surprise in it, so I've put it in the block below. What comes out is

$$\frac{\rho_2}{\rho_1} = \frac{(\gamma+1)M_1^2}{(\gamma-1)M_1^2 + 2}$$

:::derivation[From the energy equation to the density ratio]
Start from $h_1 + \tfrac12u_1^2 = h_2 + \tfrac12u_2^2$. For a perfect gas $h = c_pT$ with $c_p = \gamma R/(\gamma-1)$, and $RT = p/\rho$, so $h = \frac{\gamma}{\gamma-1}\frac{p}{\rho}$.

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

Turn it upside down and that's the density ratio.
:::

With the density ratio in hand the rest follows quickly. Divide the momentum result by $p_1$, and use $\rho_1u_1^2/p_1 = \gamma M_1^2$ (which is only $a_1^2 = \gamma p_1/\rho_1$ written another way), to get $p_2/p_1 = 1 + \gamma M_1^2(1 - 1/r)$. Turning the density ratio upside down gives $1 - 1/r = 2(M_1^2 - 1)/\big((\gamma+1)M_1^2\big)$. The $M_1^2$ cancels, and

$$\frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)$$

For the downstream Mach number, $M_2^2 = u_2^2/(\gamma p_2/\rho_2)$, and substituting $u_2 = u_1/r$ and $\rho_2 = r\rho_1$ turns that into $M_2^2 = M_1^2\,(1/r)\,/\,(p_2/p_1)$, which is built from the same two ratios. Here they all are together.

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
  Write the density ratio $\rho_2/\rho_1$ across a normal shock in air ($\gamma = 1.4$) as a function of the upstream Mach number $M_1$.
lhs: \frac{\rho_2}{\rho_1}
symbols: {M: M_1}
catch:
  - {answer: (0.4 * M^2 + 2) / (2.4 * M^2), say: "That's upside down. It falls below 1 as the shock gets stronger, and a shock compresses."}
answer: 2.4 * M^2 / (0.4 * M^2 + 2)
answerTex: \frac{2.4\,M_1^2}{0.4\,M_1^2 + 2}
hints:
  - Put $\gamma = 1.4$ into $\dfrac{(\gamma+1)M_1^2}{(\gamma-1)M_1^2 + 2}$.
solution: |
  Start from the general relation and put in $\gamma = 1.4$, so that $\gamma + 1 = 2.4$ and $\gamma - 1 = 0.4$:

  $$\frac{\rho_2}{\rho_1} = \frac{(\gamma+1)M_1^2}{(\gamma-1)M_1^2 + 2} = \frac{2.4\,M_1^2}{0.4\,M_1^2 + 2}$$

  For large $M_1$ the 2 in the denominator stops mattering and this tends to $2.4/0.4 = 6$.
```

```problem
id: pitot-behind-the-shock
level: 2
params:
  M1: {range: [1.6, 3], step: 0.1}
  p1: {range: [6, 40], step: 1}
derived:
  p2: p1 * (1 + 2.8 / 2.4 * (M1^2 - 1))
  M2: sqrt((0.4 * M1^2 + 2) / (2.8 * M1^2 - 0.4))
  b: 1 + 0.2 * M2^2
  k: b^3.5
  p02: p2 * k
  p01: p1 * (1 + 0.2 * M1^2)^3.5
prompt: |
  This one is half done, and you finish it.

  A sounding rocket carries a pitot probe on its nose: an open tube facing straight forward, with a pressure gauge at its closed end, so that the air in its mouth is brought to rest. The rocket is at Mach ${{M1}}$ where the air pressure is ${{p1}}\,\text{kPa}$. What does the gauge read? ($\gamma = 1.4$)

  **First,** the air can't be warned that the tube is there, so a shock stands just ahead of its mouth, square to the flow. The pressure behind it is

  $$p_2 = {{p1}} \times \left(1 + 1.167\,({{M1}}^2 - 1)\right) \approx {{p2}}\,\text{kPa}$$

  **Second,** the shock relations give the Mach number there, $M_2 = {{M2}}$.

  **Third,** ask what still has to happen to the gas between the shock and the gauge, and whether it happens smoothly.
answer: p02
unit: kPa
hints:
  - Behind the shock the gas is still moving. The tube is what stops it.
  - A subsonic flow coming gently to rest is isentropic, so $p_0/p$ from [the compressible-flow lesson](lesson:compressible-flow) applies, at $M_2$.
solution: |
  Behind the shock the gas is subsonic but it hasn't stopped. It feels the tube ahead of it and slows down smoothly, with no second shock, so the rest of the way is isentropic and the gauge reads the stagnation pressure *behind* the shock:

  $$\frac{p_{0,2}}{p_2} = \left(1 + 0.2\,M_2^2\right)^{3.5} = \left(1 + 0.2 \times {{M2}}^2\right)^{3.5} \approx {{k}}$$

  $$p_{0,2} = {{p2}} \times {{k}} \approx {{p02:3}}\,\text{kPa}$$

  Forget the shock and use the isentropic formula on the oncoming air, and you'd expect ${{p01:3}}\,\text{kPa}$. The difference is the stagnation pressure the shock destroyed. Every supersonic air-data probe has to be corrected for it.
```

```problem
id: tip-temperature
level: 2
params:
  M: {range: [1.7, 2.7], step: 0.1}
  T: {choice: [217, 220, 223, 226]}
  lim: {choice: [390, 410, 430, 450]}
derived:
  pr: 1 + 2.8 / 2.4 * (M^2 - 1)
  rr: 2.4 * M^2 / (0.4 * M^2 + 2)
  T2: round(T * pr / rr)
  M2: sqrt((0.4 * M^2 + 2) / (2.8 * M^2 - 0.4))
  T0: T * (1 + 0.2 * M^2)
  margin: lim - T0
  size: abs(margin)
  naive: lim - T2
require: size > 8
prompt: |
  A supersonic target vehicle will cruise for several minutes at Mach ${{M}}$ through air at ${{T}}\,\text{K}$. The tip of its nose is a rounded piece of aluminum alloy that keeps its strength up to ${{lim}}\,\text{K}$.

  An analyst has used the shock relations to find that the air comes out of the shock ahead of the tip at ${{T2}}\,\text{K}$, and wants to compare that with the limit. How much margin does the tip have, in kelvins? Make it negative if the tip gets too hot. (The cruise is long enough for the metal to get as hot as the air can make it, and you can leave out what it radiates. $\gamma = 1.4$.)
answer: margin
unit: K
abs: 3
hints:
  - The air at the analyst's temperature is still moving. Is the air at the very tip?
  - What does a shock do to the stagnation temperature?
solution: |
  Air that touches the middle of the tip has been brought to rest, so what counts is a stagnation temperature. The analyst has stopped one step early. Behind the shock the air is at ${{T2}}\,\text{K}$ but still moving, and it warms further as it stops.

  You could follow it through the shock and then add that last step. There's a shorter way. No heat goes in or out in a shock, so the stagnation temperature is the same on both sides, and we can work it out from the air far ahead, as in [the compressible-flow lesson](lesson:compressible-flow):

  $$T_0 = T\left(1 + 0.2M^2\right) = {{T}} \times (1 + 0.2 \times {{M}}^2) \approx {{T0:4}}\,\text{K}$$

  The margin is ${{lim}} - {{T0:4}} \approx {{margin:3}}\,\text{K}$, against the ${{naive}}\,\text{K}$ the analyst would have reported. If it's negative the tip needs another material, or the vehicle a lower speed. The temperature goes up with $M^2$, so slowing down a little helps a good deal.
```

## Oblique shocks

A normal shock is the strongest kind there is, and it isn't what forms in front of a pointed nose. A wedge or a cone only asks the flow to turn through a small angle $\theta$, and the air can manage that with something milder: an [[oblique-shock]], a straight sheet that leans back from the tip at an angle $\beta$ to the oncoming flow. That angle is always larger than the Mach angle $\mu$ and smaller than $90^\circ$.

We can turn this into the problem we've just solved. Split the velocity of the oncoming air into two components, one running along the sheet and one going straight across it. Across a shock the pressure changes only in the direction through the sheet, so there's no force on the gas along the sheet, and the component along it goes through untouched. The component across it sees a sheet standing square to it, with a jump in pressure, and that's a normal shock. So all we need is the part of the upstream Mach number that points across the sheet:

$$M_{n,1} = M_1\sin\beta$$

::figure[An oblique shock on a wedge, drawn for Mach 3 and a 15° wedge. The oncoming flow splits into a part along the sheet, which goes through unchanged, and a part across it, which is the part that sees a normal shock.]{src="figures/supersonic-shocks-oblique.svg" alt="A wedge in a supersonic stream. A straight shock leans back from the tip at angle beta, steeper than the wedge angle theta. The oncoming velocity M1 is split at the shock into a component along the sheet and a component across it, M1 sine beta. Behind the shock the flow runs along the face of the wedge at M2."}

Feed $M_{n,1}$ into the normal-shock relations in place of $M_1$, and out come $p_2/p_1$, $\rho_2/\rho_1$ and $T_2/T_1$ for the oblique shock. For air, the pressure ratio is $1 + 1.167\,(M_1^2\sin^2\beta - 1)$.

The downstream Mach number takes one more step. The normal-shock formula for $M_2$, given $M_{n,1}$, returns only the normal component behind the sheet, $M_{n,2}$. Behind the shock the flow runs along the face of the wedge, which makes an angle $\beta - \theta$ with the sheet, so its normal component is its whole Mach number times $\sin(\beta - \theta)$. Turn that around and $M_2 = M_{n,2}/\sin(\beta - \theta)$.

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

```problem
id: tunnel-compressor
level: 3
cases:
  - {M1: 2.4, th: 10, be: 33, Mb: 2, kb: 0.721}
  - {M1: 2.4, th: 15, be: 38.2, Mb: 1.79, kb: 0.816}
  - {M1: 2.5, th: 12, be: 33.8, Mb: 2, kb: 0.72}
  - {M1: 2.5, th: 15, be: 36.9, Mb: 1.87, kb: 0.78}
  - {M1: 2.6, th: 10, be: 30.8, Mb: 2.17, kb: 0.641}
  - {M1: 2.6, th: 15, be: 35.8, Mb: 1.95, kb: 0.743}
  - {M1: 2.8, th: 12, be: 30.8, Mb: 2.25, kb: 0.607}
  - {M1: 2.8, th: 15, be: 33.9, Mb: 2.11, kb: 0.671}
  - {M1: 3, th: 12, be: 29.3, Mb: 2.41, kb: 0.538}
  - {M1: 3, th: 15, be: 32.2, Mb: 2.26, kb: 0.603}
derived:
  P: 1 + 2.8 / 2.4 * (M1^2 - 1)
  r: 2.4 * M1^2 / (0.4 * M1^2 + 2)
  Th: P / r
  k1: P / Th^3.5
  F1: 1 / k1
  Mn: M1 * sind(be)
  Pn: 1 + 2.8 / 2.4 * (Mn^2 - 1)
  rn: 2.4 * Mn^2 / (0.4 * Mn^2 + 2)
  Thn: Pn / rn
  kn: Pn / Thn^3.5
  k2: kn * kb
  F2: 1 / k2
prompt: |
  A supersonic wind tunnel runs in a closed loop. After the air has passed the rocket model it has to be slowed to a subsonic speed, sent through a compressor and used again. The compressor has to put back the stagnation pressure that was lost on the way around. We'll count only the loss in shocks, which is the biggest part, and take $\gamma = 1.4$.
steps:
  - ask: |
      A shock multiplies the static pressure by $P = p_2/p_1$ and the static temperature by $\Theta = T_2/T_1$. By what factor does it multiply the stagnation pressure? Use only $P$, $\Theta$ and $\gamma$.
    lhs: \frac{p_{0,2}}{p_{0,1}}
    answer: P / Th^(g / (g - 1))
    vars: {P: [1.2, 12], Th: [1.05, 3], g: [1.15, 1.6]}
    symbols: {Th: \Theta, g: \gamma}
    catch:
      - {answer: P * Th^(g / (g - 1)), say: "This grows with the strength of the shock, and the stagnation pressure has to fall. Which side has the bigger ratio of stagnation to static temperature?"}
      - {answer: P, say: "That's the static pressure. You need p0/p on each side as well."}
    hints:
      - On either side, $p_0/p = (T_0/T)^{\gamma/(\gamma-1)}$.
      - One of the two stagnation quantities doesn't change across a shock.
    solution: |
      On either side of the shock $p_0 = p\,(T_0/T)^{\gamma/(\gamma-1)}$. Divide the one behind by the one ahead. The shock is adiabatic, so $T_0$ is the same in both and cancels:

      $$\frac{p_{0,2}}{p_{0,1}} = \frac{p_2}{p_1}\left(\frac{T_1}{T_2}\right)^{\gamma/(\gamma-1)} = \frac{P}{\Theta^{\gamma/(\gamma-1)}}$$
  - ask: |
      The air passes the model at Mach ${{M1}}$ and is then slowed by a single normal shock at that Mach number. By what factor must the compressor raise the stagnation pressure?
    answer: F1
    tolerance: 0.03
    hints:
      - The shock relations give $P$, and $\Theta$ is $P$ divided by the density ratio.
      - The compressor has to undo the loss, so its factor is above 1.
    solution: |
      At Mach ${{M1}}$ the shock relations give $P = {{P}}$ and a density ratio of ${{r}}$, so $\Theta = {{P}}/{{r}} \approx {{Th}}$. With $\gamma = 1.4$ the exponent is 3.5:

      $$\frac{p_{0,2}}{p_{0,1}} = \frac{ {{P}} }{ {{Th}}^{3.5} } \approx {{k1:3}}$$

      The compressor has to undo that, so it must supply $1/{{k1:3}} \approx {{F1:3}}$.
  - ask: |
      Somebody proposes to put a ${{th}}^\circ$ ramp in the wall ahead of that shock. A chart says that the ramp's shock makes an angle of ${{be}}^\circ$ with the stream and that the air leaves it at Mach ${{Mb}}$. The normal shock then stands in this slower stream, and at Mach ${{Mb}}$ a normal shock keeps a fraction ${{kb}}$ of the stagnation pressure. What factor does the compressor need now?
    answer: F2
    tolerance: 0.015
    hints:
      - There are two losses now, one after the other. The second is given.
      - The ramp's shock acts only on the part of the stream that crosses it.
    solution: |
      The ramp's shock is a normal shock for the part of the stream that crosses it, $M_{n,1} = {{M1}} \times \sin {{be}}^\circ \approx {{Mn}}$. At that Mach number $P = {{Pn}}$ and $\Theta = {{Thn}}$, and

      $$\frac{p_{0,2}}{p_{0,1}} = \frac{ {{Pn}} }{ {{Thn}}^{3.5} } \approx {{kn:3}}$$

      so the ramp by itself costs very little. The air then goes through the second shock, and the two fractions multiply: ${{kn:3}} \times {{kb}} \approx {{k2:3}}$. The compressor needs $1/{{k2:3}} \approx {{F2:3}}$, where it needed ${{F1:3}}$ before.

      Two weaker shocks waste much less than one strong one, because the loss climbs so steeply with the Mach number. The air intakes of supersonic jets have ramps and cones in them for the same reason.
```

## From the wedge angle to the shock angle

All of that would be fine if we knew $\beta$, but what a designer knows is the wedge angle $\theta$. The two angles have to be connected somehow, and there are two facts left that we haven't used together: the velocity along the sheet is the same on both sides, and the mass that goes into the sheet comes out.

:::think
Call the velocity along the sheet $w$. The flow makes an angle $\beta$ with the sheet on the way in and $\beta - \theta$ on the way out. By what factor is the gas compressed? Find the density ratio from the two angles alone.

```formula
lhs: \frac{\rho_2}{\rho_1}
answer: tan(beta) / tan(beta - theta)
vars: [beta, theta]
symbols: {beta: \beta, theta: \theta}
catch:
  - answer: tan(beta - theta) / tan(beta)
    say: This is less than 1, so the shock would be thinning the gas out. Which side has the bigger normal velocity?
  - answer: sin(beta) / sin(beta - theta)
    say: That would be right if the whole speed were the same on both sides. It's only the part along the sheet that is.
```

---

Ahead of the sheet the component across it is $w\tan\beta$, and behind it's $w\tan(\beta - \theta)$. Mass conservation, $\rho_1u_1 = \rho_2u_2$ for these normal components, says that the normal velocity falls by the factor the density rises by, and $w$ cancels:

$$\frac{\rho_2}{\rho_1} = \frac{u_1}{u_2} = \frac{\tan\beta}{\tan(\beta - \theta)}$$
:::

And we know the density ratio already. It's the normal-shock one at $M_{n,1}$, so

$$\frac{\tan\beta}{\tan(\beta - \theta)} = \frac{(\gamma+1)M_1^2\sin^2\beta}{(\gamma-1)M_1^2\sin^2\beta + 2}$$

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
id: wedge-photograph
level: 3
cases:
  - {th: 10, be: 39.3, set: 2.2}
  - {th: 12, be: 41.6, set: 2.2}
  - {th: 15, be: 45.3, set: 2}
  - {th: 10, be: 35.8, set: 2.4}
  - {th: 12, be: 37.9, set: 2.2}
  - {th: 15, be: 41.3, set: 2.5}
  - {th: 10, be: 31.9, set: 2.7}
  - {th: 12, be: 33.8, set: 2.2}
  - {th: 15, be: 36.9, set: 2.8}
  - {th: 12, be: 30.8, set: 3}
  - {th: 15, be: 33.9, set: 3}
  - {th: 15, be: 32.2, set: 2.8}
derived:
  am: be - th
  r: tand(be) / tand(am)
  x: 2 * r / (2.4 - 0.4 * r)
  Mn: sqrt(x)
  M: Mn / sind(be)
  wrong: 1 / sind(be)
prompt: |
  A new wind tunnel has been set to Mach ${{set}}$, and nobody has yet checked that it gives it. The crew put a wedge in the stream whose face makes an angle of ${{th}}^\circ$ with the flow, and photograph it with an optical method that makes shocks visible. On the photograph a straight shock runs back from the tip of the wedge at ${{be:.1f}}^\circ$ to the oncoming flow. The gas is air, with $\gamma = 1.4$.

  What Mach number does the photograph say the tunnel is running at?
answer: M
hints:
  - The shock isn't a Mach wave, so $1/\sin\beta$ won't do. What do the two angles together tell you about the gas?
  - The two angles give the density ratio. Which normal Mach number has that density ratio?
solution: |
  The shock is stronger than a Mach wave, so $\sin\beta = 1/M$ doesn't apply. (It would give ${{wrong:3}}$.) But we have two angles, and between them they say how much the gas was compressed. The flow comes in at ${{be:.1f}}^\circ$ to the sheet and leaves at ${{be:.1f}} - {{th}} = {{am:.1f}}^\circ$, with the same velocity along the sheet, so

  $$\frac{\rho_2}{\rho_1} = \frac{\tan {{be:.1f}}^\circ}{\tan {{am:.1f}}^\circ} \approx {{r}}$$

  A normal shock compresses the gas by $r = 2.4M_n^2/(0.4M_n^2 + 2)$. Solve that for the Mach number across the sheet:

  $$M_n^2 = \frac{2r}{2.4 - 0.4r} \approx {{x}} \qquad\Longrightarrow\qquad M_n \approx {{Mn}}$$

  That's only the part of the stream that crosses the sheet, $M_n = M\sin\beta$. So

  $$M = \frac{ {{Mn}} }{\sin {{be:.1f}}^\circ} \approx {{M:3}}$$

  Compare that with the setting of ${{set}}$. The relation between $\theta$, $\beta$ and $M$ in the text gives the same number, solved for $M_1^2$. If the two disagree by more than a percent or two I'd believe the wedge, because it was in the stream and the setting wasn't.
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

:::think
Take one square meter of surface tilted at an angle $\delta$ to the stream, so that $\delta = 0$ is edge-on and $90^\circ$ is face-on. How many kilograms of air hit it each second, and how much velocity does each of them lose? From those two, find how far the pressure on the surface stands above the pressure $p_\infty$ of the undisturbed air.

```formula
lhs: p - p_\infty
answer: rho * v^2 * sin(delta)^2
vars: [rho, v, delta]
symbols: {rho: \rho, delta: \delta}
catch:
  - answer: rho * v^2 * sin(delta)
    say: That's one of the two things tilting does. You've counted either the smaller catch of air or the gentler hit. What about the other?
  - answer: rho * v^2 * sin(delta)^2 / 2
    say: Where does the half come from? Kinetic energy has one. Count momentum here.
  - answer: rho * v^2 * cos(delta)^2
    say: Try a surface lying edge-on to the stream. Should it feel the full push?
```

---

Seen from upstream the square meter looks smaller, an area of only $\sin\delta$, so the air that hits it each second is $\rho v\sin\delta$ kilograms. Each of those kilograms arrives with a velocity $v\sin\delta$ normal to the surface and loses all of it. The momentum taken out per second, per square meter, is the pressure rise on the surface:

$$\begin{aligned} p - p_\infty &= (\rho v\sin\delta)(v\sin\delta) \\ &= \rho v^2\sin^2\delta = 2q\sin^2\delta \end{aligned}$$

The sine is squared because tilting the surface does two things at once. Less air hits it, and each kilogram hits less hard.
:::

Divide by $q$ and we have a pressure coefficient:

$$C_p = \frac{p - p_\infty}{q} = 2\sin^2\delta$$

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

```problem
id: nose-length
level: 3
params:
  d: {choice: [0.36, 0.44, 0.56]}
  q: {range: [40, 70], step: 5}
  Dm: {range: [0.4, 1.8], step: 0.1}
  Lm: {range: [0.6, 1.8], step: 0.1}
derived:
  A: pi * d^2 / 4
  s2: Dm / (2 * q * A)
  sn: sqrt(s2)
  del: asind(sn)
  L: d / (2 * tand(del))
  room: Lm - L
  size: abs(room)
require: [del > 8, del < 20, size > 0.07, size < 0.8]
prompt: |
  You're laying out the nose of a sounding rocket ${{d}}\,\text{m}$ in diameter. It's to be a plain cone with a sharp tip and a base as wide as the body. The rocket is at about Mach 6 when the dynamic pressure on it is ${{q}}\,\text{kPa}$, and at that moment the pressure drag of the nose mustn't be more than ${{Dm:.1f}}\,\text{kN}$. A first estimate of the drag will do. The payload group wants a short nose, because everything has to fit under the roof of the assembly building, and they've allowed you ${{Lm:.1f}}\,\text{m}$ from base to tip.

  Can both be satisfied? Answer with the length left over between the shortest nose that meets the drag limit and the longest that fits, in meters. Make it negative if no cone will do.
answer: room
unit: m
abs: 0.03
hints:
  - A short nose is a blunt one. How blunt may it be?
  - At this Mach number the air behaves almost like separate particles hitting the surface. What drag coefficient does that give a cone?
solution: |
  The length limit is plain enough, so the work is in the drag limit: how steep may the cone be? At Mach 6 the shock lies close to the surface and the Newtonian estimate is a fair first one, $C_D = 2\sin^2\delta$ on the base area. With $A = \pi \times {{d}}^2/4 = {{A}}\,\text{m}^2$, the limit $D = C_D\,q\,A$ gives

  $$\sin^2\delta = \frac{D}{2qA} = \frac{ {{Dm:.1f}} }{2 \times {{q}} \times {{A}} } \approx {{s2}} \qquad\Longrightarrow\qquad \delta \approx {{del}}^\circ$$

  Any steeper and there's too much drag. A cone of that half-angle on a base ${{d}}\,\text{m}$ across has a length of

  $$L = \frac{d/2}{\tan\delta} = \frac{ {{d}} }{2\tan {{del}}^\circ} \approx {{L:3}}\,\text{m}$$

  and that's the shortest one allowed. The room is ${{Lm:.1f}} - {{L:3}} \approx {{room:2}}\,\text{m}$. If it's negative, somebody has to give way.

  Even if it's positive I wouldn't spend all of it. At Mach 6 a proper calculation for a slender cone comes out something like a fifth above Newton's estimate, so the real shortest nose is about a tenth longer than this one.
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
prompt: |
  A colleague has sent you two notes. The first says: "The launcher's drag coefficient peaks at about 0.6 near Mach 1.1 and is down to 0.4 by Mach 2. So once we're through Mach 1 the drag is behind us." The second says: "The return capsule has a front like a dinner plate. Give it a slender cone like the launcher's and save all that drag."

  Reply to both. Say why the coefficient peaks where it does, and whether the drag *force* at Mach 2 is smaller than at Mach 1.1 if the two are compared at the same height, with a number. Then say what the shock does on each of the two noses, and why they shouldn't match.
rubric:
  - Shocks form and grow through the transonic range, then lean back toward the Mach cone and weaken relative to $q$, so the coefficient peaks near Mach 1
  - The drag force is $C_D\,q\,A$ and $q$ grows as $M^2$ at a fixed height, so at Mach 2 the force is about 2.2 times what it was at Mach 1.1
  - A slender cone has a weak oblique shock attached to its tip, so little stagnation pressure is lost and the drag is low
  - A blunt body has a detached bow shock that keeps the hottest gas off the surface, and a capsule wants the drag because it has to slow down
solution: |
  The coefficient first. Below about Mach 0.8 there are no shocks and it's roughly constant. Through the transonic range pockets of supersonic flow appear on the body and end in shocks, the shocks grow, and wave drag is added to the rest. Once the whole flow is supersonic the shocks lean back toward the Mach cone, and the pressure rise across them gets smaller in proportion to the dynamic pressure. So $C_D$ comes down.

  But the coefficient isn't the force. The force is $D = C_D\,q\,A$, and at one height $q$ goes up as $M^2$. From Mach 1.1 to Mach 2 that gives

  $$\frac{D_2}{D_{1.1}} = \frac{0.4 \times 2^2}{0.6 \times 1.1^2} \approx 2.2$$

  so the drag more than doubles while the coefficient falls by a third. On a real ascent the rocket is higher by the time it reaches Mach 2, and it's the thinning air that brings the drag down in the end.

  As for the noses, a launcher wants as little drag as it can get. Its slender cone turns the air through a small angle, so the shock is oblique, attached to the tip and weak, and little stagnation pressure is lost in it.

  A capsule has to slow down and survive. Its face is too steep for an attached shock, so a bow shock stands off ahead of it, square to the flow on the axis. That means a lot of drag, which slows the capsule while it's still high up in thin air, and it keeps the hottest gas at a distance from the wall. Put a slender cone on it and it would go deeper before it slowed, with the hot shock right against its skin.
```

:::recap
- Above Mach 1, disturbances are confined to a Mach cone of half-angle $\mu$, with $\sin\mu = 1/M$.
- A normal shock slows the flow to subsonic speed and raises $p$, $\rho$ and $T$ by amounts fixed by $M_1$. The density jump is limited to $(\gamma+1)/(\gamma-1) = 6$.
- Shocks always compress, because the entropy can't go down across them. The entropy they add shows up as a loss of stagnation pressure.
- An oblique shock is a normal shock acting on $M_1\sin\beta$, and so is much weaker. A blunt body has a detached bow shock, and a convex corner produces an expansion fan.
- Wave drag peaks in the transonic range. Noses are slender for ascent and blunt for reentry.
:::
