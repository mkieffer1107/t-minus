---
id: constellation-operations
title: "Running a Constellation: Routes, Close Calls and Brightness"
summary: How thousands of satellites find the quickest route through their laser mesh, decide when to dodge, and try not to be seen from the ground.
minutes: 42
prereqs:
  - satellite-networks
  - starlink-satellites
  - probability-noise
exercises:
  - probability-noise
  - rendezvous
objectives:
  - Say why a route through a mesh of satellites zigzags, and how much length that adds
  - Find the quickest route through a small network with Dijkstra's algorithm
  - Estimate the probability of a collision, and say when a small one is no comfort
  - Size the push that avoids a collision, and say why an early one is nearly free
  - Work out when a satellite overhead is sunlit, and how bright it looks
terms:
  - dijkstras-algorithm
  - satellite-conjunction
  - encounter-plane
  - probability-of-collision
  - apparent-magnitude
notes: "Companion to starlink-satellites: routing over a +Grid mesh, 2-D Gaussian collision probability with the
  dilution trap, along-track dodge 3 dv t, shadow geometry, magnitudes, mirror versus paint. Facts are dated in the
  text; sources are in docs/proofread/STATUS.md under Since then. My own assumptions, flagged: four links
  per satellite (V2 Minis carry three terminals, V3 six), sideways links to the satellite level with it (with the
  next plane 7 deg back, London-Johannesburg takes 36 ms and not 56), equal errors in both directions, R = 15 m,
  sigma = 100 m, the reason for the flat box. R = 6,371 km. Widgets: mesh-routing, close-approach."
---

While you read this page, a packet from a ship in the middle of the Pacific is being handed from one satellite to the next by laser. Somewhere a Starlink satellite is moving out of the way of something it might otherwise hit, which happens about every 76 seconds. And wherever it's an hour after sunset, a telescope is taking a picture that will come out with a white line across it.

All three come from running eleven thousand satellites at once. You have to find a way through the network, keep out of collisions and stay out of other people's pictures, and the first two come up so often that no control room could handle them by hand. A little mathematics does it instead, and none of it is harder than what we've already done.

Starlink is our example, because it's by far the largest constellation and because SpaceX has published the rules by which its satellites dodge. It hasn't published how they route their traffic, so for that I'll use a simple model.

## Which way does a packet go?

When a satellite that hears a packet can also see a gateway, it normally sends the packet straight back down. But a ship in mid-ocean has no gateway near enough for that, so its packets have to travel by laser from one satellite to the next, and something has to decide which ones. I'll let a packet from London to New York do the same, because in space it would get there sooner than through glass.

Start with who is connected to whom. The simplest mesh gives each satellite four links, to the satellite ahead of it in its plane, to the one behind, and to one on either side in the neighboring planes. Those four never have to change partners. All the satellites of the shell take the same time to go around, so the one ahead stays the one ahead, and the two at the sides keep step with ours, though the distance to them changes. (Nearly all of today's satellites carry three laser terminals, not four, and the new V3 carries six. SpaceX hasn't said how they're used, so take the grid of fours as a model.)

A mesh like that is a town laid out in blocks. Say the place a packet has to get to is a distance $D$ away, in a direction that makes an angle $\theta$ with one set of links, and pretend that the two sets cross at right angles. The packet can't cut across the blocks. Whatever zigzag it takes, it has to cover $D\cos\theta$ along the one set and $D\sin\theta$ along the other, so its path is

$$L = D\,(\cos\theta + \sin\theta)$$

Along a street, $\theta = 0$, that's just $D$. Halfway between the two, at 45°, it's $\sqrt2\,D$, which is 41% longer. The average over all directions is

$$\frac{2}{\pi}\int_0^{\pi/2}(\cos\theta + \sin\theta)\,d\theta = \frac{2}{\pi}\,(1 + 1) = 1.27$$

times $D$. In [the satellite networks lesson](lesson:satellite-networks) I said that real routes zigzag and can be tens of percent longer, and this is why.

The order of the hops made no difference there. Along, along, across is as long as across, along, along. So between two places there are usually a great many routes of the same length, and if a satellite on one of them drops out, another just as short is there to take over.

```problem
id: grid-detour
level: 1
quick: true
params:
  D: {range: [2000, 12000], step: 500}
  th: {choice: [10, 15, 20, 30, 40, 45, 60, 70]}
derived:
  f: cosd(th) + sind(th)
  L: D * f
  ms: L / 299.792
prompts:
  - |
    Two satellites are ${{D:int}}\,\text{km}$ apart. The line between them makes an angle of ${{th}}°$ with one of the two sets of links in a square grid. How long is the shortest path along the links, in km?
  - |
    A packet has to get ${{D:int}}\,\text{km}$ across a square grid of laser links, in a direction ${{th}}°$ away from one set of them. How many kilometers does it travel?
answer: L
unit: km
hints:
  - However it zigzags, the packet covers $D\cos\theta$ along one set of links and $D\sin\theta$ along the other.
solution: |
  Along the one set the packet has to cover $D\cos\theta$ and along the other $D\sin\theta$, and no order of hops saves any of it:

  $$L = D\,(\cos\theta + \sin\theta) = {{D:int}}\times(\cos{{th}}° + \sin{{th}}°) = {{D:int}}\times{{f:5}} \approx {{L:4}}\,\text{km}$$

  At the speed of light that's ${{ms:3}}\,\text{ms}$. Even the worst direction, 45°, costs only 41% more than the straight line, and in a glass fiber the straight line itself would take about 50% longer.
```

## The quickest way through

The real mesh is less tidy than a town. In a plane of 22 the next satellite is always $2\times6{,}921\times\sin(180°/22) = 1{,}970\,\text{km}$ away, and light needs 6.6 ms to get there. The hop sideways is a few hundred kilometers, and it changes all the time, because the planes crowd together toward 53° north and south and spread apart at the equator. With a different time on every link, how do you find the quickest way through?

There's a method for that, which Edsger Dijkstra thought out in 1956, and descendants of it still plan routes for cars. [[dijkstras-algorithm|Dijkstra's algorithm]] starts at the source and spreads outward, and for every satellite it keeps the quickest time found so far. Take the one with the smallest time and call it settled, which means that its time is final. Then look at its neighbors. If one of them can be reached sooner by way of this satellite than by the best way known, write down the better time. Now take the smallest of those that aren't settled yet, and go on like that until the destination is settled.

How can a time be final when most of the network hasn't been looked at? Any other way to that satellite would have to go through one that isn't settled yet, and every one of those takes at least as long to reach, before the rest of the way is even counted.

::figure[Six satellites in two planes, and the time each laser link takes.]{src="figures/constellation-operations-route.svg" alt="A small network. Satellites A, B and C follow one another along an upper line, one orbital plane, and D, E and F along a lower line, the neighboring plane. The two lines draw together toward the right. Links along the planes, A to B, B to C, D to E and E to F, take 7 milliseconds each. Links across take 5 from A to D, 3 from B to E and 1 from C to F."}

:::example[Six satellites]
A packet is at A in the drawing and has to get to F. Which way should it go? (I've made the times up, to keep the sums easy.)

---

Write down the best time known so far for each satellite. For A it's 0, and for the others we don't have one yet.

From A we can reach B in 7 and D in 5. D is the soonest, so D is settled, at 5. Going on through D, we'd be at E in $5 + 7 = 12$.

The soonest one not yet settled is B, at 7. Settle it. Through B we get to C in $7 + 7 = 14$, and to E in $7 + 3 = 10$. That beats the 12 we had for E, so we cross it out and write 10, by way of B.

Next is E, at 10. Settle it. Through E we'd be at F in $10 + 7 = 17$.

Then C, at 14. Through C we get to F in $14 + 1 = 15$, which beats 17. Now F is the soonest one left, so it's settled too, at 15 ms.

To read off the route, go backward. We got to F from C, to C from B, and to B from A. So the packet stays in its plane and crosses over at the very end, where the two planes are closest. If it had grabbed the quickest link first, the one to D, the best it could have done was $5 + 7 + 7 = 19$.
:::

Every satellite is settled just once, so even for a shell of 1,584 an ordinary processor is done in less than a thousandth of a second. That matters, because the answer keeps going out of date. The satellite over London now will be gone in five minutes, and the route has to be found again and again. But we know where every satellite will be a second from now, or an hour from now, so the routes can be worked out before they're needed. In a study from 2018 Mark Handley of University College London had his simulated network find all its routes anew every 50 ms, for the positions the satellites would have 200 ms later.

```problem
id: quickest-route
level: 2
params:
  ab: {int: [4, 9]}
  bc: {int: [4, 9]}
  de: {int: [4, 9]}
  ef: {int: [4, 9]}
  ad: {int: [1, 6]}
  be: {int: [1, 6]}
  cf: {int: [1, 6]}
derived:
  r1: ad + de + ef
  r2: ab + be + ef
  r3: ab + bc + cf
  r4: ad + de + be + bc + cf
  best: min(r1, min(r2, min(r3, r4)))
  b2: ad + de + be
  e1: ad + de
  e2: ab + be
  tb: min(ab, b2)
  te: min(e1, e2)
  f1: te + ef
  f2: tb + bc + cf
require:
  - abs(r1 - r2) > 0.5
  - abs(r2 - r3) > 0.5
  - abs(r1 - r3) > 0.5
prompt: |
  Satellites A, B and C follow one another in one plane, and D, E and F in the next. Within the planes the laser links take: A to B ${{ab}}\,\text{ms}$, B to C ${{bc}}\,\text{ms}$, D to E ${{de}}\,\text{ms}$, E to F ${{ef}}\,\text{ms}$. Between the planes they take: A to D ${{ad}}\,\text{ms}$, B to E ${{be}}\,\text{ms}$, C to F ${{cf}}\,\text{ms}$. All the links work both ways. How long does the quickest route from A to F take, in ms?
answer: best
unit: ms
abs: 0.1
hints:
  - Start at A with 0. Always settle the satellite you can reach soonest, and see whether going through it gets you to its neighbors any sooner than before.
  - Your answer should be no larger than any of A–D–E–F, A–B–E–F and A–B–C–F.
solution: |
  Work outward from A. B can be reached straight from A in ${{ab}}\,\text{ms}$, or by way of D and E in ${{ad}} + {{de}} + {{be}} = {{b2}}\,\text{ms}$, so its time is ${{tb}}\,\text{ms}$. E can be reached through D in ${{ad}} + {{de}} = {{e1}}\,\text{ms}$ or through B in ${{ab}} + {{be}} = {{e2}}\,\text{ms}$, so its time is ${{te}}\,\text{ms}$. From E it's another ${{ef}}\,\text{ms}$ to F, which makes ${{f1}}\,\text{ms}$, and from B by way of C it's ${{tb}} + {{bc}} + {{cf}} = {{f2}}\,\text{ms}$. The smaller of the two is the answer, ${{best}}\,\text{ms}$.

  With a network this small you can check that by listing every route from A to F that doesn't visit a satellite twice:

  - A, D, E, F: ${{ad}} + {{de}} + {{ef}} = {{r1}}\,\text{ms}$
  - A, B, E, F: ${{ab}} + {{be}} + {{ef}} = {{r2}}\,\text{ms}$
  - A, B, C, F: ${{ab}} + {{bc}} + {{cf}} = {{r3}}\,\text{ms}$
  - A, D, E, B, C, F: ${{ad}} + {{de}} + {{be}} + {{bc}} + {{cf}} = {{r4}}\,\text{ms}$

  For a real shell a list like this is hopeless, since there are more routes than anyone could write down, and that's what makes it worth settling the satellites one at a time.
```

## London to Johannesburg

The figure does the same sum for a whole shell, laid out like Starlink's first one, with four links to a satellite. (The real satellites of that shell went up before the lasers were ready.) See how often the route changes, and what it costs to lose a satellite or two. Then send a packet from London to Johannesburg.

::widget{name="mesh-routing"}

That last packet sets off westward, almost to Newfoundland, before it turns southeast, and it's on its way for about 56 ms. A straight cable of glass would need only 45. The blocks of this town aren't square. The planes cross the equator at 53°, and I've linked each satellite to the ones level with it in the neighboring planes, so the links sideways run almost due east and west, and nothing runs south. To get a distance $D$ to the south, a packet has to go $D/\sin53° = 1.25\,D$ along a plane. That carries it $D/\tan53° = 0.75\,D$ to one side, and it needs just as much again on sideways links to make up for it. In all it travels $2.0\,D$. Johannesburg lies somewhat east of due south, which saves a little of that, and our packet gets away with $1.8\,D$. But light is only about 1.5 times as fast in vacuum as in glass, and that doesn't pay for the detour.

It needn't be so. Let the satellites of the next plane fly some 7° farther back, so that the links to them run nearly north and south, and the same packet takes about 36 ms and beats the glass. Handley gave his first shell its links to the east and west on purpose, because most of the people who'd pay for speed live between 30° and 55° north.

(Even our detour would win in practice, because nobody has laid a straight cable from London to Johannesburg. The shortest real ones go around by the west coast of Africa, and the best connection Handley found took 182 ms there and back. Ours would take $2\times56 = 112\,\text{ms}$.)

SpaceX's own satellites surely have to weigh the traffic, too. A laser link on a V2 Mini carries 200 Gbit/s at most (the new V3's carry 400), and if everybody's quickest route runs through the same few links, those fill up and the packets have to wait. The method can take care of that. Add the waiting time to the link's own time, and a crowded link stops being the quickest. Mostly, though, Starlink keeps the lasers for places where no gateway is in view, or where the gateways are busy. A packet from London normally comes down near London and goes on by cable.

## How likely is a hit?

Between the beginning of December 2025 and the end of May 2026 the Starlink satellites got out of something's way 207,152 times. That's where my 76 seconds came from, and hardly any of those decisions were made by a person. Each satellite works out its own risks and fires its own thruster. So somewhere in it there's a rule, and we'd like to know what it is.

A predicted close pass is called a [[satellite-conjunction|conjunction]]. The two objects typically go by each other at something like ten kilometers per second, so the whole meeting is over in a few thousandths of a second, and in so short a time both of them move in straight lines. Ride along on our satellite, and the other one comes past on a straight line of its own. If it runs a little early or a little late, that changes when it goes by, and not how close it comes. So take the plane at right angles to that line, the [[encounter-plane]], and ask only where the other one goes through it. Now put a ball around each of the two, just big enough to hold it, and call the two radii added together $R$. If the other one goes through the plane within a distance $R$ of us, we'll count it as a hit.

Of course we don't know exactly where it will go through. Tracking gives us a best guess, a distance $d$ away from us, with an error of standard deviation $\sigma$ in each of the two directions. (That's both objects' errors in one, added as squares, as in [the lesson on noise](lesson:probability-noise). And I'm taking it to be the same both ways. Usually it isn't, and the cloud of places where the other one might be is stretched out.) Put ourselves at the origin and the best guess at $(d, 0)$. The two errors are independent, so the probability density is two [[gaussian-distribution|bell curves]] multiplied together:

$$\begin{aligned} p(x,y) &= \frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x-d)^2/2\sigma^2}\times\frac{1}{\sigma\sqrt{2\pi}}\,e^{-y^2/2\sigma^2} \\[6pt] &= \frac{1}{2\pi\sigma^2}\,e^{-[(x-d)^2 + y^2]/2\sigma^2} \end{aligned}$$

The chance of a hit is this density added up over the disk of radius $R$ around us. In general that's an ugly integral. But $R$ is ten or fifteen meters and $\sigma$ is a hundred or more, so the disk is a speck in the cloud. The density is higher on the side toward the best guess and lower on the far side, and the two nearly make up for each other. So we take its value at the center of the disk, where $x = y = 0$, and multiply by the area:

:::key[The probability of a collision]
$$P \approx \pi R^2\times\frac{1}{2\pi\sigma^2}\,e^{-d^2/2\sigma^2} = \frac{R^2}{2\sigma^2}\,e^{-d^2/2\sigma^2}$$

$R$ is the two radii added together, $d$ the predicted miss distance, and $\sigma$ the uncertainty of that prediction. It's good to 15% or so as long as $R$ is much smaller than $\sigma$ and $Rd$ is less than $\sigma^2$.
:::

The factor in front compares the size of the target with the size of the cloud, and the exponential says how unlikely it is that the best guess is off by the whole of $d$. Put in some numbers. A Starlink reaches about 15 m either way, and what might hit it is usually small enough to forget, so take $R = 15\,\text{m}$, and say $\sigma = 100\,\text{m}$. (That disk has six times the satellite's own area, so our $P$ will be on the safe side.) The factor in front is $225/20{,}000 = 0.011$. With a predicted miss of 500 m the exponential is $e^{-12.5} = 3.7\times10^{-6}$, and $P = 4\times10^{-8}$. With 400 m it's $e^{-8} = 3.4\times10^{-4}$, and $P = 4\times10^{-6}$, ninety times more. A hundred meters makes a great deal of difference out there on the tail of the curve.

So when is it time to move? Most operators do when the [[probability-of-collision]] passes 1 in 10,000. Starlink's satellites, once they're on station, move at 3 in 10 million.

:::think
An operator with a single satellite can live with the 1-in-10,000 rule. Why wouldn't it do for eleven thousand satellites?

---

Because the risks add up. The number of collisions to expect is the number of passes times the chance of a hit in each. If a single satellite lets ten passes a year go by at 1 in 10,000 each, its owner runs a risk of 1 in 1,000 every year, and can sleep.

The Starlinks got out of the way 207,152 times in half a year. If each of those passes had carried a risk of 1 in 10,000 and been let go, we'd expect $207{,}152\times10^{-4} \approx 21$ collisions in six months. That's too pessimistic, since most of them were well below that. But a tenth of it would still be two, and it takes only one to fill a busy shell with fragments that make the next one more likely (the [[kessler-syndrome]]). They did move, though, and SpaceX plans a dodge so that the risk that's left is about 1 in 10 million. With that the same sum gives 0.02.
:::

```problem
id: collision-odds
level: 2
params:
  R: {range: [6, 20], step: 1}
  s: {range: [60, 300], step: 20}
  d: {range: [100, 1000], step: 50}
derived:
  front: R ^ 2 / (2 * s ^ 2)
  x: d ^ 2 / (2 * s ^ 2)
  ex: exp(-x)
  P: front * ex
require:
  - d / s > 1
  - d / s < 5
  - s > 6 * R
prompt: |
  An old satellite is predicted to miss ours by ${{d}}\,\text{m}$ in the encounter plane. The prediction has an uncertainty of $\sigma = {{s}}\,\text{m}$ in each direction, and the two radii add up to ${{R}}\,\text{m}$. What's the probability of a collision? (You can type it as, for example, `2.5e-6`.)
answer: P
tolerance: 0.04
hints:
  - Work out the two factors of $P \approx \dfrac{R^2}{2\sigma^2}\,e^{-d^2/2\sigma^2}$ on their own.
solution: |
  The factor in front is the target's size against the cloud's:

  $$\frac{R^2}{2\sigma^2} = \frac{ {{R}}^2 }{2\times{{s}}^2} = {{front:4}}$$

  and the exponent is $d^2/2\sigma^2 = {{d}}^2/(2\times{{s}}^2) = {{x:6}}$, so

  $$P \approx {{front:4}}\times e^{-{{x:6}}} = {{front:4}}\times{{ex:4}} \approx {{P:3}}$$

  Compare that with Starlink's limit of $3\times10^{-7}$ and with the usual one of $10^{-4}$, and you can say who would move.
```

## Getting out of the way

Dodging is cheap if you start early. In [the last lesson](lesson:starlink-satellites) we used the fact that a push $\Delta v$ along the track makes a satellite drift by $3T\,\Delta v$ in every orbit. Divide that by the period $T$ and it's a steady drift of $3\,\Delta v$, three times as fast as the push itself. So if the push comes a time $t$ before the meeting, our satellite will be $3\,\Delta v\,t$ away from where it would have been.

:::example[What a dodge costs]
A close pass is predicted twelve hours from now. Our satellite, a V2 Mini of 575 kg, wants to be 2.7 km along the track from where it would have been. Its thruster gives 170 mN with an exhaust velocity of 24,500 m/s. How big a push does it need, how long does that take, and how much argon does it use?

---

Twelve hours is 43,200 s, so from $s = 3\,\Delta v\,t$

$$\Delta v = \frac{s}{3t} = \frac{2{,}700\,\text{m}}{3\times43{,}200\,\text{s}} = 0.0208\,\text{m/s}$$

Two centimeters per second. To get it, the thruster has to deliver an [[impulse]] of $m\,\Delta v = 575\times0.0208 = 12\,\text{N}\cdot\text{s}$, which at 0.17 N takes $12/0.17 = 71\,\text{s}$. And each kilogram of argon carries off 24,500 N·s, so the 12 N·s use up $12/24{,}500 = 4.9\times10^{-4}\,\text{kg}$, half a gram.

If all 207,152 dodges cost that much, the whole fleet would use about 100 kg of argon on them in half a year, and two to four times that with the pushes that stop the drift and bring each satellite back to its place.
:::

A shift along the track helps only if it takes us out of the other one's path. Meet something head-on, and it just means meeting it a moment sooner or later. Then we'd have to pass above it or below it, and height is harder to buy. [The rendezvous lesson](lesson:rendezvous) found that a push along the track lifts the far side of the orbit by $4\,\Delta v/n$, with $n$ the orbit's angular speed. For the same 2 cm/s that's $4\times0.0208/(1.10\times10^{-3}) = 76\,\text{m}$.

So the argon is nearly free. What's hard is knowing, twelve hours ahead, where two things will be to within a hundred meters or so. And what if the other one is tracked badly? You'd expect $P$ to go up, and at first it does.

:::warning[A small probability can mean that you don't know]
Keep the predicted miss at 500 m and let the tracking get worse. At $\sigma = 100\,\text{m}$ we had $P = 4\times10^{-8}$. At 200 m it's $1.2\times10^{-4}$, three thousand times more, because now the cloud reaches us. But go on, to an old rocket stage that's tracked badly. At $\sigma = 1{,}000\,\text{m}$ it's $9.9\times10^{-5}$, just under the usual limit, and at 10 km it's down to $1.1\times10^{-6}$. The cloud has become so wide and so thin that hardly any of it lies over us. We're no safer than before. We just don't know where the thing is anymore.
:::

Starlink has a second rule beside the first. If the predicted miss is less than 100 m in height, less than 1,500 m along the other one's track and less than 1,500 m to the side of it, the satellite moves, whatever $P$ says. That way it can also get out of the way of something whose owner has sent a prediction and not a word about how far off it may be.

SpaceX doesn't say why the box is so flat. I think it's because height is what you can predict best. A small error in a period adds up lap after lap, so a position along the track gets worse with every hour you look ahead, and a height doesn't. (The box is also where the 2.7 km of our dodge came from. Two tracks that meet at ten kilometers per second cross at about 80°, and then that's how far along ours we have to shift to be out of it.)

::widget{name="close-approach"}

The switch in the figure turns the satellite edge-on, and that's one more use for a flat satellite. $P$ is proportional to $R^2$, that is, to the area of the target, and a slab can turn its edge to whatever is coming. SpaceX calls this ducking. Cut the area to a tenth and you've cut the risk to a tenth without burning anything, and the satellites do it even when the risk is ten times smaller than the one that makes them move.

```problem
id: dodge-push
level: 1
params:
  s: {range: [0.5, 3], step: 0.25}
  hrs: {choice: [6, 8, 12, 24]}
derived:
  sm: s * 1000
  sec: hrs * 3600
  dvm: sm / (3 * sec)
  dv: dvm * 100
prompts:
  - |
    A satellite gets a warning ${{hrs}}$ hours before a close pass and wants to be ${{s}}\,\text{km}$ along its track from where it would have been. How big a push does it need, in cm/s, if it fires at once?
  - |
    Firing along the track ${{hrs}}$ hours ahead of time, how much $\Delta v$, in cm/s, moves a satellite ${{s}}\,\text{km}$ along its orbit by the time the other object goes by?
answer: dv
unit: cm/s
hints:
  - A push $\Delta v$ along the track makes a satellite drift at three times $\Delta v$.
solution: |
  A push along the track sets off a drift of $3\,\Delta v$, so after a time $t$ the satellite is $s = 3\,\Delta v\,t$ away from where it would have been. Solve that for the push:

  $$\Delta v = \frac{s}{3t} = \frac{ {{sm:int}}\,\text{m} }{3\times{{sec:int}}\,\text{s}} = {{dvm:3}}\,\text{m/s} = {{dv:3}}\,\text{cm/s}$$

  Wait until half the time is gone and you need twice the push.
```

```problem
id: worst-uncertainty
type: expression
level: 3
vars: {d: [50, 2000]}
prompt: |
  Another object is predicted to miss ours by a distance `d`. As the tracking gets worse, the probability of a collision,

  $$P = \frac{R^2}{2\sigma^2}\,e^{-d^2/2\sigma^2},$$

  first rises and then falls again. At what uncertainty $\sigma$ is it largest? Write your answer in terms of `d`.
answer: d / sqrt(2)
answerTex: \frac{d}{\sqrt2}
hints:
  - Taking the logarithm first turns the product into a sum, and the largest $P$ is where $\ln P$ is largest.
  - Set the derivative of $-2\ln\sigma - d^2/2\sigma^2$ to zero.
solution: |
  The logarithm is largest where $P$ is, and it's easier to differentiate:

  $$\ln P = \ln\frac{R^2}{2} - 2\ln\sigma - \frac{d^2}{2\sigma^2}$$

  Its derivative with respect to $\sigma$ is

  $$-\frac{2}{\sigma} + \frac{d^2}{\sigma^3} = 0$$

  Multiply through by $\sigma^3$, which gives $2\sigma^2 = d^2$, so

  $$\sigma = \frac{d}{\sqrt2}$$

  Put it back in and the largest $P$ is $(R^2/d^2)\,e^{-1}$. That's a useful number, because it doesn't contain $\sigma$ at all. If even this worst case is below your limit, you can let the object go by without knowing how good its tracking is. (That goes for errors that are the same both ways. If the cloud is ten times as long toward us as it is wide, the worst case is ten times as high.)
```

## Seen from the ground

An hour after sunset it's dark where you stand, but 550 km overhead the Sun hasn't set yet. That's when you see satellites: steady points of light that cross the sky in a few minutes. For you it's a pretty sight. For an astronomer taking a long exposure each of them is a streak through the picture, and there are eleven thousand of them.

How long after sunset does it go on? In the drawing the Sun is an angle $\alpha$ below your horizon. That puts you an angle $\alpha$ past the line where the Sun is just setting, measured at the Earth's center. The Earth's shadow is as wide as the Earth, and the ray that marks its edge just grazes the ground. The satellite straight above you is a distance $R_E + h$ from the Earth's center, and from the middle line of the shadow it's $(R_E + h)\cos\alpha$ away. It's in sunlight as long as that's more than the Earth's radius $R_E$:

$$(R_E + h)\cos\alpha > R_E \quad\Longrightarrow\quad \alpha < \arccos\frac{R_E}{R_E + h}$$

For 550 km, with $R_E = 6{,}371\,\text{km}$, that's $\arccos(6{,}371/6{,}921) = 23.0°$. At the equator the Sun sinks by 15° an hour, so the satellites overhead go dark an hour and a half after sunset. Farther from the equator the Sun goes down at a slant and it takes longer. In London in June the Sun never gets more than about 15° below the horizon, and the satellites overhead are lit all night.

::figure[After sunset. The satellite straight overhead stays in sunlight until the Sun is about 23° below your horizon.]{src="figures/constellation-operations-twilight.svg" alt="The Earth from the side with sunlight coming from the left. An observer stands past the line where the Sun is setting, and the Sun is an angle alpha below the horizon. The edge of the Earth's shadow is the ray that just grazes the ground. A satellite straight above the observer at height h is still outside the shadow, because its distance from the middle line of the shadow, R E plus h times the cosine of alpha, is more than the Earth's radius."}

Astronomers give brightness in magnitudes, and that scale runs backward. The Greeks started it. They sorted the stars into six classes, with the brightest in the first and the faintest they could see in the sixth. When people learned to measure light, it turned out that a star of the first class sends us about 100 times as much of it as one of the sixth, so five steps were fixed to be a factor of exactly 100. Five steps for every two powers of ten is $2.5$ for each. If $F$ is the light that arrives on each square meter, the [[apparent-magnitude]] is

$$m = -2.5\,\log_{10}\frac{F}{F_0}$$

with $F_0$ a fixed reference. The Sun is at $-26.7$, the brightest stars are around 0, and the faintest the eye can see under a really dark sky are about 6. The International Astronomical Union asks that a satellite at 550 km or lower be no brighter than 7. Then nobody sees it with the naked eye, and its trail doesn't overload the detectors of the big survey telescopes.

```problem
id: still-lit
level: 1
params:
  h: {range: [300, 1200], step: 50}
derived:
  r: 6371 + h
  q: 6371 / r
  al: acosd(q)
  hrs: al / 15
prompts:
  - |
    A satellite passes straight overhead at a height of ${{h}}\,\text{km}$ in the evening. How many degrees below your horizon can the Sun be before the satellite goes dark? Use $R_E = 6{,}371\,\text{km}$.
  - |
    The Sun has set, and the satellites that pass straight over you at ${{h}}\,\text{km}$ are still shining. How far below your horizon, in degrees, will the Sun be when satellites overhead start to go dark? Use $R_E = 6{,}371\,\text{km}$.
answer: al
unit: °
hints:
  - The satellite is lit as long as $(R_E + h)\cos\alpha$ is more than $R_E$.
solution: |
  The satellite reaches the edge of the shadow when $(R_E + h)\cos\alpha = R_E$, so

  $$\alpha = \arccos\frac{R_E}{R_E + h} = \arccos\frac{6{,}371}{ {{r:int}} } = \arccos {{q:5}} = {{al:3}}°$$

  At the equator, where the Sun sinks by 15° an hour, that's about ${{hrs:2}}$ hours after sunset. A higher satellite is lit for longer, which is one reason astronomers like low constellations better than high ones.
```

## Paint, or a mirror?

So how do you make a satellite fainter than 7? The first thing anyone would try is black paint.

:::example[How dark does the underside have to be?]
Take the underside of the body, 4.1 m by 2.7 m or 11 m², 550 km straight overhead, with the Sun 10° below your horizon. Suppose it's painted, so that a fraction $\rho$ of the light that falls on it is scattered in all directions. What's its magnitude in white paint ($\rho = 0.8$) and in black ($\rho = 0.05$)? And which $\rho$ would meet the limit of 7?

---

The underside is level, and up there the Sun is 10° below the level, too. So the light comes up past the edge of the Earth and strikes the underside at a grazing 10°. Each square meter catches only $\sin10° = 0.174$ of the full sunlight $E$ (in watts per square meter), and the whole underside catches $11\times0.174\,E = 1.91E$ watts.

A dull surface scatters a fraction $\rho$ of that into all the directions below it. It looks equally bright from everywhere, so what it sends off at an angle $\psi$ from straight down goes as the area it shows that way, as $\cos\psi$. Added up over all the directions below, that cosine gives

$$2\pi\int_0^{\pi/2}\cos\psi\,\sin\psi\,d\psi = \pi$$

so straight down, where the cosine is 1, each unit of solid angle gets $1/\pi$ of the total. One square meter of ground, a distance $h$ below, takes up $1/h^2$ of a unit of solid angle. The light arriving on it is

$$F = \frac{\rho\times1.91E}{\pi h^2}$$

Now compare that with the Sun, whose light is $E$ and whose magnitude we know. For the black paint

$$\frac{F}{E} = \frac{0.05\times1.91}{\pi\times(5.5\times10^5)^2} = 1.0\times10^{-13}$$

and that many powers of ten below the Sun the magnitude is

$$m = -26.7 - 2.5\log_{10}(1.0\times10^{-13}) = -26.7 + 32.5 = 5.8$$

White paint sends back 16 times as much, which makes it $2.5\log_{10}16 = 3.0$ magnitudes brighter: 2.8, not much fainter than the stars of the Big Dipper.

So even black is too bright. To get from 5.8 down to 7 takes another 1.2 magnitudes, a factor of $10^{0.4\times1.2} = 3.0$, and $\rho$ would have to be $0.05/3.0 = 0.017$. Hardly any paint is that black, and a black satellite gets hot.
:::

SpaceX did begin with dark paint, in 2020, and didn't get what it hoped for. Then it tried a sunshade, which got in the way of the lasers and caught too much air. What it uses now sounds like the worst idea of the three. The underside is covered with a mirror, a film of many thin layers of plastic that reflects light and lets radio waves through.

:::think
The mirror faces straight down, and after sunset the sunlight strikes it from below. Why doesn't everybody see a blinding flash? Work out where the reflected light goes.

---

The mirror is level, so light that comes in at an angle of 10°, say, goes out at 10° on the other side. Now, the Sun's rays got to the satellite by passing over the edge of the Earth. The Earth is round and the satellite is right above the middle of the piece it can see, so the picture is the same to the left and to the right. A ray that clears the edge coming in clears it going out. The Sun's reflection goes off into space, and it doesn't touch the ground anywhere.

You can see it the other way around, too. Look up into that mirror from wherever you like. What you'll find in it is another piece of ground, as far beyond the point under the satellite as you are on this side of it. Late in the evening that's dark, too. Soon after sunset it may not be. A satellite low in the west shows you ground a thousand kilometers off or more, where the Sun is still up, and that's one of the ways it can still catch your eye.
:::

::figure[A level mirror at 550 km, to scale, with the Sun 10° below the horizon of the place underneath. The Sun's rays strike it from below, leave at the same angle on the other side, and miss the Earth.]{src="figures/constellation-operations-mirror.svg" alt="The curved Earth with a level plate, the satellite, above it. A ray of sunlight that has passed over the edge of the Earth on the left strikes the underside of the plate from below at the angle alpha. It's reflected at the same angle to the right, where it passes over the opposite edge of the Earth and out into space. The ground at the far left is still in daylight, and the ground under the satellite is dark."}

```problem
id: dull-underside
level: 3
params:
  rho: {choice: [0.02, 0.05, 0.1, 0.3, 0.8]}
  A: {range: [4, 20], step: 2}
  h: {choice: [350, 475, 550, 1200]}
  al: {choice: [8, 10, 12, 15]}
derived:
  sa: sind(al)
  caught: A * sa
  hm: h * 1000
  ratio: rho * caught / (pi * hm ^ 2)
  lg: -2.5 * log10(ratio)
  m: -26.7 + lg
prompt: |
  A satellite is straight overhead at ${{h}}\,\text{km}$, with the Sun ${{al}}°$ below your horizon. Its flat underside, ${{A}}\,\text{m}^2$, has a dull finish that scatters a fraction ${{rho}}$ of the light falling on it. A dull surface sends $1/\pi$ of what it scatters into each unit of solid angle straight below it. The Sun's magnitude is $-26.7$. What's the magnitude of the satellite?
answer: m
abs: 0.15
hints:
  - How much sunlight does the underside catch, as a multiple of the light falling on one square meter that faces the Sun? The light strikes it at only ${{al}}°$.
  - The light reaching each square meter of ground, compared with full sunlight, is $\rho A\sin\alpha/(\pi h^2)$. Put that ratio into the magnitude formula, starting from the Sun's magnitude.
solution: |
  Sunlight strikes the underside at ${{al}}°$, so its ${{A}}\,\text{m}^2$ catches as much as ${{A}}\sin{{al}}° = {{caught:5}}\,\text{m}^2$ facing the Sun. A fraction ${{rho}}$ of that is scattered, $1/\pi$ of it into each unit of solid angle below, and a square meter of ground ${{h}}\,\text{km}$ away takes up $1/h^2$ of one. Compared with full sunlight, the light that arrives is

  $$\frac{F}{E} = \frac{\rho A\sin\alpha}{\pi h^2} = \frac{ {{rho}}\times{{caught:5}} }{\pi\times({{hm:e2}})^2} \approx {{ratio:3}}$$

  In magnitudes that's $-2.5\log_{10}(F/E) = {{lg:3}}$ fainter than the Sun, so

  $$m = -26.7 + {{lg:3}} = {{m:.1f}}$$

  The astronomers' limit is 7 for a satellite at 550 km or lower, and a bigger number is a fainter satellite.
```

## What's left to see

The Sun's reflection can still find somebody. Take a satellite that's about to go dark. Its sunlight has only just cleared the Earth on the way in, so it only just clears it again on the way out, far around on the night side. Whoever is there sees the satellite low over the horizon, on the side where the Sun is, and the beam goes by a few tens of kilometers overhead. Let the mirror tilt by a degree, and it comes down. On 10 August 2022 five pilots of two airliners over the Pacific reported a group of unknown lights, about as bright as Venus. They were Starlinks on their first day in orbit.

The rest is much fainter, but it's there on every pass. The film isn't a perfect mirror, and the parts that aren't flat enough for it are painted black after all. Then there are the solar arrays. They can't be mirrors, since they're there to swallow the light, so near the line between day and night the satellite turns them until it shows the ground only their edge, and gives up some of its power for that. (While it's still climbing it can't spare the power, which is one reason why a new train is so bright.)

All this helps, and it isn't quite enough yet. At 550 km the ordinary V2 Minis averaged about magnitude 6.4 in outside measurements. The ones that talk straight to phones fly lower and carry a much bigger antenna, and they've come out at around 5. So have the first V3s, which fly as low as that and have more than twice the area. A survey from Ontario in the fall of 2024 found Starlinks brighter than the astronomers' limit on about a quarter of all possible passes.

```problem
id: lower-or-higher
type: self
level: 3
prompt: |
  During 2026 SpaceX has been lowering thousands of its satellites from about 550 km to about 475 km, where the air is a little over three times as dense. Who gains and who loses by that? Go through the users, the satellites themselves, the other operators and the astronomers.
rubric:
  - Safety gains, because a satellite that dies lower is brought down sooner by the drag, in months and not years
  - The satellites pay for it with more drag, so more propellant, and with a smaller footprint, so more of them are needed and handovers come more often
  - Users get a slightly shorter delay and, from the same antenna, smaller spots and so more capacity for each square kilometer
  - Astronomers get satellites that are brighter while they're lit (about 0.3 magnitudes) but that go dark sooner after sunset
solution: |
  Everybody else who flies nearby gains. Drag pulls a dead satellite down several times faster from 475 km than from 550 km, so failures clean themselves up sooner. SpaceX gave that as one of its reasons, with the quiet years of the Sun in mind, when the upper air is thinnest and a dead satellite would otherwise stay up for years. The other was that there's less debris below 500 km, and fewer constellations are planned there.

  The satellites pay. Three times the density means three times the drag, and argon to match. Each of them also sees less ground: with a 25° mask, the footprint's radius shrinks from about 940 km to about 830 km, so it takes more satellites to cover the same area, and each pass is shorter.

  Users gain a little. The trip up and down is 150 km shorter, about half a millisecond, which hardly matters. More useful is that the same antenna makes a smaller spot from lower down, so there's more capacity for each square kilometer.

  For astronomers it cuts both ways. A satellite at 475 km is $5\log_{10}(550/475) = 0.3$ magnitudes brighter, and that's what observers have found: the V2 Minis averaged 6.4 before the move and 6.1 after it. But it goes dark when the Sun is 21.5° below the horizon and not 23.0°, so there are fewer of them to spoil the darkest hours, and it crosses a telescope's view faster, so its trail gains less than the satellite does.
```

:::recap
- On a square grid of links the zigzag path is $D(\cos\theta + \sin\theta)$: 27% longer than the straight line on average and 41% at most.
- Dijkstra's algorithm finds the quickest route by always settling the satellite that can be reached soonest. The satellites' motion is known, so routes are worked out ahead of time.
- $P \approx (R^2/2\sigma^2)\,e^{-d^2/2\sigma^2}$. With thousands of satellites the limit has to be far below the usual 1 in 10,000, and a small $P$ can also mean bad tracking.
- A push $\Delta v$ given a time $t$ ahead moves a satellite $3\,\Delta v\,t$ along its track, so dodging early is nearly free.
- A satellite overhead stays lit until the Sun is $\arccos\big(R_E/(R_E+h)\big)$ below the horizon, 23° for 550 km. Even black paint is too bright, but a level mirror sends the Sun's reflection out into space.
:::
