---
id: atmosphere
title: The Atmosphere
summary: Why the air thins out exponentially as you climb, the one length that sets how fast, and where people have agreed to say space begins.
minutes: 32
prereqs:
  - fluids
  - thermo-gases
  - first-order-odes
exercises:
  - fluids
  - first-order-odes
objectives:
  - Derive the exponential atmosphere from hydrostatic balance and the ideal gas law
  - Use the scale height to estimate pressure and density at altitude, and judge how far to trust the estimate
  - Describe the layers of the standard atmosphere and what the standard atmosphere is used for
  - Explain what the Kármán line does and does not mean
terms:
  - scale-height
  - standard-atmosphere
  - karman-line
  - barometric-formula
  - troposphere
notes: "dp/dh = -ρ g with p = ρ R T gives a first-order ODE (callback). H ≈ 7-8.5 km. Half the atmosphere is below
  ~5.5 km. Widget: density/pressure/temperature vs altitude, standard atmosphere vs exponential model."
---

Shrink the Earth to a classroom globe 30 cm across, and 99% of its atmosphere becomes a film about 0.7 mm thick, roughly the thickness of a credit card.

A Falcon 9 has most of that air below it after a minute, and by the time its first stage shuts down, about two and a half minutes after liftoff, it's above 99.99% of it. Yet while the rocket is inside the film, the film decides when the engines throttle down, when the vehicle pitches over and when it can throw away its fairing, and on the way home the film is the only brake that costs no propellant.

To work with the atmosphere we need one short derivation and one number. We'll get both from a question that sounds too simple to ask: why doesn't the air fall to the ground?

## Why the air thins out

Air has weight. A cubic meter of it at sea level has a mass of about 1.2 kg, and gravity pulls on that as it pulls on anything else. So something must be holding it up.

Take a column of still air standing on the ground, and pick out of it a thin horizontal slab at altitude $h$, with area $A$ and thickness $dh$. The slab isn't accelerating, so the forces on it balance. Before we write anything down we can already say which way the answer has to go. The slab has weight, something has to hold it up, and the only thing available is the air underneath, which must be pushing up harder than the air on top pushes down. So the pressure has to fall as we go up, and it has to fall faster where the air is heavier.

::figure[A thin slab cut from a column of still air. Three forces act on it: the air below pushes up, the air above pushes down, and the slab's own weight pulls down. The push from below must be the larger by exactly the weight.]{src="figures/atmosphere-slab-balance.svg" alt="A vertical column of air standing on the ground, with a thin slab at height h picked out and enlarged. On the enlarged slab the pressure of the air below pushes up with p(h) times A, the pressure of the air above pushes down with p(h+dh) times A, and the slab's weight rho g A dh acts downward."}

Now let's put in the three forces. The air below pushes up with $p(h)\,A$. The air above pushes down with $p(h+dh)\,A$. And the slab's weight is its density times its volume times $g$, which is $\rho\,g\,A\,dh$. The upward force minus the two downward ones has to come to zero:

$$p(h)\,A - p(h+dh)\,A - \rho\,g\,A\,dh = 0$$

The difference $p(h+dh) - p(h)$ is the change in pressure from the bottom of the slab to the top, and we call it $dp$. The first two terms together are then $-A\,dp$, so the equation says $-A\,dp = \rho\,g\,A\,dh$. Divide both sides by $A\,dh$ and move the minus sign across:

$$\frac{dp}{dh} = -\rho\,g$$

That's our guess in symbols. The minus sign says the pressure falls as we climb, and the $\rho$ says it falls faster where the air is denser.

We've had this balance before. It's the [[hydrostatic-pressure]] balance that gave us the pressure at the bottom of a propellant tank in [the fluids lesson](lesson:fluids), $p = p_0 + \rho g h$ with $h$ measured downward from the surface. And it means the same thing here as it did there: the pressure at any height is the weight of everything above it, per square meter. Hold on to that sentence, because we'll use it again when we ask how much of the atmosphere is below us.

## The exponential atmosphere

In a tank of liquid oxygen the hydrostatic balance, $dp/dh = -\rho g$, would be the end of the story. A liquid hardly compresses, so $\rho$ is the same all the way down, the slope $dp/dh$ is the same everywhere, and the pressure grows in a straight line with depth. Air isn't like that. Squeeze air and it gets denser, so the air at the bottom of the column, which carries the weight of all the rest, is the densest air there is. The $\rho$ in our equation depends on the very pressure we're trying to find.

How does it depend on it? That's what the [[ideal-gas-law]] tells us. In the per-kilogram form we met in [the lesson on gases](lesson:thermo-gases) it reads

$$p = \rho R T$$

where $R = 287\,\text{J/(kg·K)}$ is the [[specific-gas-constant]] of air. Solve it for the density, $\rho = p/(RT)$, and put that into the hydrostatic balance in place of $\rho$:

$$\frac{dp}{dh} = -\frac{g}{RT}\,p$$

Look at what kind of equation this has become. The rate at which the pressure falls is proportional to the pressure itself. We've met that shape before, in [first-order ODEs](lesson:first-order-odes), where the excess temperature $y$ of a cooling part died away at a rate proportional to itself:

$$\frac{dy}{dt} = -\frac{y}{\tau} \quad\text{with the solution}\quad y = y_0\,e^{-t/\tau}$$

Ours has the height $h$ where that one had the time $t$, and the pressure $p$ where it had $y$.

:::think
Suppose the temperature $T$ is the same at every altitude, so that $g/(RT)$ is a constant. What is $p(h)$, and which combination of symbols plays the part that the time constant $\tau$ played?

---

Compare the two equations term by term. Where the cooling part had $1/\tau$, we have $g/(RT)$. So the thing that stands in for $\tau$ is the upside-down of that, and we'll give it a name:

$$H = \frac{RT}{g}$$

With it the equation reads $dp/dh = -p/H$, and we solve it the way we solved the other one. Divide both sides by $p$ and multiply by $dh$, so that everything about $p$ is on the left and everything about $h$ is on the right. Then integrate from the ground, where the pressure is $p_0$, up to height $h$:

$$\int_{p_0}^{p}\frac{dp}{p} = -\int_0^h \frac{dh}{H} \quad\Longrightarrow\quad \ln\frac{p}{p_0} = -\frac{h}{H} \quad\Longrightarrow\quad p = p_0\,e^{-h/H}$$

The left side is the integral of $1/p$, which is a logarithm, and the right side is just $-h/H$ because $H$ is a constant. The last step takes the exponential of both sides to undo the logarithm.

$H$ is a length, and it stands exactly where the [[time-constant]] $\tau$ stood in $e^{-t/\tau}$. Climb by one $H$ and the pressure drops by a factor of $e$, and it doesn't matter where the climb starts.
:::

So the pressure falls off exponentially,

$$p = p_0\,e^{-h/H}$$

and it's worth seeing why in plain terms, because this is the whole difference between an atmosphere and a tank of liquid. The equation $dp/dh = -(g/RT)\,p$ says that each meter of climb takes away the same *fraction*, $g/(RT)$, of whatever pressure is left. Near the ground that fraction is $9.81/(287 \times 288) \approx 1.2\times10^{-4}$, about 1.2% for every hundred meters. A quantity that loses a fixed fraction with each step decays exponentially. A liquid loses a fixed *amount* of pressure with each meter, and that gives a straight line.

I've slipped in an assumption, and you should know about it: the temperature was taken to be the same at every height. It isn't, and in the next two sections we'll find out how much that costs us.

:::key[The barometric formula]
For an atmosphere at constant temperature,

$$
\begin{gathered}
p(h) = p_0\,e^{-h/H}, \qquad \rho(h) = \rho_0\,e^{-h/H}, \\[4pt]
H = \frac{RT}{g}
\end{gathered}
$$

$H$ is the [[scale-height]]. At sea level $p_0 = 101.3\,\text{kPa}$ and $\rho_0 = 1.225\,\text{kg/m}^3$. This result is called the [[barometric-formula]].
:::

The density follows the same law as the pressure because, at constant temperature, $\rho = p/(RT)$ is just the pressure multiplied by a constant.

Now read $H = RT/g$ as a statement about planets. $T$ is on top, so a hot gas makes a deep atmosphere. $g$ is underneath, so strong gravity makes a shallow one. And a light gas makes a deep one too, because $R$ is the universal gas constant divided by the molar mass, and that's large when the molecules are light. The units come out right: $RT$ is in J/kg, which is $\text{m}^2/\text{s}^2$, and dividing by $g$ in $\text{m/s}^2$ leaves meters.

The extreme cases behave as they should, too. Switch gravity off and $H$ becomes infinite, which says the gas fills its container evenly, as a gas in a box does. Cool the gas toward absolute zero and $H$ shrinks to nothing, and all of it settles on the ground in a thin layer.

:::intuition[The Boltzmann factor]
Multiply the top and the bottom of $h/H$ by the mass $m$ of one molecule, and the exponent becomes $mgh/k_BT$, which is the molecule's gravitational potential energy divided by its thermal energy. If you've done statistical mechanics you'll recognize that. The barometric formula is the Boltzmann distribution for molecules in a gravitational field, and one scale height is about as high as a typical molecule's thermal energy can carry it.
:::

```problem
id: pressure-at-altitude
level: 1
quick: true
params:
  h: {range: [3, 30], step: 1}
  H: {choice: [7, 7.5, 8]}
derived:
  frac: exp(-h / H)
  p: 101.3 * frac
prompts:
  - |
    Treat the atmosphere as isothermal with a scale height of ${{H}}\,\text{km}$ and a sea-level pressure of $101.3\,\text{kPa}$. What is the pressure at an altitude of ${{h}}\,\text{km}$?
  - |
    A rocket is passing ${{h}}\,\text{km}$. Using $p = p_0\,e^{-h/H}$ with $p_0 = 101.3\,\text{kPa}$ and $H = {{H}}\,\text{km}$, estimate the ambient pressure around it.
answer: p
unit: kPa
hint: Keep $h$ and $H$ in the same unit. The exponent has to be a pure number.
solution: |
  Both lengths are in kilometers, so the exponent is just $h/H = {{h}} / {{H}}$, and the pressure is down to a fraction

  $$e^{- {{h}} / {{H}} } = {{frac:5}}$$

  of what it was at sea level. Multiply that by the sea-level pressure:

  $$p = 101.3 \times {{frac:5}} = {{p:3}}\,\text{kPa}$$
```

```problem
id: isothermal-expression
type: expression
level: 2
vars: {p0: [50000, 200000], g: [3, 12], h: [1000, 20000], R: [180, 300], T: [150, 300]}
prompt: |
  Write the pressure at altitude `h` in an isothermal atmosphere, in terms of the surface pressure `p0`, gravity `g`, the specific gas constant `R` and the temperature `T`. (Don't use the symbol $H$.)
answer: p0 * exp(-g * h / (R * T))
answerTex: p_0\,e^{-gh/(RT)}
hints:
  - Start from $dp/dh = -\rho g$ and replace $\rho$ using $p = \rho R T$.
  - The solution of $dp/dh = -p/H$ is $p_0 e^{-h/H}$. Now write out $H$.
solution: |
  Hydrostatic balance says $dp/dh = -\rho g$, and the gas law lets us swap the density for $p/(RT)$. That gives $dp/dh = -\dfrac{g}{RT}\,p$, which is exponential decay with scale height $H = RT/g$. So we write the solution with $H$ and then spell $H$ out:

  $$p = p_0\,e^{-h/H} = p_0\,e^{-gh/(RT)}$$

  It's worth checking the exponent. $gh$ is an energy per kilogram, and so is $RT$, so their ratio is a pure number, which is what an exponent has to be.
```

```problem
id: ambient-pressure-time
level: 3
params:
  v: {range: [200, 600], step: 50}
  pct: {choice: [10, 5, 1]}
  H: {choice: [7, 7.5]}
derived:
  tau: 1000 * H / v
  lnr: ln(100 / pct)
  t: tau * lnr
prompt: |
  A rocket climbs at a steady vertical speed of ${{v}}\,\text{m/s}$ through an isothermal atmosphere with $H = {{H}}\,\text{km}$. How long after liftoff does the ambient pressure outside the vehicle fall to ${{pct}}\%$ of its sea-level value?
answer: t
unit: s
hints:
  - Substitute $h = vt$ into the barometric formula. What is the time constant of the resulting exponential?
  - Then solve $e^{-t/\tau} = {{pct}}/100$ for $t$.
solution: |
  The rocket's altitude is $h = vt$. Put that into the barometric formula and the decay with height becomes a decay in *time*, with a time constant we can read off:

  $$p = p_0\,e^{-vt/H} = p_0\,e^{-t/\tau}, \qquad \tau = \frac{H}{v} = \frac{ {{H}} \times 1{,}000}{ {{v}} } = {{tau}}\,\text{s}$$

  The pressure is down to ${{pct}}\%$ when $e^{-t/\tau} = {{pct}}/100$. Take the logarithm of both sides and solve for $t$:

  $$t = \tau \ln\frac{100}{ {{pct}} } = {{tau}} \times {{lnr:4}} \approx {{t:3}}\,\text{s}$$

  This number matters to whoever designs the fairing and the interstage, because the air trapped inside them has to get out on the same timescale. If the vents are too small it can't escape fast enough, and the pressure difference loads the structure from the inside.
```

## One number to remember

How big is $H$? You can make a fair guess before calculating anything. Climbers near the top of Everest, at about 8.8 km, breathe air at roughly a third of sea-level pressure, and one scale height is the climb that brings the pressure down to $1/e$, which is 37%. So $H$ ought to be somewhere around 8 km.

Now put numbers into $H = RT/g$, with the sea-level temperature of $288\,\text{K}$:

$$H = \frac{287 \times 288}{9.81} \approx 8{,}400\,\text{m}$$

That agrees with the guess. But which temperature should we have used? The air gets colder higher up, about $217\,\text{K}$ between 11 and 20 km, and there the same formula gives $6.3\,\text{km}$. So the Earth doesn't have one scale height. It has a range of them, and you'll see anything from 6 to 8.5 km quoted, depending on which layer the person quoting it cares about.

For rough work we pick one value and remember it.

:::rule[The 7-kilometer rule]
For quick estimates take $H \approx 7\,\text{km}$. Pressure then falls by a factor of

- $e$ every 7 km,
- 2 every 5 km ($7\ln 2$),
- 10 every 16 km ($7\ln 10$).

Because the pressure is the weight of the air above, the same numbers give the fraction of the atmosphere still overhead.
:::

The last line of the rule is the sentence I asked you to hold on to. It turns $p = p_0\,e^{-h/H}$ from a statement about pressure into a statement about where the air is.

:::think
At what altitude is half of the atmosphere's mass below us? Use the 7-kilometer rule.

---

The pressure at any height is the weight of the air still above. If half the mass is below us, half is still above, so the pressure has halved:

$$\begin{aligned} e^{-h/H} &= \tfrac12 \\ h &= H\ln 2 = 7 \times 0.693 \approx 4.9\,\text{km} \end{aligned}$$

The rule rounds that to 5. The true figure is about 5.5 km. Either way, more than half of all the air on Earth is below the summit of Denali, and an airliner cruises above roughly three quarters of it.
:::

The same reasoning gives the other landmarks, and these are the true ones, worth remembering:

| Fraction of the atmosphere below | Altitude |
|:--:|:--:|
| 50% | 5.5 km |
| 90% | 16 km |
| 99% | 31 km |
| 99.9% | 48 km |

The 99% line at 31 km is where the film on the globe came from.

```problem
id: scale-height-worlds
level: 1
cases:
  - {body: "Earth, near the ground", R: 287, Tb: 285, g: 9.81}
  - {body: "Earth's lower stratosphere", R: 287, Tb: 220, g: 9.78}
  - {body: "Mars", R: 191, Tb: 210, g: 3.71}
  - {body: "Venus, near the surface", R: 191, Tb: 730, g: 8.87}
  - {body: "Titan", R: 290, Tb: 92, g: 1.35}
params:
  dT: {range: [-10, 10], step: 5}
derived:
  T: Tb + dT
  H: R * T / g / 1000
  Hm: R * T / g
prompt: |
  Estimate the scale height of the atmosphere for: **{{body}}**. Take the specific gas constant as ${{R}}\,\text{J/(kg·K)}$, the temperature as ${{T}}\,\text{K}$ and gravity as ${{g}}\,\text{m/s}^2$.
answer: H
unit: km
hint: $H = RT/g$ comes out in meters when everything goes in in SI units.
solution: |
  Put the three numbers into $H = RT/g$. With everything in SI units the quotient is in meters, and dividing by 1,000 gives kilometers:

  $$H = \frac{RT}{g} = \frac{ {{R}} \times {{T}} }{ {{g}} } = {{Hm:int}}\,\text{m} = {{H:3}}\,\text{km}$$

  It's worth comparing the worlds. Mars has cold, heavy carbon dioxide, which would make a shallow atmosphere, but its gravity is weak, and the weak gravity wins, so its thin atmosphere is deeper than Earth's. Titan has nitrogen at about 90 kelvin and a seventh of Earth's gravity, and its atmosphere reaches far out into space. A deep atmosphere gives an arriving spacecraft a long, gentle braking distance.
```

```problem
id: fraction-below
level: 2
params:
  pct: {choice: [50, 75, 90, 95, 99, 99.9]}
  H: {choice: [7, 7.5]}
derived:
  above: 1 - pct / 100
  inv: 1 / above
  h: H * ln(inv)
prompt: |
  Using an isothermal atmosphere with $H = {{H}}\,\text{km}$, find the altitude below which ${{pct}}\%$ of the atmosphere's mass lies.
answer: h
unit: km
hints:
  - The pressure at any altitude is the weight, per square meter, of the air still above.
  - So the fraction of the mass that's above a given altitude is $p/p_0 = e^{-h/H}$.
solution: |
  If ${{pct}}\%$ of the mass is below us, the fraction still overhead is ${{above}}$. The pressure is the weight of the air overhead, so that fraction is also $p/p_0$. Set the exponential equal to it and take the logarithm of both sides to get $h$ out of the exponent:

  $$e^{-h/H} = {{above}} \quad\Longrightarrow\quad h = H\ln\frac{1}{ {{above}} } = {{H}} \times \ln({{inv}}) = {{h:3}}\,\text{km}$$
```

## How far to trust it

We built the exponential on a constant temperature that the real atmosphere doesn't have, and then rounded $H$ to 7 km. So let's see how wrong it is. This table sets the rule against the true values, which come from the standard atmosphere we'll meet in the next section.

| Altitude (km) | True $p/p_0$ | $e^{-h/7\,\text{km}}$ | True $\rho/\rho_0$ |
|:--:|:--:|:--:|:--:|
| 5.5 | 0.50 | 0.46 | 0.57 |
| 12 | 0.19 | 0.18 | 0.25 |
| 20 | 0.055 | 0.057 | 0.073 |
| 30 | 0.012 | 0.014 | 0.015 |
| 50 | $7.9\times10^{-4}$ | $7.9\times10^{-4}$ | $8.4\times10^{-4}$ |
| 80 | $1.0\times10^{-5}$ | $1.1\times10^{-5}$ | $1.5\times10^{-5}$ |

Compare the second and third columns. For pressure, $p = p_0\,e^{-h/H}$ with $H = 7\,\text{km}$ stays within about 20% of the truth while the pressure itself falls through five orders of magnitude. I think that's very good for something you can work out in your head.

Density is another matter. Compare the third column with the fourth, and the rule reads low at every altitude, by as much as 30%. Why should the same exponential do well for pressure and badly for density? The gas law, $\rho = p/(RT)$, has the answer. The air up there is colder than the air at the ground, and at a given pressure colder air packs more kilograms into each cubic meter. The exponential knows nothing about that. But we do, and we can put it back in.

:::example[Air density at maximum aerodynamic load]
A launch vehicle such as the Falcon 9 feels its greatest aerodynamic load near 12 km, where the air temperature is about $217\,\text{K}$. Estimate the air density there.

---

The quick way is to apply the exponential straight to the density:

$$\rho \approx 1.225 \times e^{-12/7} = 1.225 \times 0.180 = 0.22\,\text{kg/m}^3$$

The better way takes two steps. First we use the exponential for the pressure, which is what it's good at:

$$p \approx 101.3 \times 0.180 = 18.2\,\text{kPa}$$

Then we turn that pressure into a density with the gas law, using the temperature the air really has at 12 km. The pressure has to go in in pascals:

$$\rho = \frac{p}{RT} = \frac{18{,}200}{287 \times 217} = 0.29\,\text{kg/m}^3$$

The standard atmosphere gives $0.31\,\text{kg/m}^3$.

So the quick estimate is 30% low, and the two-step one is within 7%. Whether 30% matters depends on what you're doing with the number. It's fine for deciding whether drag is negligible. It isn't good enough for sizing a fairing.
:::

```problem
id: density-two-step
level: 2
cases:
  - {h: 12, Tb: 217}
  - {h: 16, Tb: 217}
  - {h: 20, Tb: 217}
  - {h: 25, Tb: 222}
  - {h: 30, Tb: 227}
  - {h: 40, Tb: 250}
  - {h: 50, Tb: 271}
params:
  dT: {range: [-3, 3], step: 1}
derived:
  T: Tb + dT
  p: 101300 * exp(-h / 7)
  rho: p / (287 * T)
  rhog: 1000 * rho
prompt: |
  Estimate the air density at ${{h}}\,\text{km}$, where the temperature is about ${{T}}\,\text{K}$. Use the exponential model for *pressure* ($p_0 = 101.3\,\text{kPa}$, $H = 7\,\text{km}$) and then the gas law with $R = 287\,\text{J/(kg·K)}$. Give the answer in grams per cubic meter.
answer: rhog
unit: g/m³
hints:
  - First find the pressure in pascals from $p = p_0 e^{-h/H}$.
  - Then $\rho = p/(RT)$, which comes out in kg/m³. Multiply by 1,000 for grams.
solution: |
  First the pressure, which is what the exponential is good at. Work in pascals so the gas law comes out in SI units:

  $$p = 101{,}300 \times e^{- {{h}} / 7} = {{p:5}}\,\text{Pa}$$

  Now the density, from the gas law with the temperature the air really has up there:

  $$\rho = \frac{p}{RT} = \frac{ {{p:5}} }{287 \times {{T}} } = {{rho:3}}\,\text{kg/m}^3 = {{rhog:3}}\,\text{g/m}^3$$

  A two-step estimate like this one is typically within 10 to 20% of the standard atmosphere. If we'd applied the exponential straight to the density, we could have been 30% low.
```

## The real atmosphere, in layers

So far the temperature has been a nuisance that spoils the [[barometric-formula|barometric formula]]. It's more interesting than that. The way it changes with height divides the atmosphere into layers, and each layer has its own reason for being as warm or as cold as it is.

| Layer | Altitude | Temperature | Why |
|---|---|---|---|
| [Troposphere](term:troposphere) | 0–11 km | falls 6.5 K per km, to 217 K | heated from below by the ground |
| Stratosphere | 11–50 km | steady, then rises to 271 K | ozone absorbs ultraviolet sunlight |
| Mesosphere | 50–85 km | falls again, to about 187 K | little absorbs here; it radiates to space |
| Thermosphere | above 85 km | rises to 1,000 K and beyond | absorbs the Sun's extreme ultraviolet |

The troposphere holds about three quarters of the atmosphere's mass and nearly all of its weather.

The thermosphere's 1,000 K needs a word, because spacecraft fly in it and don't melt. The temperature is real in the sense that the molecules are moving that fast. But the gas is so thin that there are hardly any molecules to hit you, so it carries almost no heat. A spacecraft up there is cooled by its own radiation and is hardly warmed by the air at all.

Engineers have a practical problem with all this. Two people computing the drag on the same rocket need to use the same air, or their answers won't agree. So they use a [[standard-atmosphere]], a published model of an average mid-latitude day. It's built the same way as our exponential, with one more ingredient. You start from the sea-level values, you prescribe a temperature profile made of straight-line segments (the table above, more or less), and you integrate the hydrostatic balance, $dp/dh = -\rho g$, upward one layer at a time. The version used in this course, and in most aerospace work, is the 1976 US Standard Atmosphere.

The figure below plots it. Slide the altitude to read off its values, then change the scale height of the exponential and watch where it hugs the true curve and where it drifts away.

::widget{name="atmosphere-profile"}

:::think
In the troposphere the temperature falls steadily with height. Does the pressure there fall faster or more slowly than it would in an isothermal atmosphere held at the sea-level temperature?

---

Faster. The local scale height is $H = RT/g$, and it shrinks as the air cools, from 8.4 km at the ground to 6.3 km at the top of the troposphere. So each kilometer of climb costs a slightly larger fraction of the remaining pressure than the kilometer before it did.

When the temperature falls in a straight line, the hydrostatic equation $dp/dh = -(g/RT)\,p$ can still be solved exactly, and the exponential turns into a power law. The derivation below does it.
:::

:::derivation[The troposphere's power law]
Let the temperature fall linearly, $T = T_0 - Lh$, with $L = 6.5\,\text{K/km}$. We start from the same equation as before, $dp/dh = -(g/RT)\,p$, only now $T$ depends on $h$. It still separates. Divide by $p$, multiply by $dh$, and write $T$ out:

$$\frac{dp}{p} = -\frac{g}{R}\,\frac{dh}{T_0 - Lh}$$

The left side integrates to $\ln(p/p_0)$, as it did before. For the right side, notice that the denominator is the temperature itself, and that $T = T_0 - Lh$ changes by $dT = -L\,dh$. So $dh = -dT/L$, and the integral over height becomes an integral of $dT/T$, from $T_0$ at the ground to $T_0 - Lh$ at height $h$. The two minus signs cancel and we get a logarithm of the temperature ratio:

$$\ln\frac{p}{p_0} = \frac{g}{RL}\,\ln\frac{T_0 - Lh}{T_0} \quad\Longrightarrow\quad p = p_0\left(1 - \frac{Lh}{T_0}\right)^{g/(RL)}$$

The last step uses $a\ln x = \ln x^a$ and then takes the exponential of both sides.

Let's try it. For air the exponent is $g/(RL) = 9.81/(287 \times 0.0065) \approx 5.26$, with $L$ in kelvin per meter. At 11 km the bracket is $1 - 71.5/288 = 0.752$, and the pressure is $0.752^{5.26} = 0.223$ of its sea-level value. That's the standard-atmosphere figure, which it should be, since this is how the standard atmosphere's lowest layer is computed.
:::

:::warning[The standard atmosphere is not the weather]
On a real day the density at a given altitude can differ from the standard by several percent, and by more than 10% in extreme seasons and latitudes. The standard also has no wind in it. That's why launch teams fly weather balloons before every launch: the loads on the vehicle depend on the air that's actually there.
:::

## Where space begins

The exponential never reaches zero. So the atmosphere has no top, and any line we draw across it and call the edge of space is a convention.

::figure[The Earth's surface, the air, the 100 km line and the Space Station's orbit, all at the same scale. Ninety-nine percent of the air lies in the thin shaded band at the bottom; the station flies four times higher than the 100 km line and still meets a trace of gas.]{src="figures/atmosphere-to-scale.svg" alt="A 2,000-kilometer stretch of the Earth's surface drawn to scale, with the layer that holds 99 percent of the air (below 31 km), the 100 km Kármán line and the 400 km orbit of the Space Station at their true heights. The layer of air is a thin band, and the station orbits four times higher than the Kármán line."}

The drawing puts this lesson's numbers at their true scale over a 2,000-kilometer stretch of ground. At that scale the air a launch vehicle has to worry about is a thin band, and the Earth curves away over the width of the picture by about as much as the 100 km line stands above the ground.

The best-known convention is the [[karman-line]], at 100 km. Theodore von Kármán's argument for it was about wings. The thinner the air, the faster a wing has to fly to hold an aircraft up. Go high enough and the speed it needs comes close to orbital speed, and at orbital speed a vehicle stays up with no wings at all, because it's falling around the Earth. Above that altitude, he argued, aeronautics gives way to astronautics.

The trouble is that the altitude where this happens depends on the vehicle. Kármán's own estimate, in the 1950s, came out nearer 84 km. The FAI, the body that certifies aviation records, rounded it up to 100 km. The United States awards astronaut wings above 50 miles, which is 80 km. None of these numbers is wrong, because none of them marks a physical edge.

There are two things the line does *not* mean, and people take it to mean both.

It doesn't mean the air stops there. At 100 km the density is about half a millionth of its sea-level value. At the 400 km of the International Space Station it's smaller again by a factor of roughly 200,000, and that's still enough to drag the station down by a couple of kilometers a month. It has to be reboosted regularly, and we'll work out why in [the lesson on orbital perturbations](lesson:perturbations).

And it doesn't mean orbit starts there. Getting to 100 km and staying in space are very different things to achieve, and a rough count of the energy shows how different.

:::think
Compare the energy needed to lift one kilogram to 100 km with the kinetic energy of one kilogram moving at low-orbit speed, $7.8\,\text{km/s}$. Roughly what fraction is the first of the second?

---

Lifting a kilogram through a height $h$ takes $gh \approx 9.8 \times 100{,}000 = 980{,}000\,\text{J}$, about 1 MJ.

A kilogram in orbit has kinetic energy $\tfrac12 v^2 = \tfrac12 \times 7{,}800^2 \approx 30{,}400{,}000\,\text{J}$, about 30 MJ.

So getting up to space is about 3% of the job. The other 97% is moving sideways fast enough to stay there. A vehicle that only climbs to 100 km comes straight back down a few minutes later.
:::

That 3% is the thing to carry into the rest of this part of the course. Space is close, an hour's drive if you could drive straight up. Orbit is far, and what makes it far is speed. The atmosphere matters to us because a rocket has to cross it while it's building that speed, and has to cross it again, at full speed, to come home.

The next lesson takes up [what the air does to a vehicle moving through it](lesson:aero-forces).

:::recap
- Hydrostatic balance, $dp/dh = -\rho g$, together with the ideal gas law gives a first-order ODE whose solution is $p = p_0\,e^{-h/H}$.
- The scale height $H = RT/g$ is 6 to 8.5 km on Earth; $H \approx 7\,\text{km}$ predicts pressure within about 20% up to 80 km.
- Applied to density, the same exponential reads up to 30% low, because the air aloft is colder. A better estimate takes the pressure from the exponential and then uses $\rho = p/(RT)$.
- Half the atmosphere is below 5.5 km, 90% below 16 km and 99% below 31 km.
- The standard atmosphere is an agreed reference, built from hydrostatic balance and a piecewise-linear temperature profile. It does not describe the weather on a given day.
- The Kármán line (100 km) is a convention and marks no physical edge. Reaching it takes about 3% of the energy of reaching orbit.
:::

```problem
id: coast-to-altitude
level: 2
params:
  h: {choice: [80, 100, 120, 150]}
derived:
  v: sqrt(2 * 9.81 * h * 1000)
  e_up: 9.81 * h * 1000 / 1e6
  e_orbit: 0.5 * 7800^2 / 1e6
  pct: 100 * e_up / e_orbit
prompt: |
  A sounding rocket burns out low in the atmosphere and coasts straight up to ${{h}}\,\text{km}$. Ignoring drag and treating gravity as a constant $9.81\,\text{m/s}^2$, how fast must it be moving at burnout?
answer: v
unit: m/s
hint: Use conservation of energy. All the kinetic energy the rocket has at burnout has become potential energy, $gh$ per kilogram, by the time it reaches the top.
solution: |
  At the top the rocket has stopped, so all the kinetic energy it had at burnout has gone into height. Per kilogram that's $\tfrac12 v^2 = gh$, and solving for $v$ (with $h$ in meters):

  $$v = \sqrt{2gh} = \sqrt{2 \times 9.81 \times {{h}}{,}000} = {{v:3}}\,\text{m/s}$$

  That's ${{e_up:3}}\,\text{MJ}$ for each kilogram. Compare it with a kilogram moving at low-orbit speed, $7.8\,\text{km/s}$, which carries ${{e_orbit:3}}\,\text{MJ}$ of kinetic energy. This flight needs only about ${{pct:2}}\%$ of the energy of an orbit.
```

```problem
id: karman-meaning
type: self
level: 1
prompts:
  - |
    A news story says that a suborbital capsule "crossed the Kármán line, left the atmosphere and reached orbit altitude". In three or four sentences, say what is right and what is misleading about that.
  - |
    A friend asks: "If space starts at 100 km, why does the Space Station at 400 km need its engines to stay up?" Answer in three or four sentences.
rubric:
  - The atmosphere thins exponentially and has no edge; 100 km is a convention (Kármán's wing argument), and some authorities use 80 km
  - There is still gas far above the line, enough at 400 km to make orbits decay slowly
  - Altitude is not orbit. Staying up needs about 7.8 km/s of sideways speed, roughly thirty times the energy of merely reaching 100 km
solution: |
  The Kármán line is a boundary people agreed on, and nothing physical happens there. The air thins exponentially and never quite ends, and the 100 km figure comes from an argument about where wings stop being useful. There's still gas above the line. It's very little, but at 400 km it's enough to slow the Space Station so that it sinks by a couple of kilometers a month and has to be reboosted.

  Crossing the line also isn't the same as reaching orbit, because height on its own doesn't keep anything up. A capsule that coasts up to 100 km is almost at rest for a moment at the top and then falls straight back. To stay up it needs about $7.8\,\text{km/s}$ of horizontal speed, and that takes roughly thirty times more energy per kilogram than the climb itself. The Station has about that speed, $7.67\,\text{km/s}$ at its height, and its reboosts only put back what the thin air takes away.
```
