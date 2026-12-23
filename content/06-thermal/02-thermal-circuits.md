---
id: thermal-circuits
title: Thermal Circuits and Transients
summary: Steady heat flow obeys the same mathematics as Ohm's law. Resistance networks for layered walls and joints, thermal mass, and how long a body takes to warm up or cool down.
minutes: 100
prereqs:
  - heat-transfer-modes
  - first-order-odes
  - stress-strain
exercises:
  - heat-transfer-modes
  - first-order-odes
  - stress-strain
objectives:
  - Draw a heat path as resistors in series and in parallel, with its joints, and find the flow and the temperature at every point
  - Find the one element worth changing, from a drawing or from a test record
  - Work out how fast a body warms or cools, from its thermal capacitance and its resistance
  - Use the Biot number to decide whether a body can be treated as one lump
practice:
  - foam-two-limits
  - actuator-run
  - which-link
  - strap
  - tank-strut
  - slug-in-the-gas
  - insulate-to-chill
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

:::think
Go back to the two layers in series, with $\Delta T$ across the pair of them. How much of it falls across the first layer?

```formula
lhs: \Delta T_1
answer: dT * R1 / (R1 + R2)
vars: [dT, R1, R2]
symbols: {dT: \Delta T, R1: R_1, R2: R_2}
catch:
  - answer: dT * R2 / (R1 + R2)
    say: That's the other layer's share.
  - answer: dT / (R1 + R2)
    say: That's the heat rate through both of them, in watts. How many kelvin does it cost to push it through the first?
  - answer: dT * R1 / R2
    say: The two drops are in that ratio to each other. You want this one as a part of the whole.
```

---

The same $\dot Q$ crosses both, and it's $\dot Q = \Delta T/(R_1 + R_2)$. The first layer's drop is that times its own resistance:

$$\Delta T_1 = \dot Q\,R_1 = \Delta T\,\frac{R_1}{R_1 + R_2}$$

Each resistor in a voltage divider takes its share of the voltage in just this way. It works for any number of elements: each one takes the fraction of the drop that it has of the total resistance.
:::

:::intuition[Where to look for a hot spot's cause]
The biggest resistance takes the biggest drop. So if you want to cool something, you don't have to improve the whole chain. Find the element with the most kelvin across it and improve that one.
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

```problem
id: strap
level: 3
params:
  P: {range: [30, 60], step: 5}
  Rj: {range: [0.9, 1.5], step: 0.1}
  Ts: {choice: [10, 15, 20]}
  Tm: {choice: [35, 40, 45]}
  Lcm: {range: [6, 15], step: 1}
  Re: {choice: [0.1, 0.12, 0.15]}
derived:
  dT: Tm - Ts
  now: Ts + P * Rj
  Rt: sig(dT / P, 4)
  Qj: sig(dT / Rj, 4)
  Qs: P - Qj
  Rs: sig(dT / Qs, 4)
  ends: 2 * Re
  Rc: Rs - ends
  a: 1e4 * (Lcm / 100) / (390 * Rc)
  aw: 1e4 * (Lcm / 100) / (390 * Rs)
require: [Rt < 0.75 * Rj, Rc > 0.25, Re > 0.07 * Rs]
prompt: |
  A receiver dissipates ${{P}}\,\text{W}$ and is bolted to a frame that's held at ${{Ts}}\,^\circ\text{C}$, and the frame is the only place its heat can go. The joint measures ${{Rj}}\,\text{K/W}$, and it's buried where nobody can get at it to rework it. The base of the receiver mustn't go above ${{Tm}}\,^\circ\text{C}$, and at the moment it runs much hotter than that.

  There's room to run a flexible copper strap ($k = 390\,\text{W/(m·K)}$), ${{Lcm}}\,\text{cm}$ long, from the base of the receiver to another point on the same frame. Each end of the strap is clamped, and each clamp adds ${{Re}}\,\text{K/W}$. How big a cross-section of copper do you order, in square centimeters?
answer: a
unit: cm²
tolerance: 0.03
hints:
  - Draw the circuit. The joint stays where it is, and the strap gives the heat a second way to the same frame.
  - With the base at its limit, how many watts still go through the joint? The strap has to carry the rest.
  - The clamps are in series with the copper.
solution: |
  Now the joint gives ${{Ts}} + {{P}} \times {{Rj}} = {{now}}\,^\circ\text{C}$. The strap is a second path between the same two temperatures, in parallel with the joint, so the two heat rates add and the strap has to carry whatever the joint can't.

  With the base at its limit there are ${{Tm}} - {{Ts}} = {{dT}}\,\text{K}$ across both paths. The joint passes ${{dT}}/{{Rj}} \approx {{Qj}}\,\text{W}$, which leaves ${{P}} - {{Qj}} = {{Qs}}\,\text{W}$ for the strap, so the strap's whole path can have a resistance of at most

  $$R_s = \frac{ {{dT}} }{ {{Qs}} } \approx {{Rs}}\,\text{K/W}$$

  The two clamps are in series with the copper and take $2 \times {{Re}} = {{ends}}$ of that, so ${{Rs}} - {{ends}} = {{Rc}}\,\text{K/W}$ is left for the copper itself. From $R = L/(kA)$,

  $$A = \frac{L}{k\,R} = \frac{ {{Lcm}}\times10^{-2} }{390 \times {{Rc}}} \times 10^4 \approx {{a:3}}\,\text{cm}^2$$

  Leave out the clamps and you'd have ordered ${{aw:3}}\,\text{cm}^2$, and the receiver would still be too hot.
```

```problem
id: tank-strut
level: 3
cases:
  - {mat: "titanium alloy Ti-6Al-4V", sy: 880, k: 5.5, E: 114}
  - {mat: "cold-rolled stainless steel", sy: 965, k: 12, E: 193}
params:
  F: {range: [20, 60], step: 5}
  Q: {range: [0.2, 0.7], step: 0.05}
derived:
  sa: sy / 1.25
  A: sig(F * 1000 / sa, 4)
  Lcm: 100 * k * A * 1e-6 * 210 / Q
require: [Lcm > 8, Lcm < 70]
prompt: |
  A tank of liquid oxygen at $90\,\text{K}$ hangs inside a spacecraft on tension struts. The structure at their other ends is at $300\,\text{K}$, and each strut has to be good for a limit load of ${{F}}\,\text{kN}$, with a factor of safety of 1.25 on yield. The boil-off budget gives each strut ${{Q}}\,\text{W}$.

  The struts will be solid rods of {{mat}}: yield strength ${{sy}}\,\text{MPa}$, Young's modulus ${{E}}\,\text{GPa}$, and a conductivity that averages ${{k}}\,\text{W/(m·K)}$ between those two temperatures. The person laying out the structure wants to know how long they have to be. What do you say, in centimeters?
answer: Lcm
unit: cm
tolerance: 0.03
hints:
  - A longer strut leaks less, and so does a thinner one. What stops you from making it as thin as you like?
  - "The cross-section comes from the load. [Stress, Strain and Safety Factors](lesson:stress-strain) has the rule for yield: the factor times the stress at limit load mustn't exceed the yield strength."
solution: |
  A strut is a thermal resistor, $\dot Q = kA\,\Delta T/L$, and we'd like it long and thin. The load decides how thin. With a factor of 1.25 on yield, the stress at limit load can be at most ${{sy}}/1.25 = {{sa}}\,\text{MPa}$, which is ${{sa}}\,\text{N/mm}^2$, so the rod needs a cross-section of

  $$A = \frac{F}{\sigma} = \frac{ {{F}} \times 1{,}000 }{ {{sa}} } \approx {{A}}\,\text{mm}^2$$

  Now the heat budget sets the length, with $\Delta T = 300 - 90 = 210\,\text{K}$:

  $$L = \frac{kA\,\Delta T}{\dot Q} = \frac{ {{k}} \times {{A}}\times10^{-6} \times 210 }{ {{Q}} } \times 100 \approx {{Lcm:3}}\,\text{cm}$$

  Young's modulus wasn't needed. The two demands meet in the ratio $k/\sigma_y$, so for a job like this you'd choose a material for that number. Titanium's is about half the steel's, and a glass-fiber composite is better still.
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

```problem
id: foam-two-limits
level: 2
cases:
  - {liq: liquid oxygen, Tl: 90}
  - {liq: liquid methane, Tl: 112}
  - {liq: liquid nitrogen, Tl: 77}
params:
  h: {choice: [5, 8, 10, 15, 20]}
  Ta: {choice: [285, 290, 295, 300]}
  qb: {range: [80, 280], step: 20}
derived:
  dfilm: Ta - 275
  qi: h * dfilm
  dfoam: 275 - Tl
  L1: sig(1000 * 0.03 * dfoam / qi, 4)
  dall: Ta - Tl
  Rt: sig(dall / qb, 4)
  Ro: 1 / h
  Rf: Rt - Ro
  L2: sig(1000 * 0.03 * Rf, 4)
  L: max(L1, L2)
require: [abs(L1 - L2) > 0.06 * L, qi >= 80, L < 80]
prompt: |
  This one is half done, and you finish it.

  A ground tank of {{liq}} (${{Tl}}\,\text{K}$) is to be covered with foam, $k = 0.03\,\text{W/(m·K)}$. The air around it is at ${{Ta}}\,\text{K}$ and the film on the outside has $h = {{h}}\,\text{W/(m}^2\text{·K)}$. The metal wall and the liquid's own film add next to nothing. Two people have a say in how thick the foam must be. One wants the outside of the foam kept at $275\,\text{K}$ or warmer, so that no ice forms on it. The other can't accept more than ${{qb}}\,\text{W/m}^2$ leaking into the tank.

  **First,** the ice. With the foam's surface at $275\,\text{K}$, the air film passes

  $$q = h\,\Delta T = {{h}} \times ({{Ta}} - 275) = {{qi}}\,\text{W/m}^2$$

  **Second,** the foam has to pass the same flux, with ${{dfoam}}\,\text{K}$ across it. So it has to be at least this thick:

  $$L = \frac{k\,\Delta T}{q} = \frac{0.03 \times {{dfoam}} }{ {{qi}} } \times 1{,}000 \approx {{L1}}\,\text{mm}$$

  **Third,** do the same for the second person, and say how thick the foam must be to keep both of them happy.
answer: L
unit: mm
tolerance: 0.02
hints:
  - The leak limit is about the whole chain, from the air to the liquid. How much resistance does the chain need altogether?
  - Part of that resistance is the air film, and it's there for free.
solution: |
  The second person has set the flux, so the whole chain from air to liquid needs a resistance per unit area of

  $$R'' = \frac{ {{Ta}} - {{Tl}} }{ {{qb}} } \approx {{Rt}}\,\text{m}^2\text{K/W}$$

  The air film supplies $1/{{h}} = {{Ro}}$ of it, and the foam has to be the other ${{Rf}}\,\text{m}^2\text{K/W}$. For a slab $R'' = L/k$, so

  $$L = 0.03 \times {{Rf}} \times 1{,}000 \approx {{L2}}\,\text{mm}$$

  The ice asks for ${{L1}}\,\text{mm}$ and the leak for ${{L2}}\,\text{mm}$, so the foam has to be ${{L}}\,\text{mm}$ thick, and the other person gets more than they asked for.

  You could have seen which one decides before working out any thickness. Keeping ice off allows a flux of ${{qi}}\,\text{W/m}^2$ and the leak budget allows ${{qb}}$, and the smaller of the two wins.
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

```problem
id: which-link
level: 3
cases:
  - {w1: 1, w2: 0, w3: 0, link: "the bond between the chip and its case", verdict: "That's inside the unit, so tightening bolts won't help. I'd look for a void in the bond."}
  - {w1: 0, w2: 1, w3: 0, link: "the joint between the case and the cold plate", verdict: "I'd check the bolts first, and then whether the gasket was ever put in."}
  - {w1: 0, w2: 0, w3: 1, link: "the film between the cold plate and the coolant", verdict: "Nothing is wrong with the unit at all. I'd check the coolant flow, and look for gas trapped in the plate."}
params:
  Ra: {range: [0.1, 0.2], step: 0.02}
  Rb: {range: [0.1, 0.24], step: 0.02}
  Rc: {range: [0.08, 0.16], step: 0.02}
  f: {range: [0.7, 1.4], step: 0.1}
  P: {range: [125, 160], step: 5}
  Tk: {choice: [18, 20, 22]}
derived:
  p3: 15 + 100 * Rc
  p2: p3 + 100 * Rb
  p1: p2 + 100 * Ra
  t3: round(Tk + P * Rc * (1 + f * w3), 1)
  t2: round(t3 + P * Rb * (1 + f * w2), 1)
  t1: round(t2 + P * Ra * (1 + f * w1), 1)
  da: p1 - p2
  db: p2 - p3
  dc: p3 - 15
  ea: sig(P * da / 100, 3)
  eb: sig(P * db / 100, 3)
  ec: sig(P * dc / 100, 3)
  ma: t1 - t2
  mb: t2 - t3
  mc: t3 - Tk
  got: w1 * ma + w2 * mb + w3 * mc
  want: w1 * ea + w2 * eb + w3 * ec
  back: got - want
prompt: |
  A power amplifier sits on a cold plate with coolant running through it. The heat goes from the chip into its case, from the case across a bolted joint into the cold plate, and from the plate into the coolant. The first flight unit is on test and its chip is running hot.

  | | Predicted | Measured |
  |:--|:--:|:--:|
  | Power | $100\,\text{W}$ | ${{P}}\,\text{W}$ |
  | Chip | ${{p1:.1f}}\,^\circ\text{C}$ | ${{t1:.1f}}\,^\circ\text{C}$ |
  | Case | ${{p2:.1f}}\,^\circ\text{C}$ | ${{t2:.1f}}\,^\circ\text{C}$ |
  | Cold plate | ${{p3:.1f}}\,^\circ\text{C}$ | ${{t3:.1f}}\,^\circ\text{C}$ |
  | Coolant | $15.0\,^\circ\text{C}$ | ${{Tk:.1f}}\,^\circ\text{C}$ |

  Everything reads high, and some of that is only because the test ran at a higher power with warmer coolant. One link in the chain isn't doing what the drawing promised, though. If you put that one right and ran the same test again, by how many kelvin would the chip come down?
answer: back
unit: K
abs: 0.7
hints:
  - The temperatures themselves can't be compared, because the power was different. What property of each link shouldn't depend on the power?
  - Work out each link's drop per watt, predicted and measured.
solution: |
  The power and the coolant changed, so comparing temperatures gets us nowhere. The thing that belongs to the hardware is the resistance of each link, its drop divided by the power. Or, what comes to the same thing, take each predicted drop and scale it from $100$ to ${{P}}\,\text{W}$:

  | Link | Predicted drop, scaled | Measured drop |
  |:--|:--:|:--:|
  | Chip to case | ${{ea:3}}\,\text{K}$ | ${{ma:3}}\,\text{K}$ |
  | Case to cold plate | ${{eb:3}}\,\text{K}$ | ${{mb:3}}\,\text{K}$ |
  | Cold plate to coolant | ${{ec:3}}\,\text{K}$ | ${{mc:3}}\,\text{K}$ |

  Two of them agree, and the one that doesn't is {{link}}. It takes ${{got:3}}\,\text{K}$ where it should take ${{want:3}}$. The links are in series and all of them carry the same power, so putting it right brings the chip down by the difference, ${{got:3}} - {{want:3}} \approx {{back:3}}\,\text{K}$, and leaves the other drops as they are.

  {{verdict}}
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

Now connect the capacitor to a resistor. Put a lump of capacitance $C_{th}$ at temperature $T$ behind a thermal resistance $R_{th}$, with surroundings at $T_\infty$ on the other side, and say the lump is the hotter one. Heat leaves through the resistance at the rate $(T - T_\infty)/R_{th}$ watts. That's just the definition of $R_{th}$ turned around. Those joules have to come out of what's stored in the lump, and the lump gives up $C_{th}$ joules for each kelvin it drops, so its stored energy is changing at $C_{th}\,dT/dt$.

:::think
Put those two statements together. At what rate is the lump's temperature changing?

```formula
lhs: \frac{dT}{dt}
answer: -(T - Tinf) / (Rth * Cth)
vars: [T, Tinf, Rth, Cth]
symbols: {Tinf: T_\infty, Rth: 'R_{th}', Cth: 'C_{th}'}
catch:
  - answer: (T - Tinf) / (Rth * Cth)
    say: With that sign a hot lump would get hotter by itself.
  - answer: -(T - Tinf) / Rth
    say: That's in watts. How many kelvin does the lump lose for each joule it gives up?
  - answer: -(T - Tinf) * Cth / Rth
    say: Should a heavier lump cool faster or more slowly?
```

---

The heat leaving is what the stored energy loses, with a minus sign because losing heat lowers $T$:

$$C_{th}\frac{dT}{dt} = -\frac{T - T_\infty}{R_{th}}$$

and dividing by $C_{th}$ leaves the rate of change of the temperature:

$$\frac{dT}{dt} = -\frac{T - T_\infty}{R_{th}\,C_{th}}$$
:::

You've seen this before. Multiply both sides by $R_{th}C_{th}$ and it reads $R_{th}C_{th}\,\dot T = -(T - T_\infty)$, a rate of change proportional to the gap still to be closed. That's the first-order equation we solved in [First-Order Differential Equations](lesson:first-order-odes), $\tau\dot x = x_{ss} - x$, whose solution is $x = x_{ss} + (x_0 - x_{ss})e^{-t/\tau}$. Here $x$ is $T$, the [[steady-state|steady state]] is $T_\infty$, and whatever multiplies the derivative is the [[time-constant|time constant]]. So we can write the answer down:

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
  A body of mass $m$ and specific heat $c$ cools in a fluid through a surface of area $A$ with convection coefficient $h$. Write its thermal time constant.
lhs: \tau
catch:
  - {answer: h * A / (m * c), say: "Upside down. That would make a heavy body cool faster than a light one."}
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
id: actuator-run
level: 3
params:
  P: {range: [300, 600], step: 50}
  m: {range: [4, 8], step: 0.5}
  R: {range: [0.3, 0.5], step: 0.05}
  Tl: {choice: [70, 80, 90]}
  tb: {range: [240, 480], step: 30}
  tn: {range: [600, 1200], step: 60}
derived:
  C: 900 * m
  tau: sig(R * C, 4)
  up: P * R
  T: 20 + up * (1 - exp(-tb / tau))
  lim: Tl - 20
  x: lim / up
  mreq: sig(tn / (-R * 900 * ln(1 - x)), 4)
  add: mreq - m
  Tn: 20 + up * (1 - exp(-tn / tau))
require: [x > 0.25, x < 0.7, T < Tl - 3, add > 0.8, mreq < 25]
prompt: |
  An electric actuator steers the engine of an upper stage. While the engine burns, its motor turns a steady $P$ watts into heat. The motor is a lump of capacitance $C_{th}$ on a mount of resistance $R_{th}$, and the structure behind the mount stays at a constant temperature. The motor starts at that temperature too.
steps:
  - ask: |
      How far has the motor risen above the structure after it has been running for a time $t$?
    lhs: \Delta T
    answer: P * R * (1 - exp(-t / (R * C)))
    vars: {P: [200, 700], R: [0.2, 0.6], C: [3000, 8000], t: [200, 2000]}
    symbols: {R: 'R_{th}', C: 'C_{th}'}
    catch:
      - {answer: P * R, say: "That's where it ends up if it runs forever. How does it get there?"}
      - {answer: P * R * exp(-t / (R * C)), say: "Put t = 0 into that. How far above the structure is the motor when it has just been switched on?"}
      - {answer: P * t / C, say: "That's right for the first moments, before anything has leaked away through the mount."}
    hints:
      - What comes in is $P$, what leaks out is $\Delta T/R_{th}$, and what's left over warms the lump.
      - It's the first-order equation again, but this time the gap closes on something that isn't zero. What does the rise settle at?
    solution: |
      What comes in and doesn't leak out warms the lump:

      $$C_{th}\,\frac{d\,\Delta T}{dt} = P - \frac{\Delta T}{R_{th}}$$

      Multiply by $R_{th}$ and it's $R_{th}C_{th}\,\dot{\Delta T} = P R_{th} - \Delta T$, the [first-order equation](lesson:first-order-odes) with a steady state of $P R_{th}$ and a time constant of $R_{th}C_{th}$. It starts from zero, so

      $$\Delta T = P R_{th}\left(1 - e^{-t/(R_{th}C_{th})}\right)$$
  - ask: |
      The motor gives off ${{P}}\,\text{W}$. It has ${{m}}\,\text{kg}$ of aluminum in it ($c = 900\,\text{J/(kg·K)}$), its mount is ${{R}}\,\text{K/W}$ and the structure is at $20\,^\circ\text{C}$. How hot is it at the end of a ${{tb}}\,\text{s}$ burn?
    answer: T
    unit: °C
    solution: |
      The capacitance is ${{m}} \times 900 = {{C}}\,\text{J/K}$, so the time constant is ${{R}} \times {{C}} = {{tau}}\,\text{s}$. Left running, the motor would settle ${{P}} \times {{R}} = {{up}}\,\text{K}$ above the structure. After ${{tb}}\,\text{s}$ it's at

      $$T = 20 + {{up}} \times \left(1 - e^{-{{tb}}/{{tau}} }\right) \approx {{T:3}}\,^\circ\text{C}$$
  - ask: |
      Its windings are good for ${{Tl}}\,^\circ\text{C}$. A new mission wants a single burn of ${{tn}}\,\text{s}$, and that's too long for this motor. The mount can't be changed, so somebody suggests bolting aluminum to the motor to soak up the heat. How many kilograms would you have to add?
    answer: add
    unit: kg
    tolerance: 0.05
    hints:
      - Where in your formula does the mass come in? Solve for that.
      - The rise at the end of the burn has to be ${{lim}}\,\text{K}$.
    solution: |
      As it is, the motor would reach ${{Tn:3}}\,^\circ\text{C}$. The mass is only in $C_{th}$, so set the rise to ${{Tl}} - 20 = {{lim}}\,\text{K}$ and solve for $C_{th} = mc$:

      $$1 - e^{-t/(R_{th}C_{th})} = \frac{ {{lim}} }{ {{up}} } \quad\Longrightarrow\quad m = \frac{-t}{R_{th}\,c\,\ln(1 - {{lim}}/{{up}})} = \frac{-{{tn}} }{ {{R}} \times 900 \times \ln(1 - {{lim}}/{{up}}) } \approx {{mreq}}\,\text{kg}$$

      That's ${{mreq}} - {{m}} = {{add:3}}\,\text{kg}$ more than it has. The mass buys time and nothing else: left on long enough, the motor would still go to ${{up}}\,\text{K}$ above the structure. For a longer burn yet, I'd fight for a better mount.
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

We can put a number on "much more easily" with the circuit picture. Heat leaving from deep inside crosses two resistances in series. First it conducts through the solid, over some typical distance $L_c$, and that's a conduction resistance $L_c/(kA_s)$. Then it crosses the surface film, $1/(hA_s)$.

:::think
In the steady state, how big is the temperature drop inside the body compared with the drop across the film?

```formula
lhs: \frac{\Delta T_{\text{inside}}}{\Delta T_{\text{film}}}
answer: h * Lc / k
vars: [h, Lc, k, As]
symbols: {Lc: L_c, As: A_s}
catch:
  - answer: k / (h * Lc)
    say: Upside down. A body that conducts very well should have hardly any drop inside it.
  - answer: h * Lc / (k * As)
    say: The area is in both resistances. What happens to it in the ratio?
```

---

The same heat crosses both, so each drop is that heat times its own resistance, and the drops are in the ratio of the resistances:

$$\frac{\Delta T_{\text{inside}}}{\Delta T_{\text{film}}} = \frac{L_c/(kA_s)}{1/(hA_s)} = \frac{h L_c}{k}$$

The area has canceled.
:::

The lump is nearly uniform when the drop inside is small next to the drop across the film, which is to say when this ratio is small. So it gets a name of its own:

$$\text{Bi} = \frac{h L_c}{k}, \qquad L_c = \frac{V}{A_s}$$

It's called the [[biot-number]]. Here $V$ is the body's volume and $A_s$ its cooled surface area. Volume over surface is a reasonable measure of how far the heat has to travel to get out. For a plate cooled on both faces it comes to half the thickness, as it should, since the middle of the plate is half a thickness from either face.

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

```problem
id: slug-in-the-gas
level: 3
params:
  Tg: {range: [600, 900], step: 50}
  L: {choice: [4, 5, 6, 8]}
  ht: {range: [150, 400], step: 10}
  t: {choice: [10, 15, 20]}
derived:
  C: sig(8900 * 385 * L / 1000, 4)
  T2: round(Tg - (Tg - 295) * exp(-ht * t / C))
  g1: Tg - 295
  g2: Tg - T2
  lnr: sig(ln(g1 / g2), 4)
  h: sig(C * lnr / t, 4)
  Bi: h * L / 1000 / 385
  Lss: 1000 * 0.1 * 15 / h
require: [T2 - 295 > 60, g2 > 100]
prompt: |
  You need the heat-transfer coefficient of a jet of hot gas, and nobody can calculate it. So you put a flat copper disk in the jet, with its back and its rim well insulated, and record its temperature. The disk stores $C''$ joules per kelvin for each square meter of its face, and the gas is at a steady $T_g$.
steps:
  - ask: |
      The disk is at $T_1$ when the jet hits it and at $T_2$ a time $t$ later. Treat it as one lump. What's $h$?
    lhs: h
    answer: C * ln((Tg - T1) / (Tg - T2)) / t
    vars: {C: [10000, 30000], Tg: [600, 900], T1: [280, 310], T2: [330, 500], t: [5, 30]}
    symbols: {C: "C''", Tg: T_g, T1: T_1, T2: T_2}
    catch:
      - {answer: C * (T2 - T1) / (t * (Tg - T1)), say: "That assumes the gas went on heating the disk as hard as it did at the start. What happens to the flux as the disk warms up?"}
      - {answer: C * ln((Tg - T2) / (Tg - T1)) / t, say: "That comes out negative. Which of the two gaps is the bigger one?"}
      - {answer: t / (C * ln((Tg - T1) / (Tg - T2))), say: "Upside down. Should a disk that takes longer to warm mean a bigger coefficient, or a smaller one?"}
    hints:
      - The gap between the gas and the disk shrinks as $e^{-t/\tau}$. What's $\tau$, for one square meter?
      - For one square meter the resistance is $1/h$ and the capacitance is $C''$.
    solution: |
      The gap between gas and disk decays exponentially, $T_g - T_2 = (T_g - T_1)\,e^{-t/\tau}$. For one square meter the resistance is $1/h$ and the capacitance is $C''$, so $\tau = C''/h$. Take the logarithm and solve:

      $$\frac{h\,t}{C''} = \ln\frac{T_g - T_1}{T_g - T_2} \qquad\Longrightarrow\qquad h = \frac{C''}{t}\,\ln\frac{T_g - T_1}{T_g - T_2}$$
  - ask: |
      The disk is ${{L}}\,\text{mm}$ thick (copper: $8{,}900\,\text{kg/m}^3$ and $385\,\text{J/(kg·K)}$). The gas is at ${{Tg}}\,\text{K}$, and the disk went from $295$ to ${{T2}}\,\text{K}$ in ${{t}}\,\text{s}$. What was $h$?
    answer: h
    unit: W/(m² K)
    tolerance: 0.03
    hints:
      - A square meter of the disk has a mass of density times thickness.
    solution: |
      One square meter of the disk stores $8{,}900 \times {{L}}\times10^{-3} \times 385 \approx {{C}}\,\text{J/K}$. The gap went from ${{g1}}$ to ${{g2}}\,\text{K}$, so

      $$h = \frac{ {{C}} }{ {{t}} } \times \ln\frac{ {{g1}} }{ {{g2}} } \approx \frac{ {{C}} }{ {{t}} } \times {{lnr}} \approx {{h:3}}\,\text{W/(m}^2\text{·K)}$$
  - ask: |
      Somebody would rather make the next disk out of stainless steel ($k = 15\,\text{W/(m·K)}$), which doesn't tarnish. In this same jet, what's the thickest steel disk you could use and still treat it as one lump? Allow a Biot number of 0.1.
    answer: Lss
    unit: mm
    tolerance: 0.04
    hints:
      - The back is insulated, so the heat has to travel the whole thickness.
    solution: |
      The disk is heated from one face only, so the distance that counts is its whole thickness. Set $hL/k$ to 0.1:

      $$L = \frac{0.1\,k}{h} = \frac{0.1 \times 15}{ {{h}} } \times 1{,}000 \approx {{Lss:3}}\,\text{mm}$$

      The copper disk had a Biot number of only ${{Bi:2}}$, which is why the formula could be trusted there. In a steel disk of the same ${{L}}\,\text{mm}$ it would be about 26 times bigger, because its conductivity is that much lower.
```

:::example[Chill-down of a LOX feed line]
A stainless-steel line with a $100\,\text{mm}$ outer diameter and a $3\,\text{mm}$ wall starts at $293\,\text{K}$. Liquid oxygen at $90\,\text{K}$ begins to flow through it. Film boiling on the warm wall gives $h \approx 200\,\text{W/(m}^2\text{K)}$ at first. Estimate the time for the line to come within $10\,\text{K}$ of the liquid.

---
We're asked how long it takes, so what we're after is a time constant, a capacitance times a resistance. The pipe's length doesn't matter, since every meter of it chills the same way, so let's work per meter. For the steel I'll take $\rho = 7{,}900\,\text{kg/m}^3$, $k = 15\,\text{W/(m·K)}$ and a single mean $c \approx 400\,\text{J/(kg·K)}$. That last number is a rough compromise. Real steel is closer to $500$ at room temperature and falls well below $300$ near 100 K.

The capacitance comes from the mass of steel. The wall is $3\,\text{mm}$ thick, so the inner diameter is $94\,\text{mm}$, and the steel cross-section is $\tfrac{\pi}{4}(0.100^2 - 0.094^2) = 9.14\times10^{-4}\,\text{m}^2$. Times the density, that's $m' = 7.2\,\text{kg}$ per meter of pipe, and the capacitance per meter is $C' = 7.2 \times 400 \approx 2{,}900\,\text{J/(K·m)}$.

The resistance is the boiling film on the inside. The wetted surface is $\pi \times 0.094 = 0.295\,\text{m}^2$ per meter, so $h A' = 200 \times 0.295 = 59\,\text{W/(K·m)}$, and the resistance is one over that. The time constant is then

$$\tau = \frac{C'}{hA'} = \frac{2{,}900}{59} \approx 49\,\text{s}$$

Before using it we should check that the wall counts as one lump. It's cooled from one side only, so the characteristic length is the full wall thickness, and $\text{Bi} = hL/k = 200 \times 0.003/15 = 0.04$. That's below $0.1$, so we're all right.

The gap starts at $293 - 90 = 203\,\text{K}$ and we want it down to 10, so

$$t = \tau\ln\frac{293 - 90}{10} = 49 \times 3.0 \approx 150\,\text{s}$$

About two and a half minutes, and that's for a pipe of modest size. Don't trust it past an order of magnitude, though. The boiling coefficient changes sharply once the wall is cold enough for liquid to wet it, so the real chill-down is a good deal less tidy than one exponential. And all of the heat that came out of the steel went into the propellant and boiled some of it off. We count that cost in [Cryogenic Propellants](lesson:cryogenics).
:::

```problem
id: insulate-to-chill
type: self
level: 3
prompt: |
  The feed line in the worked example took about 150 seconds to chill. It's a steel pipe with an inner diameter of $94\,\text{mm}$ and a $3\,\text{mm}$ wall, it starts at $293\,\text{K}$, and the oxygen boiling inside it is at $90\,\text{K}$ with $h \approx 200\,\text{W/(m}^2\text{K)}$. Suppose it's already wrapped in $25\,\text{mm}$ of foam. A colleague writes: "Two and a half minutes is too long to hold the count for. Let's double the foam, and it'll chill faster."

  Write the reply. Say what doubling the foam would do to the chill-down time, with numbers for the heat that comes in from outside and the heat that goes into the oxygen. Then propose a change that would shorten it, and name what that change costs. (Per meter of pipe, $25\,\text{mm}$ of foam lets in something like $90\,\text{W}$ from warm air.)
rubric:
  - The foam makes next to no difference to the time, because the heat to be removed is what's stored in the steel, and it leaves through the boiling film on the inside
  - Compares the two in numbers for each meter, about 12 kW into the oxygen at the start ($59 \times 203$ W) against about 90 W through the foam
  - Proposes something that lowers $C_{th}$ or the film's resistance, such as a thinner wall, a metal with a lower $\rho c$ or a faster flow, or else starting the chill earlier, and says what it costs
solution: |
  The time is set by $\tau = C_{th}R_{th}$, the heat stored in the steel and the resistance on its way out, and it goes out through the film of boiling oxygen on the inside. Each meter of pipe has $\pi \times 0.094 = 0.295\,\text{m}^2$ of wetted surface, so $hA' = 200 \times 0.295 = 59\,\text{W/K}$, and at the start, with $293 - 90 = 203\,\text{K}$ to drive it, that meter is handing $59 \times 203 \approx 12{,}000\,\text{W}$ to the oxygen. The foam lets in about $90\,\text{W}$ over the same meter. Doubling it might bring that down to 50 or 60, and nobody at the console would see the difference in a chill that takes 150 seconds.

  To make it shorter, change one of the two things that are in $\tau$. A wall of $2\,\text{mm}$ in place of $3\,\text{mm}$ holds two thirds of the heat, so the time drops to about $100\,\text{s}$, but the line then has less strength against pressure and handling. Pushing more oxygen through raises $h$ and costs propellant. The cheapest thing is probably to open the chill valve earlier in the count and leave the pipe alone.

  Thicker foam does earn its place afterward, when the line is cold and has to stay that way.
```

:::recap
- Thermal resistance $R_{th} = \Delta T/\dot Q$ (K/W) is Ohm's law for heat, with $\Delta T \leftrightarrow V$, $\dot Q \leftrightarrow I$, $R_{th} \leftrightarrow R$ and $C_{th} \leftrightarrow C$.
- $R_{\text{cond}} = L/kA$ and $R_{\text{conv}} = 1/hA$. Series resistances add, and parallel paths share the heat in inverse proportion to their resistances.
- The temperature drop across each element is $\dot Q R_i$, so the largest resistance is the one to reduce. Contact resistance at joints is often that resistance, and it's easy to overlook.
- A lumped body follows $T = T_\infty + (T_0 - T_\infty)e^{-t/\tau}$ with $\tau = R_{th}C_{th} = mc/(hA)$. Mass slows the response but doesn't change the steady state.
- The lumped model can be trusted only when $\text{Bi} = hL_c/k < 0.1$.
:::
