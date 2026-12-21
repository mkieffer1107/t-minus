---
id: units-estimation
title: Units, Dimensions and Estimation
summary: Dimensional analysis, unit conversion and order-of-magnitude estimates, the checks that catch an error before it reaches hardware.
minutes: 24
prereqs:
  - how-this-works
objectives:
  - Check any equation for dimensional consistency
  - Convert between SI and the other units common in aerospace (lbf, psi, nmi, slug)
  - Make an order-of-magnitude estimate with stated assumptions
  - Report results with a sensible number of significant figures
terms:
  - dimensional-analysis
  - si-units
  - order-of-magnitude
  - significant-figures
  - pound-force
notes: "Opening: Mars Climate Orbiter (lbf·s vs N·s). Worked estimate: how much propellant does a Falcon 9
  burn per second? Problems: unit conversions with parameters, dimension checks (expression type: what
  combination of rho, v, A has units of force?), estimates (self)."
---

In September 1999 the Mars Climate Orbiter arrived at Mars and was lost. It had flown for nine months and cost on the order of a hundred million dollars. It needed to pass above about 80 km, and it came in far too low, at roughly 57 km above the surface, where the atmosphere destroyed it.

Nothing on the spacecraft had broken. One team's software reported the impulse of the small thruster firings in pound-force seconds, and the navigation software that used those numbers expected newton-seconds. A pound-force is 4.45 N, so every firing went into the books 4.45 times smaller than it really was, and the error piled up for months. It was sitting there in the numbers the whole time, and nobody checked the units. The figure shows what that did. The navigators aimed for a pass well above the atmosphere, and the real trajectory, which they didn't know about, ran lower.

::figure[The arrival at Mars. Each misrecorded firing nudged the true path a little away from the one the navigators were tracking, and by arrival the difference put the orbiter's closest approach inside the atmosphere.]{src="figures/units-estimation-mco-pass.svg" alt="The arrival of the Mars Climate Orbiter. The planned path passes well above the planet; the actual path, lower because the navigation software underestimated the thruster firings for months, dips to about 57 km, below the lowest safe altitude of about 80 km, where the orbiter was lost."}

The habits that catch an error like that are simple. You keep track of dimensions, you convert units on purpose, and you estimate the answer before you calculate it. None of them is hard. But they're the first things people drop when they're short of time, and being short of time is when people make mistakes.

## Dimensions: the free error check

Every physical quantity has a **dimension**, which says what kind of thing it is, whatever units you happen to measure it in. A meter and a foot are different units, but both measure a length. Mechanics needs only three dimensions, mass $[M]$, length $[L]$ and time $[T]$, and everything else is built out of them.

| Quantity | Dimension | SI unit |
|---|---|---|
| velocity | $L\,T^{-1}$ | m/s |
| acceleration | $L\,T^{-2}$ | m/s² |
| force | $M\,L\,T^{-2}$ | N = kg·m/s² |
| pressure | $M\,L^{-1}\,T^{-2}$ | Pa = N/m² |
| energy | $M\,L^{2}\,T^{-2}$ | J = N·m |
| density | $M\,L^{-3}$ | kg/m³ |

**[[dimensional-analysis|Dimensional analysis]]** rests on one rule: an equation only means something if both sides have the same dimension. A speed can't equal an energy, any more than three apples can equal two hours.

Three things follow, and you'll use all of them. First, you can only add or subtract quantities of the same dimension. A thrust plus a mass means nothing. Second, whatever goes inside $\exp$, $\ln$, $\sin$ and their relatives has to be dimensionless. You can see why from the series $e^x = 1 + x + x^2/2 + \dots$: if $x$ were a length, you'd be adding a pure number to a length to an area. (Angles count as dimensionless.) Third, and this is the one I'd make a reflex, check the dimensions of anything you derive before you trust it.

Let's try that on the [[rocket-equation|rocket equation]], $\Delta v = v_e \ln(m_0/m_f)$. The left side is a velocity. On the right, a velocity multiplies the logarithm of one mass divided by another. That ratio has no dimension, so the logarithm is happy and the right side is a velocity too. It passes. Now suppose I'd slipped and written $\ln(m_0 - m_f)$. That's the logarithm of a mass, and the check fails on the spot, before a single number has gone in.

:::think
Dynamic pressure, the load that peaks at Max-Q, depends on the air density $\rho$ and the speed $v$. Suppose it's a product of powers of the two, $p \propto \rho^a v^b$. Can you find $a$ and $b$ from dimensions alone?

---

A pressure has dimension $M\,L^{-1}\,T^{-2}$. Density is $M\,L^{-3}$ and speed is $L\,T^{-1}$, so we need

$$M^{a}\,L^{-3a + b}\,T^{-b} = M^{1}\,L^{-1}\,T^{-2}$$

Match one dimension at a time. Only the density has any mass in it, and a pressure has mass to the first power, so $a = 1$. Only the speed has any time in it, and a pressure goes as $T^{-2}$, so $b = 2$. That uses up both exponents, and the lengths have to come out right on their own or the guess was wrong. They do: $-3(1) + 2 = -1$, which is what a pressure has. So $p \propto \rho v^2$, and that's the dynamic pressure $q = \tfrac12\rho v^2$ of [drag, lift and dynamic pressure](lesson:aero-forces), up to a pure number.

The $\tfrac12$ is the part dimensional analysis can't give you. A pure number has no dimension, so it's invisible to the whole method. You get the form of the law, and the constant still has to come from a theory or an experiment.
:::

That argument is short enough to do in your head, and it's worth getting quick at. Take it one step further: multiply this pressure by an area and you get the scale of an aerodynamic force, $\rho v^2 A$. That's where the drag equation comes from, and the same few lines give you a quick check on any formula for an aerodynamic force someone hands you.

```problem
id: force-combination
type: expression
level: 2
vars: {rho: [0.1, 1.5], v: [10, 500], A: [0.5, 12]}
prompt: |
  A flow of density `rho` (kg/m³) moves past an area `A` (m²) at speed `v` (m/s). What product of powers of `rho`, `v` and `A`, with no numerical factor in front, has the dimensions of a **force**?
answer: rho * v^2 * A
answerTex: \rho\,v^{2}\,A
hints:
  - A force is $M\,L\,T^{-2}$. Only the density has mass in it, so the density has to appear to the first power.
  - The time exponent then fixes the power of $v$, and the length exponent fixes the power of $A$.
solution: |
  Write the product as $\rho^{a} v^{b} A^{c}$. Its dimension is $M^{a}\,L^{-3a+b+2c}\,T^{-b}$, and we want that to be $M\,L\,T^{-2}$. Match one dimension at a time:

  - mass: $a = 1$
  - time: $b = 2$
  - length: $-3 + 2 + 2c = 1$, so $c = 1$

  So it's $\rho v^2 A$. Put a half and a drag coefficient in front and you have the drag equation.
```

## The other units of aerospace

SI is the system to calculate in. Its base units are the meter, the kilogram and the second, and the derived units carry no stray factors: a newton is a kilogram times a meter per second squared, and that's all it is. But aerospace grew up in several countries at once, and its data sheets are full of other units. You'll need to read them fluently, so here are the ones you'll meet most.

| Unit | Quantity | In SI |
|---|---|---|
| pound-mass (lbm) | mass | 0.4536 kg |
| [[pound-force]] (lbf) | force: the weight of 1 lbm at standard gravity | 4.448 N |
| slug | mass: accelerates at 1 ft/s² under 1 lbf | 14.59 kg |
| foot | length | 0.3048 m |
| psi | pressure, lbf per square inch | 6,895 Pa |
| nautical mile (nmi) | length, one minute of latitude | 1,852 m |
| knot | 1 nmi per hour | 0.5144 m/s |

Two things here need care. The first is the pound, which is really two units sharing one name. The lbm is a mass and the lbf is a force, and a data sheet that just says "lb" leaves you to guess which it means.

The second is a habit of engineers in the United States. They often write Newton's second law with a conversion constant in it, $F = ma/g_c$, where $g_c$ is chosen so that 1 lbm weighs 1 lbf at the surface. If you use it every day, it's convenient. If you don't, it's an easy way to make a mistake. The slug is there so that you can write $F = ma$ in US units with no constant at all.

:::rule[Converting without errors]
1. Convert every input to SI as soon as you read it.
2. Do all the calculation in SI.
3. Convert the answer back only if someone needs it in other units.
4. Write the units at every step and treat them as algebra: multiply by a fraction equal to 1, such as $\dfrac{4.448\,\text{N}}{1\,\text{lbf}}$, so that the unit you don't want cancels.
:::

For a sense of scale: one Merlin 1D engine gives 845 kN at sea level, which is $845{,}000 / 4.448 \approx 190{,}000$ lbf. The whole first stage of a Falcon 9 gives 7,607 kN, about 1.7 million lbf. And a helium bottle at 3,000 psi is at $3{,}000 \times 6{,}895 \approx 2.07\times10^{7}\,\text{Pa}$, or 20.7 MPa.

:::think
Specific impulse, the number that says how well an engine uses its propellant, is quoted in **seconds**, and yet it's tied to a speed by $v_e = I_{sp}\,g_0$. A measure of efficiency that comes out in units of time is an odd thing. Where do the seconds come from? And what would the number come out as if you worked it in US units?

---

The seconds come straight from the definition. Specific impulse is the thrust divided by the *weight* of propellant the engine burns each second:

$$I_{sp} = \frac{F}{\dot m\,g_0}$$

On top is a force, in newtons. Underneath is a weight per second, in newtons per second. The newtons cancel and seconds are left. Read literally, $I_{sp}$ is the number of seconds for which one kilogram of propellant, burned steadily, could produce a thrust equal to its own weight.

To get from there to a speed we need one more fact, which the next section uses too: the thrust of an engine is the momentum it gives its exhaust each second, $F = \dot m v_e$. Put that on top and the $\dot m$ cancels, leaving $I_{sp} = v_e/g_0$. So multiplying by $g_0$ gives you back an exhaust speed.

Now US units. The top of the ratio is a force and the bottom is a force per second, so whatever conversion factor you'd apply to one, you apply to the other, and it cancels. In US units $I_{sp} = F[\text{lbf}] / \dot m[\text{lbm/s}]$, since 1 lbf is by definition the weight of 1 lbm, and you get the same number of seconds. That's why the unit has survived: 282 s means the same thing in Huntsville, Toulouse and Tsukuba. We'll meet it properly in [specific impulse and propellant choices](lesson:specific-impulse).
:::

```problem
id: lbf-to-newtons
level: 1
quick: true
params:
  F: {log: [500, 2000000], sig: 2}
derived:
  N: F * 4.4482216
  kN: N / 1000
prompts:
  - |
    A data sheet gives an engine's thrust as ${{F}}\,\text{lbf}$. What is that in kilonewtons?
  - |
    A thruster built in the United States is rated at ${{F}}$ pounds-force. What is that in kN? (1 lbf = 4.448 N.)
answer: kN
unit: kN
hint: Multiply by the number of newtons in a pound-force to get newtons, then divide by 1,000.
solution: |
  Multiply by a fraction equal to 1 so that the lbf cancels:

  $${{F}}\,\text{lbf} \times \frac{4.4482\,\text{N}}{1\,\text{lbf}} \approx {{N:4}}\,\text{N} = {{kN:4}}\,\text{kN}$$
```

```problem
id: psi-to-mpa
level: 1
params:
  p: {range: [50, 4500], step: 50}
derived:
  mpa: p * 6894.757 / 1e6
  pa: p * 6895
prompt: |
  A tank is pressurized to ${{p}}\,\text{psi}$. What is that in megapascals? (1 psi = 6,895 Pa.)
answer: mpa
unit: MPa
solution: |
  Each psi is 6,895 Pa, so

  $${{p}} \times 6{,}895\,\text{Pa} = {{pa:e2}}\,\text{Pa} = {{mpa:3}}\,\text{MPa}$$

  For a sense of scale, the atmosphere at sea level is about 14.7 psi, or 0.101 MPa.
```

```problem
id: isp-from-lbf
level: 2
params:
  F: {range: [150000, 220000], step: 5000}
  mdot: {range: [560, 720], step: 10}
derived:
  Fn: F * 4.4482216
  mn: mdot * 0.45359237
  isp: Fn / (mn * g0)
  ratio: F / mdot
prompt: |
  A data sheet lists an engine's sea-level thrust as ${{F}}\,\text{lbf}$ and its propellant flow as ${{mdot}}\,\text{lbm/s}$. Convert both to SI and work out the specific impulse, $I_{sp} = F/(\dot m\,g_0)$, in seconds.
answer: isp
unit: s
hints:
  - 1 lbm = 0.4536 kg and 1 lbf = 4.448 N. Convert both before you divide.
  - Then compare your answer with $F/\dot m$ worked out from the data-sheet numbers just as they are.
solution: |
  Convert both first. The thrust is ${{F}} \times 4.4482 \approx {{Fn:5}}\,\text{N}$ and the flow is ${{mdot}} \times 0.45359 \approx {{mn:5}}\,\text{kg/s}$. Then

  $$I_{sp} = \frac{ {{Fn:5}} }{ {{mn:5}} \times 9.807} \approx {{ratio:4}}\,\text{s}$$

  Now divide the data-sheet numbers as they stand: ${{F}}/{{mdot}} = {{ratio:4}}$. It's the same answer, because 1 lbf is the weight of 1 lbm and the conversion constants cancel. In US units, $I_{sp}$ is just the thrust in lbf divided by the flow in lbm/s.
```

```problem
id: orbiter-impulse
level: 2
params:
  J: {range: [20, 400], step: 10}
derived:
  true: J * 4.4482216
  missing: true - J
  factor: true / J
prompt: |
  A thruster firing delivers ${{J}}\,\text{lbf·s}$ of impulse. The ground software logs the number ${{J}}$ but reads it as N·s. By how many N·s is the logged impulse too small?
answer: missing
unit: N·s
hint: Convert the true impulse to N·s first, then subtract the value the software assumed.
solution: |
  The true impulse is ${{J}} \times 4.4482 \approx {{true:.1f}}\,\text{N·s}$, and the software wrote down ${{J}}\,\text{N·s}$, so

  $$\text{missing} = {{true:.1f}} - {{J}} = {{missing:.1f}}\,\text{N·s}$$

  The logged value is too small by a factor of ${{factor:3}}$ every single time, and the error always has the same sign, so it never averages out. That's the Mars Climate Orbiter in miniature, and a unit check at the interface between two pieces of software is there to catch exactly this kind of systematic error.
```

## Estimating before calculating

Before we compute anything, we estimate it. An **[[order-of-magnitude]]** aims to land within a factor of two or three of the true value. You use round numbers, you say what you've assumed, and it takes about a minute with no tools. What it's for is noticing when a calculated answer comes out ten times too big.

The method is the same every time. Break the quantity into pieces you can guess, say what you assumed for each, multiply, and compare the result with anything you already know.

:::example[How much propellant does a Falcon 9 first stage burn each second?]
Estimate it from the vehicle's mass and a few round numbers, then check it against how long the stage burns.

---

Have a guess first. Tens of kilograms a second? Hundreds? Thousands? Then let's build it up.

Start with the mass. A rocket this size is about 550 t, or $5.5 \times 10^5\,\text{kg}$.

Next, the thrust. It has to beat the weight, and a typical margin at liftoff is a factor of about 1.4. The weight is $5.5\times10^5 \times 10 = 5.5\times10^6\,\text{N}$, so the thrust is about $1.4 \times 5.5 \times 10^6 \approx 7.7 \times 10^6\,\text{N}$. The published figure is 7.6 MN, so we're in good shape.

Then the exhaust speed. Engines burning kerosene and oxygen get a specific impulse of about 280 s at sea level, so $v_e = I_{sp}\,g_0 \approx 280 \times 10 = 2{,}800\,\text{m/s}$.

Now the flow rate, which is what we're after. Each second the engines throw $\dot m$ kilograms of gas backward at $v_e$, giving it a momentum $\dot m v_e$, and the reaction to that push is the thrust. The [momentum lesson](lesson:momentum-impulse) makes the argument properly. So $F = \dot m v_e$, and a quick dimension check agrees: kg/s times m/s is kg·m/s², a newton. Turn it around for $\dot m$:

$$\dot m = \frac{F}{v_e} \approx \frac{7.7\times10^{6}}{2.8\times10^{3}} \approx 2.8\times10^{3}\,\text{kg/s}$$

That's about 2.8 metric tons every second, or 300 kg/s for each of the nine engines.

Last, the check. At that rate the first stage's 411 t of propellant lasts about $411 / 2.8 \approx 150\,\text{s}$, and that's the two and a half minutes to MECO we saw in the [anatomy of a rocket](lesson:anatomy-of-a-rocket). Each input was good to perhaps 20%, so the answer is good to perhaps 30%, which is a long way better than a guess.
:::

That was a few lines of arithmetic, and it gave us the flow rate and a check against the burn time. I'd do this on a whiteboard before opening a spreadsheet, every time, because once the spreadsheet gives you a number it's hard to doubt it.

:::think
How long is the tank that holds 411 t of propellant, if it's a plain cylinder 3.66 m in diameter? The propellant is partly kerosene (about 800 kg/m³) and partly liquid oxygen (about 1,140 kg/m³). Estimate it with a single round density.

---

Both densities are near 1,000 kg/m³, the density of water, so take that, and 411 t then fills about $411\,\text{m}^3$. The cross-section is $\pi (3.66/2)^2 \approx 10.5\,\text{m}^2$, so the length is $411/10.5 \approx 39\,\text{m}$. The first stage is a little over 40 m long, so the tanks take up nearly all of it, just as the anatomy lesson suggested. We used one rough density and rounded the area, and still came within a few meters.
:::

The figure draws that tank to scale. Put 411 m³ in a cylinder of that diameter and you get a tube more than ten times as long as it is wide. Falcon 9's diameter was limited by what can be carried by road, so its propellant has to be stacked lengthwise, and that's why the stage comes out long and slender.

::figure[The tank of the estimate, drawn to scale: 411 m³ in a cylinder 3.66 m across is about 39 m long.]{src="figures/units-estimation-tank-scale.svg" alt="A scale drawing of a plain cylinder 3.66 m in diameter and 39 m long, the volume that holds 411 t of propellant at about 1,000 kg per cubic meter, lying on the ground beside a person 1.8 m tall."}

```problem
id: tank-length
level: 2
params:
  mp: {range: [60, 450], step: 10}
  d: {range: [2.5, 5], step: 0.1}
derived:
  V: mp * 1000 / 1000
  area: pi * d^2 / 4
  L: V / area
prompt: |
  Estimate the length of a cylindrical tank ${{d}}\,\text{m}$ in diameter that holds ${{mp}}\,\text{t}$ of propellant. Assume an average propellant density of $1{,}000\,\text{kg/m}^3$ and ignore the domed ends.
answer: L
unit: m
tolerance: 0.03
hint: The volume is the mass divided by the density, and the length is that volume divided by the circular cross-section.
solution: |
  First the volume: ${{mp}} \times 1{,}000\,\text{kg} / 1{,}000\,\text{kg/m}^3 = {{V}}\,\text{m}^3$.

  Then the area of the circle: $\pi ({{d}})^2/4 = {{area:5}}\,\text{m}^2$.

  The length is the volume spread over that area:

  $$L = \frac{ {{V}} }{ {{area:5}} } = {{L:3}}\,\text{m}$$
```

## How many figures to quote

An estimate is honest about how precise it is, and a calculated result should be too. A number should carry the precision of the quantities it came from and no more, and the count of [[significant-figures]] is how we say what that precision is. If the thrust is known to three figures (845 kN) and the specific impulse to three (282 s), the flow rate is good to about three figures, not the eight a calculator will happily show you.

In practice, carry two or three extra digits through the intermediate steps and round once, at the end. Quote an estimate to one or two figures: "about 2.8 t/s" is an honest statement, and "2,750.7 kg/s" isn't. Exact quantities don't limit the precision of a result at all. Those are the conversions that are definitions (1 inch is exactly 25.4 mm) and counts (nine engines).

Why fuss over this? Because a result that looks more precise than its inputs misleads whoever reads it, and they're likely to believe it.

```problem
id: sig-figs-burn
type: self
level: 2
prompt: |
  A spreadsheet reports that a second stage burns for $373.97\ldots\,\text{s}$, worked out from a propellant load of $107.5\,\text{t}$, a thrust of $981\,\text{kN}$ and $I_{sp} = 348\,\text{s}$. (a) How would you quote the result, and why? (b) Give a one-line order-of-magnitude check that would catch a result ten times too large.
rubric:
  - Quotes about 374 s, three significant figures to match the precision of the inputs, or "about six minutes" in conversation.
  - Does not quote the long string of digits from the spreadsheet.
  - The check uses round numbers, for example $\dot m \approx 1{,}000\,\text{kN}/3.4\,\text{km/s} \approx 300\,\text{kg/s}$ and $108\,\text{t}/0.3\,\text{t/s} \approx 360\,\text{s}$.
solution: |
  The thrust and the specific impulse have three significant figures each (the propellant load has four, which doesn't help), so the answer deserves three: about $374\,\text{s}$, or roughly six minutes if you're saying it out loud. Printing every digit the spreadsheet produced claims a precision that nothing upstream supports.

  For the check, round everything. The exhaust speed is $v_e \approx 348 \times 9.8 \approx 3{,}400\,\text{m/s}$, so the flow is $\dot m \approx 981\,\text{kN} / 3.4\,\text{km/s} \approx 290\,\text{kg/s}$, and the propellant lasts $107{,}500/290 \approx 370\,\text{s}$. A result of 3,700 s or 37 s would fail that at once.
```

:::recap
- Every quantity has a dimension. Both sides of an equation must match, you can only add quantities of the same dimension, and whatever goes inside $\exp$, $\ln$ and the trigonometric functions must be dimensionless.
- Dimensional analysis gives the form of a law (for example $q \propto \rho v^2$) but never its pure-number constant.
- Calculate in SI: convert the inputs as they arrive, do the work, and convert the answer only if someone needs it. 1 lbf = 4.448 N, 1 lbm = 0.4536 kg, 1 psi = 6.895 kPa, 1 nmi = 1,852 m. Specific impulse in seconds has the same value in every system of units.
- Estimate before computing: break the quantity into pieces you can guess, say what you assumed, and compare with something you know.
- Quote results to the precision of the inputs, and estimates to one or two figures.
:::
