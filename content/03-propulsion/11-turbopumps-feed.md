---
id: turbopumps-feed
title: Turbopumps, Tanks and Feed Systems
summary: How tons of propellant per second get from a tank at a few bar into a chamber at hundreds of bar without the
  pumps cavitating, the lines surging or the combustion going unstable.
minutes: 40
prereqs:
  - engine-cycles
exercises:
  - engine-cycles
  - compressible-flow
objectives:
  - Relate pump head, flow and shaft power
  - Explain cavitation and compute the available NPSH
  - Describe the ways of pressurizing tanks and of managing ullage
  - Explain what an injector does and how combustion instability arises
terms:
  - cavitation
  - net-positive-suction-head
  - injector
  - autogenous-pressurization
  - combustion-instability
  - ullage
  - pump-head
  - pintle-injector
notes: NPSH from tank pressure + acceleration head − vapor pressure. Why tanks are pressurized to a few bar.
  Injector Δp ~15-20% of p_c for stability. Startup sequence sketch. Water hammer mention.
---

The high-pressure fuel pump of the RS-25 turns at around 35,000 rpm and absorbs tens of megawatts, and it fits into a space not much larger than a car engine. You'd think the hard part of a machine like that would be the outlet, where the pressure is hundreds of bar. A lot of the trouble is at the inlet, and it's a kind of trouble no household pump has: the liquid arriving there is within a few degrees of boiling.

That's true of all the [[cryogenic-propellant|cryogenic propellants]], because they're stored at or near their boiling points.

| Propellant | Stored at about |
|:--|:--:|
| liquid hydrogen | 20 K |
| liquid oxygen | 90 K |
| liquid methane | 112 K |

A liquid that close to boiling doesn't need to be heated to turn into vapor. It only needs the pressure on it to drop a little, and wherever the pressure dips on the way from the tank to the engine, it will try.

So let's follow the propellant from the tank to the flame and see what has to be done at each place to keep it liquid and moving steadily. Here's something to keep in the back of your mind on the way. The pumps of a big engine raise the pressure by hundreds of bar. Why, then, does every pump-fed rocket still bother to pressurize its tanks to two or three bar?

## Head, flow and power

Ask a pump engineer how much a pump raises the pressure and you'll probably get the answer in meters. The quantity is called [[pump-head]], and it's the height of a column of the liquid that the pressure rise could hold up:

$$H = \frac{\Delta p}{\rho\,g_0}$$

This is the [[hydrostatic-pressure|hydrostatic law]] read backward. A column of liquid of height $H$ presses on its base with a pressure $\rho g_0 H$, so a pump that raises the pressure by $\Delta p$ has done the same job as lifting the liquid through a height $\Delta p/(\rho g_0)$. The density sits underneath, so the same pressure rise is a short column of dense oxygen and a tall one of light hydrogen.

Meters, for a pump on a rocket? There's a good reason for it, and it comes from how a centrifugal pump does its work. The pump has a spinning wheel with blades on it, the impeller, which takes liquid in near its axis and flings it outward. What I want to show you is that the energy the impeller gives to each kilogram depends on how fast its rim is moving and on nothing else. It doesn't matter what the liquid is.

Follow one kilogram through. It comes in near the axis with hardly any swirl. It leaves at the rim, at radius $r_t$, and by then the blades are carrying it around at up to the speed of the rim itself, the tip speed $u = \omega r_t$, where $\omega$ is the angular speed of the shaft. So the impeller has given that kilogram an angular momentum of up to $u\,r_t$. Giving angular momentum to a stream takes torque, and the power a shaft delivers is its torque times $\omega$, so the work done on each kilogram is at most

$$\omega \cdot u\,r_t = u \cdot \omega r_t = u^2$$

Look for the density in that. It isn't there. An impeller with a given tip speed puts the same energy into a kilogram of hydrogen as into a kilogram of oxygen, and energy per kilogram, divided by $g_0$, is a height. So one impeller at one speed lifts every liquid through the same head, though it gives each of them a different pressure. That's why pump engineers think in heads.

The $u^2$ is an ideal, and a real impeller gets about half of it. Roughly half of the ideal energy shows up as pressure straight away, from the centrifugal field the spinning liquid sets up. The other half is the speed of the liquid leaving the rim, and a diffuser downstream turns that into pressure only in part. The blades also never quite carry the liquid around at the full tip speed. What's left as useful head is described by a head coefficient $\psi$:

$$g_0 H \approx \psi\,u^2$$

with $\psi \approx 0.5$ for a typical design. So the head you can get from one stage is fixed by the tip speed, and the tip speed is limited by what the spinning metal can stand before it pulls itself apart, which is a few hundred meters per second.

The pump power from [the previous lesson](lesson:engine-cycles) was $P = \dot m\,\Delta p/(\rho\,\eta)$, with $\eta$ the pump's efficiency. Put $\Delta p = \rho g_0 H$ into it and the density cancels:

$$P = \frac{\dot m\,\rho g_0 H}{\rho\,\eta} = \frac{\dot m\,g_0 H}{\eta}$$

Nothing new has gone in, but in this form you can read it directly: kilograms per second, times joules per kilogram, divided by the efficiency.

Now we can say what happens to one pump when its shaft speed $N$ is changed and the liquid still meets and leaves the blades at the same angles. The liquid's speed through the impeller's passages keeps step with the speed of the blades, so the volume flow is proportional to $N$. The tip speed $u$ is proportional to $N$ too, and since $g_0 H \approx \psi u^2$, the head goes as $N^2$. The power is flow times head, $\dot m\,g_0 H/\eta$, so if the efficiency stays about the same it goes as $N^3$. These are called the pump *affinity laws*. Try them on a pump run 10% faster:

| Quantity | Scales as | At 10% more speed |
|:--|:--:|:--:|
| flow | $N$ | 10% more |
| head | $N^2$ | 21% more |
| power | $N^3$ | 33% more |

A little more speed costs a lot more power, and the turbine has to find it.

:::think
Compare the head needed to raise liquid oxygen ($1{,}141\,\text{kg/m}^3$) by $300\,\text{bar}$ with the head needed to raise liquid hydrogen ($71\,\text{kg/m}^3$) by $400\,\text{bar}$. With $\psi = 0.5$, what tip speed would a single stage need in each case?

---

For oxygen, $H = 3\times10^7/(1{,}141 \times 9.81) = 2{,}680\,\text{m}$. Turn $g_0 H = \psi u^2$ around to get the tip speed, $u = \sqrt{g_0 H/\psi} = \sqrt{9.81 \times 2{,}680/0.5} \approx 230\,\text{m/s}$. That's comfortably inside what an impeller can stand, so one stage does it.

For hydrogen, $H = 4\times10^7/(71 \times 9.81) = 57{,}000\,\text{m}$, a column six times the height of Everest. A single stage would need $u \approx 1{,}060\,\text{m/s}$, and no impeller would survive that. But the heads of stages in series add, and each stage's head goes as $u^2$. So if we share the head among three stages, each one needs $1{,}060/\sqrt3 \approx 610\,\text{m/s}$, which is just possible. The RS-25's high-pressure fuel pump has three stages.
:::

```problem
id: pump-head
level: 1
quick: true
cases:
  - {liq: liquid oxygen, rho: 1141}
  - {liq: RP-1, rho: 810}
  - {liq: liquid methane, rho: 422}
  - {liq: liquid hydrogen, rho: 71}
params:
  dp: {range: [100, 450], step: 25}
derived:
  H: dp * 1e5 / (rho * g0)
prompts:
  - |
    A pump raises the pressure of {{liq}} ($\rho = {{rho}}\,\text{kg/m}^3$) by ${{dp}}\,\text{bar}$. What head does it develop, in meters?
  - |
    Write a pressure rise of ${{dp}}\,\text{bar}$ in {{liq}} ($\rho = {{rho}}\,\text{kg/m}^3$) as a pump head.
answer: H
unit: m
solution: |
  Head is the pressure rise divided by $\rho g_0$, with the pressure in pascals ($1\,\text{bar} = 10^5\,\text{Pa}$):

  $$H = \frac{\Delta p}{\rho g_0} = \frac{ {{dp}}\times10^5}{ {{rho}} \times 9.807} \approx {{H:3}}\,\text{m}$$
```

```problem
id: pump-stages
level: 2
params:
  dp: {range: [250, 450], step: 25}
  u: {range: [450, 650], step: 25}
derived:
  H: dp * 1e5 / (71 * g0)
  Hs: 0.5 * u ^ 2 / g0
  ratio: H / Hs
  n: ceil(ratio)
require: abs(ratio - round(ratio)) > 0.05
prompt: |
  A hydrogen pump ($\rho = 71\,\text{kg/m}^3$) has to deliver a pressure rise of ${{dp}}\,\text{bar}$. Each impeller stage has a head coefficient $\psi = 0.5$, and its tip speed can't go above ${{u}}\,\text{m/s}$. How many stages does the pump need?
answer: n
abs: 0.5
hints:
  - Find the total head first, then the head one stage can give, $H_s = \psi u^2/g_0$.
solution: |
  The whole pump has to supply a head of $H = {{dp}}\times10^5/(71 \times 9.807) = {{H:3}}\,\text{m}$.

  One stage at its limiting tip speed gives $H_s = 0.5 \times {{u}}^2/9.807 = {{Hs:3}}\,\text{m}$.

  Dividing, $H/H_s \approx {{ratio:2}}$, and you can't build a fraction of a stage, so it takes ${{n}}$ stages. An oxygen pump for the same pressure rise would need a sixteenth of the head, and one stage would do.
```

## Cavitation and NPSH

Now for the inlet. The liquid has to speed up to get onto the leading edges of the impeller blades, and when a liquid speeds up its pressure falls. That's [[bernoulli-equation|Bernoulli's equation]], $p + \tfrac12\rho v^2 = \text{constant}$ along the flow: what the liquid gains in $\tfrac12\rho v^2$ it loses in $p$. For water in a garden pump that dip is harmless. For a liquid that arrived a few degrees from boiling it may not be.

If the local pressure falls below the liquid's vapor pressure $p_v$, bubbles of vapor form in it. A moment later the flow carries them into a region of higher pressure, and there they collapse violently. This is [[cavitation]]. The collapsing bubbles eat away at the metal, which is bad, but there's something worse. A pump that's full of vapor stops pumping. Its head collapses, the engine is starved of propellant, and the turbine, which suddenly has nothing to push against, overspeeds.

So what we need to know is how far above its vapor pressure the liquid is when it reaches the pump. That margin has a name, the [[net-positive-suction-head]], or NPSH: the amount by which the total pressure of the liquid at the pump inlet exceeds its vapor pressure, written as a head.

Let's build it up one piece at a time. Take a tank whose liquid surface is a height $h$ above the pump, on a vehicle whose thrust acceleration, its thrust divided by its mass, is $a$. Above the liquid there's a pocket of gas, the [[ullage]], at a pressure $p_{\text{ull}}$, and that presses on the surface. Below the surface there's a column of liquid of height $h$, which presses down on the inlet because the thrust is pushing the tank up underneath it: the hydrostatic $\rho g h$, with the acceleration $a$ in place of $g$, so $\rho a h$. People call that the "acceleration head". Then the feed line takes a little away in friction, $\Delta p_{\text{loss}}$. So the pressure arriving at the pump is $p_{\text{ull}} + \rho a h - \Delta p_{\text{loss}}$, and the margin is what's left when we subtract $p_v$ from it. The drawing shows the same stack.

::figure[What presses the liquid into the pump. The ullage gas and the accelerated column of liquid add up, the line takes a little away, and whatever is left above the vapor pressure is the available NPSH, shown here as a pressure.]{src="figures/turbopumps-feed-npsh.svg" alt="Left: a propellant tank with gas at the ullage pressure above the liquid, whose surface is a height h above the pump inlet; the engines push the vehicle with thrust acceleration a (thrust divided by mass), pressing the liquid down, and the feed line loses some pressure to friction. Right: the pressure at the pump inlet built up as a stack, the ullage pressure plus rho a h, less the line loss. The vapor pressure is marked, and the margin between it and the inlet pressure is rho g zero times the available NPSH."}

The last step is to divide by $\rho g_0$, which turns the margin from a pressure into a height of liquid, the same way we turned the pump's pressure rise into a head.

:::key[Available NPSH]
$$\text{NPSH}_a = \frac{p_{\text{ull}} + \rho\,a\,h - \Delta p_{\text{loss}} - p_v}{\rho\,g_0}$$

Here $p_{\text{ull}}$ is the pressure of the ullage gas above the liquid, $\rho a h$ is the acceleration head of the liquid column, and $\Delta p_{\text{loss}}$ is the friction loss in the feed line. Each pump design has a *required* NPSH, and the available NPSH must exceed it with a margin.
:::

Let's try it with numbers. Say an oxygen tank ($\rho = 1{,}141\,\text{kg/m}^3$) has $3\,\text{bar}$ in its ullage and $10\,\text{m}$ of liquid above the pump, the thrust acceleration is $1.3\,g_0$, the line loses $0.3\,\text{bar}$, and the oxygen's vapor pressure is $1.0\,\text{bar}$. The acceleration head is $1{,}141 \times 1.3 \times 9.81 \times 10 \approx 1.46\times10^5\,\text{Pa}$, about $1.5\,\text{bar}$. The margin is $3 + 1.46 - 0.3 - 1.0 = 3.16\,\text{bar}$, and dividing by $\rho g_0$ gives $3.16\times10^5/(1{,}141 \times 9.81) \approx 28\,\text{m}$. Most of the pressure at the inlet was the ullage gas.

It's easy to put the wrong acceleration into $\rho a h$. What presses the column down is the vehicle's thrust acceleration, and gravity doesn't come into it: about $1.3\,g_0$ at liftoff, and perhaps $3$ to $4\,g_0$ near burnout. You might think that makes the end of the burn the safe part. But near burnout the tank is almost empty and $h$ is small, so the acceleration head is shrinking even as $a$ grows, and the most dangerous moment is often late in the burn.

Then there's $p_v$, and it hides a trap. Suppose the liquid has sat in its tank long enough to warm up until it's just boiling at the ullage pressure. Then $p_v = p_{\text{ull}}$, the two cancel in the formula, and only the acceleration head is left. So the propellant is loaded cold, and the tank is then pressurized *above* the liquid's vapor pressure before the liquid has time to catch up. Falcon 9 goes further. It loads oxygen chilled to around 66 K, far below its boiling point, so its vapor pressure is a small fraction of a bar.

```problem
id: npsh-available
level: 2
params:
  pu: {range: [2, 4], step: 0.25}
  h: {range: [2, 30], step: 1}
  n: {range: [1.2, 3.5], step: 0.1}
  loss: {range: [0.2, 0.6], step: 0.1}
derived:
  acc: 1141 * n * g0 * h / 1e5
  npsp: pu + acc - loss - 1.0
  H: npsp * 1e5 / (1141 * g0)
prompt: |
  The surface of the liquid oxygen ($\rho = 1{,}141\,\text{kg/m}^3$, vapor pressure $1.0\,\text{bar}$) is ${{h}}\,\text{m}$ above the pump inlet. The ullage pressure is ${{pu}}\,\text{bar}$, the vehicle's thrust acceleration (thrust divided by mass) is ${{n}}\,g_0$, and the feed line loses ${{loss}}\,\text{bar}$. What is the available NPSH, in meters?
answer: H
unit: m
hints:
  - Add the ullage pressure and the acceleration head $\rho a h$, then take off the line loss and the vapor pressure. Divide what's left by $\rho g_0$.
solution: |
  Start with the column of liquid. Its acceleration head is $\rho a h = 1{,}141 \times {{n}} \times 9.807 \times {{h}}$ pascals, or about ${{acc:4}}\,\text{bar}$.

  Now stack up the pressures at the inlet and take off the vapor pressure. The margin, as a pressure, is ${{pu}} + {{acc:4}} - {{loss}} - 1.0 = {{npsp:4}}\,\text{bar}$.

  Divide by $\rho g_0$ to write it as a head:

  $$\text{NPSH}_a = \frac{ {{npsp:4}}\times10^5}{1{,}141 \times 9.807} \approx {{H:3}}\,\text{m}$$
```

```problem
id: min-ullage
level: 3
params:
  h: {range: [0.5, 3], step: 0.5}
  n: {range: [2.5, 4], step: 0.25}
  Hreq: {range: [12, 30], step: 2}
  loss: {range: [0.2, 0.5], step: 0.1}
derived:
  need: 1141 * g0 * Hreq / 1e5
  acc: 1141 * n * g0 * h / 1e5
  pu: need + 1.0 + loss - acc
prompt: |
  Near burnout only ${{h}}\,\text{m}$ of liquid oxygen ($\rho = 1{,}141\,\text{kg/m}^3$, vapor pressure $1.0\,\text{bar}$) is left above the pump, and the vehicle's thrust acceleration (thrust divided by mass) is ${{n}}\,g_0$. The feed line loses ${{loss}}\,\text{bar}$, and the pump requires ${{Hreq}}\,\text{m}$ of NPSH. What is the lowest ullage pressure that will do, in bar?
answer: pu
unit: bar
hints:
  - Turn the required NPSH into a pressure margin, $\rho g_0 H$.
  - Then rearrange the NPSH equation for $p_{\text{ull}}$.
solution: |
  The pump needs a margin above the vapor pressure of $\rho g_0 H = 1{,}141 \times 9.807 \times {{Hreq}}$ pascals, which is about ${{need:4}}\,\text{bar}$.

  The short column of liquid helps. Its acceleration head at this moment is $1{,}141 \times {{n}} \times 9.807 \times {{h}}$ pascals, or about ${{acc:4}}\,\text{bar}$.

  Set the margin $p_{\text{ull}} + \rho a h - \Delta p_{\text{loss}} - p_v$ equal to what the pump needs and solve for the ullage pressure:

  $$p_{\text{ull}} = \rho g_0 H + p_v + \Delta p_{\text{loss}} - \rho a h = {{need:4}} + 1.0 + {{loss}} - {{acc:4}} \approx {{pu:3}}\,\text{bar}$$

  As the column gets shorter the tank pressure has to make up for it. That's one reason real stages raise their ullage pressure during the burn, or follow a planned schedule for it.
```

## Inducers and boost pumps

Tank pressure isn't the only defense, because the engine does some of the work itself. At the inlet of the pump there's an **inducer**, an axial stage shaped like a screw, which is designed to put up with some cavitation and to raise the pressure enough for the main impeller behind it. It has its limits, though, because speed works against the inlet too. The liquid meets the leading edges of the blades at a speed proportional to $N$, so by Bernoulli the pressure dip there grows roughly as $N^2$. That means the suction head a pump or an inducer requires goes up with its speed in about the same proportion as the head it delivers. You can't simply spin faster and come out ahead. Engines such as the RS-25 add separate low-pressure boost pumps, turning more slowly, ahead of the main ones.

The figure below is a turbopump with an inducer at its inlet, cut open along its shaft. Raise the speed and watch the pressure rise climb with its square and the power with its cube. Then lower the inlet pressure until the inducer starts to cavitate.

::widget{name="turbopump-cutaway"}

## Tanks and pressurization

We now have most of the answer to the question from the start. The tanks of a pump-fed stage are pressurized, to roughly 2 to 4 bar, and there are three separate reasons for it.

1. **NPSH.** The pressure gives the pump inlet its margin above the vapor pressure.
2. **Stiffness.** Internal pressure puts the thin tank walls in tension, and a wall in tension resists buckling under thrust and bending loads. A sealed soda can is hard to crush for the same reason, and an open one is easy.
3. **Replacing the propellant.** The liquid is draining out at hundreds of liters per second, and the ullage is growing by the same volume. If gas didn't flow in to fill it, the pressure would collapse.

Where does all that gas come from? There are two sources in use.

The first is **stored helium**. It's inert and it's light, and it's carried at high pressure in composite-overwrapped pressure vessels (COPVs), which are often put inside the cryogenic propellant itself, because cold gas is denser and more of it fits in a bottle. The drawbacks are that helium is expensive and scarce, and that the bottles are a known hazard. The failure of a COPV inside the oxygen tank was blamed for the loss of a Falcon 9 on the pad in 2016.

The second is **[[autogenous-pressurization]]**, which means the propellant pressurizes its own tank. A little of it is tapped off after the pump, warmed to a gas in a heat exchanger on the engine, and sent back up to the tank it came from, oxygen into the oxygen tank and methane into the methane tank. The Space Shuttle's external tank worked this way, and so does Starship. There's no helium to carry or to buy, and on Mars, where there isn't any to be had, that matters a great deal.

How much gas does it take? At the end of the burn the liquid is gone and the whole tank is ullage, so we want the mass of gas that fills a volume $V$ at pressure $p$ and temperature $T$. The [[ideal-gas-law]] is $pV = nR_uT$, with $n$ the number of moles, and the mass is $n$ times the molar mass $\mathcal{M}$. So

$$m = \frac{p\,V\,\mathcal{M}}{R_u\,T}$$

Read what it says about the choice of gas. The mass goes up with $\mathcal{M}$ and down with $T$, so a light gas and a hot gas both save mass. Helium, with $\mathcal{M} = 4\,\text{g/mol}$, is far ahead of oxygen at 32 or methane at 16 in mass for a given volume. Warming the autogenous gas narrows the difference, but it doesn't close it.

```problem
id: pressurant-mass
level: 2
cases:
  - {gas: helium, Mg: 4}
  - {gas: gaseous oxygen, Mg: 32}
  - {gas: gaseous methane, Mg: 16}
params:
  V: {range: [100, 800], step: 50}
  p: {range: [2, 4], step: 0.5}
  T: {range: [200, 450], step: 25}
derived:
  m: p * 1e5 * V * Mg / 1000 / (Ru * T)
prompt: |
  At the end of a burn, a tank of ${{V}}\,\text{m}^3$ is filled entirely with {{gas}} at ${{p}}\,\text{bar}$ and an average temperature of ${{T}}\,\text{K}$. What mass of pressurant is in the tank, in kg?
answer: m
unit: kg
solution: |
  Use the ideal gas law for the mass, with the pressure in pascals and the molar mass in kilograms per mole:

  $$m = \frac{pV\mathcal{M}}{R_u T} = \frac{ {{p}}\times10^5 \times {{V}} \times {{Mg}}\times10^{-3}}{8.314 \times {{T}}} \approx {{m:3}}\,\text{kg}$$

  The stage carries this gas all the way to burnout, so it counts against $\Delta v$ just as dry mass does.
```

```problem
id: why-pressurize
type: self
level: 1
prompt: |
  A pump-fed stage still pressurizes its tanks to a few bar. Give three reasons why.
rubric:
  - Keeps the liquid at the pump inlet above its vapor pressure (NPSH), preventing cavitation
  - Stiffens thin tank walls against buckling under thrust and bending loads
  - Replaces the volume of propellant drained, so that the tank pressure does not collapse during the burn
solution: |
  The first reason is NPSH. Pressure on the liquid keeps the pump inlet above the vapor pressure, so the pump doesn't cavitate. The second is structural. Internal pressure puts the thin walls in tension, and that lets them carry compressive and bending loads they'd otherwise buckle under. The third is that the volume the liquid leaves behind has to be refilled with gas all the time, or the ullage pressure would fall as fast as the liquid drains.
```

## Injectors

The propellant has left the pump at high pressure, and the last thing in its way is the [[injector]], the plate at the head of the chamber. The injector has three jobs. It meters each propellant through hundreds or thousands of small orifices, it breaks the liquid up into fine droplets, and it mixes the fuel with the oxidizer in the right proportion.

There's more than one way to do that. The F-1 used impinging jets, streams aimed to collide just off the face. The RS-25 uses coaxial elements, with the oxidizer in the center and the fuel around it, and in Raptor both propellants reach the injector already as gas. The [[pintle-injector]] is a different idea altogether. It has a single central post, the pintle, which sprays one propellant radially outward through a sheet of the other. It flew on the Apollo lunar descent engine and it's used on Merlin, and people like it because it's stable and because it can be throttled a long way down. The next lesson, [injection and ignition](lesson:injection-ignition), takes these elements apart properly.

The drawing shows a coaxial injector. Each propellant has its own manifold behind the face, and each element joins the two manifolds to the chamber, with oxygen coming down the hollow post in the middle and fuel through the narrow ring around it.

::figure[A coaxial injector. Every element on the face is an oxidizer post with a fuel gap around it. In section, the two manifolds sit one behind the other and each feeds its own passage, so the propellants don't meet until they're in the chamber.]{src="figures/turbopumps-feed-injector.svg" alt="Left: the face of a coaxial injector seen from the chamber, a disk carrying 61 elements in concentric rings, each a small oxidizer orifice surrounded by a ring-shaped fuel gap. Right: one element in section. Oxidizer flows from its manifold down a hollow post; fuel flows from a second manifold into the gap around the post; both leave through the face plate and mix in the chamber."}

Let's work out how much goes through one orifice. In the manifold the liquid is nearly at rest. Across the orifice its pressure falls by $\Delta p_{\text{inj}}$, which is the drop from the manifold to the chamber, and Bernoulli's equation says that the lost pressure turns up as kinetic energy:

$$\tfrac12\rho v^2 = \Delta p_{\text{inj}} \qquad\text{so}\qquad v = \sqrt{\frac{2\,\Delta p_{\text{inj}}}{\rho}}$$

That's the speed of the jet. The mass flow through a hole of area $A$ is the density times the area times the speed, $\rho A v$, which is $\rho A\sqrt{2\Delta p_{\text{inj}}/\rho} = A\sqrt{2\rho\,\Delta p_{\text{inj}}}$.

I've cheated a little, because a real jet doesn't fill the hole. It narrows just past the sharp edge, and it loses a bit to friction on the way through. Both effects are swept into one measured number, the discharge coefficient $C_d$, which is typically somewhere between about 0.6 and 0.9:

$$\dot m = C_d A\sqrt{2\rho\,\Delta p_{\text{inj}}}$$

The part of this that matters for what comes next is the square root. To double the flow through a given injector you have to quadruple the drop across it.

:::think
The manifold pressure is fixed by the pumps, and the chamber pressure fluctuates by a small amount $\delta p_c$. Linearize $\dot m \propto \sqrt{\Delta p_{\text{inj}}}$ to find the fractional change in flow, $\delta\dot m/\dot m$. What does the result say about how to choose $\Delta p_{\text{inj}}$?

---

The drop is $\Delta p_{\text{inj}} = p_{\text{man}} - p_c$, and the pumps are holding $p_{\text{man}}$, so if the chamber pressure rises by $\delta p_c$ the drop falls by exactly that much: $\delta(\Delta p_{\text{inj}}) = -\delta p_c$.

Now for the flow. When something goes as a square root, a small fractional change in what's under the root gives half that fractional change outside it. (Differentiate $\dot m = k\,\Delta p^{1/2}$ to get $\delta\dot m = \tfrac12 k\,\Delta p^{-1/2}\,\delta(\Delta p)$, and divide by $\dot m$.) So $\delta\dot m/\dot m = \tfrac12\,\delta(\Delta p_{\text{inj}})/\Delta p_{\text{inj}}$, and putting in the change in the drop,

$$\frac{\delta \dot m}{\dot m} = -\frac{\delta p_c}{2\,\Delta p_{\text{inj}}}$$

The minus sign says that a rise in chamber pressure *reduces* the flow, and on its own that's harmless. What matters is the $\Delta p_{\text{inj}}$ underneath. If the injector drop is small, a modest wobble in the chamber makes a large change in the flow. A change in flow changes the rate of heat release, which changes the chamber pressure again, and now we have a feedback loop. The way to weaken it is a large $\Delta p_{\text{inj}}$.
:::

```problem
id: injector-stiffness
type: expression
level: 2
vars: {dpc: [1, 10], dpi: [5, 40]}
prompt: |
  The chamber pressure rises by a small amount `dpc` while the pressure in the injector manifold stays fixed. The injector pressure drop is `dpi`. Write the *magnitude* of the fractional change in propellant flow, $|\delta\dot m/\dot m|$.
answer: dpc / (2 * dpi)
answerTex: \frac{\delta p_c}{2\,\Delta p_{\text{inj}}}
solution: |
  The flow goes as $\sqrt{\Delta p_{\text{inj}}}$, so a small fractional change in the drop gives half that fractional change in the flow. The manifold is held fixed, so the drop falls by just what the chamber rises, and $\delta\dot m/\dot m = \tfrac12\,\delta(\Delta p_{\text{inj}})/\Delta p_{\text{inj}} = -\delta p_c/(2\Delta p_{\text{inj}})$. Its magnitude is

  $$\left|\frac{\delta\dot m}{\dot m}\right| = \frac{\delta p_c}{2\,\Delta p_{\text{inj}}}$$

  Double the injector drop and the flow responds half as much. You pay for it with a higher pump pressure and more pump power.
```

## Instability and other hazards

We just found that the flow through the injector answers a disturbance in the chamber by

$$\frac{\delta \dot m}{\dot m} = -\frac{\delta p_c}{2\,\Delta p_{\text{inj}}}$$

and that the flow then changes the chamber pressure in its turn. [[combustion-instability]] is a loop like that one growing without limit. It comes in two kinds, and they're very different in how fast they are and in how much damage they do.

The *low-frequency* kind is called "chugging". It runs at tens to hundreds of hertz, and it's the chamber and the feed lines pushing on each other through the injector, which is the loop we've been describing. The cure is the one the formula suggests, a large injector drop, which engineers call a stiff injector. Designers typically choose $\Delta p_{\text{inj}} \approx 15$ to $20\%$ of $p_c$. It has to be paid for at the pump, so nobody makes it bigger than they need to.

The *high-frequency* kind doesn't involve the feed system at all. The combustion couples with the acoustic modes of the chamber itself, at frequencies in the kilohertz. This one is the engine-killer. The oscillating gas scours away the cool boundary layer that protects the wall, and it can melt an injector in a fraction of a second.

What sets the frequency? The mode that usually gives trouble is the first tangential one, in which a pressure crest swings around and around the chamber. We can get most of the answer without solving anything. The crest travels at about the speed of sound in the hot gas, $a$, and one trip around a chamber of diameter $D$ is a circumference, $\pi D$. So the period should be of the order of $\pi D/a$ and the frequency of the order of $a/(\pi D)$. The exact result is

$$f \approx 1.84\,\frac{a}{\pi D}$$

The factor 1.84 comes from solving the wave equation in a circular cylinder, and I won't do that here (it's the first zero of the derivative of the Bessel function $J_1$). For a chamber half a meter across with $a \approx 1{,}200\,\text{m/s}$, that's $1.84 \times 1{,}200/(\pi \times 0.5) \approx 1{,}400\,\text{Hz}$, or about 1.4 kHz.

Nobody has a reliable way to predict from the drawings whether an engine will do this, and the history shows it. The F-1 needed on the order of two thousand full-scale tests, with small bombs set off in the chamber to provoke an instability on purpose, before baffles on its injector face made it reliably stable. Why burning can feed a wave at all, and how the F-1 was cured, are in [injection and ignition](lesson:injection-ignition).

The feed system has two more hazards of its own. The first is **water hammer**, the pressure spike you get when a valve stops a moving column of liquid. The liquid can't all stop at once. The news that the valve has closed travels back up the line as a pressure wave at the speed of sound in the liquid, which I'll call $a$ again, and the liquid stops as the wave reaches it. In each second the wave brings to rest a length $a$ of the column. Per unit area of pipe that length holds a mass $\rho a$, and if it was moving at $\Delta v$ it loses a momentum $\rho a\,\Delta v$. Momentum lost per second per unit area is a pressure, so

$$\Delta p \approx \rho\,a\,\Delta v$$

For liquid oxygen stopped from a few meters per second that comes to tens of bar, so the valves are made to close slowly.

The second is **pogo**. The vehicle's structure vibrates along its length, the vibration makes the pressure at the pump inlet rise and fall, and the thrust follows the pressure and shakes the structure again.

And there's starting the engine at all, which is a carefully ordered sequence of its own. The pumps are chilled down first, so the propellant doesn't boil when it meets warm metal. Then the turbine is spun up, the propellants are lit, and the thrust is raised, with every valve timed so that neither propellant collects in the chamber before there's a flame to burn it.

```problem
id: tangential-mode
level: 2
params:
  D: {range: [0.3, 1.0], step: 0.05}
  T: {range: [3200, 3600], step: 50}
  gam: {choice: [1.15, 1.2, 1.25]}
  M: {range: [13, 24], step: 1}
derived:
  a: sqrt(gam * Ru * T / (M / 1000))
  f: 1.841 * a / (pi * D)
prompt: |
  A combustion chamber of diameter ${{D}}\,\text{m}$ holds gas at ${{T}}\,\text{K}$ with $\gamma = {{gam}}$ and a molar mass of ${{M}}\,\text{g/mol}$. Estimate the frequency of its first tangential acoustic mode, $f \approx 1.84\,a/(\pi D)$, in hertz.
answer: f
unit: Hz
hints:
  - You need the speed of sound first. It's $a = \sqrt{\gamma R_u T/\mathcal{M}}$, with $\mathcal{M}$ in kg/mol.
solution: |
  First the speed of sound in the hot gas, with the molar mass turned into kilograms per mole:

  $$a = \sqrt{\frac{ {{gam}} \times 8.314 \times {{T}} }{ {{M}}\times10^{-3} }} \approx {{a:4}}\,\text{m/s}$$

  Then the mode, which is roughly one trip around the circumference at that speed. With the factor to one more figure, 1.841, it's

  $$f \approx \frac{1.841 \times {{a:4}} }{\pi \times {{D}} } \approx {{f:3}}\,\text{Hz}$$

  A mode near a kilohertz means hundreds or thousands of pressure cycles every second, each one driving heat into the wall, and that's why high-frequency instability does its damage so quickly.
```


:::recap
- Pumps are sized by head, $H = \Delta p/(\rho g_0)$, and the head per stage is set by the tip speed ($g_0H \approx \psi u^2$). Low-density hydrogen needs a very large head, so it needs fast pumps with several stages.
- Cavitation begins where the local pressure falls below the vapor pressure. The available NPSH, $(p_{\text{ull}} + \rho a h - \Delta p_{\text{loss}} - p_v)/(\rho g_0)$, must exceed what the pump requires, and this is often hardest late in the burn.
- Tanks run at a few bar to provide NPSH, to stiffen the walls and to refill the drained volume. The gas is stored helium or autogenous gas, with mass $m = pV\mathcal{M}/(R_uT)$.
- The injector meters, atomizes and mixes the propellants, with $\dot m = C_d A\sqrt{2\rho\,\Delta p_{\text{inj}}}$. An injector drop of 15 to 20% of $p_c$ keeps the coupling with the feed system weak, since $\delta\dot m/\dot m = -\delta p_c/(2\Delta p_{\text{inj}})$.
- High-frequency instability couples combustion to the acoustics of the chamber at kilohertz frequencies and can destroy an engine in under a second.
:::
