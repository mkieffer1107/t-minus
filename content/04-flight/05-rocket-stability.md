---
id: rocket-stability
title: "Aerodynamic Stability: CP versus CG"
summary: Why arrows have feathers and model rockets have fins, and why a big launch vehicle can do without them and let a flight computer steer instead.
minutes: 100
prereqs:
  - aero-forces
  - rotational-dynamics
  - max-q
  - second-order-odes
exercises:
  - rotational-dynamics
  - max-q
  - newtons-laws
  - second-order-odes
objectives:
  - Find the center of pressure from the parts of a vehicle, and compare it with a center of gravity that moves
  - Compute the static margin in calibers, and size fins or ballast to get the margin you want
  - Predict how a crosswind turns a stable rocket, and say why too large a margin does harm
  - Work out how hard an unstable launcher has to be steered and how fast it would diverge, and explain why it flies without fins
practice:
  - burnout-margin
  - size-the-fins
  - forward-tank
  - ballast-window
  - gimbal-record
  - blind-computer
  - fins-self
terms:
  - center-of-pressure
  - center-of-gravity
  - static-margin
  - weathercocking
  - caliber
  - passive-stability
notes: "Restoring or diverging aero moment = N (x_cp − x_cg) with x measured aft from the nose. CP as the C_Nα-weighted mean of component positions (Barrowman for the model-rocket figure; the figure's model is illustrative). Model rocket rule 1-2 calibers. CG moves as propellant drains (direction depends on tank layout). Falcon-class numbers are order-of-magnitude assumptions, stated as such. Widget cp-cg-stability."
---

Before a model rocket flies for the first time, its builder often does something that looks a bit silly. They tie a string around the rocket at the point where it balances, with the motor installed, and swing it in a circle over their head. If it goes around nose first, like an arrow, it's fit to fly. If it tumbles, they add weight to the nose or fit bigger fins and try again.

A Falcon 9 would fail that test on paper. It has no big fins at the tail, and for much of its climb the air is trying to turn it around. It flies perfectly well all the same, and so do plenty of other large launchers. What the big rocket has and the model doesn't is a flight computer. To see why that's enough, we first have to find out what the string test is testing.

## Restoring or diverging

Take a rocket that's flying with its nose a little off the direction it's moving in, so the air arrives slightly from one side. The angle between the axis and the oncoming air is the angle of attack, $\alpha$. In the [lesson on Max-Q](lesson:max-q) we found that the air then pushes sideways on the vehicle with a force

$$N = C_{N\alpha}\,\alpha\,q\,A$$

where $q$ is the dynamic pressure, $A$ is the reference area (the body's cross-section) and $C_{N\alpha}$ is the normal-force slope, a number of order 2 per radian for a slender body.

Now, where does this force push? Strictly, everywhere. It's pressure, spread over the whole skin. But any spread of forces can be swapped for one force pushing at one place, chosen so that it turns the body just as the real spread does, and that place is called the [[center-of-pressure]] (CP). We do the same thing with weight without thinking about it: gravity pulls on every piece of the rocket, and we replace all of that with one force at the [[center-of-gravity]] (CG).

So we have a sideways force pushing at the CP, and a body that, flying free, rotates about its CG. Which way the force turns the rocket depends on which of the two points is in front.

:::think
A dart has a heavy metal tip and light feathers at the back. Picture it flying nose first, and then getting knocked a little sideways, so the air comes at it at a small angle. Which is nearer the tip, the CG or the CP? Which way does the sideways force turn the dart? Then do it again for a dart built the wrong way around, with its weight in the tail.

---

The tip is heavy, so the CG is near the front. The feathers are what catch the air, so most of the sideways force is back at the tail, and the CP is *behind* the CG.

The air pushes the tail downwind. Since that push is behind the point the dart turns about, the tail swings downwind and the nose swings the other way, back into the oncoming air. The angle of attack shrinks, and the force that was shrinking it fades as it goes. That's a **restoring moment**.

Put the weight in the tail and the CG moves behind the CP. Now the same force pushes ahead of the turning point, so it's the nose that gets shoved downwind. The angle grows, and a bigger angle means a bigger force, which pushes harder still. The dart tumbles. That's a **diverging moment**.
:::

The figure shows the two cases side by side. Notice that the force is the same size in both. All that differs is where it pushes relative to the CG.

::figure[The sideways force N on two rockets at the same angle of attack. On the left the center of pressure is behind the center of gravity, which is what fins at the tail arrange, and the force pushes the tail and swings the nose back into the wind. On the right the center of pressure is ahead, and the same force pushes the nose further out.]{src="figures/rocket-stability-cp-cg.svg" alt="Two rockets flying at the same small angle of attack, with the relative wind arriving from ahead. Left: the center of pressure is behind the center of gravity, so the sideways force pushes the tail and turns the nose back toward the wind; the moment is restoring. Right: the center of pressure is ahead of the center of gravity, so the same force pushes the nose further away from the wind; the moment is diverging."}

Let's put a number on the turning effect. A moment is a force times its lever arm, and the lever arm is the distance from the pivot, here the CG, to the line the force acts along. Our force points across the body, so that distance runs along the axis, and it's simply how far apart the CP and the CG are.

We need a way of saying where things are along the rocket, and the custom is to measure a position $x$ from the tip of the nose, growing toward the tail. Then the lever arm is $x_{cp} - x_{cg}$, and it comes out positive when the CP is the one further back, which is the restoring case. So the moment about the CG that turns the nose back into the airflow is

$$M = N\,(x_{cp} - x_{cg}) = C_{N\alpha}\,q\,A\,(x_{cp} - x_{cg})\,\alpha$$

Say it back in words. The moment is proportional to the angle, so the further the nose strays the harder it's pulled back, like a spring. How stiff the spring is depends on the dynamic pressure, the size and shape of the vehicle, and the distance between the CP and the CG. And look at what happens when $q = 0$. The moment is zero. A rocket that isn't moving through the air gets no aerodynamic moment of any kind, helpful or not, and we'll need that fact twice before the lesson is over.

One more piece of custom. Rockets are long and thin, and people who work on them quote distances along the body in units of the body's diameter $d$. One diameter is called a [[caliber]]. The distance from the CG back to the CP, counted in calibers, is the number everybody asks for first, and it's called the [[static-margin]].

:::key[Static margin]
$$\text{SM} = \frac{x_{cp} - x_{cg}}{d}$$

A positive margin means the air pushes the nose back into line, and the rocket is *statically stable*. A negative margin means the air pushes it further out, and the rocket is unstable. It's a length divided by a length, so it's a pure number.
:::

```problem
id: static-margin
level: 1
quick: true
params:
  d: {choice: [3.8, 5.0, 6.6, 10.2]}
  xcp: {range: [45, 70], step: 1}
  sm: {range: [0.5, 3], step: 0.1}
derived:
  xcg: xcp - sm * d
  margin: (xcp - xcg) / d
prompts:
  - |
    A model rocket of body diameter ${{d}}\,\text{cm}$ has its center of pressure ${{xcp}}\,\text{cm}$ from the nose tip and its center of gravity ${{xcg}}\,\text{cm}$ from the nose tip. What is its static margin in calibers?
  - |
    Find the static margin, in calibers, of a ${{d}}\,\text{cm}$-diameter rocket with $x_{cp} = {{xcp}}\,\text{cm}$ and $x_{cg} = {{xcg}}\,\text{cm}$, both measured from the nose.
answer: margin
unit: calibers
hint: The static margin is the distance from the CG back to the CP, divided by the body diameter.
solution: |
  Subtract the CG's position from the CP's to get the distance between them, and divide by the diameter to turn it into calibers:

  $$\text{SM} = \frac{x_{cp} - x_{cg}}{d} = \frac{ {{xcp}} - {{xcg}} }{ {{d}} } = {{margin}}\text{ calibers}$$

  It's positive. The CP is behind the CG, so the moment is restoring.
```

```problem
id: restoring-moment
type: expression
level: 1
vars: {Cna: [1, 12], q: [1000, 40000], A: [0.01, 12], alpha: [0.01, 0.1], xcp: [1, 60], xcg: [1, 60]}
prompt: |
  Write the restoring moment about the CG in terms of the normal-force slope $C_{N\alpha}$, the dynamic pressure $q$, the reference area $A$, the angle of attack $\alpha$ (in radians), and the positions $x_{cp}$ and $x_{cg}$, both measured from the nose.
lhs: M
symbols: {Cna: 'C_{N\alpha}', alpha: \alpha, xcp: 'x_{cp}', xcg: 'x_{cg}'}
catch:
  - {answer: Cna * q * A * alpha * (xcg - xcp), say: "Check the sign. A restoring moment should come out positive when the CP is the one farther back."}
  - {answer: Cna * q * A * alpha * xcp, say: "That's the moment about the nose tip. The vehicle turns about its CG."}
answer: Cna * q * A * alpha * (xcp - xcg)
answerTex: C_{N\alpha}\,q\,A\,\alpha\,(x_{cp} - x_{cg})
hint: The force is $N = C_{N\alpha}\,\alpha\,q\,A$ and it pushes at the CP. Multiply it by the lever arm to the CG.
solution: |
  The sideways force is $N = C_{N\alpha}\,\alpha\,q\,A$, and its lever arm about the CG is the distance between the two points, $x_{cp} - x_{cg}$. Force times lever arm:

  $$M = N\,(x_{cp} - x_{cg}) = C_{N\alpha}\,q\,A\,\alpha\,(x_{cp} - x_{cg})$$

  It's positive, which means restoring, when the CP is behind the CG.
```

## Where the center of pressure is

The CG is easy to find: you balance the rocket on a finger. The CP is harder. You can't read it off a drawing, so it has to be computed or measured.

To compute it, split the vehicle into parts: a nose, a body, fins. Each part $i$ feels its own piece of the sideways force, $N_i = C_{N\alpha,i}\,\alpha\,q\,A$, pushing at its own position $x_i$. We want one force at one place that can stand in for all of them. To do that it has to push as hard as they do in total, so its size is $\sum N_i$. And it has to turn the vehicle as hard as they do, about any point we care to pick.

:::think
Try it with two parts only, a nose and a set of fins. To save ink, call the nose's slope $C_n$ and its position $x_n$, and the fins' $C_f$ and $x_f$. Take the turning effects about the nose tip, where $x = 0$ and every lever arm is just $x$. Where does the one force have to push?

```formula
lhs: x_{cp}
answer: (Cn * xn + Cf * xf) / (Cn + Cf)
vars: [Cn, xn, Cf, xf]
symbols: {Cn: C_n, xn: x_n, Cf: C_f, xf: x_f}
catch:
  - answer: (xn + xf) / 2
    say: That's halfway between them. Would that still be right if the fins pushed ten times as hard as the nose?
  - answer: Cn * xn + Cf * xf
    say: That's the turning effect of the two together. The one force has a size too, and you haven't divided by it.
```

---

The one force has the size $N_n + N_f$ and pushes at $x_{cp}$, and its turning effect about the tip has to match theirs. With any number of parts that's

$$x_{cp}\sum_i N_i = \sum_i N_i\,x_i$$

Divide by $\sum N_i$ to get $x_{cp}$ alone, and write each $N_i$ out. Every one of them carries the same factor $\alpha\,q\,A$, so it comes out of both sums and cancels between top and bottom:

$$x_{cp} = \frac{\sum_i C_{N\alpha,i}\,x_i}{\sum_i C_{N\alpha,i}} \qquad\text{and for two parts}\qquad x_{cp} = \frac{C_n x_n + C_f x_f}{C_n + C_f}$$

It's an average of the positions, each weighted by its part's normal-force slope. A center of mass is computed the same way, with masses for weights, and for the same reason.
:::

The cancellation of $\alpha\,q\,A$ is worth a second look, because it says the CP doesn't depend on how fast the rocket is going or how big the angle is, only on its shape. That's only roughly true, and I'll come back to it, but it's why a hobbyist can work the CP out at a desk.

Then all we need is each part's $C_{N\alpha}$ and where it pushes. For hobby rockets the standard recipe is due to James Barrowman, and it treats the vehicle as a nose cone, a body tube and a set of fins.

The nose cone has $C_{N\alpha} = 2$ per radian (referred to the body cross-section), whatever its shape. Its own CP is about 0.47 of its length back from the tip if it's an ogive, and 0.67 if it's a plain cone. That 2 comes from slender-body theory, which this book doesn't develop. What the theory says is that the sideways force on any slice of the body depends on how fast the cross-sectional area is growing along the axis at that slice. A nose always grows from a point to the full body area, so the total always comes to the same thing, whether it gets there quickly or slowly.

The same idea tells you what a plain body tube does. Its area isn't changing, so in this simple method it contributes nothing.

The fins are the interesting part. Their $C_{N\alpha}$ grows quickly with their span, and they sit a long way back. So even a small set of fins has a big say in the weighted average, and drags it toward the tail. That's what fins are for: they move the CP aft.

You can see it in the figure. Drag the center of gravity forward and back along the body, then shrink the fins and watch the center of pressure creep forward until it crosses the CG and the moment changes sign.

::widget{name="cp-cg-stability"}

:::example[A small rocket on the bench]
A rocket has a diameter of 5.0 cm. Its nose has $C_{N\alpha} = 2$ at $x = 7\,\text{cm}$ from the tip, and its fins have $C_{N\alpha} = 9$ at $x = 62\,\text{cm}$. Balancing the loaded rocket on a finger puts the CG at 43 cm. Is it stable?

---

Before calculating, guess where the CP will be. The fins have 9 of the 11 units of normal-force slope, so it should be most of the way from the nose's 7 cm to the fins' 62 cm. Now the weighted average:

$$x_{cp} = \frac{2 \times 7 + 9 \times 62}{2 + 9} = \frac{14 + 558}{11} = 52\,\text{cm}$$

That's 10 cm ahead of where the fins push and 45 cm behind where the nose does, so the nose has pulled it forward only a little.

The CG is at 43 cm, which is ahead of 52, so we already know the rocket is stable. The margin tells us by how much. Take the distance between the two and divide by the diameter:

$$\text{SM} = \frac{52 - 43}{5.0} = 1.8\ \text{calibers}$$

We'll see a little later that hobbyists like to have between 1 and 2, so this one is comfortable.
:::

```problem
id: cp-weighted
level: 2
params:
  Cf: {range: [4, 12], step: 1}
  xn: {range: [5, 10], step: 1}
  xf: {range: [55, 70], step: 1}
derived:
  xcp: (2 * xn + Cf * xf) / (2 + Cf)
prompt: |
  A rocket has a nose cone with $C_{N\alpha} = 2$ per radian whose center of pressure is ${{xn}}\,\text{cm}$ from the tip, and a set of fins with $C_{N\alpha} = {{Cf}}$ per radian at ${{xf}}\,\text{cm}$. The body tube contributes nothing. Where is the vehicle's center of pressure, measured from the nose tip?
answer: xcp
unit: cm
hint: Take the average of the two positions, weighted by their normal-force slopes.
solution: |
  The CP is the average of the two positions, each weighted by its part's $C_{N\alpha}$. The body tube has no weight in it at all.

  $$x_{cp} = \frac{\sum C_{N\alpha,i}\,x_i}{\sum C_{N\alpha,i}} = \frac{2 \times {{xn}} + {{Cf}} \times {{xf}}}{2 + {{Cf}}} = {{xcp}}\,\text{cm}$$

  The fins carry most of the normal force, so the CP ends up nearer to them than to the nose.
```

## A center of gravity that moves

The other half of the comparison is the CG, and it won't stay put. It shifts all through the burn as propellant leaves, and which way depends on where the propellant was.

In a model rocket the solid motor is at the tail. Burning it takes mass off the back, so the CG moves *forward* and the margin grows during the burn, which is the safe direction. A launcher whose first-stage tanks sit underneath a heavy upper stage does the same thing as the lower tanks drain. But a vehicle with a heavy payload at the tail, or a tank back there that stays full, can go the other way. So a designer can't check the margin once and be done. They check it at liftoff, at burnout, and at several points in between.

And now I have to take back a little of what I said about the CP depending only on shape. On a real vehicle it moves with the Mach number and with the angle of attack. That's why real programs put models in wind tunnels and run computational fluid dynamics (CFD), and don't stop at a weighted average. The weighted average is the right idea. The tunnel gives you better numbers to put into it.

```problem
id: ballast
level: 2
params:
  M: {range: [300, 600], step: 50}
  sm0: {range: [0.2, 1.0], step: 0.1}
derived:
  d: 5
  xcp: 52
  xcg: xcp - sm0 * d
  xt: xcp - 1.5 * d
  mb: M * (xcg - xt) / (xt - 5)
prompt: |
  A model rocket of mass ${{M}}\,\text{g}$ has a diameter of $5\,\text{cm}$, a center of pressure $52\,\text{cm}$ from the nose and a center of gravity ${{xcg}}\,\text{cm}$ from the nose, so its static margin is only ${{sm0}}$ caliber. You want 1.5 calibers. How much ballast do you have to add, if it goes in the nose at $5\,\text{cm}$ from the tip? Give the answer in grams. (Ignore the small change in the CP.)
answer: mb
unit: g
hints:
  - First find the CG position that gives a margin of 1.5 calibers.
  - The new CG is the mass-weighted average of two things, the old rocket at its old CG and the ballast at 5 cm.
solution: |
  Start from where the CG has to end up. A margin of 1.5 calibers on a 5 cm body is 7.5 cm, so the CG has to sit that far ahead of the CP, at $x_t = 52 - 1.5 \times 5 = {{xt}}\,\text{cm}$.

  Now add a ballast mass $m_b$ at $5\,\text{cm}$. The new CG is the mass-weighted average of the old rocket, of mass $m$, at $x_{cg}$ and the ballast at 5 cm, and we want it to equal $x_t$. Multiply both sides by $m + m_b$, collect the terms in $m_b$ on one side, and solve:

  $$x_t = \frac{m\,x_{cg} + m_b \times 5}{m + m_b} \quad\Longrightarrow\quad m_b = m\,\frac{x_{cg} - x_t}{x_t - 5} = {{M}}\times\frac{ {{xcg}} - {{xt}} }{ {{xt}} - 5 } = {{mb:3}}\,\text{g}$$
```

```problem
id: burnout-margin
level: 2
params:
  d: {choice: [4.1, 5.4, 6.6]}
  xn: {range: [6, 9], step: 1}
  Cf: {range: [7, 12], step: 1}
  xf: {range: [80, 86], step: 1}
  M: {range: [500, 900], step: 50}
  xcg: {range: [54, 62], step: 1}
  mp: {range: [50, 110], step: 10}
  xp: {range: [84, 90], step: 1}
derived:
  xcp: (2 * xn + Cf * xf) / (2 + Cf)
  sm0: (xcp - xcg) / d
  mb: M - mp
  xb: (M * xcg - mp * xp) / mb
  gap: xcp - xb
  sm1: gap / d
require: [sm0 > 0.8, sm0 < 2.6]
prompt: |
  This one is half done, and you finish it.

  A model rocket ${{d}}\,\text{cm}$ in diameter has a nose with $C_{N\alpha} = 2$ at ${{xn}}\,\text{cm}$ from the tip and fins with $C_{N\alpha} = {{Cf}}$ at ${{xf}}\,\text{cm}$. Ready to fly it has a mass of ${{M}}\,\text{g}$ and balances ${{xcg}}\,\text{cm}$ from the tip. Of that mass, ${{mp}}\,\text{g}$ is propellant in the motor, centered ${{xp}}\,\text{cm}$ from the tip. What's its static margin when the motor burns out?

  **First,** the center of pressure is the average of the two positions, weighted by their slopes:

  $$x_{cp} = \frac{2 \times {{xn}} + {{Cf}} \times {{xf}} }{2 + {{Cf}} } \approx {{xcp}}\,\text{cm}$$

  **Second,** at liftoff that gives a margin of $({{xcp}} - {{xcg}})/{{d}} \approx {{sm0:3}}$ calibers.

  **Third,** the propellant leaves, and one of those two points moves.
answer: sm1
unit: calibers
tolerance: 0.03
hints:
  - Which way does the CG go when mass leaves the tail?
  - Mass times position, for the whole rocket, is what's there without the propellant plus the propellant's own share.
solution: |
  The shape of the rocket doesn't change, so the CP stays where it is. The CG moves. Before the burn, mass times position adds up to ${{M}} \times {{xcg}}$, and ${{mp}} \times {{xp}}$ of that belongs to the propellant. Take it away, and divide by the mass that's left:

  $$x_{cg} = \frac{ {{M}} \times {{xcg}} - {{mp}} \times {{xp}} }{ {{M}} - {{mp}} } \approx {{xb}}\,\text{cm}$$

  The margin at burnout is

  $$\text{SM} = \frac{ {{xcp}} - {{xb}} }{ {{d}} } \approx {{sm1:3}}\ \text{calibers}$$

  The CG has moved forward and the margin has grown, so liftoff was the worst moment, and that's the one to check first on a rocket with its motor in the tail. The extra margin does little harm by then. The rocket is fast, so a crosswind changes the direction of the air only slightly.
```

```problem
id: size-the-fins
level: 3
params:
  d: {choice: [5, 6, 7.5]}
  M: {range: [500, 900], step: 50}
  xn: {range: [6, 10], step: 1}
  xcg: {range: [46, 54], step: 1}
  xf: {range: [74, 82], step: 1}
  sm: {choice: [1.5, 1.8]}
  mf: {range: [25, 60], step: 5}
derived:
  xt: xcg + sm * d
  Cf: 2 * (xt - xn) / (xf - xt)
  xg2: (M * xcg + mf * xf) / (M + mf)
  sm2: (xt - xg2) / d
  tot: M + mf
prompt: |
  You're designing the fins of a model rocket. The nose has a normal-force slope $C_n$ and pushes at $x_n$. The fins will push at $x_f$, and you're free to choose their slope $C_f$ by making them larger or smaller. The body tube adds nothing.
steps:
  - ask: |
      You want the center of pressure to end up at a chosen place $x_t$, somewhere between the nose and the fins. What slope must the fins have?
    lhs: C_f
    answer: Cn * (xt - xn) / (xf - xt)
    vars: {Cn: [1.5, 2.5], xn: [5, 10], xf: [70, 85], xt: [50, 65]}
    symbols: {Cn: C_n, xn: x_n, xf: x_f, xt: x_t}
    catch:
      - {answer: Cn * (xf - xt) / (xt - xn), say: "That's upside down. Fins with a longer arm behind the target should need less slope, and yours need more."}
      - {answer: Cn * xt / (xf - xt), say: "The nose pushes at x_n, and not at the tip. That term has gone missing."}
    hints:
      - Start from $x_t = (C_n x_n + C_f x_f)/(C_n + C_f)$ and multiply up.
      - Or take moments about $x_t$ itself. The two forces have to balance there.
    solution: |
      Set the weighted average equal to $x_t$, multiply up, and collect the $C_f$ terms on one side:

      $$C_n x_n + C_f x_f = x_t\,(C_n + C_f) \qquad\Longrightarrow\qquad C_f = C_n\,\frac{x_t - x_n}{x_f - x_t}$$

      It's a seesaw. About the point $x_t$, the nose with its long arm balances the fins with their short one.
  - ask: |
      The rocket is ${{d}}\,\text{cm}$ in diameter. Loaded, but without its fins, it has a mass of ${{M}}\,\text{g}$ and balances ${{xcg}}\,\text{cm}$ from the tip. The nose has $C_n = 2$ at ${{xn}}\,\text{cm}$, and the fins will push at ${{xf}}\,\text{cm}$. You're after a margin of ${{sm}}$ calibers. What slope do the fins need?
    answer: Cf
    tolerance: 0.03
    hints:
      - Where does the CP have to be?
    solution: |
      A margin of ${{sm}}$ calibers puts the CP ${{sm}} \times {{d}}\,\text{cm}$ behind the CG, at $x_t = {{xcg}} + {{sm}} \times {{d}} = {{xt}}\,\text{cm}$. Then

      $$C_f = 2 \times \frac{ {{xt}} - {{xn}} }{ {{xf}} - {{xt}} } \approx {{Cf:3}}$$
  - ask: |
      You build fins of that size, and they come out at ${{mf}}\,\text{g}$, with their mass centered near enough at ${{xf}}\,\text{cm}$ too. What margin does the finished rocket really have?
    answer: sm2
    unit: calibers
    tolerance: 0.04
    hints:
      - The rocket was balanced before the fins went on.
    solution: |
      The CP is where we put it, at ${{xt}}\,\text{cm}$. But the rocket was balanced without its fins, and they're heavy and far back:

      $$x_{cg} = \frac{ {{M}} \times {{xcg}} + {{mf}} \times {{xf}} }{ {{tot}} } \approx {{xg2}}\,\text{cm}$$

      $$\text{SM} = \frac{ {{xt}} - {{xg2}} }{ {{d}} } \approx {{sm2:3}}\ \text{calibers}$$

      The fins pull both points toward the tail, so some of the margin they buy goes on their own weight. The usual cure is to go around once more with a slightly larger fin, or to make the same fin out of something lighter.
```

```problem
id: forward-tank
level: 3
cases:
  - {f: 1, verdict: "That's when the rocket swapped ends, to within the accuracy of the figures. The draining tank explains it, and the fins may have been fine. The cure is to move the tank back, or to fit larger fins."}
  - {f: 0.7, verdict: "But the rocket swapped ends well before that, when the tank had used up only part of the margin. So draining can't be the cause by itself, and I'd go and look for the fin."}
  - {f: 0.55, verdict: "But the rocket swapped ends well before that, when the tank had used up only part of the margin. So draining can't be the cause by itself, and I'd go and look for the fin."}
params:
  d: {choice: [0.3, 0.35]}
  M: {range: [260, 360], step: 10}
  xcp: {range: [4, 4.6], step: 0.1}
  sm: {range: [1.4, 2.2], step: 0.2}
  xk: {range: [1.6, 2.2], step: 0.1}
  md: {range: [5, 8], step: 0.5}
  jit: {range: [-0.2, 0.2], step: 0.1}
derived:
  xcg: round(xcp - sm * d, 2)
  gap: xcp - xcg
  arm: xcp - xk
  m: M * gap / arm
  ox: round(m * 1.35, -1)
  t: m / md
  obs: round(f * t + jit, 1)
  sm0: gap / d
prompt: |
  An experimental rocket runs on hydrogen peroxide alone, carried in one short tank near the front. It left its rail and flew perfectly straight, and then ${{obs:.1f}}\,\text{s}$ after ignition, with the engine still running, it turned around and flew tail first. Its records say:

  | | |
  |:--|:--:|
  | Diameter | ${{d}}\,\text{m}$ |
  | Mass at ignition, propellant included | ${{M}}\,\text{kg}$ |
  | Propellant in the tank | ${{ox}}\,\text{kg}$ |
  | Propellant flow | ${{md:.1f}}\,\text{kg/s}$ |
  | Center of gravity at ignition | ${{xcg:.2f}}\,\text{m}$ from the tip |
  | Center of pressure, from the wind tunnel | ${{xcp:.1f}}\,\text{m}$ from the tip |
  | Center of the tank | ${{xk:.1f}}\,\text{m}$ from the tip |

  One person thinks a fin came off. Another says that nothing broke, and the rocket was bound to do this. If nothing broke, how many seconds after ignition should it have happened? Answer with that time, and use it to decide who's right. (Treat the propellant as sitting at the center of its tank.)
answer: t
unit: s
tolerance: 0.03
hints:
  - The rocket was stable at ignition. What changes during the burn, and which way?
  - The margin is gone when the CG has reached the CP. How much propellant has to leave for that?
solution: |
  At ignition the CP was behind the CG by ${{gap:.2f}}\,\text{m}$, a healthy ${{sm0:3}}$ calibers. If nothing broke, the CP stayed where it was. But the tank is ahead of the CG, so as it empties the CG moves back, and the trouble starts when it reaches the CP.

  Say a mass $m$ has gone. The balance point of what's left is at the CP when

  $$\frac{ {{M}} \times {{xcg:.2f}} - m \times {{xk:.1f}} }{ {{M}} - m } = {{xcp:.1f}} \qquad\Longrightarrow\qquad m = {{M}} \times \frac{ {{xcp:.1f}} - {{xcg:.2f}} }{ {{xcp:.1f}} - {{xk:.1f}} } \approx {{m}}\,\text{kg}$$

  The tank held more than that, so it does get there. At ${{md:.1f}}\,\text{kg/s}$ it takes

  $$t = \frac{ {{m}} }{ {{md:.1f}} } \approx {{t:3}}\,\text{s}$$

  {{verdict}} Either way, somebody checked the margin once, at ignition, when they should have followed it through the whole burn.
```

## Too much stability, and weathercocking

If a positive margin is good, is a bigger one better? Up to a point, and the point comes sooner than you'd think.

A rocket with a big margin answers strongly to any air coming at it from the side. Think about the first moments of flight. The rocket has just left the pad and it's still slow, so if there's a crosswind, that wind is a large part of the air the rocket feels.

:::think
Say the wind blows from left to right. The rocket has a comfortable positive margin and its engine is still firing. Which way does the nose tip, and does the rocket drift off with the wind or against it?

---

Most people's first guess is that it's blown to the right, like a balloon. But from the rocket's point of view the air is coming from above and from the left, and a stable rocket turns its nose into the air that meets it. So the nose tips to the left, toward the wind.

And the engine is still firing. With the nose tipped into the wind, the thrust is pushing the rocket upwind, and it climbs away to the left at a slant when it should be going straight up.
:::

Turning into the wind like that is called [[weathercocking]], after the weathervane. The bigger the margin, the more firmly the rocket does it. And the big fins that bought the margin have to be carried, and dragged through the air, all the way up.

:::rule[Guidance for model rockets]
Hobbyists aim for a static margin of roughly 1 to 2 calibers at launch. Under 1 is marginal, because the CP shifts with speed and angle. Margins of several calibers weathercock strongly and cost altitude. This is a convention for small, unguided vehicles with fins at the tail. It isn't a law.
:::

I should also say what "static" is hiding. A positive margin tells us the rocket turns back toward the airflow. It doesn't tell us that it stops when it gets there. Like a pendulum let go from one side, it can swing through and out the other side, and go on oscillating. Whether the swinging dies away depends on damping, which comes from the fins moving sideways through the air as the rocket turns. That's the business of control theory, and we take it up in [a later part of the course](lesson:tvc-control).

```problem
id: ballast-window
level: 3
params:
  M: {range: [1100, 1700], step: 50}
  F: {range: [130, 210], step: 5}
  Lr: {choice: [1.8, 2.4, 3]}
  w: {choice: [4, 5, 6]}
  lim: {choice: [14, 15, 16]}
  sm0: {choice: [0.2, 0.4, 0.6]}
derived:
  d: 7.5
  xcp: 92
  xcg: xcp - sm0 * d
  xt: xcp - d
  mb: M * (xcg - xt) / (xt - 8)
  v: w / tand(lim)
  acc: v^2 / (2 * Lr)
  mm: 1000 * F / (9.81 + acc)
  up: mm - M
  room: up - mb
  size: abs(room)
require: [size > 30, size < 500, mb > 30]
prompt: |
  A model rocket ${{M}}\,\text{g}$ in mass and $7.5\,\text{cm}$ in diameter has its CP $92\,\text{cm}$ from the tip and its CG at ${{xcg}}\,\text{cm}$. Its motor pushes with a steady ${{F}}\,\text{N}$, and it starts up a vertical rail that guides it for the first ${{Lr:.1f}}\,\text{m}$. Today there's a crosswind of ${{w}}\,\text{m/s}$.

  The club has two rules. The margin has to be at least 1 caliber. And because a stable rocket turns to face the air that meets it, that air mustn't come from more than ${{lim}}^\circ$ off the nose at the moment the rocket leaves the rail.

  You can add ballast in the nose, $8\,\text{cm}$ from the tip. How many grams of room are there between the least ballast the first rule needs and the most the second allows? Make it negative if the rocket can't be made legal today. (Neglect drag and friction on the rail, and take $g = 9.81\,\text{m/s}^2$.)
answer: room
unit: g
abs: 15
hints:
  - The second rule is about an angle. What does it say about the speed at the end of the rail?
  - A heavier rocket leaves the rail more slowly. What's the heaviest one that still reaches that speed?
solution: |
  Ballast helps with the first rule and hurts with the second, so work out what each one allows.

  The first rule wants the CG one diameter ahead of the CP, at $92 - 7.5 = {{xt}}\,\text{cm}$. Balance the ballast at $8\,\text{cm}$ against the rocket at ${{xcg}}\,\text{cm}$ about that point:

  $$m_b = {{M}} \times \frac{ {{xcg}} - {{xt}} }{ {{xt}} - 8 } \approx {{mb:3}}\,\text{g at least}$$

  For the second, the air's direction comes from the wind triangle of [the Max-Q lesson](lesson:max-q), $\tan\alpha = w/v$. Keeping $\alpha$ under ${{lim}}^\circ$ needs a speed of ${{w}}/\tan {{lim}}^\circ \approx {{v}}\,\text{m/s}$ at the end of the rail. From rest over ${{Lr:.1f}}\,\text{m}$ that takes an acceleration of

  $$a = \frac{v^2}{2L} = \frac{ {{v}}^2 }{2 \times {{Lr:.1f}} } \approx {{acc}}\,\text{m/s}^2$$

  The motor has to lift the rocket as well as accelerate it, $F = m\,(g + a)$, so the heaviest rocket that gets there is

  $$m = \frac{ {{F}} }{9.81 + {{acc}} } \times 1{,}000 \approx {{mm}}\,\text{g}$$

  which leaves ${{mm}} - {{M}} \approx {{up:3}}\,\text{g}$ for ballast (if that's below zero, the rocket is too heavy already). The room is ${{up:3}} - {{mb:3}} \approx {{room:2}}\,\text{g}$. Where the room comes out negative, no amount of lead will do it. You'd want a longer rail, a motor with more thrust, or a calmer day.
```

## Why a large launcher can be unstable

Now for the big rocket that fails the string test. A tall, thin launcher gets most of its sideways force from the nose region, so its CP is well forward. Its CG is pulled the other way, toward the heavy engines and propellant at the back. For much of the ascent, then, the CP is ahead of the CG and the static margin is *negative*.

Some rockets fix this with fins. The first stage of the Saturn V carried four. The Falcon 9 has none at its tail (the grid fins near the top of its first stage stay folded on the way up, and are there for the trip back).

So how does it fly? I'd ask two things about it. How big is the moment trying to turn it over, compared with what the engines can do about it? And if nobody did anything, how fast would it go over?

Take the engines first. They're on a gimbal, a mount that lets them swivel. When the thrust $F$ is swung through a small angle $\delta$, a piece of it points across the vehicle, and it pushes at a distance $\ell$ behind the CG. Meanwhile the air pushes sideways with a force $N$, at a distance $\Delta x$ ahead of the CG.

:::think
What gimbal angle keeps the vehicle from turning? Take the angle as small, and in radians.

```formula
lhs: \delta
answer: N * Dx / (F * l)
vars: [N, Dx, F, l]
symbols: {Dx: \Delta x, l: \ell}
catch:
  - answer: N / F
    say: That balances the two forces. To keep it from turning, which quantity has to balance?
  - answer: N * l / (F * Dx)
    say: The two lever arms have changed places. If the air pushed farther from the CG, would you need less gimbal?
  - answer: F * l / (N * Dx)
    say: That's upside down. A stronger engine should need a smaller angle.
```

---

The piece of the thrust that points across the vehicle is $F\sin\delta \approx F\,\delta$, so its moment about the CG is $F\,\ell\,\delta$. The air's moment is $N\,\Delta x$. For the vehicle not to turn, the two have to cancel:

$$F\,\ell\,\delta = N\,\Delta x \qquad\Longrightarrow\qquad \delta = \frac{N}{F}\cdot\frac{\Delta x}{\ell}$$
:::

So the angle is the ratio of the two forces times the ratio of the two lever arms, and in a moment we'll see how small that is.

Now the time. Suppose the controller did nothing. The overturning moment is proportional to the angle of attack, so write it as $k\,\alpha$, with $k = C_{N\alpha}\,q\,A\,\Delta x$ the moment per radian. Call the vehicle's pitch angle $\theta$. Over a few seconds a fast vehicle's velocity hardly changes direction, so if the body pitches by some amount, the angle of attack changes by the same amount, and $\ddot\theta = \ddot\alpha$. Newton's second law for rotation says torque is moment of inertia times angular acceleration (it's $\tau = I\alpha$ in the [lesson on rotation](lesson:rotational-dynamics), but $\alpha$ is taken here, so I'll write the angular acceleration as $\ddot\theta$). So

$$I\,\ddot\theta = k\,\alpha \qquad\Longrightarrow\qquad \ddot\alpha = \frac{k}{I}\,\alpha$$

Look at the sign. The angular acceleration is proportional to the angle and in the *same* direction. With a minus sign this would be a pendulum, swinging back and forth. With a plus sign it's a pendulum balanced upside down, falling away from the upright faster the further it has fallen.

:::think
We solved equations like this one by trying an exponential. Put $\alpha = e^{\lambda t}$ into it. What's $\lambda$ for the solution that grows?

```formula
lhs: \lambda
answer: sqrt(k / I)
vars: [k, I]
catch:
  - answer: k / I
    say: Differentiating twice brings down two factors of λ.
  - answer: -sqrt(k / I)
    say: That one solves the equation too, but it dies away. We want the one that grows.
  - answer: sqrt(I / k)
    say: Check the units. λ has to be so much per second, and a heavier vehicle should fall over more slowly.
```

---

Differentiating $e^{\lambda t}$ twice brings down $\lambda^2$, so the equation becomes $\lambda^2 = k/I$, and the growing solution has

$$\lambda = \sqrt{\frac{k}{I}}$$

The negative root, $e^{-\lambda t}$, is a solution too, but it dies away, and after a while the growing one is what's left.
:::

An angle growing as $e^{\lambda t}$ doubles when $e^{\lambda t} = 2$, which is after $t = \ln 2/\lambda$. Let's put numbers on both answers.

:::example[How unstable is a Falcon-class launcher?]
At Max-Q a launcher of 3.66 m diameter flies at $q = 30\,\text{kPa}$ and meets a 3° angle of attack. Suppose, as an illustrative assumption, that its CP is 15 m ahead of the CG. What gimbal angle cancels the aerodynamic moment, and how fast does the instability grow if the controller does nothing?

We'll need a few more numbers, and I'll say plainly that these are order-of-magnitude assumptions, not published figures.

| Quantity | Assumed value |
|---|---|
| Engine thrust at this moment (throttled) | 6 MN |
| Lever arm from the gimbal to the CG | 30 m |
| Pitch moment of inertia | $1.5\times10^8\,\text{kg·m}^2$ |

---

Start with the size of the sideways force, $N = C_{N\alpha}\,\alpha\,q\,A$. A 3.66 m circle has an area $A = 10.5\,\text{m}^2$. Take $C_{N\alpha} = 2.5$, and put the angle in radians, $\alpha = 3^\circ = 0.052\,\text{rad}$:

$$N = 2.5 \times 0.052 \times 30{,}000 \times 10.5 \approx 41{,}000\,\text{N} = 41\,\text{kN}$$

It pushes 15 m ahead of the CG, so the moment trying to turn the vehicle over is $41\,\text{kN} \times 15\,\text{m} = 615\,\text{kN·m}$, about $0.62\,\text{MN·m}$.

Now, what can the engines do about that? The gimbal angle that balances it is

$$\delta = \frac{N\,\Delta x}{F\,\ell} = \frac{0.62\times10^6}{6\times10^6 \times 30} = 3.4\times10^{-3}\,\text{rad} \approx 0.20^\circ$$

A fifth of a degree. Engine gimbals can swing through several degrees, so this is a small part of what's available. The reason is in the two forces: 6 MN of thrust against 41 kN of air, a ratio of about 150, and the thrust has the longer lever arm as well.

So the engines can easily hold it. The other question is how much time they have. Per radian of angle, the overturning moment is

$$\begin{aligned} k &= C_{N\alpha}\,q\,A\,\Delta x \\ &= 2.5 \times 30{,}000 \times 10.5 \times 15 \\ &= 1.2\times10^7\,\text{N·m/rad} \end{aligned}$$

so the growth rate and the time to double are

$$\lambda = \sqrt{\frac{k}{I}} = \sqrt{\frac{1.2\times10^7}{1.5\times10^8}} = 0.28\,\text{s}^{-1}, \qquad t = \frac{\ln 2}{\lambda} \approx 2.5\,\text{s}$$

So the instability is real, and it's slow. A flight computer goes around its control loop dozens of times a second. It sees the angle start to grow and answers with a fifth of a degree of gimbal, long before anything has had time to happen. I wouldn't want a human pilot to do that by hand for the whole ascent, but for a computer it's light work.
:::

```problem
id: gimbal-angle
level: 2
quick: true
params:
  q: {range: [15, 35], step: 1}
  alpha: {range: [2, 6], step: 0.5}
  d: {choice: [3.66, 5.2, 9]}
  dx: {range: [4, 12], step: 1}
  F: {range: [4, 8], step: 0.5}
  l: {range: [18, 40], step: 2}
derived:
  A: pi * d^2 / 4
  N: 2 * rad(alpha) * q * 1000 * A
  Mom: N * dx / 1e6
  arad: rad(alpha)
  NkN: N / 1000
  Mnm: N * dx
  drad: N * dx / (F * 1e6 * l)
  delta: deg(drad)
require: delta < 1
prompt: |
  At a dynamic pressure of ${{q}}\,\text{kPa}$ a launcher of diameter ${{d}}\,\text{m}$ is at an angle of attack of ${{alpha}}^\circ$. Its center of pressure is ${{dx}}\,\text{m}$ ahead of its center of gravity. Take $C_{N\alpha} = 2$ per radian. The thrust is ${{F}}\,\text{MN}$ and the lever arm from the gimbal to the CG is ${{l}}\,\text{m}$. What gimbal angle cancels the aerodynamic moment?
answer: delta
unit: degrees
hints:
  - The aerodynamic moment is $N\,\Delta x$, with $N = C_{N\alpha}\,\alpha\,q\,A$. Put $\alpha$ in radians.
  - For a small gimbal angle $\delta$, the thrust gives a moment $F\,\ell\,\delta$.
solution: |
  First the aerodynamic moment. The angle has to go in as radians, $\alpha = {{alpha}}^\circ = {{arad:5}}\,\text{rad}$, and the reference area is the body's cross-section, $A = \pi \times {{d}}^2/4 = {{A:5}}\,\text{m}^2$. The sideways force $N = 2\,\alpha\,q\,A$ pushes $\Delta x = {{dx}}\,\text{m}$ from the CG, so with $q$ in pascals the moment is

  $$\begin{aligned} M_{\text{aero}} &= N\,\Delta x = 2\,\alpha\,q\,A\,\Delta x \\ &= 2 \times {{arad:5}} \times {{q}}{,}000 \\ &\quad \times {{A:5}} \times {{dx}} \\ &\approx {{Mnm:4}}\,\text{N·m} \end{aligned}$$

  The gimbaled thrust has to supply an equal moment the other way, $F\,\ell\,\delta = M_{\text{aero}}$. Solve for $\delta$, which comes out in radians, and multiply by $180^\circ/\pi$ to turn it into degrees:

  $$\begin{aligned} \delta &= \frac{M_{\text{aero}}}{F\,\ell} = \frac{ {{Mnm:4}} }{ {{F}}\times10^6 \times {{l}} } \times \frac{180^\circ}{\pi} \\[4pt] &\approx {{delta:3}}^\circ \end{aligned}$$

  It's a fraction of a degree, because the thrust is so much bigger than the aerodynamic force, which is about ${{NkN:2}}\,\text{kN}$ here.
```

```problem
id: divergence-time
level: 3
params:
  q: {range: [15, 35], step: 1}
  d: {choice: [3.66, 5.2, 9]}
  dx: {range: [4, 12], step: 1}
  I8: {range: [0.8, 4], step: 0.2}
derived:
  A: pi * d^2 / 4
  k: 2 * q * 1000 * A * dx
  lam: sqrt(k / (I8 * 1e8))
  t2: ln(2) / lam
prompt: |
  An uncontrolled launcher with $C_{N\alpha} = 2$, diameter ${{d}}\,\text{m}$ and moment of inertia ${{I8}}\times10^{8}\,\text{kg·m}^2$ flies at $q = {{q}}\,\text{kPa}$ with its center of pressure ${{dx}}\,\text{m}$ ahead of the CG. For small angles the angle of attack obeys $I\ddot\alpha = k\,\alpha$, where $k$ is the destabilizing moment per radian of angle of attack. How long does it take for a small deviation to double?
answer: t2
unit: s
hints:
  - Find $k = C_{N\alpha}\,q\,A\,\Delta x$.
  - Try $e^{\lambda t}$ in $\ddot\alpha = (k/I)\,\alpha$. It works if $\lambda = \sqrt{k/I}$, and that's the growing solution.
solution: |
  The overturning moment per radian is the normal-force slope times $q\,A$ times the distance between the CP and the CG. The cross-section is $A = \pi d^2/4$, so

  $$k = C_{N\alpha}\,q\,A\,\Delta x = 2 \times {{q}}{,}000 \times \frac{\pi \times {{d}}^2}{4} \times {{dx}} = {{k:e4}}\,\text{N·m/rad}$$

  Putting $e^{\lambda t}$ into $I\ddot\alpha = k\,\alpha$ gives $\lambda^2 = k/I$. The angle then doubles when $e^{\lambda t} = 2$, that is after $\ln 2/\lambda$:

  $$\lambda = \sqrt{\frac{k}{I}} = \sqrt{\frac{ {{k:e4}} }{ {{I8}}\times10^8 }} \approx {{lam:4}}\,\text{s}^{-1}, \qquad t_{\text{double}} = \frac{\ln 2}{\lambda} \approx {{t2:3}}\,\text{s}$$

  That's slow for a flight computer, which goes around its control loop dozens of times a second.
```

```problem
id: gimbal-record
level: 3
params:
  del: {range: [0.1, 0.34], step: 0.02}
  F: {range: [5.5, 7.5], step: 0.5}
  l: {range: [26, 34], step: 2}
  dx: {range: [9, 14], step: 1}
  q: {range: [28, 34], step: 1}
  v: {range: [440, 500], step: 10}
  d: {choice: [3.66, 4.2, 5.2]}
  wb: {range: [15, 50], step: 5}
derived:
  A: pi * d^2 / 4
  dr: rad(del)
  Mg: F * 1000000 * l * dr
  k: 2 * q * 1000 * A * dx
  al: Mg / k
  ad: deg(al)
  w: al * v
  diff: w - wb
  size: abs(diff)
require: [w > 15, w < 65, size > 5, size < 30]
prompt: |
  A launcher came through Max-Q safely, and you're going through its records. For several seconds around the peak the gimbal sat steady at ${{del}}^\circ$ off center, all in one direction, and the vehicle held its attitude with its axis along its planned path. The guidance people want to know what the wind was doing. A balloon sent up that morning had measured ${{wb}}\,\text{m/s}$ at that height.

  | | |
  |:--|:--:|
  | Speed | ${{v}}\,\text{m/s}$ |
  | Dynamic pressure | ${{q}}\,\text{kPa}$ |
  | Thrust | ${{F:.1f}}\,\text{MN}$ |
  | Gimbal to CG | ${{l}}\,\text{m}$ |
  | CP ahead of CG | ${{dx}}\,\text{m}$ |
  | Diameter | ${{d}}\,\text{m}$ |
  | $C_{N\alpha}$ | 2 per radian |

  By how much was the crosswind stronger than the balloon said? Make it negative if it was weaker.
answer: diff
unit: m/s
abs: 1.5
hints:
  - The vehicle wasn't turning. What does that say about the moments on it?
  - The moment tells you the angle of attack. In [the Max-Q lesson](lesson:max-q) we found where such an angle comes from.
solution: |
  The engine was holding a steady angle and the vehicle wasn't turning, so the gimbal's moment was canceling something. The only other thing with a moment about the CG is the air. So the gimbal angle is a measurement of the air's moment:

  $$F\,\ell\,\delta = {{F:.1f}}\times10^6 \times {{l}} \times {{dr}} \approx {{Mg:e3}}\,\text{N·m}$$

  The air's moment is $C_{N\alpha}\,q\,A\,\Delta x\,\alpha$. The cross-section is $A = \pi \times {{d}}^2/4 = {{A}}\,\text{m}^2$, so each radian of $\alpha$ is worth $2 \times {{q}}{,}000 \times {{A}} \times {{dx}} \approx {{k:e3}}\,\text{N·m}$, and

  $$\alpha = \frac{ {{Mg:e3}} }{ {{k:e3}} } \approx {{al}}\,\text{rad} \approx {{ad:2}}^\circ$$

  The vehicle was pointing along its path, so that angle was made by the wind, $\alpha \approx w/v$:

  $$w = {{al}} \times {{v}} \approx {{w:3}}\,\text{m/s}$$

  against the balloon's ${{wb}}$, a difference of about ${{diff:2}}\,\text{m/s}$. A steady gimbal offset could also come from thrust that isn't quite centered, so I'd check that it goes away higher up, where there's no air to push.
```

```problem
id: blind-computer
level: 3
params:
  q: {range: [22, 34], step: 2}
  d: {choice: [3.66, 4.2, 5.2]}
  dx: {range: [8, 14], step: 1}
  I8: {range: [1.2, 2.4], step: 0.2}
  a0: {choice: [1, 1.5, 2]}
  am: {choice: [5, 6]}
  Tr: {range: [3, 10], step: 0.5}
derived:
  A: pi * d^2 / 4
  k: 2 * q * 1000 * A * dx
  lam: sqrt(k / (I8 * 100000000))
  R: am / a0
  y: ln(R + sqrt(R^2 - 1))
  t: y / lam
  spare: t - Tr
  size: abs(spare)
  tn: ln(R) / lam
require: [size > 0.6, size < 5]
prompt: |
  Near Max-Q the flight computer of an unstable launcher drops out and restarts, which takes ${{Tr:.1f}}\,\text{s}$. Until it's back the engine stays centered. At the moment it drops out the vehicle is at an angle of attack of ${{a0}}^\circ$ and isn't turning. The airframe breaks if the angle reaches ${{am}}^\circ$.

  The launcher is ${{d}}\,\text{m}$ in diameter, with $C_{N\alpha} = 2$, a moment of inertia of ${{I8:.1f}}\times10^8\,\text{kg·m}^2$, and its CP ${{dx}}\,\text{m}$ ahead of its CG. The dynamic pressure is ${{q}}\,\text{kPa}$, and you can take it as steady.

  How many seconds does the computer have to spare? Make it negative if the vehicle is lost.
answer: spare
unit: s
abs: 0.2
hints:
  - Find $\lambda$ first. Then ask whether $\alpha_0\,e^{\lambda t}$ by itself fits what the vehicle was doing when the computer dropped out.
  - The equation has two solutions, $e^{\lambda t}$ and $e^{-\lambda t}$. You need the mixture that starts at $\alpha_0$ with no rate.
solution: |
  With the engine centered only the air acts, so the angle obeys $\ddot\alpha = \lambda^2\alpha$ with $\lambda = \sqrt{k/I}$. The cross-section is $\pi \times {{d}}^2/4 = {{A}}\,\text{m}^2$, so

  $$k = 2 \times {{q}}{,}000 \times {{A}} \times {{dx}} \approx {{k:e3}}\,\text{N·m/rad}, \qquad \lambda = \sqrt{\frac{ {{k:e3}} }{ {{I8:.1f}}\times10^8 }} \approx {{lam}}\,\text{s}^{-1}$$

  Now the start. The vehicle isn't turning at first, and $e^{\lambda t}$ alone would already be growing. We need both solutions, $\alpha = Ae^{\lambda t} + Be^{-\lambda t}$, [fitted to the start](lesson:second-order-odes): $A + B = \alpha_0$, and no rate means $A = B$. So

  $$\alpha = \frac{\alpha_0}{2}\left(e^{\lambda t} + e^{-\lambda t}\right) = \alpha_0\cosh\lambda t$$

  It reaches the limit when $\cosh\lambda t = {{am}}/{{a0}}$, which is at $\lambda t = {{y}}$, or $t = {{y}}/{{lam}} \approx {{t:3}}\,\text{s}$. The computer takes ${{Tr:.1f}}\,\text{s}$, so the time to spare is ${{t:3}} - {{Tr:.1f}} \approx {{spare:2}}\,\text{s}$.

  Use $e^{\lambda t}$ alone and you'd allow only ${{tn:3}}\,\text{s}$. For a rule that keeps vehicles safe that's the better number, because next time the vehicle may already be turning when the computer goes. Real launchers carry several computers, so that one can drop out without the rest noticing.
```

## Fins or a computer

So there are two ways to make a rocket fly straight.

Fins give [[passive-stability]]. They need no power and no computer. What they cost is mass, drag and weathercocking, and their margin only counts once the vehicle is moving.

Gimbaled thrust with feedback gives active stability. It costs a sensor, a computer and an engine that can swivel. But a launch vehicle carries all three anyway, because it has to steer to orbit.

It's at liftoff that the case for fins is weakest. We saw that the aerodynamic moment is zero when $q = 0$. So on the pad fins do nothing at all, and a big rocket, which leaves the pad slowly, has to be held upright by thrust vectoring whatever its shape. Once it has that control for the first seconds, it has it for the whole flight, and the extra mass of fins gets hard to justify.

That frees the designer to shape the vehicle for low drag and low structural load, and to ask the controller for something more useful than just pointing straight: steer so that $q\alpha$ stays small, which is the [load relief](lesson:max-q) we met with Max-Q. A stable vehicle turns into a gust without being asked. An unstable one has to be steered into it. Large launchers accept that job in exchange for flying without fins.

```problem
id: fins-self
type: self
level: 2
prompt: |
  You've sent the two rockets of this lesson to a colleague for review. The small one has $C_{N\alpha} = 2$ at $7\,\text{cm}$ for the nose, $9$ at $62\,\text{cm}$ for the fins, a CG at $43\,\text{cm}$ and a diameter of $5\,\text{cm}$, which gave a margin of 1.8 calibers. The launcher has its CP $15\,\text{m}$ ahead of its CG, no fins, and $6\,\text{MN}$ of thrust on a gimbal.

  The reply says: "Double the fins on the small one and it'll be twice as safe. The big one is badly designed. Fit fins to it as well, and then you can take the gimbal off and save the weight."

  Answer both points. For the small rocket, give the margin with doubled fins and say what it would do on a windy day. For the launcher, say what fins would do in the first seconds after liftoff, and why it can afford to be unstable.
rubric:
  - Doubling the fins' slope moves the CP to about 56 cm and the margin to about 2.7 calibers, less once the fins' own weight is counted
  - A margin that large weathercocks strongly, so the rocket turns into a crosswind and climbs away upwind
  - Fins give no moment while the vehicle is slow ($q \approx 0$), so without the gimbal nothing holds it upright at liftoff, and nothing steers it to orbit
  - The thrust is some hundred times the air's sideways force, so a fraction of a degree of gimbal holds the vehicle, and the instability takes seconds to grow
solution: |
  With twice the slope at the tail, the small rocket's CP moves to

  $$x_{cp} = \frac{2 \times 7 + 18 \times 62}{2 + 18} = 56.5\,\text{cm}, \qquad \text{SM} = \frac{56.5 - 43}{5} = 2.7\ \text{calibers}$$

  and a little less once the heavier fins have pulled the CG back. That's 50% more margin, and it isn't safer. The rocket was already stable. With 2.7 calibers it turns harder into any crosswind as it leaves the rail, and flies off upwind at a slant. It also has more fin to carry and to drag through the air. I'd leave it at 1.8.

  As for the launcher, fins push only when air moves over them. At $10\,\text{m/s}$, just off the pad, the dynamic pressure is about $60\,\text{Pa}$, against $30{,}000\,\text{Pa}$ at Max-Q, so they'd have about a five-hundredth of the grip they have later. If the thrust were a tenth of a degree off center in those seconds, nothing would stop the vehicle from tipping over. So the gimbal has to stay. The vehicle also has to steer all the way to orbit, and most of that is above the air, where fins are dead weight.

  Once it's there, it can deal with the instability as well. The thrust is about 150 times the sideways force of the air, so a fifth of a degree of gimbal holds the vehicle at Max-Q, and the angle would take a couple of seconds to double if nobody did anything. A flight computer has plenty of time. Fins would add mass and drag to do a job that's already being done.
```

:::recap
- The sideways aerodynamic force pushes at the center of pressure, and the vehicle turns about its center of gravity. With $x$ measured aft from the nose, the restoring moment is $N(x_{cp} - x_{cg})$.
- The static margin is $(x_{cp} - x_{cg})/d$, in calibers. Positive is stable, and model rockets aim for about 1 to 2.
- The CP is the $C_{N\alpha}$-weighted average of where the parts are, so fins move it aft. The CG moves as propellant burns.
- Too big a margin means strong weathercocking into a crosswind.
- Large launchers are usually unstable. Thrust vectoring is far stronger than the aerodynamic moment and the divergence takes seconds, so active control takes the place of fins.
:::
