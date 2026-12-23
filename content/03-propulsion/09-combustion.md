---
id: combustion
title: Combustion and Propellant Chemistry
summary: Mixture ratio, flame temperature and the molar mass of the exhaust. Why liquid engines run fuel-rich,
  and how the common propellant combinations compare.
minutes: 95
prereqs:
  - nozzle-performance
  - specific-impulse
exercises:
  - nozzle-performance
  - rocket-equation
  - specific-impulse
objectives:
  - Balance a propellant reaction and compute the stoichiometric mixture ratio
  - Explain why the peak $I_{sp}$ occurs fuel-rich of stoichiometric
  - Compare kerosene, methane and hydrogen with oxygen, hypergolic pairs and solids on performance and practicality
  - Relate the mixture ratio to the sizes of a stage's tanks, and to what's left in them at the end
practice:
  - finish-the-alcohol
  - cold-oxygen
  - fuel-on-the-wall
  - lopsided-load
  - fixed-volume-dv
  - coast-before-the-burn
  - predict-the-lean-step
terms:
  - mixture-ratio
  - stoichiometric-ratio
  - adiabatic-flame-temperature
  - hypergolic-propellant
  - cryogenic-propellant
  - fuel-rich
  - coking
notes: "CH4 + 2 O2 stoichiometric O/F = 4.0 by mass; Raptor runs ~3.6. H2/O2 stoich 8, runs ~6. Trade table
  incl. coking (RP-1), boil-off (LH2), ISRU on Mars (CH4), toxicity (hydrazine). Widget: O/F slider vs T_c, M,
  c* (use a smooth approximate curve; label as illustrative)."
---

To burn a kilogram of methane completely you need four kilograms of oxygen. Raptor, the methane engine of Starship, gives it about 3.6. So the methane goes short of oxygen by about a tenth, and some of it leaves the nozzle only partly burned, as hydrogen and carbon monoxide.

You might take that for a quirk of one engine, but they all do it. Hydrogen needs eight kilograms of oxygen per kilogram, and the Space Shuttle's main engine, the RS-25, supplied six. Kerosene engines like the F-1 and the RD-180 run short of oxygen too, and so does every other liquid rocket engine we'll meet in this book. Each of them sends part of its fuel out of the nozzle unburned, on purpose.

That looks like waste, and I'd like to find out why it's the best thing to do. The reason tells us what really sets the speed of the exhaust. Before we can get at it, though, we need a way to say how much oxidizer an engine feeds for each kilogram of fuel.

## Balancing the reaction

The number that says it is the [[mixture-ratio]], the mass flow of oxidizer divided by the mass flow of fuel,

$$r = \frac{\dot m_{ox}}{\dot m_f}$$

and you'll usually see it written "O/F". It's the most important single number for a propellant pair in an engine. Notice that it's a ratio of masses. A chemist would have counted moles, but tanks and pumps deal in kilograms, so engine people do too.

If you know $r$ and the total flow $\dot m$, you know both flows. The oxidizer flow is $r$ times the fuel flow, so the total is the fuel plus $r$ times the fuel:

$$\dot m = \dot m_f + r\,\dot m_f = (1+r)\,\dot m_f$$

Divide by $(1+r)$ and you have the fuel flow. The oxidizer is $r$ times that:

$$\dot m_f = \frac{\dot m}{1+r}, \qquad \dot m_{ox} = \frac{r\,\dot m}{1+r}$$

Now we need a reference point to measure a mixture against, and the natural one is the mixture where nothing is left over. That's the [[stoichiometric-ratio]], the O/F at which every atom of the fuel is fully oxidized, carbon to $\text{CO}_2$ and hydrogen to $\text{H}_2\text{O}$, with no oxygen to spare. To find it we balance the chemical equation, and it's worth doing one yourself.

:::think
Balance the combustion of methane, $\text{CH}_4 + x\,\text{O}_2 \to \text{CO}_2 + y\,\text{H}_2\text{O}$, and turn the result into a stoichiometric O/F by mass. Molar masses: $\text{C}\;12.01$, $\text{H}\;1.008$, $\text{O}\;16.00\,\text{g/mol}$.

---

Start with the hydrogen, because it only goes to one place. The four hydrogen atoms make two molecules of water, so $y = 2$. Now count the oxygen atoms on the right: two in the $\text{CO}_2$ and two in the water, $2 + 2 = 4$. That takes two molecules of $\text{O}_2$, so $x = 2$:

$$\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$$

That's the count in molecules, and we want kilograms. One mole of methane has a mass of $12.01 + 4 \times 1.008 = 16.04\,\text{g}$, and two moles of oxygen have a mass of $2 \times 32.00 = 64.00\,\text{g}$, so

$$r_{st} = \frac{64.00}{16.04} = 3.99$$

There are the four kilograms of oxygen for each kilogram of methane that we started with.
:::

Hydrogen goes the same way. The reaction is $2\,\text{H}_2 + \text{O}_2 \to 2\,\text{H}_2\text{O}$, which is $32.00\,\text{g}$ of oxygen for $4.03\,\text{g}$ of hydrogen, so $r_{st} = 32.00/4.03 = 7.94$.

Kerosene looks harder, because it isn't one compound (the rocket grade is called RP-1, and it's a mixture of many hydrocarbons). But for this purpose it behaves almost exactly like a long chain of $\text{CH}_2$ units, and one unit is easy. Its carbon needs one $\text{O}_2$ to become $\text{CO}_2$ and its two hydrogens need half an $\text{O}_2$ to become $\text{H}_2\text{O}$. That's one and a half molecules of oxygen for each unit, or 48.0 g for every 14.03 g, so $r_{st} \approx 48.0/14.03 = 3.4$.

By now you can see the pattern, so let's write the general case, for any hydrocarbon $\text{C}_n\text{H}_m$.

:::think
How many molecules of oxygen does one molecule of $\text{C}_n\text{H}_m$ need? Turn that into the stoichiometric O/F by mass, with 32.00 g/mol for the oxygen molecule, 12.01 for carbon and 1.008 for hydrogen.

```formula
lhs: r_{st}
answer: 32 * (n + m / 4) / (12.01 * n + 1.008 * m)
vars: [n, m]
catch:
  - answer: 32 * (n + m / 2) / (12.01 * n + 1.008 * m)
    say: Count the hydrogen again. One oxygen molecule makes two molecules of water, and how many hydrogen atoms is that?
  - answer: 16 * (n + m / 4) / (12.01 * n + 1.008 * m)
    say: An oxygen molecule has two atoms in it.
  - answer: (12.01 * n + 1.008 * m) / (32 * (n + m / 4))
    say: That's fuel over oxidizer. We want it the other way up.
  - answer: 32 * (n + m / 4) / (12 * n + m)
    say: Right idea. Put in the molar masses as they're given, 12.01 and 1.008.
```

---

Each carbon atom becomes one $\text{CO}_2$ and needs one $\text{O}_2$. Every four hydrogen atoms become two $\text{H}_2\text{O}$ and need one more. So the fuel molecule calls for $n + m/4$ molecules of oxygen at 32.00 g/mol each, and dividing their mass by the mass of the fuel molecule gives

$$r_{st} = \frac{32.00\,(n + m/4)}{12.01\,n + 1.008\,m}$$
:::

Let's check it against two of the cases we've done. With no carbon at all, $n = 0$, the formula is $8.00\,m/(1.008\,m)$. The $m$ cancels and we're left with $8.00/1.008 = 7.94$, which is hydrogen. With a long chain of $\text{CH}_2$ units, $m = 2n$, it's $48.0\,n/(14.03\,n)$. The $n$ cancels and we get $48.0/14.03 = 3.42$, which is kerosene.

Every hydrocarbon with more hydrogen per carbon than that falls somewhere between, and $r_{st}$ climbs steadily with the number of hydrogen atoms per carbon atom. Methane has four on its one carbon, which is the most any hydrocarbon can carry, so it sits at the top with 3.99.

Why does hydrogen pull the ratio up, when a hydrogen atom needs only a quarter of an $\text{O}_2$ and a carbon atom needs a whole one? Because hydrogen atoms are so light that a kilogram of hydrogen has twelve times as many atoms in it as a kilogram of carbon. Even at a quarter of an $\text{O}_2$ apiece, that kilogram of hydrogen uses up 7.9 kg of oxygen, where the kilogram of carbon uses 2.7.

```problem
id: stoich-hydrocarbon
level: 1
quick: true
cases:
  - {fuel: methane, formula: CH₄, n: 1, m: 4}
  - {fuel: ethane, formula: C₂H₆, n: 2, m: 6}
  - {fuel: propane, formula: C₃H₈, n: 3, m: 8}
  - {fuel: ethylene, formula: C₂H₄, n: 2, m: 4}
  - {fuel: dodecane (a kerosene stand-in), formula: C₁₂H₂₆, n: 12, m: 26}
derived:
  nO2: n + m / 4
  mox: 32.00 * nO2
  mfu: 12.01 * n + 1.008 * m
  rst: mox / mfu
prompts:
  - |
    What is the stoichiometric oxidizer-to-fuel mass ratio for {{fuel}}, {{formula}}, burning in oxygen? ($\text{C}\;12.01$, $\text{H}\;1.008$, $\text{O}\;16.00\,\text{g/mol}$.)
  - |
    A test stand is going to run {{fuel}} ({{formula}}) with liquid oxygen at exactly the stoichiometric mixture. How many kilograms of oxygen is that per kilogram of fuel? ($\text{C}\;12.01$, $\text{H}\;1.008$, $\text{O}\;16.00\,\text{g/mol}$.)
answer: rst
tolerance: 0.02
hints:
  - Each carbon atom becomes CO₂, which takes one O₂. Each pair of hydrogen atoms becomes H₂O, which takes half an O₂.
solution: |
  First count oxygen molecules. Each carbon needs one $\text{O}_2$ and every four hydrogens need one more, so a fuel molecule needs $n + m/4 = {{n}} + {{m}}/4 = {{nO2}}$ of them.

  Now turn the count into masses. That much oxygen is ${{nO2}} \times 32.00 = {{mox}}\,\text{g}$ for each mole of fuel, and the mole of fuel itself is $12.01 \times {{n}} + 1.008 \times {{m}} = {{mfu}}\,\text{g}$. Divide one by the other:

  $$r_{st} = \frac{ {{mox}} }{ {{mfu}} } = {{rst:3}}$$

  Is that about what we should expect? Hydrocarbon fuels with about two or more hydrogen atoms per carbon atom, which covers every common rocket fuel, fall between about 3.4 and 4, and the more hydrogen a fuel carries per carbon atom, the closer it comes to methane's 4.
```

```problem
id: flow-split
level: 1
cases:
  - {engine: a Merlin 1D, mdot: 306, r: 2.36, fuel: kerosene}
  - {engine: an RS-25, mdot: 514, r: 6.0, fuel: hydrogen}
  - {engine: a Raptor, mdot: 700, r: 3.6, fuel: methane}
derived:
  mf: mdot / (1 + r)
  mox: mdot - mf
prompts:
  - |
    Suppose {{engine}} burns about ${{mdot}}\,\text{kg/s}$ of propellant at O/F ${{r}}$. How many kilograms of {{fuel}} per second does its fuel pump deliver?
  - |
    Roughly ${{mdot}}\,\text{kg/s}$ of propellant flows through {{engine}}, mixed at O/F ${{r}}$. What is the mass flow of {{fuel}}?
answer: mf
unit: kg/s
solution: |
  The total flow is the fuel plus $r$ times the fuel, $\dot m = (1+r)\,\dot m_f$, so the fuel is the fraction $1/(1+r)$ of it:

  $$\dot m_f = \frac{ {{mdot}} }{1 + {{r}}} = {{mf:3}}\,\text{kg/s}$$

  The oxidizer pump handles the other ${{mox:3}}\,\text{kg/s}$.
```

```problem
id: finish-the-alcohol
level: 2
params:
  w: {range: [15, 35], step: 5}
  mf: {range: [6, 60], step: 2}
derived:
  al: mf * (1 - w / 100)
  per: 96 / 46.07
  ox: al * per
  rr: ox / mf
  wpart: 1 - w / 100
prompt: |
  This one is half done, and you finish it.

  The V-2 of the 1940s burned alcohol with water mixed into it, which kept the chamber cooler. Suppose an engine's fuel tank holds ethanol, $\text{C}_2\text{H}_5\text{OH}$, with ${{w}}\,\%$ water by mass, and its pump delivers ${{mf}}\,\text{kg/s}$ of that mixture. How much oxygen per second would burn all of the alcohol with none left over?

  **First,** see where the carbon and hydrogen go. The two carbon atoms make two $\text{CO}_2$ and the six hydrogen atoms make three $\text{H}_2\text{O}$:

  $$\text{C}_2\text{H}_5\text{OH} + x\,\text{O}_2 \to 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}$$

  **Second,** the masses: a mole of ethanol is $46.07\,\text{g}$ and a mole of $\text{O}_2$ is $32.00\,\text{g}$.

  **Third,** count the oxygen, and then remember what's in the tank.
answer: ox
unit: kg/s
hints:
  - There are seven oxygen atoms on the right. Do all of them have to come from the $\text{O}_2$?
  - The water is already burned. It uses no oxygen, but it's part of what the pump delivers.
solution: |
  Count oxygen atoms on the right: four in the $\text{CO}_2$ and three in the water, seven in all. The alcohol brings one of its own, so the $\text{O}_2$ has to supply six, and $x = 3$. Three moles of $\text{O}_2$ are $96.00\,\text{g}$, so pure ethanol needs

  $$\frac{96.00}{46.07} = 2.084\,\text{kg of oxygen per kilogram}$$

  Only ${{wpart}}$ of what the pump delivers is ethanol, ${{al:4}}\,\text{kg/s}$, and the water takes nothing. So the oxygen is

  $$2.084 \times {{al:4}} \approx {{ox:3}}\,\text{kg/s}$$

  Measured against everything in the fuel tank, that's a stoichiometric O/F of only ${{rr:3}}$. The V-2 carried 25% water, for which the same sum gives 1.56, and its pumps delivered about 1.24 kg of oxygen with each kilogram of fuel. So it ran fuel-rich too.
```

```problem
id: cold-oxygen
level: 2
cases:
  - {To: 70, ro: 1237, verdict: "It ran a little leaner than anyone intended, closer to stoichiometric, and that and the extra flow are what the wall felt."}
  - {To: 75, ro: 1214, verdict: "It ran a little leaner than anyone intended, closer to stoichiometric, and that and the extra flow are what the wall felt."}
  - {To: 80, ro: 1190, verdict: "It ran a little leaner than anyone intended, closer to stoichiometric, and that and the extra flow are what the wall felt."}
params:
  fu: {choice: [826, 830, 834]}
  mfd: {range: [60, 100], step: 2}
  rd: {range: [2.25, 2.45], step: 0.05}
derived:
  moxd: round(rd * mfd, 1)
  mox: moxd * ro / 1141
  mfu: mfd * fu / 810
  shown: moxd / mfd
  r: mox / mfu
prompt: |
  A kerosene engine came off the test stand with its chamber wall hotter than anybody expected. The screen in the control room had shown ${{moxd:.1f}}\,\text{kg/s}$ of liquid oxygen and ${{mfd}}\,\text{kg/s}$ of kerosene all through the run, just as planned.

  The meters in the feed lines don't weigh anything, though. Each is a small rotor that counts liters, and the software multiplies by a stored density, $1{,}141\,\text{kg/m}^3$ for the oxygen and $810\,\text{kg/m}^3$ for the kerosene. That day the propellants had been chilled before loading. The oxygen was at ${{To}}\,\text{K}$, where its density is ${{ro}}\,\text{kg/m}^3$, and the kerosene that went through its meter was at ${{fu}}\,\text{kg/m}^3$.

  What mixture ratio did the engine really run at?
answer: r
tolerance: 0.011
hints:
  - The liters are right. What were the kilograms?
solution: |
  The rotors counted the liters correctly, and the software gave each liter the wrong weight. So scale each flow by the true density over the stored one:

  $$\dot m_{ox} = {{moxd:.1f}} \times \frac{ {{ro}} }{1{,}141} \approx {{mox:4}}\,\text{kg/s}, \qquad \dot m_f = {{mfd}} \times \frac{ {{fu}} }{810} \approx {{mfu:4}}\,\text{kg/s}$$

  $$r = \frac{\dot m_{ox}}{\dot m_f} \approx \frac{ {{mox:4}} }{ {{mfu:4}} } \approx {{r:3}}$$

  The screen said ${{shown:3}}$. {{verdict}} The chamber pressure would have been a clue too. More kilograms were going through the throat than the screen said, so it must have stood several percent above plan. That's why a test stand measures the temperature beside each meter and works the density out from it.
```

## Why engines run fuel-rich

From the [nozzle lessons](lesson:nozzle-performance) we know how the exhaust velocity depends on the gas in the chamber:

$$v_e \propto \sqrt{\frac{T_c}{\mathcal{M}}}$$

Here $T_c$ is the temperature of the gas in the chamber and $\mathcal{M}$ is its molar mass. Everything in this section rests on that one line, so let me remind you where it comes from. Each kilogram of gas leaves the chamber carrying heat $c_p T_c$, and the nozzle turns most of that heat into the kinetic energy of the jet, $\tfrac12 v_e^2$. For an ideal gas the heat capacity per kilogram is

$$c_p = \frac{\gamma}{\gamma - 1}\,\frac{R_u}{\mathcal{M}}$$

and the $\mathcal{M}$ underneath is there because a kilogram of light molecules has more molecules in it, each storing about the same energy at a given temperature. So $v_e^2$ grows as $T_c/\mathcal{M}$, as long as $\gamma$ and the pressure ratio across the nozzle stay fixed. We want the gas hot and we want its molecules light.

The $T_c$ in this formula has a name of its own. It's the [[adiabatic-flame-temperature]], the temperature the products reach if all the chemical energy released goes into heating them and none is lost to the walls.

Now make the natural guess. A stoichiometric mixture releases the most energy per kilogram, because nothing in it goes unburned. More energy should mean a hotter gas, and a hotter gas a faster exhaust, so the stoichiometric mixture ought to be the best one. It isn't, and there are two reasons.

The first is that we forgot about $\mathcal{M}$. At the stoichiometric ratio, methane and oxygen burn to $\text{CO}_2$ (44 g/mol) and $\text{H}_2\text{O}$ (18 g/mol), and $\text{CO}_2$ is a heavy molecule. Add a little more fuel and the oxygen runs short. Some of the carbon has to stop at CO (28 g/mol), and some of the hydrogen stays as $\text{H}_2$ (2 g/mol), which is as light as a molecule gets. So the mean molar mass of the products falls steadily as the mixture is made richer in fuel.

That would be no help if the temperature fell just as fast. The second reason is that it doesn't, because the temperature has a flat peak. Above about 3,000 K, water and carbon dioxide break apart in growing numbers into OH, H, O and CO. Breaking a molecule apart absorbs energy, so near the stoichiometric ratio a good part of the heat the mixture releases goes into pulling the products to pieces, and the flame temperature hardly rises however much more oxygen we add. This is called dissociation, and it holds the flame of every chemical rocket below about 3,800 K.

So as we go rich from stoichiometric, $\mathcal{M}$ drops and $T_c$ hardly moves. Let's see how much that's worth.

:::think
Equilibrium calculations for methane and oxygen (the same data the figure below is drawn from) give $T_c \approx 3{,}675\,\text{K}$ and $\mathcal{M} \approx 23.3\,\text{g/mol}$ at O/F 4.0, and $T_c \approx 3{,}678\,\text{K}$ and $\mathcal{M} \approx 22.4\,\text{g/mol}$ at O/F 3.6. By what percentage does $\sqrt{T_c/\mathcal{M}}$ change between the two?

---

Work out $T_c/\mathcal{M}$ for each mixture. At O/F 3.6 it's $3{,}678/22.4 = 164.2$, and at 4.0 it's $3{,}675/23.3 = 157.7$. Then take the ratio of the two and its square root:

$$\sqrt{\frac{3{,}678/22.4}{3{,}675/23.3}} = \sqrt{\frac{164.2}{157.7}} = \sqrt{1.041} = 1.020$$

The exhaust is about 2% faster, from a mixture that releases *less* energy. Look at the two temperatures. The flame hasn't cooled at all, because the peak is so flat, so the whole gain comes from the lighter molecules.
:::

We can't keep going that way forever. Once there's too little oxygen to release much heat, the temperature falls steeply and a very rich mixture loses. So the fastest exhaust is somewhere in between, on the fuel-rich side of stoichiometric. Since [specific impulse](lesson:specific-impulse) is the exhaust velocity under another name, $I_{sp} = v_e/g_0$, that's where the best $I_{sp}$ is too. You can find it in the figure below.

::widget{name="mixture-ratio-explorer"}

You may notice that the best $I_{sp}$ isn't at the top of the $c^*$ curve. $I_{sp}$ is $c^*$ times $C_F$, over $g_0$, and $C_F$ depends on $\gamma$. As the mixture gets richer, $\gamma$ rises and $C_F$ falls a little, so $I_{sp}$ peaks at a mixture less rich than the one with the highest $c^*$.

Here's where the figure's idealized model puts the peak of $I_{sp}$, next to the stoichiometric ratio we worked out and the mixture one flying engine runs at.

| Fuel, with oxygen | Stoichiometric O/F | Best $I_{sp}$ in the model, O/F | A real engine, O/F |
|---|---|---|---|
| Methane | 3.99 | about 3.5 | Raptor, about 3.6 |
| Kerosene | 3.42 | about 2.8 | Merlin 1D, 2.36 |
| Hydrogen | 7.94 | about 4.8 | RS-25, 6.0 |

All three peaks are well to the fuel-rich side, as we expected. But the real engines don't sit exactly on them. The peak is broad, so an engine can move a fair way off it and lose only a percent or so of $I_{sp}$, and engineers spend that percent on practical things. One is the size of the tanks, which we'll get to two sections from now. Another is a cooler chamber that lasts longer, and another is a gas that a turbine can survive.

:::rule[What a fuel-rich mixture buys]
- A few percent more $I_{sp}$ than the stoichiometric mixture, from the lighter exhaust.
- A cooler gas that is chemically *reducing* instead of oxidizing. Hot gas rich in oxygen attacks metal, and a copper wall exposed to hot oxygen will burn. Running [[fuel-rich]] protects the chamber and also the turbines, which we'll come to in the [engine cycles lesson](lesson:engine-cycles).
:::

```problem
id: rich-gain
level: 2
cases:
  - {prop: methane/oxygen, rst: 3.99, T1: 3675, M1: 23.29, r2: 3.6, T2: 3678, M2: 22.40}
  - {prop: kerosene/oxygen, rst: 3.42, T1: 3812, M1: 26.04, r2: 2.36, T2: 3704, M2: 22.76}
  - {prop: hydrogen/oxygen, rst: 7.94, T1: 3710, M1: 16.21, r2: 6.0, T2: 3581, M2: 13.56}
derived:
  q1: T1 / M1
  q2: T2 / M2
  ratio: sqrt(q2 / q1)
  gain: 100 * (ratio - 1)
prompt: |
  Equilibrium calculations for {{prop}} give $T_c = {{T1}}\,\text{K}$ and $\mathcal{M} = {{M1}}\,\text{g/mol}$ at the stoichiometric O/F of {{rst}}, and $T_c = {{T2}}\,\text{K}$ and $\mathcal{M} = {{M2}}\,\text{g/mol}$ at O/F {{r2}}. Take $v_e \propto \sqrt{T_c/\mathcal{M}}$, with the same $\gamma$ and pressure ratio at both. By what percentage is the exhaust faster at O/F {{r2}}?
answer: gain
unit: "%"
abs: 0.3
hints:
  - Work out $T_c/\mathcal{M}$ at each mixture ratio, take the ratio of the two, then the square root.
solution: |
  The exhaust velocity goes as $\sqrt{T_c/\mathcal{M}}$, so we need $T_c/\mathcal{M}$ for each mixture:

  $$\frac{T_c}{\mathcal{M}}\bigg|_{st} = \frac{ {{T1}} }{ {{M1}} } = {{q1:4}}, \qquad \frac{T_c}{\mathcal{M}}\bigg|_{ {{r2}} } = \frac{ {{T2}} }{ {{M2}} } = {{q2:4}}$$

  The ratio of the two velocities is the square root of the ratio of those:

  $$\frac{v_{e,2}}{v_{e,1}} = \sqrt{\frac{ {{q2:4}} }{ {{q1:4}} }} = {{ratio:4}}$$

  So the exhaust is about ${{gain:2}}\,\%$ faster, and look at the temperatures: it isn't because of a hotter flame. I've cheated by holding $\gamma$ fixed. In practice $\gamma$ rises as the mixture gets richer, and that takes back a good part of this gain, from about a third of it to nearly all of it, depending on the propellant. The sign is right, though. Lighter products matter more than a hotter flame.
```

```problem
id: why-not-stoich
type: self
level: 2
prompt: |
  A colleague wants to run a kerosene/oxygen engine at exactly the stoichiometric mixture, "to get the hottest flame and so the highest exhaust velocity". Give two reasons why this is a poor choice.
rubric:
  - Exhaust velocity goes as $\sqrt{T_c/\mathcal{M}}$; a fuel-rich mixture lowers $\mathcal{M}$ faster than it lowers $T_c$, so the peak $I_{sp}$ lies fuel-rich of stoichiometric
  - Dissociation flattens the temperature peak, so the stoichiometric flame is barely hotter in any case
  - Stoichiometric or oxygen-rich hot gas is far harder on the chamber wall (and on turbines); fuel-rich gas is cooler and chemically reducing
solution: |
  The first reason is that the hottest flame doesn't give the fastest exhaust. The flame temperature is almost flat near the stoichiometric ratio, because the products dissociate, while the molar mass of the products keeps falling as the mixture gets richer. Since $v_e \propto \sqrt{T_c/\mathcal{M}}$, the best $I_{sp}$ is on the fuel-rich side. For kerosene and oxygen that's around O/F 2.5 to 2.8, not 3.4.

  The second is that the hottest and most oxidizing gas is the hardest on the hardware. Free oxygen at 3,800 K attacks the chamber wall, and the extra heat has to be carried away by the coolant. So the fuel-rich mixture gives a faster exhaust and is gentler on the engine as well.
```

```problem
id: fuel-on-the-wall
level: 3
params:
  md: {range: [150, 320], step: 10}
  r: {range: [2.3, 2.5], step: 0.02}
  rc: {choice: [2.7, 2.8, 2.9]}
  fr: {choice: [0.08, 0.1, 0.12, 0.16, 0.18, 0.2]}
derived:
  mf: md / (1 + r)
  mox: md - mf
  need: round(fr * mf, 1)
  core: mox / rc
  wall: mf - core
  spare: wall - need
require: abs(spare) > 1.2
prompt: |
  A kerosene engine burns ${{md}}\,\text{kg/s}$, and the flow meters in its two feed lines give an overall O/F of ${{r:.2f}}$. That's a good deal richer than the best mixture for $I_{sp}$, and it's done for the sake of the wall. The outer ring of the injector sprays plain kerosene down the inside of the chamber, where it makes a cool film and hardly burns at all. Everything else mixes and burns in the middle.

  The performance people want the gas in the middle at O/F ${{rc:.1f}}$. The cooling people say the film needs at least ${{need:.1f}}\,\text{kg/s}$ of kerosene or the wall won't last. The two flows from the tanks are fixed.

  If the middle gets its ${{rc:.1f}}$, how much more kerosene does the film get than it needs? Make it negative if there isn't enough.
answer: spare
unit: kg/s
abs: 0.5
hints:
  - All of the oxygen goes to the middle. How much of the fuel does?
  - Start by splitting the total flow into oxygen and kerosene.
solution: |
  The film is whatever kerosene is left once the middle has had its share, so follow the oxygen, which all goes to one place. First split the total:

  $$\dot m_f = \frac{ {{md}} }{1 + {{r:.2f}} } \approx {{mf:4}}\,\text{kg/s}, \qquad \dot m_{ox} \approx {{mox:4}}\,\text{kg/s}$$

  At O/F ${{rc:.1f}}$ that oxygen burns ${{mox:4}}/{{rc:.1f}} \approx {{core:4}}\,\text{kg/s}$ of kerosene. The rest of it is ${{wall:.1f}}\,\text{kg/s}$, and that's the film.

  The wall needs ${{need:.1f}}$, so the difference is ${{spare:.1f}}\,\text{kg/s}$. If that's negative the two groups can't both have what they want at these flows. I'd give the wall its film first, since a slightly leaner middle costs little (the peak of $I_{sp}$ is broad) and a burned-through wall ends the test. Then I'd ask whether the pumps can deliver a little more fuel.

  A film like this is a good part of the reason that a kerosene engine's overall O/F, near 2.4, sits so far below the 2.8 where the $I_{sp}$ curve has its peak.
```

```problem
id: predict-the-lean-step
type: self
level: 2
prompt: |
  A kerosene engine is running on the stand at O/F 2.36 and $300\,\text{kg/s}$, with $97\,\text{bar}$ in the chamber. Tomorrow the team will move the valves until it's at O/F 3.4, almost exactly stoichiometric, at the same total flow. Equilibrium calculations say the gas will go from $3{,}704\,\text{K}$ and $22.8\,\text{g/mol}$ to $3{,}812\,\text{K}$ and $26.0\,\text{g/mol}$.

  Most of the team expects the chamber pressure to go up, "since the flame gets hotter". Before the test, write down what you expect the chamber pressure to do, with a number, and why. Then say what you'd want to look at, or settle, before the valves are moved.
rubric:
  - The chamber pressure goes down, by about 5% to around 92 bar (3 to 5% is a fair answer)
  - The throat and the flow are fixed, so the pressure follows $c^* \propto \sqrt{T_c/\mathcal{M}}$, and $\mathcal{M}$ rises by 14% while $T_c$ rises by only 3%
  - The molar mass rises because the extra oxygen turns light $\text{CO}$ and $\text{H}_2$ into heavier $\text{CO}_2$ and $\text{H}_2\text{O}$, and dissociation keeps the flame from getting much hotter
  - The chamber wall is at risk, from hotter gas with free oxygen in it, so check that the cooling can take it, or go there in small steps
solution: |
  I expect the pressure to go down, to about $92\,\text{bar}$.

  The throat area and the total flow don't change, and $p_c = \dot m\,c^*/A_t$, so the pressure can only follow $c^*$, which goes as $\sqrt{T_c/\mathcal{M}}$. The flame does get hotter, by 3%. But the extra oxygen turns light $\text{CO}$ and $\text{H}_2$ into heavier $\text{CO}_2$ and $\text{H}_2\text{O}$, and the molar mass goes up by 14%:

  $$\sqrt{\frac{3{,}812/26.0}{3{,}704/22.8}} = \sqrt{0.9025} = 0.95, \qquad 0.95 \times 97 \approx 92\,\text{bar}$$

  That holds $\gamma$ fixed. It really falls a little at the leaner mixture, which gives back a percent or two, so I wouldn't be surprised by 93 or 94. I'd be surprised by anything above 97.

  Before anyone moves a valve I'd want to know that the chamber can take it. The gas near the wall will be hotter, and it'll have free oxygen in it, which attacks hot metal. If the cooling was worked out for 2.36, I'd go up in small steps and look at the wall temperatures after each one, or not go at all. There's little to be gained there anyway, since the exhaust gets slower.
```

## Choosing a propellant

The flame temperatures of the common propellants are all much alike, since dissociation keeps them all within a few hundred kelvin of each other. What separates them is mostly the molar mass of the products, and that depends on how much hydrogen the fuel has in it. At their working mixture ratios, hydrogen and oxygen give an exhaust with $\mathcal{M} \approx 12$ to $14$, and the hydrocarbons give $\mathcal{M} \approx 22$ to $23$.

So hydrogen wins on exhaust velocity, and if that were all there was to it every rocket would burn hydrogen. It isn't all, and most don't. The [specific impulse lesson](lesson:specific-impulse) compared these propellants on $I_{sp}$ and density. The table below adds the rest of what a designer has to weigh. The names in parentheses in the first column (kerolox for kerosene and liquid oxygen, and so on) are informal, but they're common in the industry.

| Propellants | Vacuum $I_{sp}$ (s) | Bulk density (kg/m³) | Storage | Main difficulty |
|---|---|---|---|---|
| RP-1 / LOX (kerolox) | 310–350 | ≈ 1,020 | fuel at room temperature | soot and coking |
| CH₄ / LOX (methalox) | 350–380 | ≈ 830 | both cryogenic, near 100 K | less flight experience; lower density |
| LH₂ / LOX (hydrolox) | 420–465 | ≈ 360 | hydrogen at 20 K | very large tanks, boil-off, leaks |
| NTO / MMH (hypergolic) | 310–330 | ≈ 1,160 | years, at room temperature | highly toxic |
| AP / Al / HTPB (solid) | 265–295 | ≈ 1,800 | cast in the case | cannot be shut down or test-fired before flight |

The values are approximate ranges for engines that have flown. (In the last row, AP is ammonium perchlorate, which is the oxidizer, Al is aluminum powder, and HTPB is the synthetic rubber that binds the two into a solid block. Solid motors get [a lesson of their own](lesson:solid-hybrid).) Bulk density is the mass of the whole propellant load divided by the volume it fills, and we'll work it out in the next section. Several of the other entries need a few words.

Start with kerosene's difficulty, which is called [[coking]]. When kerosene is heated, either in the cooling channels of the chamber or in the fuel-rich gas that drives a turbine, it decomposes and leaves deposits of carbon behind. The deposits clog the passages, and they insulate the walls that the fuel was supposed to be cooling. That makes a kerosene engine hard to reuse many times, and it's also why the turbine gas of a fuel-rich kerosene engine is sooty.

Liquid oxygen, methane and hydrogen are [[cryogenic-propellant|cryogenic propellants]], liquids only when they're very cold. Oxygen boils at 90 K, methane at 112 K and hydrogen at 20 K. Oxygen and methane are close enough in temperature that their tanks can share a wall. Hydrogen is much more trouble. It needs heavy insulation, and even so it boils away within days to weeks in space. It also leaks through almost any seal and makes many metals brittle.

The [[hypergolic-propellant|hypergolic propellants]] are at the other extreme. Nitrogen tetroxide (NTO) and the hydrazine fuels, such as monomethylhydrazine (MMH), ignite as soon as they touch, so there's no igniter to fail, and an engine can be restarted thousands of times. They can also sit in their tanks for years. You pay for that on the ground, because they're toxic and carcinogenic, and handling them is slow and expensive. Today they're used mainly in the thrusters and engines of spacecraft, and much less in launch vehicles.

That leaves methane, which sits between kerosene and hydrogen in nearly every column. Methane and oxygen together are about 20% less dense than kerosene and oxygen, but more than twice as dense as hydrogen and oxygen. Methane gives roughly 10 to 20 s more $I_{sp}$ than kerosene under similar conditions, it doesn't coke, and it's easy to keep cold alongside oxygen. Those properties explain why the two newest large engines, the BE-4 of the Vulcan rocket and the Raptor of Starship, both burn it. Methane can also be made on Mars, from the $\text{CO}_2$ in the atmosphere and water ice, and that's one of the main reasons Starship was designed around it ([capstone](lesson:mars-mission)).

```problem
id: coast-before-the-burn
level: 3
params:
  M: {range: [12, 18], step: 1}
  P: {range: [3, 4.5], step: 0.5}
  dh: {range: [1.6, 2], step: 0.1}
  D: {choice: [15, 30, 60, 90, 120, 150]}
  b: {range: [20, 35], step: 5}
derived:
  ds: round(0.9 + 0.02 * (M - 12), 1)
  gone: b * D / 1000
  fh: P + dh
  fs: P + ds
  mh: M - gone
  dvh: 450 * g0 * ln(mh / fh)
  dvs: 320 * g0 * ln(M / fs)
  diff: dvh - dvs
require: [mh > 1.4 * fh, abs(diff) > 120, abs(diff) < 1200]
prompt: |
  A probe travels with a braking stage of its own. The launch vehicle sends the two of them on their way, and the stage's one job is a braking burn ${{D}}$ days later, when they arrive. Stage, propellant and a ${{P:.1f}}\,\text{t}$ probe may weigh ${{M}}\,\text{t}$ together at launch, and whichever stage you choose is filled up to that.

  | | $I_{sp}$ | Empty stage | On the way there |
  |:--|:--:|:--:|:--|
  | Hydrogen and oxygen | $450\,\text{s}$ | ${{dh:.1f}}\,\text{t}$ | ${{b}}\,\text{kg}$ a day boils away and is vented |
  | NTO and MMH | $320\,\text{s}$ | ${{ds:.1f}}\,\text{t}$ | nothing is lost |

  The hydrogen stage is still a design on paper, with far better insulation than the stages flying today. What boils away is hydrogen and oxygen in about the ratio the engine burns them, so what's left can all be burned.

  Which would you send? Answer with the $\Delta v$ you gain at the braking burn by choosing hydrogen, negative if the other one has more.
answer: diff
unit: m/s
abs: 40
hints:
  - Both weigh the same at launch. Do they weigh the same when the burn starts?
  - For each stage find the mass when its engine lights and the mass when it's empty.
solution: |
  Hydrogen starts with the better engine and spends the trip losing propellant, so the question is how much of its lead is left when the engine lights.

  In ${{D}}$ days ${{gone}}\,\text{t}$ has boiled away. The hydrogen stage lights at ${{M}} - {{gone}} = {{mh:5}}\,\text{t}$ and finishes at ${{P:.1f}} + {{dh:.1f}} = {{fh:.1f}}\,\text{t}$:

  $$\Delta v = 450 \times 9.807 \times \ln\frac{ {{mh:5}} }{ {{fh:.1f}} } \approx {{dvh}}\,\text{m/s}$$

  The other one has lost nothing. It lights at ${{M}}\,\text{t}$ and finishes at ${{P:.1f}} + {{ds:.1f}} = {{fs:.1f}}\,\text{t}$:

  $$\Delta v = 320 \times 9.807 \times \ln\frac{ {{M}} }{ {{fs:.1f}} } \approx {{dvs}}\,\text{m/s}$$

  Hydrogen comes out ahead by ${{diff:3}}\,\text{m/s}$, and if that's negative it comes out behind. On a short trip its high $I_{sp}$ carries it, and on a long one the vent takes it all back. Even where the numbers are close I'd lean toward the storable pair for this job. The burn happens once, a long way from help, and those two light as soon as they touch.
```

## Mixture ratio sets the tanks

Liquid oxygen is dense and most fuels aren't, so the mixture ratio decides more than the chemistry. It decides how a stage's volume is divided between its two tanks.

Say the stage holds a mass $m_p$ of propellant. We split it the same way we split the flow earlier. The fuel is the fraction $1/(1+r)$ of the load and the oxidizer is the rest, so the two masses are $m_p/(1+r)$ and $r\,m_p/(1+r)$. A volume is a mass divided by a density, so dividing each by the density of its own liquid gives the two tanks:

$$V_f = \frac{m_p}{(1+r)\,\rho_f}, \qquad V_{ox} = \frac{r\,m_p}{(1+r)\,\rho_{ox}}$$

We can get two useful things out of this pair. The first is how the tanks compare.

:::think
How big is the fuel tank next to the oxidizer tank?

```formula
lhs: \frac{V_f}{V_{ox}}
answer: rox / (r * rf)
vars: [r, rf, rox]
symbols: {rf: \rho_f, rox: '\rho_{ox}'}
catch:
  - answer: r * rf / rox
    say: That's the oxidizer tank next to the fuel tank.
  - answer: rox / rf
    say: That would be right if the engine burned as many kilograms of one as of the other.
  - answer: r * rox / rf
    say: Burning more oxygen with each kilogram of fuel shouldn't make the fuel tank bigger.
```

---

Divide $V_f$ by $V_{ox}$ and the common factor $m_p/(1+r)$ cancels, leaving

$$\frac{V_f}{V_{ox}} = \frac{1/\rho_f}{r/\rho_{ox}} = \frac{\rho_{ox}}{r\,\rho_f}$$
:::

Say that back in words. The fuel tank is large next to the oxygen tank when the fuel is light, or when not much oxygen is burned with it. Try it on two real cases, with liquid oxygen at 1,141 kg/m³.

| Propellants | O/F | Fuel density (kg/m³) | $V_f/V_{ox}$ |
|---|---|---|---|
| Methane and oxygen | 3.6 | 422 | $1{,}141/(3.6 \times 422) = 0.75$ |
| Hydrogen and oxygen | 6 | 71 | $1{,}141/(6 \times 71) = 2.7$ |

The methane tank is three quarters the size of the oxygen tank. The hydrogen tank is nearly three times the size of its oxygen tank, even though the engine burns six kilograms of oxygen for each kilogram of hydrogen, because liquid hydrogen is so light.

The second thing is how much room the whole load takes, and so its *bulk density*, the mass $m_p$ of all the propellant divided by the volume of both tanks together.

:::think
Add the two volumes and find $\rho_{\text{bulk}}$ from the two densities and the mixture ratio.

```formula
lhs: \rho_{\text{bulk}}
answer: (1 + r) / (r / rox + 1 / rf)
vars: [r, rf, rox]
symbols: {rf: \rho_f, rox: '\rho_{ox}'}
catch:
  - answer: (r * rox + rf) / (1 + r)
    say: That averages the densities by mass. A tank is filled by volume, so add up the volumes first.
  - answer: (r / rox + 1 / rf) / (1 + r)
    say: That's the volume that one kilogram takes up. Turn it over.
```

---

Take out the common factor as you add:

$$V_f + V_{ox} = \frac{m_p}{1+r}\left(\frac{1}{\rho_f} + \frac{r}{\rho_{ox}}\right)$$

Now divide the mass $m_p$ by that volume. The $m_p$ cancels, the $1+r$ comes up to the top, and we have

$$\rho_{\text{bulk}} = \frac{m_p}{V_f + V_{ox}} = \frac{1 + r}{r/\rho_{ox} + 1/\rho_f}$$
:::

It's an average of the two densities in which each liquid counts by its share of the volume. Put in the numbers and it gives $833\,\text{kg/m}^3$ for methane and oxygen at 3.6 and $362\,\text{kg/m}^3$ for hydrogen and oxygen at 6, which are the values in the table of the last section.

:::example[Tanks for 1,000 metric tons of methane and oxygen]
A stage carries $1{,}000\,\text{t}$ of methane and oxygen at $r = 3.6$. Liquid methane has a density of $422\,\text{kg/m}^3$ and liquid oxygen $1{,}141\,\text{kg/m}^3$. How large must the tanks be?

---

A mixture ratio is about mass and a tank is about volume, so we have to go through the two masses. First split the load. The fuel is the fraction $1/(1+r) = 1/4.6 = 21.7\%$ of the load, so we have $217\,\text{t}$ of methane, and the other $783\,\text{t}$ is oxygen.

Then divide each mass, in kilograms, by its own density to get the volumes:

$$V_f = \frac{217{,}000}{422} = 514\,\text{m}^3, \qquad V_{ox} = \frac{783{,}000}{1{,}141} = 686\,\text{m}^3$$

The total is about $1{,}200\,\text{m}^3$. To picture that, it's a cylinder 9 m in diameter and about 19 m long. And notice what happened to the methane. It's 22% of the mass but 43% of the volume.

Now let's do the same load as hydrogen and oxygen, at $r = 6$, with $\rho_f = 71\,\text{kg/m}^3$. The hydrogen is $1/7$ of the load, $143\,\text{t}$, and it needs $2{,}010\,\text{m}^3$. The oxygen needs another $751\,\text{m}^3$. That's more than twice the tank volume we had with methane, and almost three quarters of it is there to hold 14% of the mass.

Hydrogen engines respond by running well to the oxygen side of their $I_{sp}$ peak, because each step toward more oxygen shrinks the hydrogen tank, and that's the largest, coldest and most lightly built tank on the vehicle.
:::

The drawing puts the two loads of the example side by side at the same scale.

::figure[The same 1,000 t of propellant in tanks 9 m across, drawn to scale. Methane is 22% of the mass and takes 43% of the volume. Hydrogen is 14% of the mass and takes almost three quarters of the volume.]{src="figures/combustion-tank-volumes.svg" alt="Two rows of cylindrical tanks 9 meters in diameter, drawn to the same scale. Top row, methane and oxygen at O/F 3.6: an oxygen tank 10.8 meters long and a methane tank 8.1 meters long. Bottom row, hydrogen and oxygen at O/F 6: an oxygen tank 11.8 meters long and a hydrogen tank 31.6 meters long."}

```problem
id: volume-ratio
type: expression
level: 1
vars: {r: [2, 7], rf: [70, 820], rox: [1100, 1450]}
symbols: {rf: \rho_f, rox: '\rho_{ox}'}
lhs: \frac{V_f}{V_{ox}}
prompt: |
  Write the ratio of fuel-tank volume to oxidizer-tank volume, $V_f/V_{ox}$, for mixture ratio $r$, fuel density $\rho_f$ and oxidizer density $\rho_{ox}$.
catch:
  - {answer: r * rf / rox, say: "That's the oxidizer tank next to the fuel tank."}
answer: rox / (r * rf)
answerTex: \frac{\rho_{ox}}{r\,\rho_f}
solution: |
  The two volumes are $V_f = m_p/\big((1+r)\,\rho_f\big)$ and $V_{ox} = r\,m_p/\big((1+r)\,\rho_{ox}\big)$. Divide the first by the second and the factor $m_p/(1+r)$ cancels:

  $$\frac{V_f}{V_{ox}} = \frac{1/\rho_f}{r/\rho_{ox}} = \frac{\rho_{ox}}{r\,\rho_f}$$

  A fuel of low density, or a low mixture ratio, makes the fuel tank larger next to the oxidizer tank.
```

```problem
id: tank-volume
level: 2
cases:
  - {prop: methalox, fuel: methane, rf: 422, r: 3.6}
  - {prop: kerolox, fuel: RP-1, rf: 810, r: 2.36}
  - {prop: hydrolox, fuel: hydrogen, rf: 71, r: 6.0}
params:
  mp: {range: [50, 400], step: 10}
derived:
  mkg: 1000 * mp
  mfu: 1000 * mp / (1 + r)
  mox: 1000 * mp - mfu
  vf: mfu / rf
  vox: mox / 1141
  vt: vf + vox
prompt: |
  A {{prop}} stage holds ${{mp}}\,\text{t}$ of propellant at O/F ${{r}}$. The {{fuel}} has a density of ${{rf}}\,\text{kg/m}^3$ and the liquid oxygen $1{,}141\,\text{kg/m}^3$. What total tank volume does the stage need? (Ignore the ullage, the gas space left above the liquid.)
answer: vt
unit: m³
hints:
  - Split the mass first, then divide each part by its own density.
solution: |
  Split the mass first. The fuel is the fraction $1/(1+r)$ of the load, ${{mkg}}/(1+{{r}}) = {{mfu:int}}\,\text{kg}$, and dividing by its density gives $V_f = {{mfu:int}}/{{rf}} \approx {{vf:4}}\,\text{m}^3$.

  The rest of the load is oxygen, ${{mox:int}}\,\text{kg}$, so $V_{ox} = {{mox:int}}/1{,}141 \approx {{vox:4}}\,\text{m}^3$.

  Add the two tanks and the total is ${{vt:3}}\,\text{m}^3$.
```

```problem
id: fixed-volume-dv
level: 3
params:
  V: {range: [30, 90], step: 5}
  mf: {range: [4, 12], step: 0.5}
derived:
  rho5: 6 / (5 / 1141 + 1 / 71)
  rho6: 7 / (6 / 1141 + 1 / 71)
  mp5: rho5 * V / 1000
  mp6: rho6 * V / 1000
  dv5: 456 * g0 * ln((mf + mp5) / mf)
  dv6: 453 * g0 * ln((mf + mp6) / mf)
  diff: dv6 - dv5
prompt: |
  A hydrogen/oxygen upper stage has ${{V}}\,\text{m}^3$ of tank volume and a burnout mass (dry plus payload) of ${{mf}}\,\text{t}$. An ideal calculation gives $I_{sp} = 456\,\text{s}$ at O/F 5 and $453\,\text{s}$ at O/F 6. Densities: LH₂ $71\,\text{kg/m}^3$, LOX $1{,}141\,\text{kg/m}^3$. With the tanks full in either case, how much more $\Delta v$ does O/F 6 give than O/F 5? (Use $g_0 = 9.807\,\text{m/s}^2$. A negative answer would mean that O/F 5 is better.)
answer: diff
unit: m/s
abs: 20
hints:
  - The bulk density is $(1+r)/(r/\rho_{ox} + 1/\rho_f)$. Find how many metric tons of propellant fit in the tanks at each O/F.
  - Then use the rocket equation, $\Delta v = I_{sp}\,g_0 \ln\big((m_f + m_p)/m_f\big)$, in each case and subtract.
solution: |
  The tanks are a fixed size, so the first question is how much propellant they hold at each mixture. That takes the bulk density, $\rho_{\text{bulk}} = (1+r)/(r/\rho_{ox} + 1/\rho_f)$:

  $$\rho_5 = \frac{6}{5/1{,}141 + 1/71} = {{rho5:5}}\,\text{kg/m}^3, \qquad \rho_6 = \frac{7}{6/1{,}141 + 1/71} = {{rho6:5}}\,\text{kg/m}^3$$

  Multiply each by the ${{V}}\,\text{m}^3$ of tank and the propellant that fits is $m_{p,5} \approx {{mp5:5}}\,\text{t}$ and $m_{p,6} \approx {{mp6:5}}\,\text{t}$.

  Now the rocket equation, $\Delta v = I_{sp}\,g_0 \ln(m_0/m_f)$, where the starting mass $m_0$ is the burnout mass plus the propellant:

  $$\Delta v_5 = 456 \times 9.807 \times \ln\frac{ {{mf}} + {{mp5:5}} }{ {{mf}} } \approx {{dv5:4}}\,\text{m/s}$$

  $$\Delta v_6 = 453 \times 9.807 \times \ln\frac{ {{mf}} + {{mp6:5}} }{ {{mf}} } \approx {{dv6:4}}\,\text{m/s}$$

  O/F 6 gives about ${{diff:3}}\,\text{m/s}$ more. Losing 3 s of $I_{sp}$ costs well under 1%, and fitting 11% more propellant into the same tanks is worth far more than that. When tank volume is the constraint, density matters more than $I_{sp}$, which is why hydrogen engines such as the RS-25 and RL10 run at mixture ratios between about 5.5 and 6 and not near 5.
```

```problem
id: lopsided-load
level: 3
params:
  mp: {range: [18, 30], step: 1}
  r0: {range: [5.6, 6], step: 0.1}
  d: {choice: [0.1, 0.15, 0.2]}
  mf: {range: [5, 9], step: 0.5}
derived:
  r: r0 - d
  rl: r0 + d
  left: 1000 * mp * d / (1 + r0)
  mfk: 1000 * mf
  mend: mfk + left
  loss: 450 * g0 * ln(mend / mfk)
  h: 1000 * mp / (1 + r0)
  hu: h * r0 / rl
  hl: h - hu
prompt: |
  A hydrogen upper stage is loaded with a mass $m_p$ of propellant, oxygen and hydrogen together, in the ratio $r_0$ that its engine is supposed to burn. No two engines come out quite alike, though, and nobody knows an engine's exact mixture until it runs.
steps:
  - ask: |
      Suppose this one burns a little richer, at $r$ instead of $r_0$. Its hydrogen runs out first and the engine stops. How much oxygen is left in the tank?
    lhs: m_{\text{left}}
    answer: mp * (r0 - r) / (1 + r0)
    vars: {mp: [10, 50], r0: [5.5, 6.5], r: [4.5, 5.4]}
    symbols: {mp: m_p}
    catch:
      - {answer: mp * r0 / (1 + r0) - mp * r / (1 + r), say: "That compares two different loads. This stage was filled at the ratio it was meant to burn, so how much hydrogen is aboard?"}
      - {answer: mp * (r0 - r), say: "Each kilogram of hydrogen leaves that much oxygen behind. How many kilograms of hydrogen are there?"}
    hints:
      - How much hydrogen was loaded, and how much oxygen does the engine take while it burns all of it?
    solution: |
      The hydrogen aboard is $m_p/(1+r_0)$ and the oxygen is $r_0$ times that. Burning all the hydrogen at $r$ takes only $r$ times that much oxygen, and the difference stays behind:

      $$m_{\text{left}} = \frac{r_0\,m_p}{1+r_0} - \frac{r\,m_p}{1+r_0} = \frac{m_p\,(r_0 - r)}{1 + r_0}$$
  - ask: |
      The stage carries ${{mp}}\,\text{t}$, loaded at O/F ${{r0:.1f}}$, and would weigh ${{mf}}\,\text{t}$, payload included, with both tanks dry. The engine burns at ${{r:.2f}}$ with $I_{sp} = 450\,\text{s}$. How much $\Delta v$ does the leftover oxygen cost, compared with running both tanks dry at once?
    answer: loss
    unit: m/s
    tolerance: 0.04
    hints:
      - The stage starts at the same mass either way. What does it weigh when the engine stops?
      - A difference of two logarithms is one logarithm, and the starting mass drops out of it.
    solution: |
      The oxygen left is ${{mp}} \times 1{,}000 \times ({{r0:.1f}} - {{r:.2f}})/(1 + {{r0:.1f}}) \approx {{left:4}}\,\text{kg}$, so the engine stops with the stage at ${{mend:5}}\,\text{kg}$ where ${{mfk}}\,\text{kg}$ was planned. The starting mass is the same in both cases, so it cancels when we subtract one $\Delta v$ from the other:

      $$v_e\ln\frac{m_0}{ {{mfk}} } - v_e\ln\frac{m_0}{ {{mend:5}} } = 450 \times 9.807 \times \ln\frac{ {{mend:5}} }{ {{mfk}} } \approx {{loss:3}}\,\text{m/s}$$

      That's a lot to lose to an engine being a few percent off. The leftover is dead weight at the end of the burn, where weight costs the most.
  - ask: |
      The next engine off the line misses by the same amount the other way, and burns at ${{rl:.2f}}$. Now the oxygen runs out first. How many kilograms of hydrogen are left? (It's a small difference between two big numbers, so carry five figures.)
    answer: hl
    unit: kg
    tolerance: 0.05
    hints:
      - All the oxygen is burned this time. How much hydrogen goes with it?
    solution: |
      The load was ${{h:5}}\,\text{kg}$ of hydrogen and ${{r0:.1f}}$ times as much oxygen. Burning all of that oxygen at ${{rl:.2f}}$ uses

      $$\frac{ {{r0:.1f}} \times {{h:5}} }{ {{rl:.2f}} } \approx {{hu:5}}\,\text{kg}$$

      of the hydrogen, and about ${{hl:3}}\,\text{kg}$ stays behind.

      Look how lopsided that is. Missing on the rich side leaves about ${{left:3}}\,\text{kg}$ of oxygen, and missing by as much on the lean side leaves a small fraction of that in hydrogen. So if you can't know which way the engine will miss, you load a little extra hydrogen on purpose. Stages also carry gauges in both tanks and a valve that trims the mixture in flight, so that the two run out together.
```

:::recap
- The mixture ratio is $r = \dot m_{ox}/\dot m_f$, by mass. The stoichiometric value is about 4.0 for methane, 3.4 for kerosene and 7.9 for hydrogen.
- Since $v_e \propto \sqrt{T_c/\mathcal{M}}$ and dissociation flattens the temperature peak, the lighter products of a fuel-rich mixture give faster exhaust. The best $I_{sp}$ lies fuel-rich of stoichiometric.
- Real engines move away from the peak for the sake of tank size, wall life and turbine temperature. The peak is broad, so this costs little.
- Hydrogen has the highest $I_{sp}$ but low density and difficult storage. Kerosene is dense but cokes. Methane lies between them, burns clean and can be made on Mars. Hypergolic propellants are toxic but storable and reliable.
- The fuel is the less dense liquid, so its tank takes a larger share of the volume than of the mass: $V_f/V_{ox} = \rho_{ox}/(r\,\rho_f)$.
:::
