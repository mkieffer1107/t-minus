---
id: stress-strain
title: Stress, Strain and Safety Factors
summary: How a material carries load, from Hooke's law and the stress–strain curve to the thin margins that aerospace structures are designed with.
minutes: 95
prereqs:
  - newtons-laws
exercises:
  - newtons-laws
objectives:
  - Compute normal stress and strain in an axially loaded member
  - Use Young's modulus to find a deflection
  - Read a stress–strain curve for yield strength, ultimate strength and ductility
  - Apply factors of safety and compute a margin of safety
  - Work out how parts that stretch together share a load, and which of them yields first
practice:
  - size-the-rod
  - stretch-or-strength
  - which-metal
  - parallel-load-share
  - tank-on-rods
  - sister-strap
  - it-didnt-break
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
  A uniform bar of Young's modulus $E$, cross-sectional area $A$ and length $L$ is loaded along its axis. Write its stiffness $k = F/\Delta L$ in terms of these.
lhs: k
answer: E * A / L
catch:
  - {answer: L / (E * A), say: "That's the stretch for each newton. The stiffness is the other way up."}
  - {answer: E * L / A, say: "This gets stiffer as the bar gets longer. Think of two wires hung end to end."}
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

```problem
id: stretch-or-strength
level: 3
cases:
  - {q: 0, verdict: "it's longer than that and the stretch decides", after: "The rod was already bigger than its strength needed, so a stronger metal is money spent on nothing. A stiffer one would help."}
  - {q: 1, verdict: "it's shorter than that and the stress decides", after: "A stronger metal does help here, but only until the stretch takes over, so it's worth checking how close that is before paying for the alloy."}
params:
  F: {range: [20, 80], step: 5}
  L: {range: [0.4, 1.8], step: 0.1}
  dl: {range: [3, 9], step: 1}
  k: {choice: [1.2, 1.25, 1.3]}
derived:
  sa: 420
  Ls: 76 * dl / sa
  Astr: F * 1000 / sa
  Adef: F * 1000 * L * 1000 / (76000 * dl)
  A: max(Astr, Adef)
  d: sqrt(4 * A / pi)
  sa2: sa * k
  Astr2: Astr / k
  A2: max(Astr2, Adef)
  save: 100 * (1 - A2 / A)
  Lsmm: Ls * 1000
  Lmm: L * 1000
require: [abs(L / Ls - 1) > 0.12, (L < Ls) == (q > 0.5)]
prompt: |
  A straight metal rod holds a propellant line in place, and it's always in tension. Two people have a say in how thick it is. The stress engineer wants the stress at limit load kept below some value $\sigma_a$. The engineer who looks after the line doesn't want the rod to get longer by more than $\delta$, or the joints will leak.
steps:
  - ask: |
      Forget the stress for a moment. What cross-sectional area must a rod of length $L$ have if the load $F$ is to stretch it by no more than $\delta$?
    lhs: A
    answer: F * L / (E * delta)
    vars: [F, L, E, delta]
    catch:
      - {answer: E * delta / (F * L), say: "Upside down. This one asks for less metal when the load is bigger."}
      - {answer: F / (E * delta), say: "Check the units. An area is a length squared, and one length has gone missing."}
    hints:
      - Hooke's law for a bar is $\Delta L = FL/(AE)$, and here the stretch is what's given.
    solution: |
      Hooke's law for a bar gives the stretch, $\Delta L = FL/(AE)$. Set it equal to the most we can allow, $\delta$, and solve for the area:

      $$A = \frac{F L}{E\,\delta}$$
  - ask: |
      The stress limit asks for an area too, and the rod needs whichever is the larger. For one particular length the two people ask for the same area. Which length?
    lhs: L^*
    answer: E * delta / sa
    vars: [E, delta, sa, F]
    symbols: {sa: \sigma_a}
    catch:
      - {answer: sa / (E * delta), say: "That's one over a length."}
    hints:
      - The stress is $F/A$, so the stress limit asks for $A = F/\sigma_a$.
    solution: |
      The stress is $F/A$, so the stress limit needs $A = F/\sigma_a$. Set the two areas equal and the load cancels:

      $$\frac{F}{\sigma_a} = \frac{F L^*}{E\,\delta} \qquad\Longrightarrow\qquad L^* = \frac{E\,\delta}{\sigma_a}$$

      A longer rod than this is sized by its stretch, because the stretch grows with the length and the stress doesn't. A shorter one is sized by its stress.
  - ask: |
      The rod is aluminum–lithium, $E = 76\,\text{GPa}$, and it's ${{L:.1f}}\,\text{m}$ long. The limit load is ${{F}}\,\text{kN}$, the stress must stay below $\sigma_a = 420\,\text{MPa}$ and the stretch below $\delta = {{dl}}\,\text{mm}$. What's the smallest diameter that satisfies both?
    answer: d
    unit: mm
    hints:
      - Work out $L^*$ for these numbers and you'll know which of the two limits to use.
    solution: |
      With $E$ in MPa and $\delta$ in millimeters, the changeover is at

      $$L^* = \frac{76{,}000 \times {{dl}} }{420} \approx {{Lsmm:4}}\,\text{mm}$$

      and this rod is ${{Lmm}}\,\text{mm}$ long, so {{verdict}}. Both areas, to be sure:

      $$\frac{F}{\sigma_a} = \frac{ {{F}} \times 1{,}000 }{420} \approx {{Astr:4}}\,\text{mm}^2, \qquad \frac{FL}{E\,\delta} = \frac{ {{F}} \times 1{,}000 \times {{Lmm}} }{76{,}000 \times {{dl}} } \approx {{Adef:4}}\,\text{mm}^2$$

      The larger is ${{A:4}}\,\text{mm}^2$, and a round rod of that area is $d = \sqrt{4A/\pi} \approx {{d:3}}\,\text{mm}$ across.
  - ask: |
      A supplier offers another aluminum alloy with the same $E$ and the same density, that can be worked at ${{sa2:int}}\,\text{MPa}$. By how many percent could the rod's mass come down? (Answer 0 if it can't.)
    answer: save
    unit: "%"
    abs: 0.6
    hints:
      - Which of the two areas does the new alloy change? Which one does the rod need after that?
    solution: |
      The new alloy only changes what the stress asks for, which drops from ${{Astr:4}}$ to ${{F}} \times 1{,}000/{{sa2:int}} \approx {{Astr2:4}}\,\text{mm}^2$. The stretch still asks for ${{Adef:4}}\,\text{mm}^2$, because $E$ is the same. The rod needs the larger of those, ${{A2:4}}\,\text{mm}^2$, where it needed ${{A:4}}\,\text{mm}^2$ before, so the mass comes down by ${{save:3}}\,\%$.

      {{after}}
```

## Reading the stress–strain curve

[[hookes-law|Hooke's law]], $\sigma = E\,\varepsilon$, can't go on forever. Pull hard enough and the bar breaks, and something has to happen to that straight line on the way there. To find out what, a test machine pulls a sample bar harder and harder and records the stress against the strain the whole way. The plot it draws, the stress–strain curve, is the picture materials engineers look at more than any other, and the figure below lets you draw it for several materials.

::widget{name="stress-strain-curve"}

Let's follow the curve in the order the bar lives through it.

It starts as a straight line through the origin, with slope $E$. This is the elastic region, the part we've been working in. Take the load off anywhere along it and the bar goes back exactly to its original length, as if nothing had happened. Almost all structural design is done here.

Then the line bends over. The stress where that happens is the [[yield-strength]], $\sigma_y$, and past it the bar doesn't come all the way back. Let the load off and it does shrink, along a straight line parallel to the elastic one, because the part of it that's still behaving like a spring is as stiff as it ever was.

:::think
Say we pull the bar past yield until the stress is $\sigma$ and the total strain is $\varepsilon$, and then take the load off completely. How much strain is left in the bar?

```formula
lhs: \varepsilon_{\text{left}}
answer: eps - s / E
vars: [eps, s, E]
symbols: {eps: \varepsilon, s: \sigma}
catch:
  - answer: s / E
    say: That's the part that springs back. What stays behind?
  - answer: s / E - eps
    say: This comes out negative, as if the bar ended up shorter than it began. Check which strain is the bigger one.
```

---

The way back is a line of slope $E$. So as the stress falls from $\sigma$ to zero, the strain falls by $\sigma/E$, just as it would for a bar that had never yielded. That much is recovered, and the rest isn't:

$$\varepsilon_{\text{left}} = \varepsilon - \frac{\sigma}{E}$$

Try it on a bar that never left the elastic line. There $\varepsilon = \sigma/E$ and nothing is left, which is right. On the plot, this is where the line back down meets the strain axis.
:::

The strain left behind is called permanent set. There's an awkwardness here, which is that most alloys bend over gradually, with no sharp knee you could point to. So the yield strength is fixed by convention: $\sigma_y$ is the stress that leaves $0.2\%$ of strain behind.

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

```problem
id: which-metal
level: 2
cases:
  - {E: 114, s0: 890, verdict: "The table gives 114 for Ti-6Al-4V, so the bar is what the certificate says it is."}
  - {E: 193, s0: 985, verdict: "The table gives 114 for Ti-6Al-4V and about 195 for stainless steel. The certificate is wrong, and I'd say somebody has shipped steel."}
  - {E: 76, s0: 555, verdict: "The table gives 114 for Ti-6Al-4V and 76 for the aluminum–lithium alloy. The certificate is wrong, and I'd say somebody has shipped aluminum."}
params:
  d: {choice: [8, 10, 12]}
  ds: {range: [0, 30], step: 5}
  et: {range: [0.018, 0.032], step: 0.002}
derived:
  A: pi * d^2 / 4
  F: round((s0 + ds) * A / 1000, 1)
  sg: F * 1000 / A
  l1: round(50 * (1 + et), 3)
  l2: round(l1 - 50 * sg / (E * 1000), 3)
  back: l1 - l2
  eel: back / 50
  Em: sg / eel / 1000
  EmMPa: Em * 1000
  naive: sg / ((l1 - 50) / 50) / 1000
prompt: |
  A crate of machined bars has arrived, with a certificate saying they're titanium Ti-6Al-4V. They all look alike under the paint, so you take one and test it. The test piece is ${{d}}\,\text{mm}$ in diameter, with two marks on it $50.000\,\text{mm}$ apart. The machine pulls it until the force stops going up in a straight line, a little further, and then lets go.

  | | Force (kN) | Distance between marks (mm) |
  |:--|:--:|:--:|
  | Before | 0 | 50.000 |
  | At the highest force | {{F:.1f}} | {{l1:.3f}} |
  | After letting go | 0 | {{l2:.3f}} |

  Is it titanium? Answer with the Young's modulus you get for the metal.
answer: Em
unit: GPa
tolerance: 0.04
hints:
  - The bar yielded, so the strain at the highest force isn't all elastic. Which part of the record shows only elastic strain?
  - The way down is a straight line of slope $E$.
solution: |
  We want the slope of the elastic line, but the only point we have on the way up is past the bend, where stress over strain isn't $E$ anymore. The way down is a different matter. When the load comes off, the metal springs back along a line of slope $E$, and the record has both ends of it.

  The stress at the top, on the original area, was

  $$\sigma = \frac{ {{F:.1f}} \times 1{,}000 }{\pi \times {{d}}^2/4} \approx {{sg:4}}\,\text{MPa}$$

  and as it went to zero the marks came back together by ${{l1:.3f}} - {{l2:.3f}} = {{back:.3f}}\,\text{mm}$ out of 50, a strain of ${{eel:4}}$. So

  $$E \approx \frac{ {{sg:4}} }{ {{eel:4}} } \approx {{EmMPa:3}}\,\text{MPa}, \qquad \text{or } {{Em:3}}\,\text{GPa}$$

  {{verdict}} Dividing by the whole strain at the top would have given ${{naive:2}}\,\text{GPa}$, which is much too low, because most of that strain never springs back.

  You could also have weighed a bar before cutting it. Titanium is $4{,}430\,\text{kg/m}^3$, and neither steel nor aluminum is anywhere near that.
```

## Factors of safety and margins

Now we know what a material can take. What we never know exactly is what it will be asked to take. The wind on launch day is gustier than the forecast, a weld comes out slightly weaker than its specification, and every model of the loads leaves something out. The way engineers deal with this is blunt. They design the structure for more load than they expect it to see, and the ratio between the two is the [[factor-of-safety|factor of safety]]:

$$\text{FS} = \frac{\text{load the part can take}}{\text{load it is expected to see}}$$

Aerospace practice starts from the [[limit-load]], which is the highest load the structure is expected to meet in service. Then, since a material has two limits, it asks for two things:

- at $1.25 \times$ limit load (the yield factor) nothing may deform permanently;
- at $1.4 \times$ limit load (the ultimate factor) nothing may break.

I should say how firm these numbers are. They're typical for the metallic structure of a launch vehicle, but standards, programs and kinds of vehicle differ. Some uncrewed vehicles use lower factors, and pressure vessels follow rules of their own. Read them as about right and not as a law.

How do we check a design against one of these requirements? Say the part sees a stress $\sigma$ at limit load. The requirement says it must survive $\text{FS}\times\sigma$, and the material allows $\sigma_a$, which is $\sigma_y$ or $\sigma_u$ depending on which of the two we're checking. If the first is smaller than the second, the part passes. But pass or fail isn't enough to work with. We'd like one number that says how much is to spare.

:::think
Suppose the load on the part could grow by a fraction $x$ before it only just met the requirement, with the factor of safety still in place. Find $x$.

```formula
lhs: x
answer: sa / (FS * s) - 1
vars: [sa, FS, s]
symbols: {sa: \sigma_a, FS: '\text{FS}', s: \sigma}
catch:
  - answer: sa / (FS * s)
    say: That's what the load could be multiplied by. By what fraction does it grow?
  - answer: sa / s - 1
    say: That uses up the factor of safety. It has to be there at the bigger load too.
  - answer: 1 - FS * s / sa
    say: That's the share of the material's strength that isn't used. We want the growth as a share of the present load.
```

---

Stress is proportional to load, so if the load grows by a fraction $x$ the stress at limit load becomes $(1 + x)\,\sigma$. The requirement multiplies that by FS, and at the point where it's only just met, the result equals what the material allows:

$$\text{FS}\,(1 + x)\,\sigma = \sigma_a \qquad\Longrightarrow\qquad x = \frac{\sigma_a}{\text{FS}\,\sigma} - 1$$
:::

That's the number engineers report, and they call it the [[margin-of-safety]]:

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

```problem
id: size-the-rod
level: 1
cases:
  - {mat: "aluminum–lithium 2195", sy: 550, su: 590}
  - {mat: "titanium Ti-6Al-4V", sy: 880, su: 950}
  - {mat: "annealed 304L stainless", sy: 210, su: 560}
  - {mat: "cold-rolled 301 stainless", sy: 965, su: 1275}
params:
  F: {range: [20, 150], step: 5}
derived:
  ay: sy / 1.25
  au: su / 1.4
  al: min(ay, au)
  A: F * 1000 / al
  d: sqrt(4 * A / pi)
prompt: |
  This one is half done, and you finish it.

  A round rod of {{mat}} ($\sigma_y = {{sy}}\,\text{MPa}$, $\sigma_u = {{su}}\,\text{MPa}$) will be pulled with ${{F}}\,\text{kN}$ at limit load. How thin can it be?

  **First,** it mustn't stretch permanently at 1.25 times limit load. So at limit load itself the stress can't be more than

  $$\frac{\sigma_y}{1.25} = \frac{ {{sy}} }{1.25} = {{ay}}\,\text{MPa}$$

  **Second,** it mustn't break at 1.4 times limit load, so at limit load the stress can't be more than

  $$\frac{\sigma_u}{1.4} = \frac{ {{su}} }{1.4} \approx {{au:4}}\,\text{MPa}$$

  **Third,** decide what stress the rod may really carry at limit load, and find the smallest diameter that keeps to it.
answer: d
unit: mm
tolerance: 0.01
hints:
  - Both requirements have to be met. Which of the two stresses keeps you safe on both counts?
  - The force over that stress is the area, and the area of a circle is $\pi d^2/4$.
solution: |
  Both requirements have to hold, so the rod must stay below the lower of the two stresses, ${{al}}\,\text{MPa}$. The area it needs is the force over that stress:

  $$A = \frac{ {{F}} \times 1{,}000\,\text{N} }{ {{al}}\,\text{N/mm}^2 } \approx {{A:4}}\,\text{mm}^2$$

  and from $A = \pi d^2/4$,

  $$d = \sqrt{\frac{4A}{\pi}} \approx {{d:3}}\,\text{mm}$$

  At this diameter the governing margin of safety is exactly zero. You'd buy the next size up.
```

```problem
id: tank-on-rods
level: 3
cases:
  - {mat: "titanium Ti-6Al-4V", sy: 880, su: 950}
  - {mat: "annealed 304L stainless", sy: 210, su: 560}
params:
  F: {range: [98, 110], step: 2}
  mt: {range: [1500, 2800], step: 100}
  mf: {range: [6, 9], step: 0.5}
  mp: {range: [12, 20], step: 1}
  k: {choice: [0.86, 0.9, 0.93, 1.06, 1.1, 1.16, 1.24]}
derived:
  m0: mf + mp
  a: F / mf
  a0: F / m0
  N: mt * a / 4
  al: min(sy / 1.25, su / 1.4)
  d: round(k * sqrt(4 * N / al / pi), 1)
  A: pi * d^2 / 4
  sg: N / A
  msy: sy / (1.25 * sg) - 1
  msu: su / (1.4 * sg) - 1
  ms: min(msy, msu)
require: abs(ms) > 0.05
prompt: |
  An upper stage is already in orbit and is about to light its engine, which pushes with a steady ${{F}}\,\text{kN}$. Everything together has a mass of ${{m0}}\,\text{t}$ when the engine lights and ${{mf}}\,\text{t}$ when it stops.

  Inside, a full tank of another propellant, which is being saved for later and has a mass of ${{mt}}\,\text{kg}$, hangs from the structure ahead of it by four round rods. They're parallel to the thrust and share the load equally. Each is ${{d:.1f}}\,\text{mm}$ in diameter, of {{mat}} ($\sigma_y = {{sy}}\,\text{MPa}$, $\sigma_u = {{su}}\,\text{MPa}$).

  The usual factors apply, 1.25 on yield and 1.4 on ultimate. Would you sign for the rods? Answer with their margin of safety, negative if they fall short.
answer: ms
abs: 0.02
hints:
  - What are the rods doing to the tank? Draw the tank by itself, with the forces on it. ([Newton's laws](lesson:newtons-laws) has the routine.)
  - The thrust is steady but the mass isn't. When are the rods worst off?
solution: |
  The rods have to make the tank keep up with the stage, so we need the acceleration first, and the largest one there is. The thrust is steady and the mass falls, so that's at the end of the burn:

  $$a = \frac{F}{m} = \frac{ {{F}} \times 1{,}000 }{ {{mf}} \times 1{,}000 } \approx {{a:4}}\,\text{m/s}^2$$

  (At ignition it's only ${{a0:3}}\,\text{m/s}^2$. Gravity doesn't come into it, because in orbit the tank and the stage are falling together.) Cut the tank free. The only things pulling it along are the four rods, so each one carries

  $$\frac{m a}{4} = \frac{ {{mt}} \times {{a:4}} }{4} \approx {{N:4}}\,\text{N}, \qquad \sigma = \frac{ {{N:4}} }{\pi \times {{d:.1f}}^2/4} \approx {{sg:4}}\,\text{MPa}$$

  That's the limit stress. Now the two requirements:

  $$\text{MS}_y = \frac{ {{sy}} }{1.25 \times {{sg:4}} } - 1 \approx {{msy:.2f}}, \qquad \text{MS}_u = \frac{ {{su}} }{1.4 \times {{sg:4}} } - 1 \approx {{msu:.2f}}$$

  The smaller one governs, ${{ms:.2f}}$. If it's positive you can sign, and if it's negative the rods have to get thicker.
```

```problem
id: it-didnt-break
type: self
level: 2
prompt: |
  A strut $800\,\text{mm}$ long has just come off the test machine. It was pulled to $1.30$ times its limit load, held there and let go, and it measures $804.0\,\text{mm}$ now. A colleague writes:

  "It took 1.3 times limit load without breaking, and we only have to show 1.25. Let's call it qualified and put it on the vehicle."

  Write your reply. Say what the test showed and what it didn't, using the number, and say what you'd do next.
rubric:
  - The strut has a permanent strain of 4/800 = 0.5%, more than the 0.2% that marks yield, so it had yielded by the time it reached 1.3 times limit load
  - The 1.25 is the yield requirement (nothing may deform permanently), and nobody measured the strut at 1.25, so the test doesn't show it was met
  - The other requirement, no break at 1.4 times limit load, hasn't been tried at all
  - Proposes a next step, such as a fresh strut taken to 1.25, unloaded and measured, and then to 1.4, and does not fly this one
solution: |
  "Not breaking is the 1.4 requirement, and we stopped at 1.3, so we haven't shown that one. The 1.25 is about something else. At 1.25 times limit load the strut mustn't deform permanently, and this one has. It's 4 mm longer than it was, a permanent strain of $4/800 = 0.5\%$, and we call a metal yielded at 0.2%. So it went past yield somewhere below 1.3. It might have been just after 1.25 or well before it, and we can't tell, because nobody unloaded it there to look.

  I don't want to fly this strut. Let's take a new one to 1.25, unload it and measure it. If its length has come back, we load it again, to 1.4, and see whether it holds. If it hasn't, the strut needs more metal or a stronger alloy. I'd also check the loads on the test machine, because if the design was right this strut shouldn't have stretched like that."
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

If they stretch together and they're the same length, they have the same strain $\varepsilon$. But Hooke's law, $\sigma = E\,\varepsilon$, then says their stresses can't be equal unless their moduli are. The stiffer part, the one with the larger $E$, carries the higher stress. That's the stresses. A designer also has to know how the force divides.

:::think
Give the two parts moduli $E_1$ and $E_2$ and cross-sectional areas $A_1$ and $A_2$. Together they carry a load $F$. What fraction of it goes through the first one?

```formula
lhs: \frac{F_1}{F}
answer: E1 * A1 / (E1 * A1 + E2 * A2)
vars: [E1, A1, E2, A2]
symbols: {E1: E_1, A1: A_1, E2: E_2, A2: A_2}
catch:
  - answer: A1 / (A1 + A2)
    say: That would do if both were made of the same material. Then their stresses would be equal.
  - answer: E1 / (E1 + E2)
    say: That compares the stresses. A force is a stress times an area.
  - answer: E1 * A1 / (E2 * A2)
    say: That's one part's force over the other's. We want it over the total.
```

---

Each part carries its stress times its area, and its stress is its modulus times the strain they share, so its force is $E\,\varepsilon\,A$. The two forces have to add up to the total load:

$$F = E_1\,\varepsilon\,A_1 + E_2\,\varepsilon\,A_2 = \varepsilon\,(E_1 A_1 + E_2 A_2)$$

Divide the first part's force by that and the strain cancels:

$$\frac{F_1}{F} = \frac{E_1 A_1}{E_1 A_1 + E_2 A_2}$$
:::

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

```problem
id: sister-strap
level: 3
cases:
  - {mat: "annealed 304L stainless", E: 195, sy: 210, note: "In this pair the strap is what gives out first. It pulls load toward itself, because it's stiff, and it can't stretch as far as the aluminum can, so it yields while the aluminum still has strength to spare. Nothing would break there. But the strap would be left permanently longer, and that's what the yield requirement forbids. Whether the joint gains or loses depends on whether the strap's own share makes up for the strength the aluminum never gets to use."}
  - {mat: "cold-rolled 301 stainless", E: 193, sy: 965, note: "In this pair the strap is what gives out first. It pulls load toward itself, because it's stiff, and it can't stretch as far as the aluminum can, so it yields while the aluminum still has strength to spare. Nothing would break there. But the strap would be left permanently longer, and that's what the yield requirement forbids. Whether the joint gains or loses depends on whether the strap's own share makes up for the strength the aluminum never gets to use."}
  - {mat: "cold-rolled 301 stainless", E: 193, sy: 965, note: "In this pair the strap is what gives out first. It pulls load toward itself, because it's stiff, and it can't stretch as far as the aluminum can, so it yields while the aluminum still has strength to spare. Nothing would break there. But the strap would be left permanently longer, and that's what the yield requirement forbids. Whether the joint gains or loses depends on whether the strap's own share makes up for the strength the aluminum never gets to use."}
  - {mat: "titanium Ti-6Al-4V", E: 114, sy: 880, note: "In this pair the aluminum is what gives out first, just as it did on its own, so all of its strength is used and whatever the strap carries is a gain. The strap stops a little short of its own limit."}
params:
  Aa: {range: [6, 16], step: 1}
  As: {range: [1, 5], step: 0.5}
derived:
  Aamm: 100 * Aa
  aloneN: 550 * Aamm
  alone: 550 * Aa * 100 / 1000
  ea: 100 * 550 / 76000
  es: 100 * sy / (E * 1000)
  el: min(ea, es)
  pair: el / 100 * (76000 * Aa + E * 1000 * As) * 100 / 1000
  gain: pair - alone
  Fa: el / 100 * 76000 * Aa * 100 / 1000
  Fs: el / 100 * E * 1000 * As * 100 / 1000
require: abs(gain) > 0.1 * alone
prompt: |
  A tension member of aluminum–lithium 2195 ($E = 76\,\text{GPa}$, $\sigma_y = 550\,\text{MPa}$) has a cross-section of ${{Aa}}\,\text{cm}^2$. The loads have gone up, and someone proposes to help it with a strap of {{mat}} ($E = {{E}}\,\text{GPa}$, $\sigma_y = {{sy}}\,\text{MPa}$), ${{As}}\,\text{cm}^2$ in section, laid alongside and fixed to it over its whole length so that the two stretch together.

  Nothing in the joint may stretch permanently. By how much does the strap raise the load the joint can take? Make the answer negative if the joint can take less than the bare member could.
answer: gain
unit: kN
tolerance: 0.04
hints:
  - The two share one strain. How much strain can each of them take before it yields?
  - The one that runs out first sets the strain for both. Add up the two forces at that strain.
solution: |
  They stretch together, so the question is how far the pair can stretch before one of them yields. On the elastic line that's $\varepsilon = \sigma_y/E$ for each:

  $$\text{aluminum: } \frac{550}{76{,}000} \approx {{ea:3}}\,\%, \qquad \text{strap: } \frac{ {{sy}} }{ {{E}}{,}000 } \approx {{es:3}}\,\%$$

  The joint has to stop at the smaller of those, ${{el:3}}\,\%$. There the aluminum carries $E\,\varepsilon\,A \approx {{Fa:4}}\,\text{kN}$ and the strap ${{Fs:4}}\,\text{kN}$, which is ${{pair:4}}\,\text{kN}$ together.

  The bare member could take $550\,\text{N/mm}^2 \times {{Aamm}}\,\text{mm}^2 = {{aloneN}}\,\text{N} = {{alone:4}}\,\text{kN}$. So the strap changes the load by

  $${{pair:4}} - {{alone:4}} \approx {{gain:3}}\,\text{kN}$$

  {{note}}
```

:::recap
- A bar is a spring of stiffness $k = EA/L$. Dividing out the geometry gives Hooke's law, $\sigma = E\varepsilon$, with stress $\sigma = F/A$ and strain $\varepsilon = \Delta L/L$.
- The stress–strain curve has an elastic line of slope $E$, a yield strength $\sigma_y$ beyond which deformation is permanent, and an ultimate strength $\sigma_u$ at its peak. Strength and stiffness are independent properties.
- Launch vehicles are designed to about $1.25\times$ limit load against yield and $1.4\times$ against fracture, far less than buildings, because structural mass comes straight out of payload.
- The margin of safety is $\text{allowable}/(\text{FS}\times\text{applied}) - 1$. The governing (smaller) margin is reported, and it is zero or positive for a passing design.
- Parts in parallel strain equally, so the stiffer one carries more of the load.
:::
