---
id: stress-strain
title: Stress, Strain and Safety Factors
summary: How a material carries load, from Hooke's law and the stress–strain curve to the thin margins that aerospace structures are designed with.
minutes: 32
prereqs:
  - newtons-laws
objectives:
  - Compute normal stress and strain in an axially loaded member
  - Use Young's modulus to find a deflection
  - Read a stress–strain curve for yield strength, ultimate strength and ductility
  - Apply factors of safety and compute a margin of safety
terms:
  - stress
  - strain
  - youngs-modulus
  - yield-strength
  - ultimate-strength
  - factor-of-safety
  - margin-of-safety
  - hookes-law
  - limit-load
notes: 'Written for a reader with no engineering background, so the lesson builds from "a material is a very stiff spring". Aerospace
  FS ≈ 1.25 (yield) / 1.4 (ultimate) vs 2-3+ for buildings, and what that implies about analysis and testing.
  Widget: stress–strain curve explorer for Al, steel, Ti, CFRP (existing figure stress-strain-curve).'
---

A lifting hook, a bridge cable or a building column is typically designed to carry two or three times the biggest load it will ever meet, and often more than that. A launch vehicle is built to carry about 1.4 times the worst load it expects, and not a bit more.

That sounds reckless, and it would be if the extra metal were free. It isn't. The [[rocket-equation|rocket equation]] ([derived here](lesson:rocket-equation)) cares about the mass a stage still has when its tanks run dry, and the structure is part of that mass, so every kilogram of metal we didn't need is a kilogram of payload that doesn't reach orbit.

So a rocket designer can't just make things thick and stop worrying. We need a way to say how much load a piece of metal can take, and how sure we are of it, and all of that vocabulary grows out of one picture: a solid behaves like a very stiff spring.

## A solid is a very stiff spring

Hang a weight from a steel wire and the wire gets longer, by an amount too small to see. Hang twice the weight and it gets longer by twice as much. That's what a spring does, $F = k\,\Delta L$, where $\Delta L$ is the stretch and $k$ is the stiffness in newtons per meter. A wire is a spring, then, only one so stiff that we never notice it giving.

What decides how stiff? Presumably the wire's size and what it's made of, and we can pull those two apart by changing the wire.

:::think
Replace the wire with one of twice the cross-sectional area, which is the same as two identical wires side by side. Under the same total force, does the stretch go up or down, and by what factor? Now go back to one wire and make it twice as long. What happens to the stretch?

---

Two wires side by side share the weight, so each one carries half the force and stretches half as far as the single wire did. Doubling the area halves the stretch for the same force, and that means it doubles $k$.

A wire twice as long is two of the original wires hung end to end. Nothing is shared this time. Each of the two carries the whole force and stretches by just as much as the original did, and the two stretches add, so the total doubles. Doubling the length halves $k$.

Put together, the stiffness goes up in proportion to the area and down in proportion to the length: $k \propto A/L$.
:::

::figure[The same weight hung three ways. Wires side by side share the force, so each one stretches less. Wires end to end each carry the whole force, so their stretches add.]{src="figures/stress-strain-wires.svg" alt="Three ways of hanging the same weight. One wire of length L stretches by delta L. Two wires side by side each carry half the force and stretch half as much, so the pair is twice as stiff. Two wires end to end each carry the full force, so the stretch doubles and the pair is half as stiff."}

The argument didn't depend on the number two. A thick bar is a great many thin wires side by side, and a long bar is a great many short ones end to end, so the same reasoning gives $k \propto A/L$ for any area and any length. Whatever is left can only depend on what the bar is made of, and we collect it into one constant, always called $E$:

$$k = \frac{E A}{L}$$

Turn the equation around, $E = kL/A$, and look at the units. With $k$ in N/m, $L$ in m and $A$ in m², $E$ comes out in N/m², the units of a pressure. That's a little unexpected for a stiffness, and the next section shows where it comes from.

## Stress and strain

The constant $E$ is [[youngs-modulus]]. It's the stiffness of the material itself, where $k$ was the stiffness of one particular bar. To see what it's telling us, put $k = EA/L$ into the spring law $F = k\,\Delta L$, which gives $F = EA\,\Delta L/L$, and then divide both sides by $A$ so that everything about the bar's size sits next to the thing it belongs with:

$$\frac{F}{A} = E\,\frac{\Delta L}{L}$$

Each side of this has a name. The left side is the [[stress]], the force per unit area, written $\sigma = F/A$ and measured in pascals (N/m²). It has the units of a pressure because that's very nearly what it is, and there's a way to see it directly. Imagine slicing the bar straight across, anywhere along its length, and keep only the left piece. That piece is being pulled to the left by the force $F$ at its end, and it isn't going anywhere, so something has to be pulling it to the right just as hard. The only thing touching it there is the material on the other side of the cut. So the cut face carries a total pull of $F$, and in a uniform bar that pull is spread evenly over the face, which means each square millimeter of it carries $F/A$. That's what stress is: the force per unit area that the material on one side of an imaginary cut exerts on the material on the other side.

::figure[Cut the bar anywhere and keep the left piece. It stays in balance only if the cut face pulls back with a total force F, spread over the area A as the stress σ = F/A.]{src="figures/stress-strain-cut-bar.svg" alt="A bar pulled by a force F at each end, with an imaginary cut across it. The left piece, cut free, is held in balance by stress spread evenly over the cut face: the total pull of the face equals F, so the stress is F divided by the cross-sectional area A."}

A pascal is a tiny stress, so engineers work in megapascals, and the units are kind to us here: $1\,\text{MPa} = 1\,\text{N/mm}^2$, so a hand calculation done in newtons and millimeters gives the stress in MPa with no conversion at all.

The right side holds the [[strain]], the stretch as a fraction of the original length, $\varepsilon = \Delta L/L$. It's a length divided by a length, so it has no units, and it's usually a small number. A strain of 0.1% is $\varepsilon = 10^{-3}$, one millimeter of stretch in every meter of bar.

:::key[Hooke's law for a bar]
$$\sigma = E\,\varepsilon \qquad\Longleftrightarrow\qquad \Delta L = \frac{F\,L}{A\,E}$$

Stress measures how hard the material is being pulled or pushed, strain measures how much it gives, and $E$ converts one into the other. This is [[hookes-law]] stated for a material rather than for a spring.
:::

The second form is the same statement solved for the stretch: write $\sigma = F/A$ and $\varepsilon = \Delta L/L$ back in and multiply through by $L/E$. And the units of $E$ make sense now. Strain has none, so $E$ has to carry the units of stress.

Why bother with stress and strain when we already had force and stretch? Because force and stretch describe a part, and stress and strain describe the material it's made of. A wire of 1 mm² and a plate of 1 m² cut from the same steel break at the same stress, though the forces it takes to break them differ by a factor of a million. So when we come to ask whether a material can stand what we're doing to it, stress is the number we'll compare against its limits.

```problem
id: axial-stress
level: 1
quick: true
params:
  F: {range: [10, 200], step: 10}
  d: {range: [10, 40], step: 2}
derived:
  A: pi * d^2 / 4
  sigma: F * 1000 / A
require: sigma <= 600
prompts:
  - |
    A round rod of diameter ${{d}}\,\text{mm}$ carries an axial tension of ${{F}}\,\text{kN}$. What is the stress in it?
  - |
    What stress does a pull of ${{F}}\,\text{kN}$ produce in a bar of circular section, ${{d}}\,\text{mm}$ in diameter?
answer: sigma
unit: MPa
hint: Stress is force over area. Since $1\,\text{MPa} = 1\,\text{N/mm}^2$, work in newtons and square millimeters and the answer comes out in MPa.
solution: |
  Stress is the force divided by the area it's spread over, so we need the area of the rod's circular cross-section first. Keep it in square millimeters:

  $$A = \frac{\pi d^2}{4} = \frac{\pi \times {{d}}^2}{4} = {{A:5}}\,\text{mm}^2$$

  Now put the force in newtons, which means multiplying the kilonewtons by 1,000, and divide. Newtons over square millimeters are megapascals:

  $$\sigma = \frac{F}{A} = \frac{ {{F}} \times 1{,}000\,\text{N} }{ {{A:5}}\,\text{mm}^2 } \approx {{sigma:4}}\,\text{MPa}$$
```

```problem
id: stiffness-symbolic
type: expression
level: 1
vars: {E: [50, 200], A: [1, 50], L: [1, 10]}
prompt: |
  A uniform bar of Young's modulus `E`, cross-sectional area `A` and length `L` is loaded along its axis. Write its stiffness $k = F/\Delta L$ in terms of these.
answer: E * A / L
answerTex: \frac{E A}{L}
solution: |
  Start from Hooke's law, $\sigma = E\varepsilon$, and put in what the two symbols stand for, $\sigma = F/A$ and $\varepsilon = \Delta L/L$. Then multiply both sides by $A$ and divide by $\Delta L$, so that force over stretch is alone on the left:

  $$\frac{F}{A} = E\,\frac{\Delta L}{L} \quad\Longrightarrow\quad k = \frac{F}{\Delta L} = \frac{E A}{L}$$

  That's the spring we started the lesson with. A stiffer material, a thicker bar or a shorter bar each make $k$ larger.
```

## How much a real bar stretches

To use Hooke's law, $\sigma = E\,\varepsilon$, on a real part we need $E$ for real materials. Here are the common structural ones, with their densities.

| Material | $E$ (GPa) | Density (kg/m³) |
|---|:--:|:--:|
| Aluminum–lithium 2195 | 76 | 2,700 |
| Titanium Ti-6Al-4V | 114 | 4,430 |
| Stainless steel (301, 304L) | ≈ 195 | 7,900 |
| Carbon-fiber laminate (quasi-isotropic) | ≈ 55 | 1,600 |

These are typical handbook values. Real ones depend on the alloy and its heat treatment and, for a composite, on how the fibers are laid up. The stiffnesses differ by less than a factor of four, and we'll see that the stresses at which these same materials stop springing back differ by more.

:::example[A tie rod under load]
A 2 m long aluminum–lithium rod of 12 mm diameter carries a tension of $30\,\text{kN}$. How much does it stretch?

---

Guess first. Thirty kilonewtons is about the weight of three metric tons. Would you need a microscope to see the stretch?

We go from force to stress, from stress to strain, and from strain to stretch. The rod's radius is 6 mm, so its cross-sectional area is

$$A = \pi (6\,\text{mm})^2 = 113.1\,\text{mm}^2$$

and the stress is the force over that area, in newtons and square millimeters so that it comes out in MPa:

$$\sigma = \frac{30{,}000\,\text{N}}{113.1\,\text{mm}^2} = 265\,\text{MPa}$$

Hooke's law turns stress into strain, $\varepsilon = \sigma/E$. The table gives $E = 76\,\text{GPa}$ for this alloy, and to divide a stress in MPa by it we need it in MPa too, $76{,}000\,\text{MPa}$:

$$\varepsilon = \frac{265}{76{,}000} = 3.49\times10^{-3}$$

That's 0.35%. The strain is the stretch per unit length, so multiply it by the rod's length, $2\,\text{m} = 2{,}000\,\text{mm}$:

$$\Delta L = \varepsilon L = 3.49\times10^{-3} \times 2{,}000\,\text{mm} = 7.0\,\text{mm}$$

Seven millimeters, which you could see easily. And the rod isn't close to breaking: as the next section shows, 265 MPa is less than half the strength of this alloy.
:::

```problem
id: rod-stretch
level: 2
cases:
  - {mat: "an aluminum alloy", E: 70}
  - {mat: "steel", E: 200}
  - {mat: "titanium Ti-6Al-4V", E: 114}
params:
  F: {range: [5, 60], step: 5}
  L: {range: [0.5, 3], step: 0.5}
  d: {range: [8, 30], step: 2}
derived:
  A: pi * d^2 / 4
  sigma: F * 1000 / A
  eps: sigma / (E * 1000)
  dL: eps * L * 1000
  dLm: dL / 1000
require: sigma <= 250
prompt: |
  A rod of {{mat}} ($E = {{E}}\,\text{GPa}$) is ${{L}}\,\text{m}$ long and ${{d}}\,\text{mm}$ in diameter. It carries a tension of ${{F}}\,\text{kN}$. By how much does it lengthen?
answer: dL
unit: mm
hints:
  - Find the stress first, then the strain $\varepsilon = \sigma/E$, then the stretch $\Delta L = \varepsilon L$.
  - Put $E$ in MPa ($1\,\text{GPa} = 1{,}000\,\text{MPa}$) so that it matches a stress in MPa.
solution: |
  We go from force to stress, then to strain, then to stretch. The area of the round section is $A = \pi d^2/4 = {{A:4}}\,\text{mm}^2$, and the force in newtons divided by it is the stress, $\sigma = \dfrac{F}{A} = \dfrac{ {{F}} \times 1{,}000}{\pi \times {{d}}^2/4} = {{sigma:5}}\,\text{MPa}$.

  Hooke's law gives the strain. With $E$ written in MPa to match the stress, $\varepsilon = \sigma / E = {{sigma:5}} / {{E}}{,}000 \approx {{eps:4}}$.

  The strain is the stretch per unit length, so multiply by the length. In meters the product is a stretch in meters, and the last step turns it into millimeters:

  $$\Delta L = \varepsilon L = {{eps:4}} \times {{L}}\,\text{m} \approx {{dLm:3}}\,\text{m} = {{dL:3}}\,\text{mm}$$

  One thing to check before believing this. The stress should be well below the material's yield strength (a few hundred MPa), or the elastic formula doesn't apply.
```

## Reading the stress–strain curve

[[hookes-law|Hooke's law]], $\sigma = E\,\varepsilon$, can't go on forever. Pull hard enough and the bar breaks, and something has to happen to that straight line on the way there. To find out what, a test machine pulls a sample bar harder and harder and records the stress against the strain the whole way. The plot it draws, the stress–strain curve, is the picture materials engineers look at more than any other, and the figure below lets you draw it for several materials.

::widget{name="stress-strain-curve"}

Let's follow the curve in the order the bar lives through it.

It starts as a straight line through the origin, with slope $E$. This is the elastic region, the part we've been working in. Take the load off anywhere along it and the bar goes back exactly to its original length, as if nothing had happened. Almost all structural design is done here.

Then the line bends over. The stress where that happens is the [[yield-strength]], $\sigma_y$, and past it the bar doesn't come all the way back. Unload it and it returns along a line parallel to the elastic one, but that line now meets the axis short of zero strain, and the bar is left a little longer than it was. The strain left behind is called permanent set. There's an awkwardness here, which is that most alloys bend over gradually, with no sharp knee you could point to. So the yield strength is fixed by convention: $\sigma_y$ is the stress that leaves $0.2\%$ of strain behind.

Past yield the metal isn't finished. It hardens as it deforms and carries still more load, and the curve keeps climbing, more slowly, to its highest point, the [[ultimate-strength]], $\sigma_u$. After that the bar starts to thin at one place, forming a neck, and it fails there.

How far along the strain axis all this runs before the bar breaks is its ductility, and materials differ wildly in it. Annealed 304L stainless stretches by more than 50%, and the aluminum–lithium alloy by about 10%. A carbon-fiber laminate reaches about 1% and then breaks without warning.

:::think
Cold-rolled 301 stainless has a yield strength of about $965\,\text{MPa}$ and annealed 304L about $210\,\text{MPa}$, almost five times lower. Both have $E \approx 195\,\text{GPa}$. Under a stress of $100\,\text{MPa}$, which of them stretches more?

---

Neither. They stretch by the same amount. At 100 MPa both are still on the straight elastic line, where the strain is $\sigma/E$, and $E$ is the same for the two of them. The yield strength decides where the line bends over, and it has nothing to say about how steep the line is.

So strength (how much stress the material takes before it's damaged) and stiffness (how little strain it shows for each unit of stress) are independent properties. Several of the failures later in this part, buckling above all, are governed by stiffness, and against those a stronger alloy doesn't help at all.
:::

Here are the values the figure uses. They're handbook-style numbers for teaching, not design allowables.

| Material | $E$ (GPa) | $\sigma_y$ (MPa) | $\sigma_u$ (MPa) |
|---|:--:|:--:|:--:|
| Al–Li 2195 | 76 | 550 | 590 |
| 304L, annealed | 195 | 210 | 560 |
| 301, cold-rolled | 193 | 965 | 1,275 |
| Ti-6Al-4V | 114 | 880 | 950 |
| CFRP laminate | 55 | none (brittle) | 600 |

One thing about the curve may have bothered you. After the ultimate strength it droops, as though the bar were getting weaker while it's still being pulled apart. All the stresses here are engineering stresses, meaning the force divided by the bar's original area. Once the neck forms, the metal there has much less area than that, but we go on dividing by the original one, so the plotted stress falls even while the stress in the neck itself is still rising.

## Factors of safety and margins

Now we know what a material can take. What we never know exactly is what it will be asked to take. The wind on launch day is gustier than the forecast, a weld comes out slightly weaker than its specification, and every model of the loads leaves something out. The way engineers deal with this is blunt. They design the structure for more load than they expect it to see, and the ratio between the two is the [[factor-of-safety|factor of safety]]:

$$\text{FS} = \frac{\text{load the part can take}}{\text{load it is expected to see}}$$

Aerospace practice starts from the [[limit-load]], which is the highest load the structure is expected to meet in service. Then, since a material has two limits, it asks for two things:

- at $1.25 \times$ limit load (the yield factor) nothing may deform permanently;
- at $1.4 \times$ limit load (the ultimate factor) nothing may break.

I should say how firm these numbers are. They're typical for the metallic structure of a launch vehicle, but standards, programs and kinds of vehicle differ. Some uncrewed vehicles use lower factors, and pressure vessels follow rules of their own. Read them as about right and not as a law.

How do we check a design against one of these requirements? The natural test is a ratio. On top goes the stress the material allows, $\sigma_y$ or $\sigma_u$. On the bottom goes the stress the requirement says the part must survive, which is the factor of safety times the stress at limit load. If the ratio is above one the part passes. Engineers then subtract one from it, so that the number reads directly as how much is to spare, and they call the result the [[margin-of-safety]]:

$$\text{MS} = \frac{\text{allowable stress}}{\text{FS}\times\text{applied limit stress}} - 1$$

A margin of zero means the part meets the requirement exactly, with nothing left over. A negative margin means it fails. A positive one is spare capacity, so $+0.2$ says the part could take 20% more than it's required to. There are two requirements, so there are two margins, and the one that gets reported is the smaller, which is called the governing margin.

:::example[Which requirement governs?]
A strut made of Al–Li 2195 ($\sigma_y = 550\,\text{MPa}$, $\sigma_u = 590\,\text{MPa}$) sees a limit stress of $380\,\text{MPa}$. Is it acceptable?

---

We work out both margins and see which is smaller. For yield the factor is 1.25, so the strut has to get through $1.25 \times 380 = 475\,\text{MPa}$ without a permanent stretch, and what it has to offer is its yield strength:

$$\text{MS}_y = \frac{550}{1.25 \times 380} - 1 = \frac{550}{475} - 1 = +0.16$$

For ultimate the factor is 1.4, so the strut has to get through $1.4 \times 380 = 532\,\text{MPa}$ without breaking, and now the allowable is the ultimate strength:

$$\text{MS}_u = \frac{590}{1.4 \times 380} - 1 = \frac{590}{532} - 1 = +0.11$$

Both margins are positive, so the strut passes. The ultimate check governs, with a margin of $+0.11$, which says the strut could take about 11% more than the required load.

Why ultimate and not yield? In this alloy the two strengths are close together, 550 and 590, so the bigger factor of 1.4 is the one that binds. It would go the other way for annealed 304L, whose $\sigma_y$ of 210 lies far below its $\sigma_u$ of 560. There the steel would yield long before it broke, and yield would govern.
:::

```problem
id: governing-margin
level: 2
cases:
  - {mat: "aluminum–lithium 2195", sy: 550, su: 590}
  - {mat: "titanium Ti-6Al-4V", sy: 880, su: 950}
  - {mat: "annealed 304L stainless", sy: 210, su: 560}
  - {mat: "cold-rolled 301 stainless", sy: 965, su: 1275}
params:
  frac: {range: [0.35, 0.7], step: 0.05}
derived:
  sg: round(sy * frac / 1.25, 0)
  msy: sy / (1.25 * sg) - 1
  msu: su / (1.4 * sg) - 1
  ms: min(msy, msu)
prompt: |
  A member of {{mat}} ($\sigma_y = {{sy}}\,\text{MPa}$, $\sigma_u = {{su}}\,\text{MPa}$) sees a limit stress of ${{sg}}\,\text{MPa}$. With factors of safety of 1.25 on yield and 1.4 on ultimate, what is its governing (smaller) margin of safety?
answer: ms
abs: 0.01
hints:
  - Work out the yield margin and the ultimate margin separately, each from $\text{MS} = \sigma_{\text{allow}}/(\text{FS}\,\sigma) - 1$, and take the smaller.
solution: |
  There are two requirements, so there are two margins. For yield, the allowable is $\sigma_y$ and the limit stress is multiplied by 1.25:

  $$\text{MS}_y = \frac{ {{sy}} }{1.25 \times {{sg}} } - 1 = {{msy:3}}$$

  For ultimate, the allowable is $\sigma_u$ and the factor is 1.4:

  $$\text{MS}_u = \frac{ {{su}} }{1.4 \times {{sg}} } - 1 = {{msu:3}}$$

  The governing margin is the smaller of the two: $\text{MS} = {{ms:3}}$.
```

## Why 1.4 is enough

We can come back now to the question we started with. Why does a rocket get away with 1.4 when a building uses two or three?

A factor of safety covers what we don't know, so the way to afford a small one is to know more. The loads on a launch vehicle are analyzed in far more detail than a building's. Samples of the actual material are pulled to failure, so its strength is measured and not assumed. And a full-scale test article of the real structure is often loaded all the way to ultimate on the ground before the design flies. The low factor stands for confidence that was bought with analysis and testing, where a bridge builder buys it with extra steel.

And what would the extra metal cost a rocket? We can estimate it with the [[rocket-equation|rocket equation]], which gives the velocity change $\Delta v$ a stage can produce from its exhaust velocity $v_e$, its mass $m_0$ when full and its mass $m_f$ at burnout:

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Take the Falcon 9 second stage from the [rocket-equation lesson](lesson:rocket-equation). It has a dry mass of $4{,}000\,\text{kg}$, it holds $107{,}500\,\text{kg}$ of propellant and it carries a $15{,}000\,\text{kg}$ payload, with $v_e \approx 3{,}413\,\text{m/s}$. Now I'm going to be deliberately crude. Suppose all of the dry mass were load-bearing structure (it isn't, since the engine is in there too) and suppose a more cautious factor of safety doubled it. That's an upper bound on the damage. The extra 4,000 kg rides along in both $m_0$ and $m_f$.

| | $m_0$ (kg) | $m_f$ (kg) | $m_0/m_f$ | $\Delta v$ (m/s) |
|---|:--:|:--:|:--:|:--:|
| As built | 126,500 | 19,000 | 6.66 | 6,470 |
| Dry mass doubled | 130,500 | 23,000 | 5.67 | 5,920 |

Roughly 550 m/s, a large part of what the stage has to spare, would be spent on caution. The only way to get it back is to put both masses where they were, and the only thing left to take off is payload, 4,000 kg of it, one for one with the metal we added.

```problem
id: design-factor-reasoning
type: self
level: 2
prompts:
  - |
    A civil engineer says: "A factor of safety of 1.4 is dangerously low. Bridges use 3 or more." In a few sentences, explain why a launch vehicle can use 1.4, and what it costs the program to do so.
  - |
    A colleague proposes raising a launch vehicle's ultimate factor of safety from 1.4 to 2 "just to be safe". Give the argument against, and say what you would want in place to justify 1.4.
rubric:
  - Structural mass comes straight out of payload (the rocket equation), so each kilogram of margin has a large cost
  - A low factor depends on well-characterized loads and materials, detailed analysis and quality control
  - It is backed by testing, such as proof or qualification tests of the real structure
  - (Bonus) A bigger factor alone does not remove uncertainty, since a missed load case can exceed any fixed factor
solution: |
  Every kilogram of structure is a kilogram of payload that doesn't get delivered, so spare metal is expensive in a rocket in a way it isn't in a bridge. The factor can be low because the loads are computed carefully, the materials are characterized and inspected, and the real structure is tested, often with a full-scale article taken to the full ultimate load. That's what the low factor costs the program: the margin is paid for in analysis and testing where a bridge pays for it in material.

  A bigger factor also doesn't stand in for knowing the loads. A load case that nobody analyzed can exceed any factor you choose, and that's why the testing and the review matter as much as the number.
```

## Strength and stiffness together

One more situation shows why we need both properties. Suppose two parts carry a load side by side, and they're bolted together at the ends so that they have to stretch together.

If they stretch together and they're the same length, they have the same strain $\varepsilon$. But Hooke's law, $\sigma = E\,\varepsilon$, then says their stresses can't be equal unless their moduli are. The stiffer part, the one with the larger $E$, carries the higher stress. We can go on to the forces. Each part carries its stress times its area, $E\,\varepsilon\,A$, and the two forces have to add up to the total load:

$$F = E_1\,\varepsilon\,A_1 + E_2\,\varepsilon\,A_2 = \varepsilon\,(E_1 A_1 + E_2 A_2)$$

So each part takes a share of the load in proportion to its own $EA$, and its strength doesn't come into it. Engineers say that load flows to stiffness. Put a stiff part in parallel with a flexible one and the stiff part takes most of the load, whether it was meant to or not. Designers use this too. The thrust structure of a rocket is made stiff on purpose and designed as the main load path, so that the engine's force goes where the designer wants it to.

```problem
id: parallel-load-share
level: 3
params:
  F: {range: [100, 400], step: 20}
  As: {range: [2, 8], step: 0.5}
  Aa: {range: [4, 16], step: 1}
derived:
  eps: F * 1000 / (200 * 1000 * As * 100 + 70 * 1000 * Aa * 100)
  sa: 70 * 1000 * eps
  ss: 200 * 1000 * eps
  Fa: sa * Aa * 100 / 1000
require: ss <= 400
prompt: |
  A steel tube ($E = 200\,\text{GPa}$, area ${{As}}\,\text{cm}^2$) and an aluminum tube ($E = 70\,\text{GPa}$, area ${{Aa}}\,\text{cm}^2$) are bolted side by side between two rigid plates, so both lengthen by the same strain. The pair carries a total tension of ${{F}}\,\text{kN}$. What is the stress in the **aluminum** tube?
answer: sa
unit: MPa
hints:
  - Both tubes have the same strain $\varepsilon$. Write each tube's force as $E\,\varepsilon\,A$ and make the two forces add up to $F$.
  - $1\,\text{cm}^2 = 100\,\text{mm}^2$, and put $E$ in MPa.
solution: |
  The plates make the two tubes stretch together, so they share one strain $\varepsilon$, and we find that first. Each tube carries a force $E\,\varepsilon\,A$ and the two forces add up to the total, so $F = \varepsilon\,(E_s A_s + E_a A_a)$. Solve for $\varepsilon$, with the force in newtons, the moduli in MPa and the areas in mm² (each cm² is 100 mm²):

  $$\varepsilon = \frac{ {{F}} \times 1{,}000}{200{,}000 \times {{As}} \times 100 + 70{,}000 \times {{Aa}} \times 100} = {{eps:5}}$$

  The stress in the aluminum is its own modulus times that shared strain:

  $$\sigma_a = E_a\,\varepsilon = 70{,}000 \times {{eps:5}} \approx {{sa:4}}\,\text{MPa}$$

  The steel carries $E_s\varepsilon = {{ss:4}}\,\text{MPa}$, nearly three times the stress in the aluminum, because it's nearly three times as stiff. Before trusting the result, check that each tube stays below its yield strength.
```

:::recap
- A bar is a spring of stiffness $k = EA/L$. Dividing out the geometry gives Hooke's law, $\sigma = E\varepsilon$, with stress $\sigma = F/A$ and strain $\varepsilon = \Delta L/L$.
- The stress–strain curve has an elastic line of slope $E$, a yield strength $\sigma_y$ beyond which deformation is permanent, and an ultimate strength $\sigma_u$ at its peak. Strength and stiffness are independent properties.
- Launch vehicles are designed to about $1.25\times$ limit load against yield and $1.4\times$ against fracture, far less than buildings, because structural mass comes straight out of payload.
- The margin of safety is $\text{allowable}/(\text{FS}\times\text{applied}) - 1$. The governing (smaller) margin is reported, and it is zero or positive for a passing design.
- Parts in parallel strain equally, so the stiffer one carries more of the load.
:::
