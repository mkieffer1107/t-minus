---
id: starlink-satellites
title: The Life of a Starlink Satellite
summary: One satellite followed from the factory to its burn-up, to see why it's flat, how a stack of them is let go, how it climbs into the right plane, and how it comes down.
minutes: 115
prereqs:
  - satellite-networks
  - rendezvous
  - oberth-plane-changes
  - electric-propulsion
exercises:
  - rendezvous
  - aero-forces
  - atmosphere
  - electric-propulsion
objectives:
  - Say whether a launch is limited by lift or by room, and choose between designs that trade one for the other
  - Predict how a stack of satellites comes apart after it's let go from a turning stage, and tell from the result when something went wrong
  - Set the thrust of a satellite against the drag, and find the lowest height it can be let go at
  - Use the Earth's bulge to spread one launch over several orbital planes, and choose where a group should wait
  - Estimate how hard a surviving fragment lands, and what that asks of a part
practice:
  - largest-lump
  - gaps-doubled
  - leave-the-dispenser
  - short-train
  - how-low-to-let-go
  - where-to-wait
  - make-it-last
terms:
  - free-molecular-flow
  - demisability
notes: "Case study that follows one satellite: flat stack, spin release, thruster against drag, plane spreading by
  J2, reentry. The companion lesson constellation-operations has routing, collision avoidance and brightness.
  Facts are dated in the text; sources are in docs/proofread/STATUS.md under Since then. My own
  assumptions, all flagged in the text: 25 cm layer, 30 cm lid. The turn rate (3 deg/s), the flat spin and the release
  across the track are from SpaceX's patent US 11,878,820. Edge-on drag area 8 m2 = 1 m2 body + about 1 m2 wing
  edges + 6 m2 of free-molecular rubbing. Nodal rates use 6,378 km.
  Widgets: stack-release, climb-or-fall."
---

At the end of November 2026 there were 11,171 working Starlink satellites in orbit, and SpaceX designs each of them to serve for five years or a little more. Divide the first number by the second. Just to keep the constellation the size it is, somebody has to build about 2,200 satellites a year. That's six a day, with no days off, and early in 2026 the factory was in fact turning out about ten.

Television satellites, the kind that hang over the equator, are built one at a time, and each takes two or three years. They weigh several tons and are meant to last for fifteen years. Nobody could build six of those a day. So a satellite that comes off a line like a car has to be a different thing all the way through, and you can see it in its shape, in how it leaves the rocket and in how it finds its place.

Let's take one of today's and follow it, from the factory to the day it burns up. Nearly all the physics is physics we've already done, which is why this lesson comes so late in the book. The numbers are approximate and as publicly described. SpaceX has published a good deal about some of this and very little about the rest, and where I've had to pick a number myself I'll say so.

## Flat, so that they stack

Folded up for launch, the satellite is a slab: about 4 m wide and something like 25 cm thick, more tabletop than spacecraft. Why would anyone build a satellite that shape?

The reason is the rocket. A rocket sells two things, lift and room, and you can run out of either. In December 2022 a Falcon 9 took up forty satellites for OneWeb, a rival network. They're boxes of about 148 kg each, so all forty came to 6 t, and lift was no problem at all. The booster even had enough propellant left over to fly the whole way back to its launch site, which costs a good part of what a Falcon 9 could otherwise carry. What ran out was places. The tower that the satellites were bolted to had forty of them.

Let's put that into symbols. Say the rocket can lift a payload of mass $M$, and its [[payload-fairing|fairing]] leaves us a column of height $H$ to fill. Our satellites have mass $m$ and, lying flat, thickness $t$. By mass we can carry $M/m$ of them, and by room $H/t$, and what we really carry is whichever is smaller:

$$N = \min\!\left(\frac{M}{m},\ \frac{H}{t}\right)$$

If $M/m$ is the smaller, there's empty space left in the nose, and if $H/t$ is, we've paid for a bigger rocket than we're using. The best satellite runs out of both at the same moment.

:::think
How thick is that satellite, if its mass is $m$?

```formula
lhs: t
answer: H * m / M
vars: [M, m, H]
catch:
  - answer: H * M / m
    say: Try it on a heavier satellite. Fewer of them can go up, so should each get more of the nose or less?
  - answer: M / m
    say: That's how many the rocket can lift. How much of the height H does each of them get?
```

---

Set the two numbers equal and solve for the thickness:

$$\frac{M}{m} = \frac{H}{t} \quad\Longrightarrow\quad t = \frac{H}{M}\,m$$

The rocket has so many meters of nose for every ton it can lift, $H/M$, and each satellite may take its share by mass.
:::

On a Falcon 9 the fairing is straight-sided for about 6.7 m, and above that it narrows so gently at first that the slabs can go on for another half meter or so, to about 7.3 m. One of these satellites, the lighter version of the model called V2 Mini, has a mass of 575 kg. With $M = 17\,\text{t}$ that makes

$$t = \frac{7.3\,\text{m}}{17{,}000\,\text{kg}}\times575\,\text{kg} = 0.25\,\text{m}$$

That's where my 25 cm comes from, since SpaceX hasn't given a figure. Make the satellite much thicker, and the nose fills up while the rocket still has lift to spare.

Here's what one Falcon 9 has carried, for three versions of the satellite:

| Satellite | Mass (kg) | On one Falcon 9 | All together (t) |
|:--|:--:|:--:|:--:|
| First version, 2019 | 227 | 60 | 13.6 |
| V2 Mini, first flight, 2023 | 800 | 21 | 16.8 |
| V2 Mini, lighter, 2025 | 575 | 29 | 16.7 |

(The first ones were small enough to go up in two piles, side by side, which is how sixty of them fit.) In the last two rows the total hardly changes, so those stacks are limited by lift, and then every kilogram the engineers take out of the satellite comes back as more satellites. Take 225 kg out of each of the 21, and you've freed 4.7 t, which is the mass of eight more of the lighter ones. That's how 21 became 29.

So $t = (H/M)\,m$ says how much of the nose each satellite may fill, and it doesn't say in what shape. Four boxes to a layer, each four times as thick, would use up the lift and the room just as well. What the slab has over them is its big face. A satellite that's there to send beams down needs all the face it can get.

What you won't find in that stack is a frame. OneWeb's tower was a dispenser, with a release mechanism for every passenger, and it rode all the way to orbit as dead weight. These satellites just lie on top of one another, with four long rods clamping the stack down. But a frame carries loads, and without one the loads have to go somewhere else.

:::think
Suppose the rocket pulls 4 $g$ near the end of a burn, with 29 satellites of 575 kg in the stack. How much does the one at the bottom have to hold up? And how strong should the one at the top be?

---

The bottom one carries the other 28, and at 4 $g$ each of those presses down with four times its weight. That's $28\times575\,\text{kg}\times4\times9.81\,\text{m/s}^2 = 632\,\text{kN}$, as if 64 t were standing on a satellite that itself has a mass of little more than half a ton.

The one at the top holds up nothing. You could make it lighter, and the next one down a little stronger, and so on to the bottom. You'd save some mass, and you'd need 29 different satellites. Nobody who has to build six a day would do that. When they all come off one line, they're all built to be the bottom one, and the extra metal is what you pay for having only one thing to build. (That's my reasoning. I haven't seen SpaceX spell it out.)
:::

```problem
id: stack-count
level: 1
quick: true
params:
  M: {range: [12, 20], step: 0.5}
  m: {range: [300, 900], step: 25}
  H: {range: [5, 8], step: 0.5}
  t: {range: [15, 40], step: 1}
derived:
  Mkg: M * 1000
  Hcm: H * 100
  nm: Mkg / m
  nh: Hcm / t
  lo: min(nm, nh)
  N: floor(lo)
require:
  - lo - floor(lo) > 0.05
  - lo - floor(lo) < 0.95
  - abs(nm - nh) > 2
prompts:
  - |
    A rocket can lift ${{M}}\,\text{t}$ to the release orbit, and its fairing leaves a column ${{H}}\,\text{m}$ tall for the payload. The satellites have a mass of ${{m}}\,\text{kg}$ each and lie flat on one another, ${{t}}\,\text{cm}$ thick. How many can go up in one launch?
  - |
    You're stacking flat satellites, ${{m}}\,\text{kg}$ and ${{t}}\,\text{cm}$ thick, on a rocket that can lift ${{M}}\,\text{t}$. The stack can be ${{H}}\,\text{m}$ tall at most. How many satellites is that?
answer: N
abs: 0.5
hints:
  - Work out how many the lift allows and how many the room allows. The smaller number wins.
solution: |
  By lift, the rocket can carry

  $$\frac{M}{m} = \frac{ {{Mkg}}\,\text{kg} }{ {{m}}\,\text{kg} } = {{nm:3}}$$

  and by room

  $$\frac{H}{t} = \frac{ {{Hcm}}\,\text{cm} }{ {{t}}\,\text{cm} } = {{nh:3}}$$

  Whichever runs out first decides, and nobody flies part of a satellite, so it's ${{N}}$. To carry more, you'd have to work on that one and not the other: make the satellite lighter if the lift ran out, or thinner if the room did.
```

```problem
id: leave-the-dispenser
level: 2
params:
  M: {range: [13, 18], step: 0.5}
  H: {range: [6, 7.5], step: 0.1}
  m: {range: [400, 800], step: 20}
  t: {range: [20, 32], step: 1}
  Md: {range: [800, 1800], step: 100}
  g: {range: [3, 8], step: 1}
  dm: {range: [50, 150], step: 10}
derived:
  Mkg: 1000 * M
  Hcm: 100 * H
  Mn: Mkg - Md
  tg: t + g
  mh: m + dm
  a1: Mn / m
  b1: Hcm / tg
  a2: Mkg / mh
  b2: Hcm / t
  l1: min(a1, b1)
  l2: min(a2, b2)
  N1: floor(l1)
  N2: floor(l2)
  gain: N2 - N1
require:
  - l1 - N1 > 0.05
  - l1 - N1 < 0.95
  - l2 - N2 > 0.05
  - l2 - N2 < 0.95
prompt: |
  You're packing flat satellites into a rocket that can lift ${{M}}\,\text{t}$ and has room for a stack ${{H}}\,\text{m}$ tall. A satellite has a mass of ${{m}}\,\text{kg}$ and is ${{t}}\,\text{cm}$ thick. There are two proposals.

  - Take a dispenser along, a frame of ${{Md}}\,\text{kg}$ in which every satellite has a slot of its own. With the slot's mechanism, each satellite then takes up ${{g}}\,\text{cm}$ more of the height.
  - Leave the frame at home and lay the satellites on one another. Each of them then has to be stiff enough to carry the others, which adds ${{dm}}\,\text{kg}$ to every one.

  How many more satellites go up in a launch without the dispenser? Make it negative if there are fewer.
answer: gain
unit: satellites
abs: 0.4
hints:
  - For each proposal, find what runs out first.
  - The dispenser's mass comes off the lift once. The stiffening is paid for with every satellite.
solution: |
  Each proposal can run out of lift or of room, so there are four numbers to find.

  With the dispenser there are ${{Mkg}} - {{Md}} = {{Mn}}\,\text{kg}$ left for satellites, enough for ${{Mn}}/{{m}} \approx {{a1:3}}$ of them. Each takes up ${{tg}}\,\text{cm}$, so there's room for ${{Hcm}}/{{tg}} \approx {{b1:3}}$. The smaller number counts, and only whole satellites fly, so that's ${{N1}}$.

  Without it each satellite weighs ${{mh}}\,\text{kg}$, and the rocket can lift ${{Mkg}}/{{mh}} \approx {{a2:3}}$. There's room for ${{Hcm}}/{{t}} \approx {{b2:3}}$. That makes ${{N2}}$.

  So leaving the dispenser at home changes the number by ${{N2}} - {{N1}} = {{gain}}$. When it's the lift that runs out, light satellites make that bargain look worse, because there are more of them to stiffen. A frame also gives every satellite a proper push of its own, which a designer might want even at the price of a satellite or two.
```

## What unfolds

In orbit the slab opens, and most of what comes out is solar array. The drawing shows a V2 Mini to scale, first lying in the stack and then spread out. Each of its two wings is about 52 m², the whole thing measures some 30 m from tip to tip, and in the middle sits the body, a plate of about 4.1 m by 2.7 m.

::figure[A V2 Mini in the stack and spread out, to one scale. Folded, it's a slab nearly as wide as the fairing. Unfolded, nine tenths of it is solar array. The thickness of a layer is my estimate.]{src="figures/starlink-satellites-flat.svg" alt="Left, a Falcon 9 fairing in outline, 5.2 meters wide and 13 meters tall, with 29 flat satellites lying on top of one another in a stack 4.1 meters wide and about 7 meters tall, clamped by long rods, with no frame between them. Right, one satellite unfolded and seen from below, at the same scale: a body of 4.1 by 2.7 meters with a solar wing on each side, about 30 meters from tip to tip. A person 1.8 meters tall stands beside the fairing."}

What does it need all that power for? For its antennas, above all. The side that faces the ground is nearly all antenna, five [[phased-array|phased arrays]] for the users and three more antennas for the gateways, because sending beams down is what the satellite is for. The rest has to fit in around them: three [laser terminals](lesson:optical-comms), a [[hall-thruster]] that runs on argon, and the [batteries](lesson:space-power) that see it through the dark part of every orbit. It keeps itself pointed with a [[star-tracker]] and four [[reaction-wheel|reaction wheels]], where three would do.

The fourth wheel is a spare. A big satellite over the equator carries a spare of nearly everything, because if it dies a few hundred million dollars die with it, and nothing is there to take over. Ours doesn't have to, because it's allowed to fail. If two in a hundred die young, the network is 2% thinner until the next launch, and hardly anybody on the ground notices, because other satellites are in view. That's the redundancy of [the systems lesson](lesson:systems-engineering), moved from inside the satellite to outside it. I think it's also what lets the satellite be built largely from ordinary parts, changed from one batch to the next, and replaced after five years. (It had better not die up there, though, where a dead satellite is debris. When SpaceX sees trouble coming, it brings the satellite down while it can still be steered.)

```problem
id: make-it-last
type: self
level: 3
prompt: |
  A colleague writes: "Every year we launch a fifth of the constellation just to stand still. Let's build the satellites to last ten years and not five. With spare parts and more argon each one grows from 575 kg to about 800 kg, and we'd need only half the launches."

  Take the masses as right, 11,171 working satellites, and a rocket that lifts about 17 t of them. Write the reply. Say what the plan really does to the number of launches in a year, name something important that this sum leaves out, and say what you'd recommend.
hints:
  - How many satellites have to be replaced every year under each plan, and how many go up at a time?
rubric:
  - About 77 launches a year now and about 53 with the plan, so it saves roughly a third, and not half, because fewer of the heavier ones fit on a rocket
  - Names something real on the other side, such as ten-year-old technology in half the fleet, more lost with each early failure, or a factory that builds half as many and pays more for each
  - Makes a recommendation that follows from the numbers and says what it depends on
solution: |
  Five years means replacing $11{,}171/5 \approx 2{,}230$ satellites a year. At 575 kg a rocket takes $17{,}000/575 = 29.6$, so 29, and that's 77 launches. Ten years means about 1,120 a year. At 800 kg a rocket takes 21, and that's 53 launches. So the plan saves about 24 launches a year, or a third. The colleague halved the number of satellites and forgot that each rocket would carry fewer of them.

  A third is still a lot, so I wouldn't laugh it off. What the sum leaves out is what the satellites do. One that's ten years old carries ten-year-old electronics, and if a new model can do two or three times the work of an old one, a fleet that turns over in five years gets the benefit twice as soon. Those that die young also take more down with them, 800 kg and a set of spares each. And half as many satellites a year makes each one dearer to build. On the other side, half as many would burn up in the atmosphere.

  I'd say no as long as each new model is much better than the last. Once the design stops improving, the reply changes, and I'd want the cost of a launch and of a satellite before I sent it.
```

## Letting go of the stack

The rocket's second stage has reached orbit with 29 slabs lying on its front end, and now they have to come apart. The ordinary way is a spring under each satellite, and we've just left those at home. What happens instead sounds careless. The stage fires its small thrusters until it's turning slowly, lets go of the rods, and that's all. Before the first launch, in 2019, Elon Musk said it would look "like spreading a deck of cards on a table".

What does the turning do? First we'd better settle which way it has to turn.

:::think
The stack lies along the stage's long axis. The stage could roll about that axis, like a rifle bullet, or it could turn end over end. One of these takes the stack apart and the other doesn't. Which is which?

---

It has to be end over end. Look at where the centers of the satellites are. If the stage rolls, the axis runs right through the stack, all 29 centers sit on it, and none of them is going anywhere. Let go, and you have 29 slabs spinning in place, still touching.

If the stage turns end over end at a rate $\omega$, a satellite whose center is a distance $r$ from the center of the turning moves sideways at $v = \omega r$, and the ones on the other side of that center go the other way. No two have the same velocity, and once nothing holds them, those differences take the stack apart.
:::

Now let's work out what the stack does. The stage and the stack turn about the center of mass of the two together, so put the origin there and float along with it. We're all in free fall, and for the next few minutes nothing worth mentioning pulls on anything. For as long as the rods hold, a satellite whose center is a distance $r$ out along the stack goes around in a circle at speed $\omega r$. When they let go there's no force on it anymore, so it goes straight on at that speed, at right angles to the stack.

:::think
How far from the center is it a time $\tau$ after the release? Make a sketch first. When you have the distance, look at your sketch once more and find the angle by which the line from the center to the satellite has turned.

```formula
lhs: r'
answer: r * sqrt(1 + (w * tau)^2)
vars: [r, w, tau]
symbols: {w: \omega, tau: \tau}
catch:
  - answer: r + w * r * tau
    say: It moves at right angles to the stack, and not outward along it. How do two lengths at right angles add?
  - answer: w * r * tau
    say: That's how far it has gone since the release. It started a distance r from the center.
```

---

It's still $r$ out along the direction the stack had at the release, and it has gone $\omega r\tau$ sideways. Pythagoras gives its distance from the center,

$$r' = \sqrt{r^2 + (\omega r\tau)^2} = r\,\sqrt{1 + (\omega\tau)^2}$$

and the line from the center to it has turned away from the stack's old direction by an angle whose tangent is $\omega r\tau/r = \omega\tau$.
:::

Look at what's become of $r$. In the angle it has dropped out, so at any moment all the satellites are on one straight line through the center. And in the distance it's only a factor in front, so every distance along that line has grown in the same proportion, and nobody has changed places.

## The slabs keep turning

How fast does the stage turn? SpaceX has a patent on this way of letting go, and one of its drawings is marked 3° per second. That's a full turn in two minutes, and $\omega = 0.0524\,\text{rad/s}$. The centers of two neighbors are 25 cm apart, so their speeds differ by $0.0524\times0.25 = 0.013\,\text{m/s}$, 13 mm/s. That's all the push there is. After 20 seconds $\omega\tau = 1.05$, the stretch is $\sqrt{1 + 1.05^2} = 1.45$, and the 25 cm have become 36.

:::think
Each slab was turning with the stage when it was let go, and nothing stops that either, so it goes on turning at 3° per second. The line the slabs sit on turns more slowly: its angle is $\arctan(\omega\tau)$, which never gets to 90°. So the slabs tilt more and more in their line. Do neighbors ever touch again? (They touch when the distance from one to the next, measured at right angles to the slabs, is down to one thickness.)

---

They have to. The slabs keep turning, and the line they sit on falls behind and never gets past 90°. So sooner or later they'd lie along it, end to end. By then their centers would only be about 75 cm apart, and each slab is 4 m wide, so they must have run into each other before that.

When? Take two whose centers were $t$ apart at the release, and write $x = \omega\tau$ for the angle the slabs have turned. The step from one center to the next is now $t$ along the stack's old direction and $tx$ across it. The direction at right angles to the slabs has turned through $x$, so its components are $\cos x$ along and $\sin x$ across. The distance we want is the dot product of the two,

$$t\cos x + t\,x\sin x = t\,(\cos x + x\sin x)$$

At the release $x = 0$ and this is $t$, exactly one thickness, so they're touching. Its derivative is $t\,x\cos x$, which is positive for the first quarter of a turn, so a gap opens. At $x = \pi/2$, after 30 seconds, the distance is $1.57t$, and with $t = 25\,\text{cm}$ that leaves 14 cm of clear space. From there on it shrinks, and it's back to $t$ when $\cos x + x\sin x = 1$. I solved that by trial, and it gives $x = 2.33$, or 134°, 45 seconds after the release. One slab has then slid only about 60 cm along the other, out of 4 m, so they do meet. The gap closes at $\omega$ times that derivative, about 2 cm/s.

Musk also said that the satellites might bump into each other, very slowly, and that they were built to take it.
:::

The figure plays those 45 seconds, to scale. Watch the line of satellites and one pair of neighbors at the same time.

::widget{name="stack-release"}

The next model, V3, is let go in another way. It's too big for a Falcon 9. Since September 2026 it has been going up on Starship, about two dozen at a time, and Starship does bring a dispenser along: the satellites leave one after another through a door in its side.

```problem
id: gaps-doubled
type: expression
level: 2
vars: {w: [0.005, 0.1]}
prompt: |
  A stack of flat satellites is let go from a stage that's turning end over end at a rate $\omega$ (in rad/s). How long after the release has the distance between the centers of every two neighbors doubled?
lhs: \tau
symbols: {w: \omega}
answer: sqrt(3) / w
catch:
  - {answer: 1 / w, say: "At that moment the distances have grown by √2. Did you square both sides?"}
  - {answer: 3 / w, say: "That's one square root short."}
  - {answer: 2 / w, say: "By then each satellite has gone twice its distance sideways, but it started some way out already."}
answerTex: \frac{\sqrt3}{\omega}
hints:
  - Every distance along the stack has grown by the factor $\sqrt{1 + (\omega\tau)^2}$ a time $\tau$ after the release.
solution: |
  All the distances along the stack grow by the same factor, so ask when that factor is 2:

  $$\sqrt{1 + (\omega\tau)^2} = 2$$

  Square both sides to get $1 + (\omega\tau)^2 = 4$, so $\omega\tau = \sqrt3$, and

  $$\tau = \frac{\sqrt3}{\omega}$$

  The thickness of a satellite doesn't come into it, and neither does the number of them. At 3° per second, $0.0524\,\text{rad/s}$, it takes $1.732/0.0524 = 33\,\text{s}$.
```

## From a stack to a train

That picture is good for a few minutes. Within an hour the orbit takes over, and then it matters which way the satellites were sent off. In the patent the stage turns flat, like a compass needle, and it lets go just as the stack points straight across the track. The satellites leave at right angles to the stack, so all those small speeds point along the orbit. The two ends were about 7 m apart, which means that they left with velocities that differ by $0.0524\times7 = 0.37\,\text{m/s}$.

In [the rendezvous lesson](lesson:rendezvous) we found what a small forward push $\Delta v$ does to a satellite. It raises the orbit and lengthens the period, and the satellite falls *behind*, by $6\pi\,\Delta v/n$ in every orbit. The orbit's angular speed is $n = 2\pi/T$, with $T$ the period, so that's the same as $3T\,\Delta v$. At 300 km $T = 5{,}420\,\text{s}$, so

$$3T\,\Delta v = 3\times5{,}420\,\text{s}\times0.37\,\text{m/s} \approx 6{,}000\,\text{m}$$

A stack 7 m tall is 6 km long one orbit after the release, and after a day, which is 16 orbits, it's nearly 100 km long. (The satellite that was sent ahead the fastest is the last one in the line by then.) That's the train of lights people see crossing the sky in the first days after a launch.

```problem
id: train-length
level: 2
params:
  n: {range: [20, 41], step: 1}
  t: {range: [20, 35], step: 1}
  w: {choice: [1, 2, 3, 4]}
  days: {choice: [2, 3, 5]}
derived:
  Hs: (n - 1) * t / 100
  wr: rad(w)
  dv: wr * Hs
  secs: days * 86400
  L: 3 * dv * secs / 1000
require:
  - Hs <= 8
prompt: |
  A stack of ${{n}}$ satellites, with their centers ${{t}}\,\text{cm}$ apart, is let go from a stage that's turning flat at ${{w}}°$ per second, just as the stack points straight across the track. Nobody fires a thruster. How far is the first satellite from the last after ${{days}}$ days, in km?
answer: L
unit: km
tolerance: 0.03
hints:
  - The centers of the two end satellites are ${{Hs:4}}\,\text{m}$ apart in the stack. How much do their speeds differ?
  - A push $\Delta v$ along the track makes a satellite drift by $3T\,\Delta v$ in every orbit. How many orbits are there in the time you're given?
solution: |
  There are ${{n}} - 1$ steps of ${{t}}\,\text{cm}$ between the first center and the last, which makes ${{Hs:4}}\,\text{m}$. The stage turns at ${{w}}° = {{wr:5}}\,\text{rad}$ per second, so the two ends leave with speeds that differ by

  $$\Delta v = \omega H = {{wr:5}}\times{{Hs:4}} \approx {{dv:4}}\,\text{m/s}$$

  In one orbit that separates them by $3T\,\Delta v$, and in ${{secs:int}}\,\text{s}$ there are ${{secs:int}}\,\text{s}/T$ orbits. Multiply the two and the period cancels:

  $$3T\,\Delta v\times\frac{ {{secs:int}}\,\text{s} }{T} = 3\times{{dv:4}}\times10^{-3}\,\text{km/s}\times{{secs:int}}\,\text{s} \approx {{L:3}}\,\text{km}$$

  If the two had simply coasted apart in empty space, they'd be a third as far from each other.
```

```problem
id: short-train
level: 3
params:
  H: {range: [5, 8], step: 0.5}
  wd: {choice: [2, 3, 4]}
  hrs: {choice: [24, 36, 48]}
  ph: {range: [28, 66], step: 2}
derived:
  w: rad(wd)
  w4: sig(w, 4)
  sec: 3600 * hrs
  dv: w4 * H
  L0: 3 * dv * sec / 1000
  Lm: sig(L0 * cosd(ph), 3)
  ratio: Lm / L0
  ang: acosd(ratio)
  late: ang / wd
prompt: |
  You're watching a launch like the one in the lesson. The stage turns flat, like a compass needle, and its rods should let go just as the stack points straight across the track. Afterward the satellites coast for a day or two before anybody fires a thruster. Leave the drag out of it.
steps:
  - ask: |
      Suppose the rods let go late, when the stack has already turned an angle $\varphi$ too far. In the stack the centers of the first and the last satellite are $H$ apart, and the stage turns at $\omega$. How long is the train a time $\tau$ later, many orbits after the release?
    lhs: L
    answer: 3 * w * H * tau * cos(phi)
    vars: {w: [0.01, 0.1], H: [3, 9], tau: [1000, 100000], phi: [0.2, 1.3]}
    symbols: {w: \omega, tau: \tau, phi: \varphi}
    catch:
      - {answer: 3 * w * H * tau, say: "That's the train when the rods let go on time. How much of the speed still points along the track?"}
      - {answer: w * H * tau * cos(phi), say: "That's how far they'd coast apart in empty space. What does an orbit do to a push along the track?"}
      - {answer: 3 * w * H * tau * sin(phi), say: "Try φ = 0, the release that goes as planned. This gives no train at all."}
    hints:
      - The two ends leave with speeds that differ by $\omega H$, at right angles to the stack. Split that into a part along the track and a part across it.
      - A difference $\Delta v$ along the track grows into $3T\,\Delta v$ in every orbit. [The rendezvous lesson](lesson:rendezvous) has it.
    solution: |
      The two ends leave at right angles to the stack, with velocities that differ by $\omega H$. If the stack has turned $\varphi$ too far, so have the velocities, and only $\omega H\cos\varphi$ of the difference points along the track. The part across the track tilts the orbits a little and brings the satellites back every half lap, so it doesn't make a train.

      Along the track, [a push grows](lesson:rendezvous) by $3T\,\Delta v$ in every orbit, and there are $\tau/T$ orbits. The period cancels:

      $$L = 3T\,\omega H\cos\varphi\times\frac{\tau}{T} = 3\,\omega H\tau\cos\varphi$$
  - ask: |
      This stage turns at ${{wd}}°$ per second, and the first and last centers are ${{H}}\,\text{m}$ apart. How long should the train be after ${{hrs}}$ hours, if the rods let go on time?
    answer: L0
    unit: km
    solution: |
      On time means $\varphi = 0$. With $\omega = {{wd}}° = {{w4}}\,\text{rad}$ per second and ${{hrs}}$ hours, or ${{sec}}\,\text{s}$,

      $$L = 3\times{{w4}}\times{{H}}\times{{sec}} \approx {{L0:4}}\times10^3\,\text{m}$$

      which is ${{L0:3}}\,\text{km}$.
  - ask: |
      After ${{hrs}}$ hours the radars find a train only ${{Lm}}\,\text{km}$ long. The stage's gyros say that it was turning at the planned rate, and its telemetry shows that the rods stuck for a while and then let go, before the stack had made another quarter turn. How many seconds late were they?
    answer: late
    unit: s
    tolerance: 0.03
    hints:
      - What does the ratio of the two lengths tell you?
    solution: |
      Everything but the angle is as planned, so the ratio of the lengths is its cosine:

      $$\cos\varphi = \frac{ {{Lm}} }{ {{L0:4}} } \approx {{ratio:4}} \quad\Longrightarrow\quad \varphi \approx {{ang:3}}°$$

      At ${{wd}}°$ per second the stage takes ${{late:3}}\,\text{s}$ to turn that far. The cosine is flat near zero, so a second or two would hardly have shown in the length. A train that's clearly too short means that something stuck for a good while.
```

```problem
id: when-to-let-go
type: self
level: 2
prompt: |
  The rods should let go as the stack points straight across the track. Suppose they stick for 30 seconds, while the stage goes on turning flat at 3° per second, and only then let go. Which way do the satellites leave now? And what becomes of them over the next orbit?
rubric:
  - 30 seconds at 3° per second is a quarter of a turn, so the stack now lies along the track, and the satellites leave straight to the side
  - A push to the side tilts an orbit by a tiny angle. It doesn't change the size or the period, so nobody drifts ahead or falls behind
  - All the tilted orbits cross again half a lap later, so the satellites come back together there, 25 cm apart as they were in the stack, and may well hit each other
solution: |
  Thirty seconds at 3° per second is 90°, so the stack that should have pointed across the track lies along it. The satellites leave at right angles to the stack, and that's now straight to the side, to the left at one end and to the right at the other.

  A push to the side doesn't make an orbit any bigger. It turns the direction of flight by a tiny angle, $\Delta v/v$, and tilts the plane of the orbit by the same angle. Each satellite gets a different tilt, so they spread out sideways. A quarter of a lap later the two ends of the line are $\Delta v/n$ apart, and with $\Delta v = 0.37\,\text{m/s}$ and $n = 2\pi/(5{,}420\,\text{s}) = 1.16\times10^{-3}\,\text{rad/s}$ that's about 320 m.

  It looks like a success. But all these orbits have the same size and the same period, and they all cross at the place where the rods let go and again on the opposite side of the Earth. So after half a lap, 45 minutes, everybody comes back at the same time. There they are again, one behind the other and 25 cm apart, just as they were in the stack, except that now every slab is turning, and each is 4 m wide.

  If the rods let go on time, the same small speeds go into the periods, and the satellites drift apart for good.
```

## A race with the drag

On 3 February 2022 a Falcon 9 let go of 49 satellites in an orbit that dipped to about 210 km. The next day a magnetic storm, and not a big one, warmed the top of the atmosphere and made it swell, and the drag on the satellites went up by as much as half. SpaceX turned them edge-on to the wind. It wasn't enough, and 38 of the 49 fell out of orbit within days.

There was nothing wrong with those satellites. They'd been let go too low for that day's weather. So why start so low at all? SpaceX gives three reasons. One is the rocket, which can carry more the lower it's allowed to let go. The second is a test. Low down, where the air pushes hardest, you find out whether a satellite can keep itself pointed, and it'll need that again on the day it comes back. And the third is that once in a while one never wakes up. Dead at 550 km, a satellite is debris for years. Dead at 300 km, it's gone in days or weeks, because the air takes it down. So they're let go low, checked, and only then sent up, and for a while each of them is in a race between its thruster and the drag.

## How much the thruster can hold up

Who wins? The drag is $\tfrac12\rho v^2 C_D A$, as in [the drag lesson](lesson:aero-forces). Set it equal to the thrust $F$ and solve for the area:

$$\tfrac12\rho v^2 C_D A = F \quad\Longrightarrow\quad A_{\max} = \frac{F}{\tfrac12\rho v^2 C_D}$$

That's the largest area the satellite can show to the wind and still hold its height.

:::example[How low is too low?]
A V2 Mini's thruster gives 170 mN, and the whole satellite, wings and all, has an area of 116 m². On an ordinary day the density of the air is about $2\times10^{-11}\,\text{kg/m}^3$ at 300 km, ten times that at 210 km, and $6\times10^{-9}\,\text{kg/m}^3$ at 135 km. Take circular orbits and $C_D = 2.2$, the usual figure where the air is so thin that its molecules arrive one at a time. How much area can the thruster hold up at each height?

---

At 300 km a satellite moves at 7,730 m/s, so the [[dynamic-pressure]] is $\tfrac12\times2\times10^{-11}\times7{,}730^2 = 6.0\times10^{-4}\,\text{Pa}$, and

$$A_{\max} = \frac{0.17\,\text{N}}{6.0\times10^{-4}\,\text{Pa}\times2.2} \approx 130\,\text{m}^2$$

That's more than the whole satellite. At 300 km it can hold its height even with its full width to the wind, though only just.

At 210 km the air is ten times denser and the speed is nearly the same, so the area is about ten times smaller, 13 m². Broadside, our satellite would sink. Edge-on it's another matter. The body then shows only $4.1\,\text{m}\times0.25\,\text{m} \approx 1\,\text{m}^2$ to the wind, and the edges of the wings perhaps as much again. The air also rubs along the flat sides, and that turns out to count for another 6 m² (the calculation is just below). Still, that's about 8 m² altogether and we're allowed 13, so the satellite can climb, as long as its thruster keeps running.

At 135 km the same sum gives 0.4 m², less than the front of the body alone, and nothing helps. That has happened, too. On 11 July 2024 the second stage of a Falcon 9 failed on its second burn and left 20 satellites in an orbit that dipped to 135 km. An orbit like that meets the thick air for only part of each lap, which makes it a little less hopeless than our circle. The ones that answered pushed as hard as they could, and all 20 were lost.
:::

:::derivation[How hard the air rubs along the sides]
At 210 km the molecules of the air hardly ever meet one another, so they reach the satellite one at a time. That's called [[free-molecular-flow]]. Fly edge-on and they don't run into the flat sides, but they do wander into them, because each has a random motion of its own on top of the wind.

How many? Kinetic theory says that in a gas with $n$ molecules per cubic meter and a mean speed $\bar c$, each square meter is struck $\tfrac14 n\bar c$ times a second. A molecule that strikes the side usually sticks there for a moment and then leaves in any direction at all, so the momentum it had along the wind, as seen from the satellite, $m_1 v$ for a molecule of mass $m_1$, stays behind and pushes us backward. With an area $S$ on each of the two sides, that adds up to a force

$$D = 2S\times\tfrac14 n\bar c\times m_1 v = \tfrac12\rho\,\bar c\,v\,S$$

because $n m_1$ is the density $\rho$. To compare it with ordinary drag, ask what area $A$ held broadside would feel the same force:

$$\tfrac12\rho v^2 C_D A = \tfrac12\rho\,\bar c\,v\,S \quad\Longrightarrow\quad A = \frac{\bar c}{v}\,\frac{S}{C_D}$$

The density has dropped out, and what's left is how fast the molecules mill about compared with how fast we fly through them. At 210 km the air is at about 880 K and its average molecule has a mass of 21 u, so $\bar c = \sqrt{8kT/(\pi m_1)}$ is about 940 m/s, and we fly at 7,780 m/s. With $S = 116\,\text{m}^2$ that gives $A = (940/7{,}780)\times116/2.2 = 6.4\,\text{m}^2$.
:::

The figure sets the two forces against each other and lets the satellite go. Start edge-on at 210 km and then switch on the storm.

::widget{name="climb-or-fall"}

By these numbers a V2 Mini would still climb through that storm, but only just. The drag takes 149 of its 170 mN, and what's left lifts it by some 5 km a day. The satellites of 2022 were an earlier, smaller model, and the ones that were lost never got as far as trying. Once they'd been told to hide edge-on, SpaceX said, the thick air kept them from leaving that attitude again to begin raising their orbits.

```problem
id: hold-up-area
level: 1
cases:
  - {h: 200, rho: 2.5e-10, v: 7790}
  - {h: 250, rho: 6.1e-11, v: 7760}
  - {h: 300, rho: 1.9e-11, v: 7730}
  - {h: 350, rho: 7.0e-12, v: 7700}
params:
  F: {choice: [70, 100, 170, 240]}
derived:
  Fn: F / 1000
  q: 0.5 * rho * v ^ 2
  A: Fn / (q * 2.2)
prompts:
  - |
    A satellite's electric thruster gives ${{F}}\,\text{mN}$. At ${{h}}\,\text{km}$ it moves at ${{v}}\,\text{m/s}$ through air of density ${{rho}}\,\text{kg/m}^3$. How much area, in m², can it show to the wind without losing height? Take $C_D = 2.2$.
  - |
    At ${{h}}\,\text{km}$ the air has a density of ${{rho}}\,\text{kg/m}^3$ and a satellite moves at ${{v}}\,\text{m/s}$. With a thruster of ${{F}}\,\text{mN}$ and $C_D = 2.2$, what's the largest area, in m², whose drag the thruster can balance?
answer: A
unit: m²
hints:
  - Set the drag, $\tfrac12\rho v^2 C_D A$, equal to the thrust, and mind the millinewtons.
solution: |
  The dynamic pressure at this height is

  $$\tfrac12\rho v^2 = \tfrac12\times{{rho}}\times{{v}}^2 = {{q:4}}\,\text{Pa}$$

  The satellite holds its height as long as the drag on it is no more than the thrust, so

  $$A = \frac{F}{\tfrac12\rho v^2 C_D} = \frac{ {{Fn}}\,\text{N} }{ {{q:4}}\,\text{Pa}\times2.2 } \approx {{A:3}}\,\text{m}^2$$

  A V2 Mini has 116 m² broadside and shows something like 8 m² edge-on, so you can tell from this whether it could stay up at all with such a thruster, and which way it would have to face.
```

```problem
id: how-low-to-let-go
level: 3
params:
  m: {range: [450, 700], step: 25}
  A: {range: [7, 14], step: 0.5}
  F: {range: [130, 220], step: 10}
  rho: {choice: [1.8e-10, 2.0e-10, 2.2e-10]}
  hs: {range: [36, 42], step: 1}
  k: {choice: [30, 40, 50, 60]}
  left: {choice: [25, 30, 35, 40]}
derived:
  v: 7770
  q: 0.5 * rho * v ^ 2
  D0: 1000 * q * 2.2 * A
  kf: 1 + k / 100
  Ds: D0 * kf
  lf: 1 - left / 100
  Dm: F * lf
  ratio: Ds / Dm
  up: hs * ln(ratio)
  h: 210 + up
require: [ratio > 1.12]
prompt: |
  The rocket can carry more of your satellites the lower it's allowed to let them go, so the launch people keep asking how low that may be. You have these numbers.

  - A satellite has a mass of ${{m}}\,\text{kg}$. Flown edge-on it has as much drag as a plate of ${{A}}\,\text{m}^2$ held broadside, with $C_D = 2.2$.
  - Its thruster gives ${{F}}\,\text{mN}$.
  - On an ordinary day the air at $210\,\text{km}$ has a density of ${{rho}}\,\text{kg/m}^3$, and at these heights it gets thinner by a factor of $e$ for every ${{hs}}\,\text{km}$ you go up. A magnetic storm can make it ${{k}}\%$ denser at every height.
  - Your rule is that even in such a storm a satellite must have ${{left}}\%$ of its thrust left over to climb with.

  Take circular orbits and a speed of $7{,}770\,\text{m/s}$, which hardly changes over these heights. What's the lowest height you can allow?
answer: h
unit: km
abs: 1.5
hints:
  - How large may the drag be, at most? And how large would it be at $210\,\text{km}$ in a storm?
  - The density falls off as $e^{-(h - 210)/H}$, with $H$ the ${{hs}}\,\text{km}$. [The atmosphere lesson](lesson:atmosphere) has it.
solution: |
  The rule is about the thrust that's left over, so turn it into a drag first. If ${{left}}\%$ has to be left, the drag may take ${{lf}}\times{{F}} = {{Dm}}\,\text{mN}$ and no more.

  What would it take at $210\,\text{km}$? On an ordinary day

  $$D = \tfrac12\rho v^2 C_D A = \tfrac12\times{{rho}}\times7{,}770^2\times2.2\times{{A}} \approx {{D0:3}}\times10^{-3}\,\text{N}$$

  or ${{D0:3}}\,\text{mN}$, and in a storm ${{kf}}$ times that, ${{Ds:4}}\,\text{mN}$. That's ${{ratio:4}}$ times too much, so we have to go up until the air is thinner by that factor. It thins by a factor of $e$ in every ${{hs}}\,\text{km}$:

  $$h = 210 + {{hs}}\times\ln {{ratio:4}} \approx {{h:.0f}}\,\text{km}$$

  The ${{m}}\,\text{kg}$ weren't needed. The mass decides how fast the satellite climbs with the thrust that's left, and whether it can climb at all is a matter of forces.
```

## Into the right plane

Say ours passes its checks and has climbed to 350 km or so, where SpaceX parks its satellites until it's their turn. From there it has to go up to its shell, which I'll take to be Starlink's first one, at 550 km. (Today's shells are lower. We'll come to that.) One difficulty is left. The satellite is probably in the wrong plane.

The first shell was laid out with 72 planes and room for 22 satellites in each. A rocket puts everything it carries into one plane, the one it flew in, and when this shell was being filled it carried sixty, enough for nearly three planes. So two thirds of them had to get over into other planes. Let's send them to the next two, whose nodes lie 5° and 10° further around the equator.

Turning an orbit is about the most expensive thing you can ask for in space. [The plane-change lesson](lesson:oberth-plane-changes) gave the price, $\Delta v = 2v\sin(\theta/2)$, with $\theta$ the angle between the old plane and the new. Here $\theta$ isn't quite the 5° between the nodes. The perpendicular to each orbit leans away from the Earth's axis by the inclination $i$. Let the $z$ axis be the Earth's, and call the angle between the two nodes $\Delta\Omega$. Then the two perpendiculars are

$$(\sin i,\ 0,\ \cos i) \quad\text{and}\quad (\sin i\cos\Delta\Omega,\ \sin i\sin\Delta\Omega,\ \cos i)$$

Both have length one, so their dot product is the cosine of the angle between them:

$$\cos\theta = \sin^2 i\,\cos\Delta\Omega + \cos^2 i$$

With $i = 53°$ and $\Delta\Omega = 5°$ that makes $\theta = 3.99°$. At 7.59 km/s the turn costs $2\times7{,}590\times\sin2.0° = 530\,\text{m/s}$. The climb from 350 km to 550 km is a slow spiral, and a spiral costs [the difference between the two circular speeds](lesson:electric-propulsion), $7{,}701 - 7{,}589 = 112\,\text{m/s}$. One step sideways would cost nearly five times as much as the whole climb.

Nobody pays that, because the Earth does the job for nothing. Its bulge makes the plane of every orbit swing slowly around the axis. That's the [[nodal-regression]], and in [the perturbations lesson](lesson:perturbations) we worked out how fast it goes:

$$\frac{d\Omega}{dt} = -\frac32\,J_2\left(\frac{R}{a}\right)^2 n\cos i$$

Here $a$ is the radius of the orbit and $n = \sqrt{\mu/a^3}$ its angular speed, $J_2 = 1.0826\times10^{-3}$ measures the bulge, and the minus sign means westward. With $R = 6{,}378\,\text{km}$, as in that lesson, a satellite at 53° swings by 4.49° a day at 550 km and by 4.97° a day at 350 km. The lower orbit is a little quicker, by 0.48° a day, and that little is all we need. Send a third of the batch up at once, and leave the rest circling at 350 km for ten days before the second third follows. Those are ten days of swinging at the quicker rate, and they carry the second group's plane $10\times0.48° = 4.8°$ further west than the first group's. That's very nearly one plane over. The last third waits another ten days and gets the plane after that. One launch has filled three planes, and nobody has spent a gram on turning. (The early launches in fact went for planes 20° apart and left the gaps for later ones to fill, so they waited four times as long.)

:::think
I've skipped over the climb. In 2022 SpaceX gave 4.7 km a day as a representative rate, set by the electric power the thruster can count on when the Sun stands at its worst. At that rate the 200 km take 43 days, and all that time the plane is swinging, faster at first and then more slowly. Why could I leave that out?

---

Because both groups make the same climb. The second does exactly what the first did, only ten days later, so whatever angle the plane swings through on the way up is the same for both and drops out of the difference. What's left is ten days, which the second group spent at 350 km before its climb and the first group spent at 550 km after its own. That's $10\times(4.97 - 4.49) = 4.8°$, however the climb was flown.

You do have to wait for it, though. The two planes are 4.8° apart only once both groups are up.
:::

::figure[One launch, three planes. The groups fly the same climb, ten days apart. The angle between their planes grows while one group is lower than the other, and it stays when both are up.]{src="figures/starlink-satellites-planes.svg" alt="Two graphs over the same 75 days. Above, height against time for three groups of satellites from one launch: all start at 350 kilometers; group 1 climbs to 550 kilometers from day 0 to day 43, group 2 from day 10 to day 53 and group 3 from day 20 to day 63. Below, how far west of group 1's orbital plane the planes of groups 2 and 3 lie: both angles grow while the groups are lower than group 1 and then level off, group 2 at 4.8 degrees and group 3 at 9.7 degrees, close to the 5 and 10 degrees between neighboring planes of the shell."}

That first shell is nearly history. During 2026 SpaceX has been retiring the satellites that filled it, and it has moved the ones that came after them down to between 460 and 485 km. From down there to the parking orbit the difference between the two rates is smaller, so a satellite has to wait longer to get one plane over. (One of this lesson's practice problems works out such a wait.)

```problem
id: next-plane
level: 2
params:
  lo: {choice: [300, 320, 350]}
  hi: {choice: [480, 550]}
  inc: {choice: [43, 53]}
  P: {choice: [36, 60, 72]}
derived:
  a1: 6378 + lo
  a2: 6378 + hi
  n1: sqrt(398600 / a1 ^ 3)
  n2: sqrt(398600 / a2 ^ 3)
  r1: deg(1.5 * 0.0010826 * (6378 / a1) ^ 2 * n1 * cosd(inc)) * 86400
  r2: deg(1.5 * 0.0010826 * (6378 / a2) ^ 2 * n2 * cosd(inc)) * 86400
  diff: r1 - r2
  dO: 360 / P
  wait: dO / diff
prompt: |
  A batch of satellites is let go at ${{lo}}\,\text{km}$ in an orbit inclined at ${{inc}}°$. Their shell is at ${{hi}}\,\text{km}$ and has ${{P}}$ planes, evenly spaced around the equator. Half of them climb at once. How many days should the other half wait at ${{lo}}\,\text{km}$ before making the same climb, so as to end up in the next plane over? Use $R = 6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $J_2 = 1.0826\times10^{-3}$.
answer: wait
unit: days
tolerance: 0.04
hints:
  - The climb is the same for both halves, so only the difference between the two nodal rates matters, at ${{lo}}\,\text{km}$ and at ${{hi}}\,\text{km}$.
  - $|d\Omega/dt| = \tfrac32 J_2 (R/a)^2 n\cos i$ comes out in radians per second. Multiply by 86,400 and turn it into degrees.
solution: |
  Neighboring planes are $360°/{{P}} = {{dO:3}}°$ apart. How fast does each orbit's plane swing? At ${{lo}}\,\text{km}$, $a = {{a1}}\,\text{km}$ and $n = \sqrt{\mu/a^3} = {{n1:e4}}\,\text{rad/s}$, and

  $$\tfrac32 J_2\left(\frac{R}{a}\right)^2 n\cos i = {{r1:4}}°\ \text{per day}$$

  and at ${{hi}}\,\text{km}$, with $a = {{a2}}\,\text{km}$ and $n = {{n2:e4}}\,\text{rad/s}$, it's ${{r2:4}}°$ per day. Both planes swing west, and the lower one gains about ${{diff:3}}°$ a day on the upper. So the wait is

  $$\frac{ {{dO:3}}° }{ {{diff:4}}°\text{ per day} } \approx {{wait:3}}\,\text{days}$$

  The closer the two heights are, the smaller the difference in their rates, and the longer you wait.
```

```problem
id: where-to-wait
level: 3
params:
  hi: {choice: [480, 550]}
  P: {choice: [36, 72]}
  d3: {range: [8, 14], step: 1}
  pick: {choice: [0, 1, 2]}
derived:
  r1: round(deg(1.5 * 0.0010826 * (6378 / 6668) ^ 2 * sqrt(398600 / 6668 ^ 3) * cosd(53)) * 86400, 2)
  r2: round(deg(1.5 * 0.0010826 * (6378 / 6698) ^ 2 * sqrt(398600 / 6698 ^ 3) * cosd(53)) * 86400, 2)
  r3: round(deg(1.5 * 0.0010826 * (6378 / 6728) ^ 2 * sqrt(398600 / 6728 ^ 3) * cosd(53)) * 86400, 2)
  ah: 6378 + hi
  rh: round(deg(1.5 * 0.0010826 * (6378 / ah) ^ 2 * sqrt(398600 / ah ^ 3) * cosd(53)) * 86400, 2)
  d2: round(1.8 * d3)
  d1: round(3.4 * d3)
  dO: 360 / P
  x1: r1 - rh
  x2: r2 - rh
  x3: r3 - rh
  w1: dO / x1
  w2: dO / x2
  w3: dO / x3
  c1: d1 / 1000 * w1 * 86400 / 24500
  c2: d2 / 1000 * w2 * 86400 / 24500
  c3: d3 / 1000 * w3 * 86400 / 24500
  G: round(if(pick == 0, 1.2 * c1, if(pick == 1, sqrt(c1 * c2), sqrt(c2 * c3))), 2)
  wait: if(pick == 0, w1, if(pick == 1, w2, w3))
prompt: |
  A rocket lets go of a batch of satellites, all in one plane. Their shell is at ${{hi}}\,\text{km}$ and has ${{P}}$ planes, evenly spaced around the equator. Half the batch climbs to the shell at once. The other half belongs in the next plane, so it stays where it is for a while and then makes the same climb.

  The launch people can let the batch go at any of three heights. While the second half waits there, its thrusters have to make up for the drag. They use argon, with an exhaust velocity of $24{,}500\,\text{m/s}$, and each satellite can spare ${{G}}\,\text{kg}$ of it for the wait.

  | Height (km) | Its plane swings west by (° a day) | Drag on a satellite (mN) |
  |:--:|:--:|:--:|
  | 290 | ${{r1:.2f}}$ | ${{d1}}$ |
  | 320 | ${{r2:.2f}}$ | ${{d2}}$ |
  | 350 | ${{r3:.2f}}$ | ${{d3}}$ |
  | ${{hi}}$ | ${{rh:.2f}}$ | next to nothing |

  You'd like the second half in service as soon as possible. What's the shortest wait you can afford, in days?
answer: wait
unit: days
tolerance: 0.03
hints:
  - The angle between the two planes grows only as fast as the two rates differ.
  - A thrust kept up for a time $t$ uses $Ft/v_e$ kilograms of propellant. Find that for each height.
solution: |
  Neighboring planes are $360°/{{P}} = {{dO}}°$ apart. The first half is up at ${{hi}}\,\text{km}$ and swings at ${{rh:.2f}}°$ a day, so what counts is how much faster the waiting half goes. And to hold its height it has to push as hard as the drag, which takes $Dt/v_e$ of argon over a wait $t$.

  At $290\,\text{km}$ it gains ${{x1:.2f}}°$ a day, so it waits ${{dO}}/{{x1:.2f}} \approx {{w1:3}}$ days and uses ${{c1:.2f}}\,\text{kg}$. At $320\,\text{km}$ it gains ${{x2:.2f}}°$ a day, waits ${{w2:3}}$ days and uses ${{c2:.2f}}\,\text{kg}$. At $350\,\text{km}$ it gains ${{x3:.2f}}°$ a day, waits ${{w3:3}}$ days and uses ${{c3:.2f}}\,\text{kg}$.

  Lower down the wait is shorter and costs more. With ${{G}}\,\text{kg}$ to spend, the shortest one you can pay for is ${{wait:3}}$ days.
```

## Coming down

What our satellite does with its years at its post, passing on packets and dodging whatever comes its way, is [the next lesson](lesson:constellation-operations). Here we'll skip to the end. After five years or so it's told to leave. Its thruster brings it down the way it took it up, slowly, on about 1% of its mass in argon, as we worked out in [the satellite networks lesson](lesson:satellite-networks). What I skipped there is the very last part. Once the constellation has stopped growing, as many will come down as go up, six a day by our sum at the beginning, and everybody would like to be sure that none of them lands on anyone.

Nearly all of a satellite burns up. What can survive is anything that melts only at a very high temperature, and anything so light for its size that the air slows it down gently, high up, before it gets hot enough. How completely a design burns is called its [[demisability]]. SpaceX reckons that about 5% of a V2 Mini's mass could survive, nine tenths of it slivers of silicon from the solar cells.

Is a sliver dangerous? By the time it reaches us it has long stopped flying and is just falling, at its [[terminal-velocity]], where the drag equals the weight:

$$\tfrac12\rho v^2 C_D A = mg$$

What hurts is the kinetic energy, and for that we don't even need $v$ itself.

:::think
With how much kinetic energy does a fragment land? Leave $v$ out of the answer.

```formula
lhs: E
answer: m^2 * g / (rho * CD * A)
vars: [m, g, rho, CD, A]
symbols: {rho: \rho, CD: C_D}
catch:
  - answer: 2 * m * g / (rho * CD * A)
    say: That's the square of the speed. One more step.
  - answer: 2 * m^2 * g / (rho * CD * A)
    say: There's a half in the drag and another in the kinetic energy. What became of them?
```

---

The kinetic energy has $v^2$ in it, and the balance of drag and weight hands us that directly, $v^2 = 2mg/(\rho C_D A)$. So

$$E = \tfrac12 mv^2 = \frac{m^2 g}{\rho\,C_D A}$$
:::

For a given area it goes as the square of the mass. The United States counts a fragment as dangerous above 15 J, which is roughly what a hailstone a little over 4 cm across brings with it, and SpaceX designs for less than 3. A piece of bare solar cell 5 cm square is about 0.17 mm thick and has a mass of 1 g. Down here the air flows around things again, so $C_D$ is back to the 1.2 of a flat plate, and in the air at sea level, $\rho = 1.225\,\text{kg/m}^3$, the piece comes down with

$$E = \frac{(0.001\,\text{kg})^2\times9.81\,\text{m/s}^2}{1.225\,\text{kg/m}^3\times1.2\times0.0025\,\text{m}^2} = 0.0027\,\text{J}$$

which means that it drifts down at 2.3 m/s, about as fast as a person jogs. You'd hardly feel it.

It hasn't always gone as planned. In August 2024 an aluminum lid of 2.5 kg was found on a farm in Saskatchewan. It had come from one of the 20 satellites lost that July, and the standard programs had said that it would burn up. The newspapers compared it to a laptop. Take it as 30 cm square, and $m^2 g/(\rho\,C_D A)$ says that it landed with 460 J, thirty times the limit. A few months later SpaceX called it the only piece it knew of that had come through against the prediction.

So the last safeguard is to choose the place. Down to about 125 km, a satellite that's brought down on purpose still controls which way it faces, and by turning its array flat to the wind or edge-on it can come down a little faster or a little slower. That's enough to place the end of its last orbit to within about a tenth of a lap, some 4,000 km. It sounds like a poor aim, but it's good enough to hit an ocean.

```problem
id: fragment-energy
level: 2
params:
  m: {range: [50, 600], step: 50}
  w: {range: [8, 30], step: 2}
derived:
  mk: m / 1000
  A: (w / 100) ^ 2
  den: 1.225 * 1.2 * A
  E: mk ^ 2 * 9.81 / den
  ok: E / 15
require:
  - E > 0.5
  - E < 400
prompt: |
  A flat piece of a satellite, ${{m}}\,\text{g}$ and ${{w}}\,\text{cm}$ square, survives reentry and falls face down at its terminal velocity. Take $C_D = 1.2$, $\rho = 1.225\,\text{kg/m}^3$ and $g = 9.81\,\text{m/s}^2$. With how much kinetic energy does it reach the ground?
answer: E
unit: J
hints:
  - At terminal velocity, $\tfrac12\rho v^2 C_D A = mg$. Solve for $v^2$ and put it into $\tfrac12 mv^2$.
solution: |
  Drag balances weight, $\tfrac12\rho v^2 C_D A = mg$, so $v^2 = 2mg/(\rho C_D A)$, and the kinetic energy is

  $$E = \tfrac12 mv^2 = \frac{m^2 g}{\rho\,C_D A}$$

  The area is $A = {{A:3}}\,\text{m}^2$, and with $m = {{mk}}\,\text{kg}$

  $$E = \frac{ {{mk}}^2\times9.81 }{1.225\times1.2\times{{A:3}}} = {{E:3}}\,\text{J}$$

  That's ${{ok:2}}$ times the 15 J that count as the limit. Cut the same piece into two equal halves, and each has half the mass and half the area, so each lands with half the energy. That's why designers like parts that break up small.
```

```problem
id: largest-lump
level: 2
cases:
  - {mat: titanium, dens: 4430}
  - {mat: stainless steel, dens: 7900}
params:
  Mp: {range: [1, 4], step: 0.5}
  lim: {choice: [8, 10, 15]}
  cd: {choice: [0.9, 1.0, 1.1]}
derived:
  s4: lim * 1.225 * cd / (dens ^ 2 * 9.81)
  s: s4 ^ 0.25
  smm: 1000 * s
  mc: dens * s ^ 3
  mg: 1000 * mc
  N: Mp / mc
  Nc: ceil(N)
prompt: |
  This one is half done, and you finish it.

  The rotor of a reaction wheel is made of {{mat}} (${{dens}}\,\text{kg/m}^3$) and has a mass of ${{Mp}}\,\text{kg}$. It won't burn up. One proposal is to build it so that it comes apart high up into equal cubes, each small enough to land with no more than ${{lim}}\,\text{J}$. Into how many pieces, at least?

  **First,** a piece that falls at its terminal velocity lands with $E = m^2 g/(\rho\,C_D A)$.

  **Second,** a cube with a side $s$ has a mass $m = {{dens}}\,s^3$ and shows the air an area $A = s^2$. Take $C_D = {{cd:.1f}}$, with $\rho = 1.225\,\text{kg/m}^3$ and $g = 9.81\,\text{m/s}^2$.

  **Third,** put the second line into the first, find the largest cube that's allowed, and see how many of them make up the rotor.
answer: N
unit: pieces
tolerance: 0.05
hints:
  - The mass is squared, so there's an $s^6$ on top and an $s^2$ underneath.
  - From $s$ in meters, find the mass of one cube.
solution: |
  With $m = {{dens}}\,s^3$ and $A = s^2$ the energy goes as the fourth power of the side:

  $$E = \frac{ {{dens}}^2\,s^6\,g}{\rho\,C_D\,s^2} = \frac{ {{dens}}^2\,g}{\rho\,C_D}\,s^4$$

  Set that to ${{lim}}\,\text{J}$ and solve for the side:

  $$s = \left(\frac{ {{lim}}\times1.225\times{{cd:.1f}} }{ {{dens}}^2\times9.81}\right)^{1/4} \approx {{smm:3}}\times10^{-3}\,\text{m}$$

  That's a cube about ${{smm:.0f}}\,\text{mm}$ on a side, with a mass of ${{dens}}\,s^3 \approx {{mg:3}}\,\text{g}$, and it takes at least ${{Nc}}$ of them to make ${{Mp}}\,\text{kg}$. I'd take that number to the people who design the wheel and ask for another metal. Aluminum melts at a temperature so much lower that a rotor made of it has a good chance of not arriving at all.
```

:::recap
- A launch runs out of lift, $M/m$, or of room, $H/t$. A satellite that has a whole layer of the nose to itself uses up both when it's $t = (H/M)\,m$ thick.
- Satellites let go from a stage turning end over end at $\omega$ stay on a straight line that stretches by $\sqrt{1 + (\omega\tau)^2}$. After that the orbit spreads them, by $3T\,\Delta v$ in every lap.
- A thruster of force $F$ can hold up an area $F/(\tfrac12\rho v^2 C_D)$. At 300 km that's the whole satellite, at 210 km only one flown edge-on, and at 135 km nothing.
- The plane of a low orbit swings around the Earth's axis faster. Ten days of waiting at 350 km puts a group 4.8° over, very nearly the next plane, without propellant.
- A fragment lands with $m^2 g/(\rho C_D A)$, so what counts is how heavy each single piece is.
:::
