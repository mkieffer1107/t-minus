---
id: beams-bending
title: "Beams: Shear, Bending and Stiffness"
summary: What goes on inside a beam that's pushed sideways (shear force, bending moment, bending stress), the second moment of area, and why anything meant to be stiff and light is built as a tube.
minutes: 105
prereqs:
  - stress-strain
  - rotational-dynamics
exercises:
  - stress-strain
  - newtons-laws
objectives:
  - Find the shear force and bending moment in simple beams
  - Compute bending stress with σ = My/I
  - Compute the second moment of area of rectangles and thin tubes
  - Find how far the tip of a cantilever moves, and how much it tilts
  - Choose a section that keeps within a stress limit and a deflection limit
practice:
  - swing-arm-wall
  - two-cradles
  - aligned-on-the-ground
  - boom-out
  - gauges-on-the-arm
  - stock-tube
  - fatter-or-thicker
terms:
  - bending-moment
  - shear-force
  - second-moment-of-area
  - neutral-axis
  - bending-stress
  - cantilever
  - section-modulus
notes: "A rocket in a crosswind is a beam. Thin tube: I ≈ π r³ t, so material far from the axis works hardest.
  Widget: cantilever/simply-supported beam with movable load showing shear and moment diagrams and
  deflection (beam-diagrams)."
---

Take a plastic ruler, hold it flat between two fingers, and press down on its middle. It bends easily. Now turn the same ruler on its edge and press again, and it hardly moves. It's the same piece of plastic and all you've done is turn it through a right angle. By the time we've worked out why, we'll have found that it's a few hundred times stiffer on edge than it is lying flat.

A Falcon 9 is 70 m tall and 3.66 m across, so it's about 19 times as long as it is wide. When a crosswind leans on it, or when its engines gimbal to steer, it bends the same way the ruler does. So the ruler is worth a careful look, and what it tells us will also explain why rockets, aircraft wings and bicycle frames are all built out of hollow tubes.

## Cutting a beam: shear and moment

A beam is a long member that's loaded sideways. The bar of the last lesson was pulled along its length, and it was easy to say what went on inside it, because the pull simply spread itself over the cross-section. A beam is pushed across its length, and it isn't at all obvious what the material in the middle of it is doing. To find out we'll use the basic move of structural analysis. Cut the beam in your imagination, keep one piece, and ask what the cut face would have to do to that piece to hold it still, just where it was before the cut.

Let's try it on the simplest beam there is. A [[cantilever]] is a beam gripped in a wall at one end, which is called the root, and free at the other. Ours has length $L$, and a force $P$ pushes down on its free tip. Cut it at a distance $x$ from the wall and keep the outer piece, the one that runs from the cut out to the tip.

What does that piece need? The force $P$ is pulling it down, and it isn't falling, so something has to be pushing it up with a force $P$. The only thing touching it is the cut face, so that's where the push comes from. This internal force, which acts across the beam and not along it, is the [[shear-force]] $V$. Notice that we didn't use $x$ anywhere in that argument, so $V = P$ at every cut along the beam.

But we aren't done, because $P$ and $V$ aren't in line with each other. One acts at the tip and the other at the cut, and two equal and opposite forces that are side by side like that add up to no net force but they do add up to a turning effect. Left to themselves they'd spin the piece around. You've met this before as [torque](lesson:rotational-dynamics), a force times its lever arm. The piece isn't spinning, so the cut face must also be twisting it back, just as hard. This internal couple is the [[bending-moment]], $M$.

:::think
Sketch the outer piece and what acts on it. How big is the moment at the cut?

```formula
lhs: M(x)
answer: P * (L - x)
vars: [P, L, x]
catch:
  - answer: P * x
    say: We measured x from the wall to the cut. How far is it from the cut to the load?
  - answer: P * L
    say: That's right for a cut at the wall itself. This cut is somewhere further out.
  - answer: P * (x - L)
    say: The size is right. We're only after the size here, so give it as a positive number.
```

---

The load at the tip and the shear at the cut are $L - x$ apart, so between them they turn the piece with a torque of

$$M(x) = P\,(L - x)$$

and the face has to supply the same.
:::

Let's see what it does along the beam. At the tip, $x = L$, it's zero, which makes sense, since there's no beam left beyond the cut for the load to lever on. As the cut moves toward the wall the lever arm grows, and at the wall itself the moment is as big as it gets, $M_{\max} = PL$. So the root of a cantilever is where it works hardest.

::figure[A cantilever with a load on its tip, and its outer piece cut free. The cut face has to push up with the shear force V and twist back with the bending moment M. Both are internal, and cutting the beam is what lets us draw them.]{src="figures/beams-bending-cut-cantilever.svg" alt="A cantilever built into a wall carries a load P at its tip. Cut at a distance x from the wall, the outer piece is held in balance by an upward shear force V equal to P and a counterclockwise bending moment M equal to P times (L minus x), both supplied by the cut face."}

:::think
Move the load from the tip to the midpoint of the cantilever, keeping the same $P$. What happens to the bending moment at the wall, and to the shear force at the wall?

---

The shear at the wall is still $P$. The wall still has to hold up the whole load, and it doesn't matter to that where along the beam the load sits.

The moment is different, because the lever arm from the wall to the load is now only $L/2$. So the moment at the wall halves, to $M = PL/2$. And if you cut anywhere between the load and the tip, the outer piece has no load on it at all, so there's nothing for the face to hold up or twist back, and $V = M = 0$ along that whole stretch.

So the two quantities measure different things. Shear is how much load is being carried past a section. Moment is that load multiplied by how far away it acts.
:::

If you draw $V$ and $M$ against $x$ for a few beams, as the figure below will do for you, you'll notice two things that are worth keeping.

The first is that a point load makes the shear jump by the size of the load. Move the cut from one side of the load to the other, and the piece you're holding either has that load on it or it doesn't.

The second is that the moment is the running total of the shear, so the slope of the moment diagram at any point is the shear there. To see why, take a thin slice of the beam, of length $dx$. The shear force $V$ acts on both of its faces, in opposite directions, and the two are $dx$ apart, so together they put a small torque $V\,dx$ on the slice. The only thing that can balance it is a difference between the moments on the two faces. So the moment changes by $dM = V\,dx$ across the slice, which says that $dM/dx$ is $V$ in size. Check it on the cantilever, where $M = P(L - x)$ falls by $P$ for every meter and the shear is $P$ everywhere. Drag the load around in the figure and you can watch both of these happen.

::widget{name="beam-diagrams"}

```problem
id: cantilever-moment
level: 1
quick: true
params:
  P: {range: [2, 30], step: 1}
  L: {range: [1, 6], step: 0.5}
derived:
  M: P * L
prompts:
  - |
    A cantilever ${{L}}\,\text{m}$ long carries a load of ${{P}}\,\text{kN}$ at its free tip. What is the bending moment at the wall?
  - |
    A force of ${{P}}\,\text{kN}$ acts at the tip of a cantilever ${{L}}\,\text{m}$ long. What is the largest bending moment in the beam?
answer: M
unit: kN·m
hint: A moment is a force times its lever arm, and the tip is the whole length of the beam away from the wall.
solution: |
  The moment is largest at the wall, so cut the beam right beside it. The load then acts a full length $L$ away from the cut, and

  $$M = P L = {{P}} \times {{L}} = {{M}}\,\text{kN·m}$$
```

## The standard cases

A handful of beams and loadings come up so often that their results are kept in a table, and the same cut-and-balance argument gives every one of them. I'll go through the moments, since each takes only a line or two. They're magnitudes only, and $w$ stands for a load spread evenly along the beam, in newtons per meter of length.

Start with a cantilever carrying a uniform load $w$. The whole load adds up to $wL$, and as far as its turning effect about the wall goes, it acts as if it were all concentrated at the middle of the beam, $L/2$ from the wall. So the moment at the wall is $wL \times L/2 = wL^2/2$.

Next, a *simply supported* beam, which just rests on a support at each end, with a load $P$ at its middle. By symmetry each support pushes up with $P/2$. Cut the beam at the middle and keep the left half. The only force on it is the support's $P/2$, at a lever arm of $L/2$ from the cut, so $M = P/2 \times L/2 = PL/4$.

Put a uniform load on the same beam, and each support carries half the total, $wL/2$. Cut at mid-span again and keep the left half. The support's reaction turns it one way with a moment $wL/2 \times L/2 = wL^2/4$. But this time the half-beam has its own share of the load sitting on it, $wL/2$ in all, acting at the middle of the half, $L/4$ from the cut, and that turns it the other way with $wL/2 \times L/4 = wL^2/8$. What's left for the cut face to supply is $wL^2/4 - wL^2/8 = wL^2/8$.

The last column of the table, the deflection, I can't justify yet. It comes from adding up the curvature along the beam, and we'll do that for the first row at the end of the lesson. The numbers 3, 8, 48 and 384 in the denominators are what that integration turns out for each loading, and the quantity $EI$ is something we'll build in the next two sections.

| Beam and load | Max $V$ | Max $M$ | Peak deflection |
|---|:--:|:--:|:--:|
| Cantilever, tip load $P$ | $P$ | $PL$ at the wall | $\dfrac{PL^3}{3EI}$ |
| Cantilever, uniform $w$ | $wL$ | $\dfrac{wL^2}{2}$ at the wall | $\dfrac{wL^4}{8EI}$ |
| Simply supported, mid load $P$ | $P/2$ | $\dfrac{PL}{4}$ at the load | $\dfrac{PL^3}{48EI}$ |
| Simply supported, uniform $w$ | $wL/2$ | $\dfrac{wL^2}{8}$ at mid-span | $\dfrac{5wL^4}{384EI}$ |

One more case is worth having, because the load isn't always in the middle. Say a simply supported beam has a point load a distance $a$ from the left support and $b = L - a$ from the right. The left support now pushes up with $Pb/L$ (take moments about the right support and you'll get it), and the moment is largest under the load, where it's that reaction times its lever arm $a$:

$$M_{\max} = \frac{P\,a\,b}{L}$$

Try $a = b = L/2$ and it gives $PL/4$, the third row of the table.

```problem
id: ss-moment
level: 1
params:
  P: {range: [5, 60], step: 5}
  L: {range: [2, 10], step: 1}
  f: {range: [0.2, 0.8], step: 0.1}
derived:
  a: L * f
  b: L - a
  M: P * a * b / L
prompt: |
  A simply supported beam with a span of ${{L}}\,\text{m}$ carries a point load of ${{P}}\,\text{kN}$ at ${{a}}\,\text{m}$ from the left support. What is the largest bending moment in the beam?
answer: M
unit: kN·m
hints:
  - The moment is largest under the load. Start by finding how hard the left support pushes up, $R_A = P\,b/L$.
solution: |
  We need the left support's reaction first. Take moments about the right support, so that the right reaction drops out. The left reaction $R_A$ has a lever arm $L$ and the load has a lever arm $b = L - a = {{b}}\,\text{m}$, so $R_A L = P\,b$ and $R_A = {{P}}\times{{b}}/{{L}}$.

  Now cut the beam under the load and keep the left piece. The only force on it is $R_A$, a distance $a$ from the cut, so the moment there is $R_A\,a$:

  $$M = \frac{P\,a\,b}{L} = \frac{ {{P}} \times {{a}} \times {{b}} }{ {{L}} } = {{M:4}}\,\text{kN·m}$$
```

```problem
id: two-cradles
level: 3
params:
  m: {range: [18, 30], step: 1}
  L: {range: [30, 48], step: 2}
  f: {choice: [0.1, 0.13, 0.15, 0.24, 0.27, 0.3]}
derived:
  w: m * 1000 * 9.81 / L
  c: L * (sqrt(2) - 1) / 2
  c2: round(L * f, 1)
  Mc: w * c2^2 / 2 / 1000
  Mm: (w * L^2 / 8 - w * L * c2 / 2) / 1000
  Mms: abs(Mm)
  Mx: max(Mc, Mms)
  Mbest: w * c^2 / 2 / 1000
  Mends: w * L^2 / 8 / 1000
require: abs(Mc / Mms - 1) > 0.1
prompt: |
  An empty rocket stage has to travel by road. It lies on its side on two cradles, each the same distance $c$ in from its own end. Treat the stage as a uniform beam of length $L$ that weighs $w$ newtons per meter.
steps:
  - ask: |
      The end of the stage sticks out past the cradle. How big is the bending moment right over the cradle?
    lhs: M_{\text{cradle}}
    answer: w * c^2 / 2
    vars: [w, c, L]
    catch:
      - {answer: w * c^2, say: "The overhang's weight doesn't all sit at its far end. Where does it act?"}
      - {answer: w * c, say: "That's the weight of the overhang. What's its lever arm?"}
    hints:
      - Cut the stage at the cradle and keep the overhanging end. It's a cantilever with a uniform load.
    solution: |
      Cut the stage at the cradle and keep the end that sticks out. It weighs $wc$, and the weight acts at the middle of it, $c/2$ from the cut:

      $$M_{\text{cradle}} = wc \times \frac{c}{2} = \frac{w c^2}{2}$$
  - ask: |
      Now the moment at the middle of the stage. Count it positive if the middle sags.
    lhs: M_{\text{mid}}
    answer: w * L^2 / 8 - w * L * c / 2
    vars: [w, c, L]
    catch:
      - {answer: w * L^2 / 8, say: "That would be right with the cradles at the very ends."}
      - {answer: w * (L - 2 * c)^2 / 8, say: "That's the span between the cradles on its own. The overhangs are pulling down outside it."}
      - {answer: w * L * c / 2 - w * L^2 / 8, say: "The size is right and the sign is turned around. Put the cradles at the ends, c = 0, and the middle should sag."}
    hints:
      - Each cradle carries half the weight. Cut at the middle, keep one half, and write down the two forces on it with their lever arms.
    solution: |
      By symmetry each cradle pushes up with $wL/2$. Cut at the middle and keep the left half. The cradle's push has a lever arm of $L/2 - c$, and it makes the middle sag. The half's own weight, $wL/2$ again, acts at a lever arm of $L/4$ and works against that:

      $$M_{\text{mid}} = \frac{wL}{2}\left(\frac{L}{2} - c\right) - \frac{wL}{2}\times\frac{L}{4} = \frac{wL^2}{8} - \frac{wLc}{2}$$

      With $c = 0$ it's the last row of the table.
  - ask: |
      The stage is ${{L}}\,\text{m}$ long. How far in from each end would you put the cradles, to make the largest moment anywhere in the stage as small as it can be?
    answer: c
    unit: m
    hints:
      - As the cradles move in, one of your two moments grows and the other shrinks.
      - The larger of the two is smallest where they're equal in size. That gives a quadratic for $c$.
    solution: |
      Move the cradles in and the moment over them grows while the one in the middle shrinks. Whichever is larger is the one that counts, so the best place is where they're equal:

      $$\frac{wc^2}{2} = \frac{wL^2}{8} - \frac{wLc}{2} \qquad\Longrightarrow\qquad 4c^2 + 4Lc - L^2 = 0$$

      The weight has dropped out. The positive root is

      $$c = \frac{\sqrt2 - 1}{2}\,L \approx 0.2071 \times {{L}} \approx {{c:3}}\,\text{m}$$
  - ask: |
      The road won't allow that. The cradles have to go ${{c2:.1f}}\,\text{m}$ in from each end. The stage has a mass of ${{m}}\,\text{t}$. What's the largest bending moment it will feel, standing still on level ground? Use $g = 9.81\,\text{m/s}^2$, and give the size only.
    answer: Mx
    unit: kN·m
    hints:
      - You have a formula for each of the two places. Which one is larger now?
    solution: |
      The weight per meter is $w = {{m}} \times 1{,}000 \times 9.81/{{L}} \approx {{w:4}}\,\text{N/m}$. Put it and $c = {{c2:.1f}}\,\text{m}$ in both formulas, and the moment is ${{Mc:4}}\,\text{kN·m}$ over the cradles and ${{Mms:4}}\,\text{kN·m}$ in the middle. The larger is what the wall has to stand, ${{Mx:4}}\,\text{kN·m}$.

      At the best place it would have been ${{Mbest:3}}\,\text{kN·m}$, and with the cradles at the very ends ${{Mends:4}}\,\text{kN·m}$. A real stage isn't uniform, since the engines are all at one end, so its two cradles wouldn't sit symmetrically. The road adds bumps, too.
```

```problem
id: boom-out
level: 3
params:
  M: {range: [900, 2400], step: 100}
  mi: {range: [2, 6], step: 0.5}
  mb: {range: [3, 8], step: 0.5}
  L: {range: [3, 6], step: 0.5}
  Mq: {range: [20, 45], step: 5}
  Ft: {choice: [100, 200]}
derived:
  mL: mi * L + mb * L / 2
  a: Mq / (2 * mL)
  F: M * a
  q: F / Ft
  n: floor(q)
  ft: q - n
  nb: floor(M * Mq / (2 * mi * L) / Ft)
  nt: floor(M * Mq / (2 * (mi + mb) * L) / Ft)
require: [q > 1, q < 6, ft > 0.12, ft < 0.88, nb > n, nt < n]
prompt: |
  A ${{M}}\,\text{kg}$ spacecraft has a boom sticking straight out of its side, ${{L}}\,\text{m}$ long. The boom itself has a mass of ${{mb}}\,\text{kg}$, spread evenly along it, and there's a ${{mi}}\,\text{kg}$ instrument at the end. A latch at the root keeps the boom from folding, and it's rated for a bending moment of ${{Mq}}\,\text{N·m}$.

  The spacecraft has six thrusters of ${{Ft}}\,\text{N}$ each, all pushing the same way, at right angles to the boom. It needs to change its orbit with the boom out. They come on all at once, and a springy boom that's pushed suddenly swings to twice the moment that a steady push would give, so allow for that.

  How many of the six would you let them fire together?
answer: n
abs: 0.1
hints:
  - Nothing touches the boom except the spacecraft, at the root. So what makes it bend?
  - Everything on the boom has to be accelerated along with the spacecraft. [Newton's second law](lesson:newtons-laws) says how much force each piece needs, and that force comes through the root.
solution: |
  Start with what bends the boom. When the spacecraft accelerates, the instrument and every part of the boom have to be dragged along, and the force for that comes from the root. A mass $m$ needs a force $ma$. So it's a cantilever, with a load $ma$ at the tip and the boom's own $m_{\text{boom}}a$ spread along it, which acts at half the length:

  $$M_{\text{root}} = m a L + m_{\text{boom}}\,a\,\frac{L}{2} = \left({{mi}} \times {{L}} + \frac{ {{mb}} \times {{L}} }{2}\right) a = {{mL:5}}\,a$$

  with $a$ in $\text{m/s}^2$ and the moment in N·m. The sudden start doubles it, and the latch takes ${{Mq}}\,\text{N·m}$, so

  $$a = \frac{ {{Mq}} }{2 \times {{mL:5}} } \approx {{a:3}}\,\text{m/s}^2$$

  The whole spacecraft may be pushed with $F = {{M}} \times {{a:3}} \approx {{F:3}}\,\text{N}$ at most, which is ${{q:3}}$ thrusters' worth. You can't fire a fraction of one, and rounding up breaks the latch, so the answer is ${{n}}$.
```

## Where $\sigma = My/I$ comes from

So far the moment is just something the cut face supplies. But the face is only material, and all material can do is push or pull on what's next to it, so the moment has to be made out of stresses somehow.

Bend a rubber eraser and you can see how. The outside of the bend stretches and the inside gets squeezed, and somewhere between the two there has to be a layer that does neither. Stretched material pulls and squeezed material pushes, and a pull on one side of the beam with a push on the other is a couple.

To turn that picture into numbers we need one assumption, and it's that *plane sections stay plane*. Imagine a slice through the beam that was flat and square to the beam's axis before any load went on. The assumption is that it's still flat after the beam has curved. It has only tilted. For slender beams this is accurate, and everything in this section rests on it.

Now let the beam bend into an arc of radius $R$. It's handier to talk about the curvature, $\kappa = 1/R$, which is large when the bend is tight. We'll measure a height $y$ across the beam, starting from the layer that doesn't change length, which is called the [[neutral-axis]] (we don't know yet where in the section it is), with $y$ positive toward the outside of the bend.

Take a short slice of the bent beam between two plane sections, and sketch it as we go. The two sections aren't parallel anymore. Extend them and they meet at the center of curvature, at some small angle $\theta$ to each other. The neutral axis crosses the slice along an arc of radius $R$, so its length is $R\theta$. And since the neutral axis is the layer that didn't change length, $R\theta$ is also how long every fiber of this slice was before the beam was bent.

:::think
A fiber at height $y$ above the neutral axis started out as long as all the others. Now it lies along its own arc, farther from the center of curvature and spanning the same angle $\theta$. What is its strain?

```formula
lhs: \varepsilon
answer: y / R
vars: [y, R, theta]
symbols: {theta: \theta}
catch:
  - answer: y * theta
    say: That's how much longer the fiber has gotten. A strain is a fraction of the length it started with.
  - answer: y / (R + y)
    say: Close. Which length goes underneath, the one it has now or the one it started with?
  - answer: (R + y) / R
    say: That's the new length over the old one. The strain is the change in length over the old one.
```

---

Its arc has radius $R + y$, so its length now is $(R + y)\theta$, and it started with $R\theta$. Strain is the change in length divided by the length it started with, so

$$\varepsilon = \frac{(R+y)\theta - R\theta}{R\theta} = \frac{y}{R} = \kappa\,y$$

The angle cancels, and it had better, because we picked the slice arbitrarily and the answer can't depend on how thick we happened to make it.
:::

::figure[A slice of a bent beam. Fibers farther from the center of curvature lie on longer arcs, so the stretch, and the stress with it, grows in a straight line with height above the neutral axis.]{src="figures/beams-bending-slice.svg" alt="Left: a short slice of a bent beam, bounded by two plane sections that meet at the center of curvature. The neutral axis has radius R; a fiber a height y above it has radius R plus y and is stretched by the fraction y over R. Right: the resulting stress across the depth, zero at the neutral axis and growing linearly, tension on the outside of the bend and compression on the inside."}

So the strain grows in proportion to the distance from the neutral axis. On the other side of the axis $y$ is negative and so is the strain, which means those fibers are compressed. To get the stress we use [Hooke's law](lesson:stress-strain), $\sigma = E\varepsilon$, where $E$ is the material's Young's modulus:

$$\sigma = E\,\kappa\,y$$

That's the straight-line distribution on the right of the figure, tension on the outside of the bend and compression on the inside.

## Adding the stress up over the section

We have the stress at every height, $\sigma = E\kappa y$, but there are two things in it we still don't know. We don't know where the neutral axis is, so we don't know where to measure $y$ from, and we don't know how big $\kappa$ is for a given moment. There are also two balance conditions we haven't used yet, and each one settles one of them.

The first is that nothing is pulling the beam along its length. The stresses on the cut face are tension on one side and compression on the other, and added up over the whole cross-section they have to come to no net force. A small patch of area $dA$ carries a force $\sigma\,dA$, so

$$\int \sigma\,dA = E\kappa\int y\,dA = 0$$

$E$ and $\kappa$ aren't zero, so it's $\int y\,dA$ that has to vanish. That integral is zero only when $y$ is measured from the centroid of the section, its center of area. So the neutral axis passes through the centroid, and for a symmetric shape like a rectangle or a tube that's simply the middle.

The second condition is that the stresses have to add up to the bending moment. The force $\sigma\,dA$ on each patch acts at a lever arm $y$ from the neutral axis, so its contribution to the moment is $\sigma\,y\,dA$. Add those up over the section and put in $\sigma = E\kappa y$:

$$M = \int \sigma\,y\,dA = E\kappa\int y^2\,dA = E\kappa\,I$$

where

$$I \equiv \int y^2\,dA$$

Everything about the shape of the cross-section has collected into one number, $I$, which is called the [[second-moment-of-area]]. It's an area weighted by the square of its distance from the neutral axis, so it comes in $\text{m}^4$. Solve for the curvature and we have $\kappa = M/EI$. Then put that back into $\sigma = E\kappa y$. The $E$ cancels, and what's left is the result.

:::key[Bending stress]
$$\sigma = \frac{M\,y}{I} \qquad \sigma_{\max} = \frac{M}{S},\quad S = \frac{I}{y_{\max}}$$

The [[bending-stress]] is zero on the neutral axis and grows linearly to the outer surface, with tension on one side and compression on the other. $S$ is the [[section-modulus]]. The relation $\kappa = M/(EI)$ says that the curvature is the moment divided by the flexural rigidity $EI$.
:::

Let's make sure we believe it. The units work: N·m times m, divided by $\text{m}^4$, is N/m², which is a stress. Double the moment and the stress doubles, as you'd expect. And look at what the formula knows about the shape of the beam. It knows $I$ and nothing else.

The part to take away is where the stress is. It grows with $y$, so the material near the neutral axis is carrying very little, and it's close to wasted, while the outer skin does most of the work. If you want a structure that's stiff and light, put its material as far from the axis as you can.

## Shapes: why tubes are used

We now have everything we need for the ruler. Its cross-section is a rectangle, so take a rectangle of width $b$ and depth $h$, bending about its center line, and work out $I = \int y^2\,dA$. Slice the rectangle into thin horizontal strips. A strip of height $dy$ runs the full width, so its area is $dA = b\,dy$, and $y$ goes from $-h/2$ at the bottom to $h/2$ at the top:

$$I = \int_{-h/2}^{h/2} y^2\,b\,dy = b\left[\frac{y^3}{3}\right]_{-h/2}^{h/2} = \frac{2b}{3}\left(\frac{h}{2}\right)^3$$

and $(h/2)^3 = h^3/8$, so

$$I_{\text{rect}} = \frac{b\,h^3}{12}$$

The width comes in once and the depth comes in cubed. Why cubed? One power is there because a deeper section simply has more area. The other two are there because that area sits farther out, and distance from the axis counts twice. It counts once in the strain, which grows with $y$, and once more in the moment that the stress produces, which is the stress times $y$.

Now the ruler. Say it's 25 mm wide and 1.5 mm thick. Lying flat, $b = 25$ and $h = 1.5$. On edge they swap, with $b = 1.5$ and $h = 25$. The 12 cancels in the ratio:

$$\frac{I_{\text{edge}}}{I_{\text{flat}}} = \frac{1.5 \times 25^3}{25 \times 1.5^3} = \left(\frac{25}{1.5}\right)^2 \approx 280$$

A ratio of about 280 means the ruler is nearly three hundred times stiffer on its edge, with not a gram of plastic added. It's less stressed that way around as well. The peak stress is at $y = h/2$, so $\sigma_{\max} = M(h/2)/(bh^3/12) = 6M/(bh^2)$, and under the same moment that comes out about 17 times lower on edge than flat.

If putting the material far from the axis is what counts, the natural thing is to take it all out of the middle and move it to the outside, and what you get is a tube. Take a thin-walled one, of radius $r$ and wall thickness $t$ much smaller than $r$, so that all of the material is at distance $r$ from the center. We want $\int y^2\,dA$ again, where $y$ is still the height above the neutral axis, which runs through the center. Go around the ring by an angle $\theta$. The point at angle $\theta$ is at height $y = r\sin\theta$, and a little piece of wall spanning $d\theta$ has length $r\,d\theta$ and thickness $t$, so its area is $dA = t\,r\,d\theta$.

:::think
Add up $y^2\,dA$ all the way around the ring.

```formula
lhs: I_{\text{tube}}
answer: pi * r^3 * t
vars: [r, t]
catch:
  - answer: 2 * pi * r^3 * t
    say: That puts all of the metal at the full height r above the axis. Some of it is right on the axis.
  - answer: pi * r^2 * t
    say: Check the units. This should come out as a length to the fourth power.
  - answer: pi * r^3 * t / 2
    say: That's half of the ring. Go all the way around.
```

---

$$I_{\text{tube}} = \int_0^{2\pi} (r\sin\theta)^2\,t\,r\,d\theta = \pi\,r^3\,t$$

The $r^3 t$ comes straight out of the integral, and what's left is $\int_0^{2\pi}\sin^2\theta\,d\theta$, which is $\pi$, because $\sin^2$ averages to a half over a full turn.
:::

How much have we gained? Compare the tube with a solid rod made from the same amount of metal. Same mass means the same cross-sectional area. The tube's area is its circumference times its wall, $2\pi r t$, so the rod's radius $R_{\text{rod}}$ has to satisfy $\pi R_{\text{rod}}^2 = 2\pi r t$, which gives $R_{\text{rod}} = \sqrt{2rt}$. The same integral taken over a solid disk gives $\pi R_{\text{rod}}^4/4$ (I'll ask you to take that one on trust). Put the radius in, and $R_{\text{rod}}^4 = (2rt)^2$, so

$$I_{\text{rod}} = \frac{\pi\,(2rt)^2}{4} = \pi\,r^2 t^2$$

Now divide one by the other:

$$\frac{I_{\text{tube}}}{I_{\text{rod}}} = \frac{\pi r^3 t}{\pi r^2 t^2} = \frac{r}{t}$$

The tube beats the rod by the ratio of its radius to its wall thickness, so the thinner and wider you dare to make it, the better it does. For a Falcon 9 tank, $r/t \approx 1{,}830/4.7 \approx 390$, both in millimeters. The tank is nearly four hundred times stiffer in bending than the same metal would be as a solid rod, and that's one reason a liquid-propellant vehicle is almost entirely thin tube.

:::rule[Tubes and the line load]
The outermost fiber of a thin tube is at $y = r$, so under a bending moment $M$ its peak stress is $M r/(\pi r^3 t) = M/(\pi r^2 t)$. Multiply that by the wall thickness and you get a force per unit length of circumference, the line load $N = M/(\pi r^2)$, in N/m. Shell designers work with this quantity, and it comes back in [vehicle loads](lesson:vehicle-loads).
:::

```problem
id: rect-stress
level: 2
params:
  M: {range: [2, 12], step: 1}
  b: {range: [30, 60], step: 5}
  h: {range: [80, 140], step: 10}
derived:
  I: b * h^3 / 12
  sigma: M * 1e6 * (h / 2) / I
prompt: |
  A rectangular aluminum bar, ${{b}}\,\text{mm}$ wide and ${{h}}\,\text{mm}$ deep, carries a bending moment of ${{M}}\,\text{kN·m}$ about its horizontal center line. What is the peak bending stress?
answer: sigma
unit: MPa
hints:
  - Find $I = bh^3/12$ in $\text{mm}^4$. Convert the moment to N·mm before you use it ($1\,\text{kN·m} = 10^6\,\text{N·mm}$).
  - The stress is largest at the outer surface, $y = h/2$.
solution: |
  We need the second moment of area first. Working in millimeters,

  $$I = \frac{b h^3}{12} = \frac{ {{b}} \times {{h}}^3 }{12} \approx {{I:5}}\,\text{mm}^4$$

  The stress is largest at the surface, half the depth from the center line. With the moment in N·mm, which is ${{M}}\times10^6$, the answer comes out in N/mm², and that's the same thing as MPa:

  $$\sigma_{\max} = \frac{M\,(h/2)}{I} = \frac{ {{M}}\times10^6 \times {{h}}/2 }{ {{I:5}} } \approx {{sigma:4}}\,\text{MPa}$$
```

```problem
id: tube-moment-of-area
type: expression
level: 1
vars: {r: [10, 500], t: [1, 8]}
prompt: |
  Write the second moment of area $I$ of a thin-walled circular tube of mean radius $r$ and wall thickness $t$ (with $t \ll r$), about a diameter.
lhs: I
answer: pi * r^3 * t
catch:
  - {answer: 2 * pi * r^3 * t, say: "That puts all of the metal at the full height r above the axis. Some of it is right on the axis."}
answerTex: \pi\,r^3\,t
solution: |
  All of the material is at a distance of about $r$ from the center. Go around the ring adding up $y^2\,dA$, with $y = r\sin\theta$ for the height and $dA = t\,r\,d\theta$ for a small piece of wall:

  $$I = \int_0^{2\pi} r^2\sin^2\theta\;t\,r\,d\theta = \pi r^3 t$$

  The integral of $\sin^2\theta$ over a full turn is $\pi$, and that's where the $\pi$ comes from.
```

```problem
id: tube-stress
level: 2
params:
  M: {range: [1, 10], step: 1}
  r: {range: [60, 120], step: 10}
  t: {range: [2.5, 5], step: 0.5}
derived:
  sigma: M * 1e6 / (pi * r^2 * t)
prompt: |
  A thin-walled tube of mean radius ${{r}}\,\text{mm}$ and wall thickness ${{t}}\,\text{mm}$ carries a bending moment of ${{M}}\,\text{kN·m}$. What is the peak bending stress?
answer: sigma
unit: MPa
hints:
  - For a thin tube $I = \pi r^3 t$, and the outermost fiber is at $y = r$, as near as the thin-wall approximation can tell.
solution: |
  The peak stress is $My/I$ at the outermost fiber, $y = r$. Put in $I = \pi r^3 t$ and one power of $r$ cancels. With the moment in N·mm and the lengths in mm, the result is in MPa:

  $$\sigma_{\max} = \frac{M\,r}{I} = \frac{M\,r}{\pi r^3 t} = \frac{M}{\pi r^2 t} = \frac{ {{M}}\times 10^6 }{ \pi \times {{r}}^2 \times {{t}} } = {{sigma:4}}\,\text{MPa}$$

  For comparison, a typical aluminum alloy yields at a few hundred MPa.
```

```problem
id: swing-arm-wall
level: 1
params:
  P: {range: [3, 12], step: 1}
  w: {range: [0.6, 1.6], step: 0.2}
  L: {range: [4, 9], step: 1}
  r: {range: [150, 250], step: 10}
derived:
  M1: P * L
  M2: w * L^2 / 2
  M: M1 + M2
  t: M * 1e6 / (pi * r^2 * 150)
require: [t > 2, t < 9]
prompt: |
  This one is half done, and you finish it.

  An arm on a launch tower reaches across to the rocket and carries a propellant line. We'll model it as one thin-walled steel tube, gripped by the tower and ${{L}}\,\text{m}$ long, with a mean radius of ${{r}}\,\text{mm}$. The connector at its tip weighs ${{P}}\,\text{kN}$. The line, what's in it and the arm itself come to ${{w}}\,\text{kN}$ on every meter. The bending stress mustn't pass $150\,\text{MPa}$. How thick does the wall have to be?

  **First,** the connector is a load at the tip, so its moment at the tower is

  $$PL = {{P}} \times {{L}} = {{M1}}\,\text{kN·m}$$

  **Second,** the spread load adds up to $wL$ and acts at the middle of the arm:

  $$\frac{wL^2}{2} = \frac{ {{w}} \times {{L}}^2 }{2} = {{M2}}\,\text{kN·m}$$

  **Third,** find the moment the arm has to stand, and the wall that keeps the stress within the limit.
answer: t
unit: mm
hints:
  - Both loads push down, so their moments at the tower add.
  - The outermost fiber of a thin tube carries $\sigma = M/(\pi r^2 t)$.
solution: |
  Both loads bend the arm the same way, and the moments add: ${{M1}} + {{M2}} = {{M}}\,\text{kN·m}$ at the tower, which is where it's largest.

  The peak stress in a thin tube is $Mr/I = M/(\pi r^2 t)$. Here the stress is given and the wall is wanted, so turn that around. In newtons and millimeters,

  $$t = \frac{M}{\pi r^2 \sigma} = \frac{ {{M}} \times 10^6 }{\pi \times {{r}}^2 \times 150} \approx {{t:3}}\,\text{mm}$$

  Real arms are usually trusses, because once you may choose the radius as well, you want it as large as you can get.
```

```problem
id: gauges-on-the-arm
level: 3
cases:
  - {k: 1, verdict: "So the crew have it right."}
  - {k: 0.75, verdict: "So it's about a third heavier than the crew think, and I wouldn't let anyone move it until we know why."}
params:
  P: {choice: [6, 8, 10, 12, 14, 16]}
  r: {range: [130, 180], step: 10}
  t: {range: [5, 8], step: 1}
  x1: {choice: [0.5, 1]}
  dx: {choice: [1.5, 2]}
  La: {range: [8, 10], step: 1}
  back: {range: [1, 3.5], step: 0.5}
derived:
  x2: x1 + dx
  a: La - back
  S: pi * r^2 * t
  e1: round(P * 1000 * (a - x1) * 1000 / (S * 200000) * 1e6)
  e2: round(P * 1000 * (a - x2) * 1000 / (S * 200000) * 1e6)
  says: P * k
  s1: e1 * 0.2
  s2: e2 * 0.2
  M1: s1 * S / 1e6
  M2: s2 * S / 1e6
  dM: M1 - M2
  Pm: dM / dx
  am: x1 + M1 / Pm
require: [e1 < 1000, e2 > 80]
prompt: |
  A crane arm sticks out level from a wall, ${{La}}\,\text{m}$ long. It's a steel tube ($E = 200\,\text{GPa}$) of mean radius ${{r}}\,\text{mm}$ with a ${{t}}\,\text{mm}$ wall. A trolley that runs along the arm is parked somewhere on the outer half with something hanging from it. Nobody has written down where. The crew say trolley and load together weigh ${{says}}\,\text{kN}$.

  Two strain gauges are glued to the top of the arm, along its length, and both were set to zero before the trolley and its load went on:

  | Distance from the wall (m) | Reading |
  |:--:|:--:|
  | {{x1}} | ${{e1}} \times 10^{-6}$ |
  | {{x2}} | ${{e2}} \times 10^{-6}$ |

  What do they really weigh?
answer: Pm
unit: kN
tolerance: 0.04
hints:
  - Work back from each strain to the stress, and from the stress to the bending moment at that place.
  - One moment is the weight times a distance you don't know. How does the moment change from one gauge to the other?
solution: |
  We don't know how far out the trolley is, so one gauge can't settle it. A small load far out and a big one close in give the same moment. But we have two gauges, and between them the moment falls by the shear force for every meter, and the shear force there is the weight we want.

  Each strain gives a stress, $\sigma = E\varepsilon$, with $E = 200{,}000\,\text{MPa}$: ${{s1:4}}\,\text{MPa}$ at the first gauge and ${{s2:4}}\,\text{MPa}$ at the second. Each stress gives a moment, $M = \sigma\,\pi r^2 t$, where

  $$\pi r^2 t = \pi \times {{r}}^2 \times {{t}} \approx {{S:4}}\,\text{mm}^3$$

  That makes ${{M1:4}}\,\text{kN·m}$ and ${{M2:4}}\,\text{kN·m}$, a drop of ${{dM:3}}\,\text{kN·m}$ over ${{dx}}\,\text{m}$. So the weight is

  $$V = \frac{ {{dM:3}} }{ {{dx}} } \approx {{Pm:3}}\,\text{kN}$$

  The crew said ${{says}}\,\text{kN}$. {{verdict}} You can say where the trolley is, too. The moment runs down to zero under the load, ${{M1:4}}/{{Pm:3}}$ meters beyond the first gauge, which puts it about ${{am:2}}\,\text{m}$ from the wall.
```

## Deflection and a rocket in the wind

Stress tells us whether a beam breaks. How far it bends is another question, and for that we go back to the other thing the last derivation gave us, the curvature, $\kappa = M/EI$.

Curvature only says how tightly the beam is bent at each point, though, and what we want is how far the tip has moved. The link between them is that, as long as the slopes are small, the curvature of a curve $y(x)$ is its second derivative, $y''(x)$. (From here on $y$ is the deflection of the beam, measured downward, and no longer the height within the cross-section.) So $EI\,y'' = M$, and if we know the moment along the beam we can integrate twice to get the shape.

Let's do it for the cantilever with a load on its tip, where we found $M = P(L - x)$:

$$EI\,y'' = P\,(L - x)$$

One integration gives the slope, and anything bolted to the tip tilts with it.

:::think
Integrate once, and use the wall to settle the constant. What's the slope at the tip?

```formula
lhs: y'(L)
answer: P * L^2 / (2 * E * I)
vars: [P, L, E, I]
catch:
  - answer: P * L^2 / (E * I)
    say: You have the Lx term. There's a second term in the bracket, and it takes some of that back.
  - answer: P * L^3 / (3 * E * I)
    say: That's how far the tip has moved, from the table. The slope is one integration earlier.
  - answer: P * L^2 / 2
    say: That's EI times the slope.
```

---

$$EI\,y' = P\left(Lx - \frac{x^2}{2}\right)$$

The beam is gripped in the wall and leaves it flat, so $y' = 0$ at $x = 0$ and the constant of integration is zero. At the tip the bracket is $L^2 - L^2/2 = L^2/2$, so

$$y'(L) = \frac{P L^2}{2EI}$$

which for small slopes is the tip's angle, in radians.
:::

Now integrate $y'$ again. This time the constant is zero because the beam hasn't moved at the wall, $y(0) = 0$:

$$EI\,y = P\left(\frac{L x^2}{2} - \frac{x^3}{6}\right) \;\Longrightarrow\; \delta_{\text{tip}} = \frac{P L^3}{3EI}$$

On the left is the shape of the whole beam. For the tip, put $x = L$. The bracket becomes $L^3/2 - L^3/6 = L^3/3$, which gives the result on the right and the first row of the table.

The tip moves in proportion to the load, which is no surprise. It also goes as the cube of the length, so a beam twice as long sags eight times as far under the same load. And it goes inversely with $EI$, the flexural rigidity we met a moment ago, which has two separate parts: the material supplies $E$ and the shape supplies $I$. For a tube $I \propto r^3 t$, so making a tube only a little wider makes it a lot stiffer.

Now let's try it on a rocket.

:::example[A Falcon 9 on the pad in a 20 m/s wind]
Let's model the vehicle, very roughly, as a uniform aluminum–lithium tube with $L = 70\,\text{m}$, $r = 1.83\,\text{m}$, $t = 4.7\,\text{mm}$ and $E = 76\,\text{GPa}$. A wind of $20\,\text{m/s}$ in air of density $1.2\,\text{kg/m}^3$ has a dynamic pressure $q = \tfrac12\rho v^2 = 240\,\text{Pa}$. For a cylinder standing across the flow, take a drag coefficient of about 1.2 on the frontal width of $3.66\,\text{m}$ (the textbook value, though a smooth cylinder this big measures nearer 0.7 in such a wind, so we're erring high). Find the moment at the base, the peak stress and the deflection of the top.

---

Before calculating, what should we expect? The wind pressure is a few hundred pascals, which is tiny next to the strength of a metal, so I'd guess the stress is modest. The deflection is another matter, because for a uniform load it goes as $L^4$ and this is a very long beam.

The rocket is a cantilever, with the pad as its wall and the wind as a uniform load. The load on each meter of height is the dynamic pressure times the drag coefficient times the width that meter presents to the wind:

$$w = q\,C_D\,D = 240 \times 1.2 \times 3.66 \approx 1{,}050\,\text{N/m}$$

With about 1,050 N on every meter, the table's result for a uniform load on a cantilever gives the moment at the base:

$$M = \frac{wL^2}{2} = \frac{1{,}050 \times 70^2}{2} \approx 2.57\times10^6\,\text{N·m} = 2.57\,\text{MN·m}$$

For the stress and the deflection we need the section's second moment of area, $I = \pi r^3 t = \pi \times 1.83^3 \times 0.0047 = 0.0905\,\text{m}^4$. The peak stress is the thin-tube result from the rule above,

$$\sigma = \frac{M}{\pi r^2 t} = \frac{2.57\times10^6}{\pi \times 1.83^2 \times 0.0047} \approx 52\times10^6\,\text{Pa} = 52\,\text{MPa}$$

and 52 MPa is less than a tenth of the alloy's yield strength. The base moment of 2.57 MN·m sounds enormous, but a tube this wide carries it easily. The deflection at the top, from the second row of the table, is

$$\delta = \frac{wL^4}{8EI} = \frac{1{,}050 \times 70^4}{8 \times 76\times10^9 \times 0.0905} \approx 0.46\,\text{m}$$

So both guesses hold up. The rocket is strong enough for this wind with a wide margin, and yet its top sways by 0.46 m, about half a meter.

These numbers are an order-of-magnitude estimate and no better, since the real vehicle isn't a uniform tube. But they do show the character of the problem, which is that stress is rarely what limits a tall rocket in bending. Two other things usually become limiting first. One is stiffness, the vehicle flexing against its own control system, which is the subject of [vibrations](lesson:vibrations-modes). The other is local buckling of the side that's in compression, which is the subject of the [buckling lesson](lesson:buckling).
:::

```problem
id: tip-deflection
level: 2
cases:
  - {mat: "aluminum", E: 70}
  - {mat: "steel", E: 200}
  - {mat: "titanium", E: 114}
params:
  P: {range: [0.5, 5], step: 0.5}
  L: {range: [1, 3], step: 0.5}
  r: {range: [40, 100], step: 10}
  t: {range: [2, 5], step: 0.5}
derived:
  I: pi * r^3 * t
  EI: E * 1000 * I
  dtip: P * 1000 * (L * 1000)^3 / (3 * EI)
  smax: P * 1000 * L * 1000 * r / I
require: smax <= 250
prompt: |
  A thin-walled {{mat}} tube ($E = {{E}}\,\text{GPa}$) of mean radius ${{r}}\,\text{mm}$ and wall ${{t}}\,\text{mm}$ is used as a cantilever ${{L}}\,\text{m}$ long. A load of ${{P}}\,\text{kN}$ acts at the tip. How far does the tip deflect?
answer: dtip
unit: mm
hints:
  - Use $I = \pi r^3 t$ in $\text{mm}^4$ and $E$ in MPa, with the length in mm and the load in N. Then the deflection comes out in mm.
solution: |
  The safest thing with units is to put everything in newtons and millimeters. Start with the shape:

  $$I = \pi r^3 t = \pi \times {{r}}^3 \times {{t}} \approx {{I:5}}\,\text{mm}^4$$

  Then the flexural rigidity. ${{E}}\,\text{GPa}$ is ${{E}}{,}000\,\text{MPa}$, which is N/mm², so

  $$EI = {{E}}{,}000 \times {{I:5}} \approx {{EI:4}}\,\text{N·mm}^2$$

  Now the tip deflection of a cantilever with a tip load, with the load in newtons and the length in millimeters:

  $$\delta = \frac{P L^3}{3EI} = \frac{ {{P}}\times1{,}000 \times ({{L}}\times1{,}000)^3}{3 \times {{EI:4}}} \approx {{dtip:3}}\,\text{mm}$$
```

```problem
id: wind-base-stress
level: 3
params:
  w: {range: [0.5, 2], step: 0.25}
  L: {range: [30, 70], step: 5}
  r: {range: [1.5, 2.5], step: 0.1}
  t: {range: [4, 8], step: 0.5}
derived:
  M: w * 1000 * L^2 / 2
  sigma: M / (pi * r^2 * t / 1000) / 1e6
prompt: |
  A launch vehicle on the pad is modeled as a thin cylindrical tube, ${{L}}\,\text{m}$ tall with mean radius ${{r}}\,\text{m}$ and wall ${{t}}\,\text{mm}$. A steady wind loads it uniformly with ${{w}}\,\text{kN/m}$. What is the peak bending stress at the base?
answer: sigma
unit: MPa
hints:
  - A uniform load $w$ on a cantilever gives $M = wL^2/2$ at the root.
  - For a thin tube, $\sigma_{\max} = M/(\pi r^2 t)$. Work in newtons and meters, and remember to put $t$ in meters too.
solution: |
  The vehicle is a cantilever with a uniform load, so the moment at the base is $wL^2/2$. In newtons and meters,

  $$M = \frac{wL^2}{2} = \frac{ {{w}}\times10^3 \times {{L}}^2 }{2} = {{M}}\,\text{N·m}$$

  For a thin tube the peak stress is $M/(\pi r^2 t)$. The wall goes in as ${{t}}\times10^{-3}\,\text{m}$, which gives pascals, and dividing by $10^6$ turns them into MPa:

  $$\sigma_{\max} = \frac{M}{\pi r^2 t} = \frac{ {{M}} }{ \pi \times {{r}}^2 \times {{t}}\times10^{-3} } \approx {{sigma:4}}\times10^6\,\text{Pa} = {{sigma:4}}\,\text{MPa}$$

  Notice the $r^2$ underneath. Under the same load, doubling the radius would divide this stress by four, for twice the mass.
```

```problem
id: aligned-on-the-ground
level: 2
params:
  m: {range: [2, 5], step: 0.5}
  L: {range: [200, 450], step: 50}
  r: {range: [15, 30], step: 5}
  t: {choice: [1, 1.5, 2]}
derived:
  I: pi * r^3 * t
  P: m * 9.81
  EI: 70000 * I
  th: P * L^2 / (2 * EI)
  as: deg(th) * 3600
  dt: P * L^3 / (3 * EI)
require: [as > 25, as < 400]
prompt: |
  A star tracker is a camera that works out which way a spacecraft is pointing by looking at the stars. This one has a mass of ${{m}}\,\text{kg}$ and is bolted to the end of a bracket that sticks out level from the side of the spacecraft: an aluminum tube ($E = 70\,\text{GPa}$) ${{L}}\,\text{mm}$ long, ${{r}}\,\text{mm}$ in mean radius, with a ${{t}}\,\text{mm}$ wall. The tube itself weighs very little next to the camera.

  In the clean room somebody lines the camera up perfectly with the spacecraft, and then it's launched. Take the camera's weight as acting at the end of the tube. How many arcseconds is it out by in orbit? (There are 3,600 arcseconds in a degree.)
answer: as
unit: arcsec
tolerance: 0.03
hints:
  - What pushes on the end of the bracket in the clean room that doesn't push on it in orbit?
  - It's which way the camera looks that matters, and not where it is. What did the tip's slope come to?
solution: |
  In the clean room the camera's weight, ${{m}} \times 9.81 = {{P:4}}\,\text{N}$, was bending the bracket while it was being lined up. In orbit camera and spacecraft fall together, the weight isn't there to bend anything, and the bracket springs straight. So the camera turns by however much the tip was tilted.

  The tip slope of a cantilever with a load on its end is $PL^2/2EI$. With $I = \pi r^3 t \approx {{I:4}}\,\text{mm}^4$, in newtons and millimeters,

  $$\theta = \frac{P L^2}{2EI} = \frac{ {{P:4}} \times {{L}}^2 }{2 \times 70{,}000 \times {{I:4}} } \approx {{th:3}}\,\text{rad} \approx {{as:3}}\,\text{arcseconds}$$

  The tip had only sagged by ${{dt:2}}\,\text{mm}$, which nobody would notice. But a good star tracker is accurate to a few arcseconds, so this would spoil it. People either hold up the weight while they do the alignment, or work out this angle and put it in on purpose.
```

```problem
id: stock-tube
level: 3
cases:
  - {q: 0, rA: 30, tA: 4, b: 8, h: 60, rC: 55, tC: 3, P0: 0.8, L0: 850, dl: 10, why: "A lighter one was strong enough here, but it would have bent too far."}
  - {q: 0, rA: 35, tA: 4, b: 15, h: 50, rC: 55, tC: 3, P0: 1.2, L0: 850, dl: 14, why: "A lighter one was strong enough here, but it would have bent too far."}
  - {q: 0, rA: 25, tA: 3, b: 12, h: 70, rC: 50, tC: 3, P0: 1.2, L0: 750, dl: 10, why: "A lighter one was strong enough here, but it would have bent too far."}
  - {q: 0, rA: 30, tA: 3, b: 12, h: 50, rC: 50, tC: 3, P0: 1.5, L0: 800, dl: 8, why: "A lighter one was strong enough here, but it would have bent too far."}
  - {q: 0, rA: 25, tA: 3, b: 15, h: 70, rC: 45, tC: 3, P0: 1, L0: 750, dl: 9, why: "A lighter one was strong enough here, but it would have bent too far."}
  - {q: 1, rA: 30, tA: 4, b: 12, h: 50, rC: 50, tC: 3, P0: 2.8, L0: 500, dl: 21, why: "A lighter one was stiff enough here, but it would have been overstressed."}
  - {q: 1, rA: 25, tA: 2, b: 12, h: 70, rC: 50, tC: 3, P0: 2.4, L0: 450, dl: 21, why: "A lighter one was stiff enough here, but it would have been overstressed."}
  - {q: 1, rA: 25, tA: 2, b: 10, h: 70, rC: 40, tC: 3, P0: 2.4, L0: 450, dl: 17, why: "A lighter one was stiff enough here, but it would have been overstressed."}
  - {q: 1, rA: 30, tA: 2, b: 12, h: 50, rC: 50, tC: 3, P0: 3.2, L0: 500, dl: 25, why: "A lighter one was stiff enough here, but it would have been overstressed."}
  - {q: 1, rA: 35, tA: 3, b: 10, h: 50, rC: 45, tC: 2, P0: 2.4, L0: 450, dl: 16, why: "A lighter one was stiff enough here, but it would have been overstressed."}
params:
  f: {choice: [0.9, 1, 1.1]}
  dL: {choice: [-50, 0, 50]}
derived:
  P: round(P0 * f, 1)
  L: L0 + dL
  M: P * L * 1000
  sA: M / (pi * rA^2 * tA)
  sB: 6 * M / (b * h^2)
  sC: M / (pi * rC^2 * tC)
  dA: P * 1000 * L^3 / (3 * 70000 * pi * rA^3 * tA)
  dB: P * 1000 * L^3 / (3 * 70000 * b * h^3 / 12)
  dC: P * 1000 * L^3 / (3 * 70000 * pi * rC^3 * tC)
  mA: 2 * pi * rA * tA * L * 2.7e-6
  mB: b * h * L * 2.7e-6
  mC: 2 * pi * rC * tC * L * 2.7e-6
  onlyS: min(if(sA < 200, mA, 99), if(sB < 200, mB, 99), if(sC < 200, mC, 99))
  onlyD: min(if(dA < dl, mA, 99), if(dB < dl, mB, 99), if(dC < dl, mC, 99))
  eA: if(sA < 200 && dA < dl, mA, 99)
  eB: if(sB < 200 && dB < dl, mB, 99)
  eC: if(sC < 200 && dC < dl, mC, 99)
  best: min(eA, eB, eC)
  I_need: P * 1000 * L^3 / (3 * 70000 * dl)
  S_need: M / 200
  IA: pi * rA^3 * tA
  IB: b * h^3 / 12
  IC: pi * rC^3 * tC
  SA: pi * rA^2 * tA
  SB: b * h^2 / 6
  SC: pi * rC^2 * tC
require:
  - best < 50
  - (q > 0.5 && onlyD < best) || (q < 0.5 && onlyS < best)
  - abs(mA / mB - 1) > 0.05 && abs(mB / mC - 1) > 0.05 && abs(mA / mC - 1) > 0.05
  - abs(sA / 200 - 1) > 0.06 && abs(sB / 200 - 1) > 0.06 && abs(sC / 200 - 1) > 0.06
  - abs(dA / dl - 1) > 0.06 && abs(dB / dl - 1) > 0.06 && abs(dC / dl - 1) > 0.06
prompt: |
  An antenna sits on the end of a beam that sticks out ${{L}}\,\text{mm}$ from the side of an upper stage. During ascent it's pushed sideways with ${{P}}\,\text{kN}$ at limit load. If the end of the beam moves by more than ${{dl}}\,\text{mm}$ the antenna touches the fairing.

  The shop has three pieces of aluminum on the shelf, all of an alloy with $E = 70\,\text{GPa}$ and a density of $2{,}700\,\text{kg/m}^3$, and the stress mustn't pass $200\,\text{MPa}$ at limit load. The tubes are thick enough that their walls won't wrinkle, and the bar would be mounted so that the push acts along its deeper side.

  | | Section |
  |:--:|:--|
  | A | Tube, mean radius {{rA}} mm, wall {{tA}} mm |
  | B | Solid bar, {{b}} mm wide and {{h}} mm deep |
  | C | Tube, mean radius {{rC}} mm, wall {{tC}} mm |

  You want the lightest one that will do the job. What's the mass of the piece you'd cut?
answer: best
unit: kg
hints:
  - There are two ways to fail here. What does each of them ask of the cross-section?
  - Work out the $I$ that the deflection asks for, and the section modulus $S = I/y_{\max}$ that the stress asks for. Then check the three against both.
solution: |
  It's a cantilever with a load on its end, and it can fail us in two ways, so there are two checks. Before trying the three one by one, find out what each check asks for. The deflection $PL^3/3EI$ has to stay under ${{dl}}\,\text{mm}$, so

  $$I > \frac{PL^3}{3E\,\delta} = \frac{ {{P}} \times 1{,}000 \times {{L}}^3 }{3 \times 70{,}000 \times {{dl}} } \approx {{I_need:3}}\,\text{mm}^4$$

  and the stress $M/S$ has to stay under $200\,\text{MPa}$, so

  $$S > \frac{PL}{200} = \frac{ {{P}} \times 1{,}000 \times {{L}} }{200} = {{S_need:4}}\,\text{mm}^3$$

  Now the three. A thin tube has $I = \pi r^3 t$, $S = \pi r^2 t$ and a cross-section of $2\pi r t$. The bar has $I = bh^3/12$, $S = bh^2/6$ and a cross-section of $bh$. The mass is the cross-section times the length times the density.

  | | $I$ ($\text{mm}^4$) | $S$ ($\text{mm}^3$) | Mass (kg) |
  |:--:|:--:|:--:|:--:|
  | A | {{IA:3}} | {{SA:3}} | {{mA:3}} |
  | B | {{IB:3}} | {{SB:3}} | {{mB:3}} |
  | C | {{IC:3}} | {{SC:3}} | {{mC:3}} |

  Strike out whatever misses either number, and the lightest one left is ${{best:3}}\,\text{kg}$. {{why}}
```

```problem
id: fatter-or-thicker
type: self
level: 3
prompts:
  - |
    You have a thin-walled tube and you're allowed to add material in one of two ways, each of which doubles its mass. You can double the wall thickness, or you can double the radius and keep the wall thickness as it is. Which gives the stiffer beam, and by how much? Is there a catch?
  - |
    Two designers each double the mass of a tubular strut. One thickens the wall and the other widens the tube. Compare the bending stiffness they end up with, and say what could limit the second approach.
rubric:
  - $I \propto r^3 t$, so doubling $t$ doubles $I$ but doubling $r$ multiplies it by 8
  - Both options double the mass (mass $\propto r t$), so widening is four times better per kilogram
  - The catch is that a very thin, wide wall will buckle locally before the beam carries its bending load (the buckling lesson)
solution: |
  Check the mass first. It's proportional to the tube's cross-sectional area times its length, $2\pi r t L$, so doubling either $r$ or $t$ doubles it, and the two options cost the same.

  What they buy is different. The stiffness is $EI \propto r^3 t$, so thickening the wall multiplies it by 2, and widening the tube multiplies it by $2^3 = 8$. For the same added mass the wide tube is four times as stiff as the thick one. This is why airframes, bicycle frames and rockets are built from wide, thin tubes.

  The catch is local buckling. The compressed side of a wide, thin wall can wrinkle long before the material yields, and then the tube fails at a load well below what the bending stress would allow. That's the subject of the [buckling lesson](lesson:buckling).
```

:::recap
- Cut a beam and balance the piece you kept: the cut face supplies a shear force $V$ and a bending moment $M$. The slope of the moment diagram is the shear.
- Plane sections stay plane, so strain is proportional to the distance from the neutral axis, which passes through the centroid, and $\sigma = My/I$ with $I = \int y^2\,dA$.
- Curvature is $M/EI$. A cantilever with a tip load deflects $PL^3/(3EI)$, which grows with the cube of the length.
- For a rectangle $I = bh^3/12$, and for a thin tube $I = \pi r^3 t$. A tube is $r/t$ times stiffer than a rod of the same mass, so material should sit far from the axis.
- A rocket in the wind is a cantilever. Its bending stress is modest, and stiffness and local buckling are what limit it.
:::
