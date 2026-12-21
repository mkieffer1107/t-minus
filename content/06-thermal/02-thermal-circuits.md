---
id: thermal-circuits
title: Thermal Circuits and Transients
summary: Steady heat flow obeys the same mathematics as Ohm's law. Resistance networks for layered walls and joints, thermal mass, and how long a body takes to warm up or cool down.
minutes: 34
prereqs:
  - heat-transfer-modes
  - first-order-odes
exercises:
  - heat-transfer-modes
  - first-order-odes
objectives:
  - Build a thermal resistance network for layered walls and interfaces
  - Compute interface temperatures in steady state
  - Model warm-up and cool-down with a lumped thermal capacitance and time constant
  - Use the Biot number to check when lumping is valid
terms:
  - thermal-resistance
  - thermal-capacitance
  - lumped-capacitance-model
  - biot-number
  - thermal-time-constant
  - contact-resistance
notes: "Explicit analogy table: ΔT↔V, Q↔I, R_th↔R, C_th↔C (used again in Electronics). Worked: electronics
  box on a cold plate; chill-down time of a feed line. Widget: multi-layer wall builder showing the
  temperature profile."
---

A 40 W avionics box is bolted to a cold plate that's held at 15 °C. The plate is aluminum and so is the base of the box, and aluminum is a very good conductor, so a quick conduction estimate says the base should sit a fraction of a degree above the plate. The thermocouple on the base reads 65 °C.

Nothing is broken. The estimate left out the joint where the two pieces of metal meet, which has no thickness to speak of and is the biggest obstacle in the whole heat path. A lot of thermal engineering is finding obstacles like that one, and the tool for it is one you already know from electricity.

## Heat flow as Ohm's law

In [the previous lesson](lesson:heat-transfer-modes) we had Fourier's law for conduction through a slab of thickness $L$, area $A$ and conductivity $k$. I'll write it twice, the second time solved for the temperature difference:

$$\dot Q = \frac{kA}{L}\,\Delta T \qquad\Longleftrightarrow\qquad \Delta T = \dot Q\,\frac{L}{kA}$$

Put the right-hand version next to [[ohms-law]], $V = IR$, and it's the same sentence. A difference of something ($\Delta T$ here, $V$ there) pushes a flow ($\dot Q$, or $I$) through a thing that resists it, and the difference you need is the flow times the resistance. So let's give the thermal version of $R$ a name. The [[thermal-resistance]] of anything heat passes through is the temperature difference across it per watt going through,

$$R_{th} = \frac{\Delta T}{\dot Q}\qquad[\text{K/W}]$$

and for the slab it's $L/(kA)$. A resistance of 2 K/W means that every watt you push through costs you two kelvin of temperature difference.

Once that's defined, nearly all of circuit theory comes across, and the dictionary is short:

| Electrical | Thermal | Unit |
|:--|:--|:--|
| Voltage difference $V$ | Temperature difference $\Delta T$ | K |
| Current $I$ | Heat rate $\dot Q$ | W |
| Resistance $R$ | Thermal resistance $R_{th}$ | K/W |
| Capacitance $C$ | Thermal capacitance $C_{th}$ | J/K |
| Ground | A reference temperature (the "sink") | K |
| Current source | A component dissipating power | W |
| Time constant $RC$ | Time constant $R_{th}C_{th}$ | s |

The capacitance and the time constant we'll get to later in the lesson. For now we need resistors, and each of the three modes of heat transfer gives us one. Take the mode's law, write it as $\Delta T = \dot Q \times (\text{something})$, and the something is the resistance. Conduction we've done. Convection is $\dot Q = hA\,\Delta T$, so its resistance is $1/(hA)$. Radiation between surfaces at nearly the same temperature can be written the same way with the equivalent coefficient $h_{\text{rad}} \approx 4\varepsilon\sigma T^3$ from the last lesson:

$$R_{\text{cond}} = \frac{L}{kA}, \enspace\; R_{\text{conv}} = \frac{1}{hA}, \enspace\; R_{\text{rad}} \approx \frac{1}{h_{\text{rad}}A}$$

They combine the way electrical resistors do, and the reasons are physical ones.

Suppose heat has to cross one layer and then another. That's a series connection. In the steady state no heat can pile up at the boundary between them (if it did, the boundary would be warming, and it wouldn't be a steady state). So the same $\dot Q$ crosses both layers. The first takes a temperature drop $\dot Q R_1$, the second $\dot Q R_2$, and the total drop is

$$\Delta T = \dot Q R_1 + \dot Q R_2 = \dot Q\,(R_1 + R_2)$$

so resistances in series add.

Suppose instead there are two separate paths from the same hot point to the same cold point. That's parallel. Now it's the $\Delta T$ that the two have in common, and each path carries what its own resistance allows, so the heat rates add:

$$\dot Q = \frac{\Delta T}{R_1} + \frac{\Delta T}{R_2} \enspace\;\text{which is}\enspace\; \frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2}$$

The path with the lower resistance carries more of the heat. And at any junction where paths meet, the heat arriving equals the heat leaving, which is [[kirchhoffs-current-law|Kirchhoff's current law]] with watts in place of amperes.

:::intuition[Where the temperature drop goes]
In a series chain the same $\dot Q$ crosses every element, so each one takes a drop $\Delta T_i = \dot Q\,R_i$, just as each resistor in a voltage divider takes its share of the voltage. The biggest resistance takes the biggest drop. So if you want to cool something, you don't have to improve the whole chain. Find the element with the most kelvin across it and improve that one.
:::

I should say where the analogy stops working. Radiation isn't linear. Its heat flow goes as $T^4$, so $R_{\text{rad}}$ changes with temperature, and a radiative "resistor" isn't a resistor in the way a slab of metal is. The convection coefficient $h$ often depends on $\Delta T$ as well. So the circuit picture is exact for conduction, and for the other two modes it's good as long as you put in a sensible value of $h$ for the temperatures you actually have. The same mathematics comes back in [Voltage, Current, Resistance and Power](lesson:charge-voltage-current) and [Capacitors and RC Circuits](lesson:capacitors-rc).

```problem
id: parallel-paths
level: 3
params:
  L: {range: [20, 60], step: 5}
  As: {range: [1, 4], step: 0.5}
  Atank: {range: [10, 40], step: 5}
  qm: {range: [1, 4], step: 0.5}
derived:
  dT: 210
  Qm: qm * Atank
  Qs: 15 * (As * 1e-4) * dT / (L / 100)
  frac: 100 * Qs / (Qm + Qs)
prompt: |
  A LOX tank ($90\,\text{K}$) in a $300\,\text{K}$ environment has ${{Atank}}\,\text{m}^2$ of surface under multilayer insulation, leaking ${{qm}}\,\text{W/m}^2$. It's also held by a stainless strut ($k = 15\,\text{W/(m·K)}$) of cross-section ${{As}}\,\text{cm}^2$ and length ${{L}}\,\text{cm}$, running from the tank to the warm structure. What percentage of the total heat leak passes through the strut?
answer: frac
unit: "%"
tolerance: 0.04
hints:
  - The two leak paths are in parallel between the same two temperatures, so their heat rates add.
  - The strut carries $kA_s\,\Delta T / L$.
solution: |
  The blanket and the strut are two parallel paths between the same two temperatures, so work out the heat through each and add.

  The blanket leaks a known flux over a known area: $\dot Q_m = {{qm}} \times {{Atank}} = {{Qm}}\,\text{W}$.

  The strut is a conducting bar with $\Delta T = 300 - 90 = 210\,\text{K}$ along it. In meters and square meters, $\dot Q_s = k A_s \Delta T/L = 15 \times {{As}}\times10^{-4} \times 210/({{L}}/100) = {{Qs}}\,\text{W}$.

  The strut's share of the total is ${{Qs}}/({{Qm}} + {{Qs}}) \approx {{frac:3}}\%$.

  Beside foam in air a strut like this would be negligible. Once the insulation is good it starts to count, the more so because a real tank has several supports and pipes like it, and that's why cryogenic tanks are hung on long, thin supports of low conductivity.
```

## Layers and the temperature profile

A real wall is a stack of layers. Take a propellant tank. The liquid lies against a metal wall, the wall is covered with foam, and outside the foam there's air. Heat from the air has to get through the air's own film at the surface, then the foam, then the metal, one after another, so this is a series circuit.

For a flat wall there's a convenient shortcut. Every layer has the same area $A$, so we may as well work per square meter and never mention $A$ at all. The resistance per unit area, as it's called, is $R'' = L/k$ for a solid layer and $1/h$ for a surface film. It's the resistance of one square meter, in $\text{m}^2\text{K/W}$, and a layer of area $A$ has $R''/A$. Dividing the temperature difference by the sum gives the heat flux $q$ in watts per square meter directly:

$$q = \frac{T_{\text{hot}} - T_{\text{cold}}}{\sum R''_i}$$

This only works if the heat goes straight through, so that every layer really does see the same area.

Once we have $q$, the temperature at each boundary comes from walking through the wall and subtracting the drops, $q R''_i$, one resistor at a time. The drawing does this for a LOX tank wall with $25\,\text{mm}$ of foam, standing in still air. Look at the profile above the wall. It's flat across the aluminum, climbs steeply through the foam, and climbs the rest of the way across the air film, and each of those steps is in proportion to the resistor drawn underneath it.

::figure[A tank wall in section with its thermal circuit below it, layer for layer. The foam is by far the largest resistance, so it takes most of the 210 K drop. The aluminum takes less than a hundredth of a kelvin.]{src="figures/thermal-circuits-wall.svg" alt="Cross-section of a LOX tank wall: liquid at 90 K, a 4 mm aluminum wall, 25 mm of foam, and an air film leading to air at 300 K. Above it, the temperature profile is flat across the aluminum, rises steeply through the foam to 277.5 K, and rises the last 22.5 K across the air film. Below it, the matching circuit of three resistors in series: aluminum 0.00003, foam 0.83 and air film 0.1 square-meter kelvin per watt."}

You can build a wall like this yourself in the interactive figure below. Start with bare aluminum and watch where the temperature drop goes.

::widget{name="wall-profile"}

:::think
In the interactive figure, the bare aluminum wall is only a few millimeters thick and has an excellent $k$. What temperature would you expect at its outer surface, and why does frost form there? What changes when you add 25 mm of foam?

---
The aluminum has almost no resistance, so there's almost no drop across it, and its outer surface is very nearly at the temperature of the liquid. That's far below freezing. The air-side film is then the only resistance of any size between 300 K and about 90 K, so it takes nearly the whole drop, and moisture from the air freezes onto the cold metal.

Foam adds a large resistance: $0.025/0.03 \approx 0.8\,\text{m}^2\text{K/W}$, against about $0.07$ for the air film. Now the foam takes most of the drop, the outer surface comes up close to the air temperature, and the heat flux falls by a factor of ten or more.
:::

```problem
id: layered-wall-flux
level: 1
quick: true
cases:
  - {liq: "LOX", Tl: 90}
  - {liq: "liquid methane", Tl: 112}
  - {liq: "liquid hydrogen", Tl: 20}
params:
  Lf: {range: [10, 50], step: 5}
  hout: {choice: [5, 10, 20, 40]}
derived:
  Tair: 300
  Ra: 0.004 / 120
  Rf: (Lf / 1000) / 0.03
  Ro: 1 / hout
  Rtot: Ra + Rf + Ro
  q: (Tair - Tl) / Rtot
prompt: |
  A tank holding {{liq}} at ${{Tl}}\,\text{K}$ has a $4\,\text{mm}$ aluminum wall ($k = 120\,\text{W/(m·K)}$) covered with ${{Lf}}\,\text{mm}$ of foam ($k = 0.03\,\text{W/(m·K)}$). It stands in $300\,\text{K}$ air, with $h = {{hout}}\,\text{W/(m}^2\text{K)}$ on the outside. Ignore the liquid-side film. What heat flux leaks into the tank?
answer: q
unit: W/m²
tolerance: 0.03
hint: Add up the three resistances per unit area, then divide the temperature difference by the total.
solution: |
  Work per square meter. The aluminum has $R'' = 0.004/120 = {{Ra:3}}$, the foam $R'' = {{Lf}}\times10^{-3}/0.03 = {{Rf}}$, and the air film $R'' = 1/{{hout}} = {{Ro}}$, all in $\text{m}^2\text{K/W}$.

  They're in series, so they add to $R'' \approx {{Rtot}}\,\text{m}^2\text{K/W}$, and the flux is the temperature difference over that:

  $$q = \frac{300 - {{Tl}}}{ {{Rtot}} } \approx {{q:3}}\,\text{W/m}^2$$

  Look at the three numbers you added. Most of the resistance is the foam, and the aluminum contributes almost nothing.
```

```problem
id: outer-surface-temp
level: 2
params:
  Lf: {range: [5, 40], step: 5}
  hout: {choice: [5, 10, 20]}
derived:
  Tl: 90
  Ra: 0.004 / 120
  Rf: (Lf / 1000) / 0.03
  Ro: 1 / hout
  q: (300 - Tl) / (Ra + Rf + Ro)
  Ts: 300 - q * Ro
prompt: |
  A LOX tank at $90\,\text{K}$ has a $4\,\text{mm}$ aluminum wall ($k = 120\,\text{W/(m·K)}$) and ${{Lf}}\,\text{mm}$ of foam ($k = 0.03\,\text{W/(m·K)}$), with $300\,\text{K}$ air outside at $h = {{hout}}\,\text{W/(m}^2\text{K)}$. Ignoring the liquid-side film, what is the temperature of the foam's outer surface?
answer: Ts
unit: K
tolerance: 0.01
hint: Find the heat flux first. The air film then takes a drop of $q/h$ out of the total difference.
solution: |
  The resistances per unit area are ${{Ra:3}}$ for the aluminum, ${{Rf}}$ for the foam and ${{Ro}}$ for the air, in $\text{m}^2\text{K/W}$. The total difference is $300 - 90 = 210\,\text{K}$, so the flux is $q = 210/({{Ra:3}} + {{Rf}} + {{Ro}}) = {{q:3}}\,\text{W/m}^2$.

  That same flux crosses the air film, which takes a drop of $q R''_{\text{air}} = {{q:3}} \times {{Ro}}$ kelvin. Start from the air at $300\,\text{K}$ and come down by that much to reach the foam surface:

  $$T_s = 300 - {{q:3}} \times {{Ro}} = {{Ts:3}}\,\text{K}$$

  Compare this with the freezing point of water, $273\,\text{K}$. If the surface is below it, frost forms. More foam moves $T_s$ up toward $300\,\text{K}$.
```

## Joints

Now back to the box that ran 50 degrees too hot. The estimate treated the base and the plate as one continuous piece of aluminum, and they aren't.

Where two solids meet, even polished ones, they touch only at the microscopic high points of their surfaces, as in the magnified joint in the drawing. Heat has to crowd through those few points, or else cross the thin gaps between them. So the joint adds a resistance even though it has no thickness. What's in the gaps matters too: on the ground they hold air, which conducts a little, and in vacuum they hold nothing. So a joint conducts worse in space than it did on the bench.

::figure[A bolted joint, magnified. The two surfaces touch only at the tips of their roughness, so heat funnels through a small fraction of the nominal area. A soft gasket or grease fills the gaps and gives the heat more paths.]{src="figures/thermal-circuits-contact.svg" alt="Two metal blocks pressed together, with the interface magnified. The surfaces are rough and touch only at a few high points; heat-flow lines crowd together to pass through those contacts, and the gaps between them are empty."}

This is the [[contact-resistance]]. It's usually quoted per unit area, $R''_c$, in the same $\text{m}^2\text{K/W}$ as a wall layer, so a joint with contact area $A$ has $R_c = R''_c/A$. For a bare bolted metal joint $R''_c$ is of order $10^{-4}$ to $10^{-3}\,\text{m}^2\text{K/W}$, and thermal grease or a soft gasket brings it down several times by filling the gaps. Take these as rough figures. The real value depends strongly on surface finish, on how hard the joint is clamped and on temperature.

:::example[The box on the cold plate]
A $40\,\text{W}$ box is bolted to a cold plate at $15\,^\circ\text{C}$. Its base is $3\,\text{mm}$ of aluminum ($k = 150\,\text{W/(m·K)}$) with an area of $0.01\,\text{m}^2$. The joint makes contact over only $4\,\text{cm}^2$, with $R''_c = 5\times10^{-4}\,\text{m}^2\text{K/W}$. Find the temperature of the base. Then do it again with a gasket that brings $R''_c$ down to $1\times10^{-4}$.

---
The heat goes through the base of the box, across the joint and into the plate, so the circuit is two resistors in series with 40 W through both. The base is a slab, and its resistance is

$$R_b = \frac{L}{kA} = \frac{0.003}{150 \times 0.01} = 0.002\,\text{K/W}$$

That's the number the original estimate used, and it gives a drop of $40 \times 0.002 = 0.08\,\text{K}$, the "fraction of a degree".

The joint is $R_c = R''_c/A$, and the area to use is the $4\,\text{cm}^2 = 4\times10^{-4}\,\text{m}^2$ of joint that's clamped tightly together, not the whole $100\,\text{cm}^2$ of the base. (The microscopic high points inside that patch are already accounted for in $R''_c$.)

$$R_c = \frac{5\times10^{-4}}{4\times10^{-4}} = 1.25\,\text{K/W}$$

The drop across it is $40 \times 1.25 = 50\,\text{K}$.

So the base sits at $15 + 50 + 0.08 \approx 65\,^\circ\text{C}$, which is what the thermocouple read. More than 99% of the temperature rise is in the joint, and the aluminum hardly registers.

With the gasket, $R_c = 10^{-4}/(4\times10^{-4}) = 0.25\,\text{K/W}$, the drop across the joint is $40 \times 0.25 = 10\,\text{K}$, and the base comes down to about $25\,^\circ\text{C}$.

Notice what wouldn't have helped. A thicker plate or a copper base works on the 0.08 K and leaves the 50 K alone. In a series circuit you go after the largest resistor.
:::

```problem
id: box-on-plate
level: 2
params:
  P: {range: [20, 80], step: 5}
  Rpp: {range: [1, 10], step: 1}
  Acm2: {range: [2, 20], step: 1}
  Tplate: {range: [0, 25], step: 5}
derived:
  Rc: (Rpp * 1e-4) / (Acm2 * 1e-4)
  Tbox: Tplate + P * Rc
require: P * Rc <= 100
prompt: |
  A ${{P}}\,\text{W}$ box is bolted to a plate held at ${{Tplate}}\,^\circ\text{C}$. The joint has an effective contact area of ${{Acm2}}\,\text{cm}^2$ and a contact resistance of ${{Rpp}}\times10^{-4}\,\text{m}^2\text{K/W}$. The metal of the box and plate adds negligible resistance. What temperature does the box base reach, in $^\circ\text{C}$?
answer: Tbox
unit: °C
solution: |
  The contact resistance is given per unit area, so first turn it into a resistance for the whole joint, with the area in square meters: $R_c = R''_c/A = {{Rpp}}\times10^{-4}/({{Acm2}}\times10^{-4}) = {{Rc:3}}\,\text{K/W}$.

  All ${{P}}\,\text{W}$ cross it, so the temperature rise across the joint is $\dot Q\,R_c = {{P}} \times {{Rc:3}}$ kelvin. Add that to the plate temperature, with $R_c$ left as the unrounded fraction:

  $$T_{\text{box}} = {{Tplate}} + {{P}} \times {{Rpp}}/{{Acm2}} = {{Tbox:3}}\,^\circ\text{C}$$

  Only the joint appears in the answer, so doubling its contact area would halve the rise.
```

## Thermal mass and time

The steady state tells us where a design ends up. It doesn't tell us how long it takes to get there, and often that's the question. A feed line isn't cold the instant liquid oxygen enters it, and a satellite coming out of eclipse isn't warm the instant the Sun hits it. Something stores heat and has to be filled or emptied first, and in the circuit picture a thing that stores is a capacitor.

To raise the temperature of a body you have to put energy into it, and how much per degree depends on how much material there is and what it's made of. For a lump of mass $m$ and [[specific-heat]] $c$, one kelvin of warming takes

$$C_{th} = m\,c \qquad[\text{J/K}]$$

joules, and this is the lump's [[thermal-capacitance]]. Some room-temperature values of $c$:

| Material | $c$, J/(kg·K) |
|:--|:--:|
| Copper | 385 |
| Steel | about 500 |
| Aluminum | about 900 |
| Water | 4,186 |

One caution about that table, because this is a book about rockets: the specific heat of every solid falls steeply at cryogenic temperatures, so these numbers are too high for a wall that's been chilled to 90 K.

Now connect the capacitor to a resistor. Put a lump of capacitance $C_{th}$ at temperature $T$ behind a thermal resistance $R_{th}$, with surroundings at $T_\infty$ on the other side, and say the lump is the hotter one. Heat leaves through the resistance at the rate $(T - T_\infty)/R_{th}$ watts. That's just the definition of $R_{th}$ turned around. Those joules have to come out of what's stored in the lump, and the lump gives up $C_{th}$ joules for each kelvin it drops, so its stored energy is changing at $C_{th}\,dT/dt$. Set the two equal, with a minus sign because losing heat lowers $T$:

$$C_{th}\frac{dT}{dt} = -\frac{T - T_\infty}{R_{th}}$$

You've seen this before. Multiply both sides by $R_{th}$ and it reads $R_{th}C_{th}\,\dot T = -(T - T_\infty)$, a rate of change proportional to the gap still to be closed. That's the first-order equation we solved in [First-Order Differential Equations](lesson:first-order-odes), $\tau\dot x = x_{ss} - x$, whose solution is $x = x_{ss} + (x_0 - x_{ss})e^{-t/\tau}$. Here $x$ is $T$, the [[steady-state|steady state]] is $T_\infty$, and whatever multiplies the derivative is the [[time-constant|time constant]]. So we can write the answer down:

$$T(t) = T_\infty + (T_0 - T_\infty)e^{-t/\tau}, \quad \tau = R_{th}C_{th}$$

It's also, symbol for symbol, a capacitor discharging through a resistor, which we'll get to in [Capacitors and RC Circuits](lesson:capacitors-rc).

The exponential is what the energy balance was asking for all along. The cooling rate is proportional to the gap that's left, so each second takes away the same fraction of what remains, and anything that loses a fixed fraction per unit time decays exponentially.

And $\tau$ has a meaning you can picture. At the very start the body is cooling at $(T_0 - T_\infty)/(R_{th}C_{th})$ kelvin per second. If it kept that pace up, it would cover the whole gap $T_0 - T_\infty$ in exactly $R_{th}C_{th}$ seconds. It doesn't keep it up, because it slows as the gap shrinks, and after that time it has closed $63\%$ of the gap. Check the units too: kelvin per watt times joules per kelvin is joules per watt, and a watt is a joule per second, so that's seconds.

:::key[The lumped-capacitance model]
A body that stays at a single uniform temperature $T(t)$ while it cools or warms through a resistance $R_{th}$ follows an exponential with [[thermal-time-constant]] $\tau = R_{th}C_{th}$. For convection, $\tau = \dfrac{mc}{hA}$. After one $\tau$ the temperature difference has fallen to $37\%$ of its starting value; after three, to $5\%$.
:::

The convection version comes from putting $C_{th} = mc$ together with $R_{\text{conv}} = 1/(hA)$. Read it as a statement about hardware. A heavier lump (bigger $m$ or $c$) takes longer, and a lump that's better coupled to its surroundings (bigger $h$ or $A$) responds faster. What isn't in the formula is just as useful to know: neither the power being dissipated nor the starting temperature changes the time scale. Those set how far the temperature has to go, and $\tau$ sets how fast it goes there.

```problem
id: tau-expression
type: expression
level: 1
vars: {m: [1, 100], c: [300, 1000], h: [5, 200], A: [0.1, 5]}
prompt: |
  A body of mass `m` and specific heat `c` cools in a fluid through a surface of area `A` with convection coefficient `h`. Write its thermal time constant $\tau$.
answer: m * c / (h * A)
answerTex: \frac{m c}{h A}
solution: |
  The capacitance is $C_{th} = mc$ and the resistance of the convecting surface is $R_{th} = 1/(hA)$. The time constant is their product, $\tau = R_{th}C_{th} = \dfrac{mc}{hA}$.
```

```problem
id: cooldown-time
level: 2
params:
  m: {range: [2, 30], step: 2}
  c: {choice: [385, 500, 900]}
  h: {choice: [10, 25, 50]}
  A: {range: [0.2, 1.5], step: 0.1}
  T0: {range: [70, 130], step: 10}
derived:
  Tinf: 20
  Tf: 30
  tau: m * c / (h * A)
  t: tau * ln((T0 - Tinf) / (Tf - Tinf))
  tmin: t / 60
prompt: |
  A ${{m}}\,\text{kg}$ lump with $c = {{c}}\,\text{J/(kg·K)}$ starts at ${{T0}}\,^\circ\text{C}$ in $20\,^\circ\text{C}$ air. Its surface area is ${{A}}\,\text{m}^2$ and $h = {{h}}\,\text{W/(m}^2\text{K)}$. Assuming it can be treated as one lump, how many minutes pass before it's within $10\,\text{K}$ of the air temperature (that is, at $30\,^\circ\text{C}$)?
answer: tmin
unit: min
tolerance: 0.03
hints:
  - Find $\tau = mc/(hA)$ first.
  - Solve $T - T_\infty = (T_0 - T_\infty)e^{-t/\tau}$ for $t$.
solution: |
  Start with the time constant:

  $$\tau = \frac{mc}{hA} = \frac{ {{m}} \times {{c}} }{ {{h}} \times {{A}} } = {{tau}}\,\text{s}$$

  The gap starts at ${{T0}} - 20$ kelvin and shrinks as $e^{-t/\tau}$. Being within $10\,\text{K}$ means the gap is down to 10, so $e^{-t/\tau} = 10/({{T0}} - 20)$. Take the logarithm of both sides and solve for $t$, with $\tau$ left unrounded:

  $$t = \tau \ln\frac{ {{T0}} - 20 }{10} = \frac{ {{m}} \times {{c}} }{ {{h}} \times {{A}} }\,\ln\frac{ {{T0}} - 20 }{10} = {{t}}\,\text{s} = {{tmin:3}}\,\text{min}$$
```

```problem
id: analogy-self
type: self
level: 2
prompts:
  - |
    A colleague says "a bigger heat sink is just a bigger capacitor". Use the electrical analogy to say what a larger thermal mass does, and doesn't do, for a component that dissipates a steady $50\,\text{W}$.
  - |
    Two thermal designs have the same resistance to the environment, but one has ten times the thermal mass. Compare their steady-state temperatures and their warm-up behavior, in electrical terms, and say when the extra mass is worth having.
rubric:
  - The final steady state is set by resistance ($\Delta T = \dot Q R_{th}$), not capacitance
  - More thermal capacitance only slows the approach, since $\tau = R_{th}C_{th}$ grows in proportion to it (ten times the mass, ten times longer)
  - Mass helps for short bursts or intermittent duty, not for a continuous heat load
solution: |
  In electrical terms the steady state is a DC solution. Nothing is changing, so no current flows into the capacitors, only the resistances matter, and $\Delta T = \dot Q R_{th}$. The extra thermal mass leaves the final temperature exactly where it was. What it changes is the approach: with $\tau = R_{th}C_{th}$, the time constant grows in proportion to the mass, so ten times the mass stretches the exponential by a factor of ten. So mass is useful when the load is a short pulse that's over before the temperature has risen far, and it's no use against a continuous load. For a steady load you have to lower the resistance.
```

## When a body is one lump

I slipped an assumption into that model: the whole lump is at one temperature $T$. When are we allowed to say that?

It's fine if heat can move around inside the body much more easily than it can get out through the surface. Then the inside keeps up with the outside and the whole thing cools together. If it's the other way around, the surface cools and the middle stays warm, and no single $T$ describes the body.

We can put a number on "much more easily" with the circuit picture. Heat leaving from deep inside crosses two resistances in series. First it conducts through the solid, over some typical distance $L_c$, and that's a conduction resistance $L_c/(kA_s)$. Then it crosses the surface film, $1/(hA_s)$. The same heat crosses both, so the temperature drops across them are in the ratio of the resistances. The lump is nearly uniform when the drop inside is small next to the drop across the film, which is to say when this ratio is small:

$$\text{Bi} = \frac{L_c/(kA_s)}{1/(hA_s)} = \frac{h L_c}{k}, \qquad L_c = \frac{V}{A_s}$$

It's called the [[biot-number]]. Here $V$ is the body's volume and $A_s$ its cooled surface area, and you can see the area cancel in the ratio. Volume over surface is a reasonable measure of how far the heat has to travel to get out. For a plate cooled on both faces it comes to half the thickness, as it should, since the middle of the plate is half a thickness from either face.

The [[lumped-capacitance-model]] is accurate to a few percent when $\text{Bi} < 0.1$, that is, when the inside drop is under a tenth of the film drop. A copper bar in air has $\text{Bi} \sim 10^{-3}$ and is one lump without question. A block of foam in air isn't (its $k$ is tiny), and a solid cooled by a boiling liquid often isn't either (the $h$ can be huge).

```problem
id: biot-check
level: 1
quick: true
cases:
  - {mat: "stainless steel", k: 15}
  - {mat: "aluminum", k: 170}
  - {mat: "titanium", k: 7}
params:
  th: {range: [2, 20], step: 1}
  h: {choice: [25, 100, 500, 2000]}
derived:
  Lc: th / 2 / 1000
  Bi: h * Lc / k
prompt: |
  A plate of {{mat}} ($k = {{k}}\,\text{W/(m·K)}$) is ${{th}}\,\text{mm}$ thick and cooled on both faces with $h = {{h}}\,\text{W/(m}^2\text{K)}$. Compute its Biot number, using half the thickness as the characteristic length.
answer: Bi
tolerance: 0.03
hint: $\text{Bi} = hL_c/k$, with $L_c$ in meters.
solution: |
  The plate is cooled on both faces, so the characteristic length is half the thickness: $L_c = {{th}}/2\ \text{mm} = {{Lc}}\,\text{m}$. Then

  $$\text{Bi} = \frac{h L_c}{k} = \frac{ {{h}} \times {{Lc}} }{ {{k}} } = {{Bi:3}}$$

  Compare it with $0.1$. If $\text{Bi}$ is smaller, it's fine to treat the plate as being at one temperature. If it's larger, the surface cools ahead of the interior, and a lumped model overstates how fast the whole plate cools.
```

:::example[Chill-down of a LOX feed line]
A stainless-steel line with a $100\,\text{mm}$ outer diameter and a $3\,\text{mm}$ wall starts at $293\,\text{K}$. Liquid oxygen at $90\,\text{K}$ begins to flow through it. Film boiling on the warm wall gives $h \approx 200\,\text{W/(m}^2\text{K)}$ at first. Estimate the time for the line to come within $10\,\text{K}$ of the liquid.

---
The pipe's length doesn't matter, since every meter of it chills the same way, so let's work per meter. For the steel I'll take $\rho = 7{,}900\,\text{kg/m}^3$, $k = 15\,\text{W/(m·K)}$ and a single mean $c \approx 400\,\text{J/(kg·K)}$. That last number is a rough compromise. Real steel is closer to $500$ at room temperature and falls well below $300$ near 100 K.

We need a capacitance and a resistance. The capacitance comes from the mass of steel. The wall is $3\,\text{mm}$ thick, so the inner diameter is $94\,\text{mm}$, and the steel cross-section is $\tfrac{\pi}{4}(0.100^2 - 0.094^2) = 9.14\times10^{-4}\,\text{m}^2$. Times the density, that's $m' = 7.2\,\text{kg}$ per meter of pipe, and the capacitance per meter is $C' = 7.2 \times 400 \approx 2{,}900\,\text{J/(K·m)}$.

The resistance is the boiling film on the inside. The wetted surface is $\pi \times 0.094 = 0.295\,\text{m}^2$ per meter, so $h A' = 200 \times 0.295 = 59\,\text{W/(K·m)}$, and the resistance is one over that. The time constant is then

$$\tau = \frac{C'}{hA'} = \frac{2{,}900}{59} \approx 49\,\text{s}$$

Before using it we should check that the wall counts as one lump. It's cooled from one side only, so the characteristic length is the full wall thickness, and $\text{Bi} = hL/k = 200 \times 0.003/15 = 0.04$. That's below $0.1$, so we're all right.

The gap starts at $293 - 90 = 203\,\text{K}$ and we want it down to 10, so

$$t = \tau\ln\frac{293 - 90}{10} = 49 \times 3.0 \approx 150\,\text{s}$$

About two and a half minutes, and that's for a pipe of modest size. Don't trust it past an order of magnitude, though. The boiling coefficient changes sharply once the wall is cold enough for liquid to wet it, so the real chill-down is a good deal less tidy than one exponential. And all of the heat that came out of the steel went into the propellant and boiled some of it off. We count that cost in [Cryogenic Propellants](lesson:cryogenics).
:::

:::recap
- Thermal resistance $R_{th} = \Delta T/\dot Q$ (K/W) is Ohm's law for heat, with $\Delta T \leftrightarrow V$, $\dot Q \leftrightarrow I$, $R_{th} \leftrightarrow R$ and $C_{th} \leftrightarrow C$.
- $R_{\text{cond}} = L/kA$ and $R_{\text{conv}} = 1/hA$. Series resistances add, and parallel paths share the heat in inverse proportion to their resistances.
- The temperature drop across each element is $\dot Q R_i$, so the largest resistance is the one to reduce. Contact resistance at joints is often that resistance, and it's easy to overlook.
- A lumped body follows $T = T_\infty + (T_0 - T_\infty)e^{-t/\tau}$ with $\tau = R_{th}C_{th} = mc/(hA)$. Mass slows the response but doesn't change the steady state.
- The lumped model can be trusted only when $\text{Bi} = hL_c/k < 0.1$.
:::
