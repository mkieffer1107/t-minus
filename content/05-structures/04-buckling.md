---
id: buckling
title: Buckling and Thin Shells
summary: The failure that comes long before the material yields, in columns and in thin shells, and why pressure inside a shell helps it stand up.
minutes: 38
prereqs:
  - beams-bending
  - pressure-vessels
exercises:
  - beams-bending
objectives:
  - Compute the Euler buckling load of a column and explain what its end conditions do to it
  - Estimate the buckling stress of a thin cylinder and apply a knockdown factor
  - Explain how internal pressure stabilizes a thin shell
  - Describe the ways a shell is stiffened, including stringers, isogrid and common domes
terms:
  - buckling
  - euler-buckling-load
  - shell-buckling
  - knockdown-factor
  - pressure-stabilization
  - isogrid
  - stringer
  - slenderness-ratio
notes: "P_cr = π² E I / (K L)². Shell: σ_cr ≈ 0.6 γ E t / r with γ ~0.2-0.5 (NASA SP-8007 spirit). Atlas
  balloon tanks collapsed if unpressurized. Soda-can demo (empty can holds a person, crumples on a tap; sealed full can is pressure-stabilized). No new widget (budget used on
  beam-diagrams and tank-sizing); the numbers are built up in worked examples."
---

Stand an empty soda can upright and put your weight on it, gently and straight down. If you're careful it holds, which is a little surprising: a wall no thicker than a sheet of paper is carrying a person. Now have somebody tap the side of it once with a pencil. It crumples at once, as though it had been waiting to.

The aluminum wasn't overstressed. It was carrying the load a moment ago, and the tap added almost nothing. What gave way was the shape. A thin structure in compression can suddenly find a way to move sideways, and once it has, it folds up. That's called buckling, and it's the failure that most often decides how thick a rocket's skin has to be. It's also why a rocket tank has to be a good deal more than a pressure vessel.

One thing about the can I'll leave open until near the end. A full can that hasn't been opened behaves quite differently. It carries a good deal more, and it shrugs off the pencil, although it's the same aluminum in the same shape.

## Why a straight column fails sideways

Push on the two ends of something slender, a plastic ruler or a drinking straw, and at first nothing seems to happen. Then at some load it bows out sideways, all at once, and after that it won't take any more: push harder and it just bows further.

There's something odd in that. If the rod is straight and you're pushing exactly along it, nothing is pushing it sideways, so why should it go sideways at all? The way to get hold of this is to ask a slightly different question. Suppose the rod has already bowed a little, for whatever reason. Does the load push it back straight, or can the load hold it there?

Let's set that up. Take a column of length $L$ with pinned ends, meaning each end is held in position but is free to rotate, and squeeze it with a force $P$ along its axis. Say it has bowed sideways by a small amount $y(x)$, where $x$ is distance along the column. Now make the cut we made on every beam in [the beams lesson](lesson:beams-bending), at some $x$, and look at one piece. The force $P$ still acts along the original straight line, but the cut face has moved a distance $y$ off that line. So $P$ has a lever arm $y$ about the cut, and the load itself has started to bend the column, with a moment

$$M = P\,y$$

What does a moment do to a beam? It curves it. We found in the beams lesson that the curvature is $\kappa = M/EI$, where $E$ is the material's modulus and $I$ the second moment of area of the cross-section, and that for small slopes the curvature is the second derivative of the deflection, $y''$. One thing needs care, and it's the sign. Where the column has bowed out to positive $y$, its shape is a hump that curves back toward the axis, so $y''$ is negative there. The moment and the curvature have opposite signs, and the beam equation picks up a minus:

$$EI\,y'' = -P\,y \quad\Longleftrightarrow\quad y'' + \frac{P}{EI}\,y = 0$$

:::think
You've met this equation before, with different letters. What equation is it, and what is playing the part of time? What do the pinned ends ($y = 0$ at $x = 0$ and at $x = L$) demand of the solution, and what does that say about $P$?

---

It's the equation of a mass on a spring, $y'' + k^2 y = 0$ with $k^2 = P/EI$, except that the distance $x$ along the column stands where time used to. Its solutions are sines and cosines of $kx$:

$$y = A\sin kx + B\cos kx$$

Now the ends. At $x = 0$ the sine is zero and the cosine is 1, so $y(0) = B$, and the pin there forces $B = 0$. That leaves $y = A\sin kx$. The pin at the other end needs $A\sin kL = 0$, and there are only two ways to get that. One is $A = 0$, which is the straight column again. The other is for the sine itself to be zero at $x = L$, and a sine comes back to zero only after a whole number of half-waves, when $kL = n\pi$. Square that, put $k^2 = P/EI$ back in, and it fixes the load:

$$\frac{P}{EI}\,L^2 = n^2\pi^2 \quad\Longrightarrow\quad P = \frac{n^2\pi^2 EI}{L^2}$$

So the column can rest in a bowed shape only at these particular loads. At any other load, the only solution that fits both ends is the straight one.
:::

As the load rises from zero, the first of those special loads the column gets to is the smallest, $n = 1$, where $kL = \pi$ and exactly half a sine wave fits between the pins:

$$P_{cr} = \frac{\pi^2 EI}{L^2}$$

This is the [[buckling]] load, and the $\pi^2$ in it is nothing more than the half-wave. Below $P_{cr}$ the column has no bowed shape available to it. If you push it sideways and let go, its bending stiffness straightens it again. At $P_{cr}$ the moment $Py$ that bows it and the stiffness that straightens it are exactly in balance, so a bowed shape holds itself up and the slightest disturbance sends the column sideways.

Look at what happened to the amplitude $A$. It never got fixed. Both effects, the moment that bends and the stiffness that resists, are proportional to the size of the bow, so if they balance for a bow of one millimeter they balance for ten. At the critical load nothing in this theory resists a bow of any size, and that's why buckling is sudden. (The theory is only good for small bows, so I wouldn't trust it to say where a real column ends up. It tells us when the column lets go.)

## How the ends are held

The $\pi^2$ came from fitting half a sine wave between two pins. Hold the ends some other way and a different piece of a sine wave fits, and there's a neat way to handle every case without solving the equation again. You look for the stretch of the buckled shape that looks like our pinned column.

Take a flagpole, fixed at its base and free at its top. It bows into a quarter of a wave. Put a mirror at the base and the quarter wave and its reflection together make a half wave of length $2L$, which is a pinned column twice as long. So the flagpole buckles at the load of a pinned column of length $2L$.

Now fix both ends, so that neither can rotate. The column bows into a full wave, and somewhere along it are two inflection points, where the curvature changes sign. Zero curvature means zero moment, because $M = EI\kappa$, and a point that carries no moment is doing just what a pin does. So the stretch between the two inflection points is a pinned column, and its length is $L/2$.

::figure[The same column held three ways, each bowed into its buckled shape. Every shape contains a stretch that behaves as a pinned column, and the length of that stretch, KL, sets the buckling load.]{src="figures/buckling-end-conditions.svg" alt="Three columns of the same length L under an axial load P, each bowed into its buckled shape. Pinned at both ends, it bows into half a sine wave, K equals 1. Fixed at the base and free at the top, it bows into a quarter wave, which is half of a pinned column twice as long, K equals 2. Fixed at both ends, the bowed part between the two inflection points is a pinned column half as long, K equals 0.5."}

If we write the length that behaves as a pinned column as $KL$, one formula covers all of them. (The fourth common case, fixed at one end and pinned at the other, doesn't come apart so neatly. The same idea leads to the equation $\tan kL = kL$, and its first root gives $K \approx 0.7$.)

:::key[Euler buckling load]
$$P_{cr} = \frac{\pi^2 E I}{(K L)^2}$$

$K L$ is the effective length, set by how the ends are held: $K = 1$ for pinned–pinned, $K = 2$ for fixed–free (a flagpole), $K \approx 0.7$ for fixed–pinned and $K = 0.5$ for fixed–fixed.
:::

Let's see what the [[euler-buckling-load|Euler load]] tells us. It grows with the bending stiffness $EI$, and the strength of the material isn't in it anywhere. Buckling is a limit of stability, and the material doesn't have to be near breaking when it happens. A column of high-strength steel and one of soft steel with the same dimensions buckle at the same load, because the two steels have the same $E$. Length is in it squared, so a column twice as long carries a quarter as much. And the ends matter more than you might guess. Going from fixed–free to fixed–fixed takes $K$ from 2 to 0.5, a factor of 4, and that's a factor of 16 in the load.

If strength isn't in the formula, can a column be loaded right up to the Euler load whatever that turns out to be? No, and to see where the formula stops we need it as a stress. Divide by the cross-section's area $A$. It tidies up if we write $I = A\,\rho_g^2$, which defines the radius of gyration $\rho_g$: the distance from the axis at which all the area could be gathered and give the same $I$. The areas cancel, and

$$\sigma_{cr} = \frac{P_{cr}}{A} = \frac{\pi^2 E\,A\,\rho_g^2}{A\,(KL)^2} = \frac{\pi^2 E}{(KL/\rho_g)^2}$$

The ratio $KL/\rho_g$ is the [[slenderness-ratio]], the effective length measured in units of how spread out the cross-section is. A long thin column has a large one and buckles at a stress far below yield. A short stubby one has a small one, and for it the formula gives a $\sigma_{cr}$ above the yield strength, which can't be right. Such a column crushes before it ever gets the chance to buckle. So the Euler formula holds only while $\sigma_{cr}$ comes out below yield, and in practice you work out both loads and see which comes first.

:::example[A tube strut: buckle or crush?]
A strut is made of aluminum 6061 tube, pinned at both ends, with $L = 2\,\text{m}$, radius $r = 50\,\text{mm}$ and wall $t = 2\,\text{mm}$. The alloy has $E = 69\,\text{GPa}$ and $\sigma_y = 275\,\text{MPa}$. What load can it take?

---

We need two things about the cross-section. A thin-walled tube has all its material at about the distance $r$ from the axis, and its second moment of area is $I = \pi r^3 t$. Its area is the circumference times the wall:

$$\begin{aligned} I &= \pi r^3 t = \pi \times 50^3 \times 2 = 7.85\times10^5\,\text{mm}^4 \\ A &= 2\pi r t = 628\,\text{mm}^2 \end{aligned}$$

I'll keep lengths in millimeters and $E$ in MPa, which is N/mm², so the load comes out in newtons. The ends are pinned, so $K = 1$:

$$P_{cr} = \frac{\pi^2 \times 69{,}000 \times 7.85\times10^5}{(2{,}000)^2} = 1.34\times10^5\,\text{N} = 134\,\text{kN}$$

The load that would crush it by yielding is the yield strength times the area, $P_y = \sigma_y A = 275 \times 628 = 1.73\times10^5\,\text{N} = 173\,\text{kN}$.

So buckling comes first, at $134\,\text{kN}$. The stress in the wall at that moment is $134{,}000/628 = 213\,\text{MPa}$, still below yield. The strut lets go with its material at about three-quarters of its strength.

The stress formula agrees. For a thin tube $\rho_g^2 = I/A = r^2/2$, so $\rho_g = 35.36\,\text{mm}$, the slenderness ratio is $2{,}000/35.36 = 56.6$, and $\pi^2 \times 69{,}000/56.6^2 = 213\,\text{MPa}$.
:::

```problem
id: euler-load
level: 1
quick: true
cases:
  - {ends: "pinned at both ends", K: 1}
  - {ends: "fixed at one end and free at the other", K: 2}
  - {ends: "fixed at one end and pinned at the other", K: 0.7}
  - {ends: "fixed at both ends", K: 0.5}
params:
  r: {range: [25, 60], step: 5}
  t: {range: [1, 3], step: 0.5}
  L: {range: [1, 3], step: 0.5}
derived:
  I: pi * r^3 * t
  Pcr: pi^2 * 70000 * I / (K * L * 1000)^2 / 1000
  scr: Pcr * 1000 / (2 * pi * r * t)
require: scr <= 250
prompt: |
  A thin-walled aluminum tube ($E = 70\,\text{GPa}$) of mean radius ${{r}}\,\text{mm}$ and wall ${{t}}\,\text{mm}$ is used as a column ${{L}}\,\text{m}$ long, {{ends}}. What is its Euler buckling load?
answer: Pcr
unit: kN
hints:
  - For a thin-walled tube $I = \pi r^3 t$. The length that goes in the formula is the effective length $KL$, and for these ends $K = {{K}}$.
  - Keep every length in mm and write $E$ in MPa. The load then comes out in newtons.
solution: |
  First the second moment of area of the tube, with the radius and the wall both in millimeters:

  $$I = \pi r^3 t = \pi \times {{r}}^3 \times {{t}} \approx {{I:5}}\,\text{mm}^4$$

  A column {{ends}} has $K = {{K}}$, so the length that behaves as a pinned column is ${{K}} \times {{L}}\,\text{m}$. Put it in millimeters, with $E = 70{,}000\,\text{MPa}$, and the load comes out in newtons, which we divide by 1,000 for kilonewtons:

  $$P_{cr} = \frac{\pi^2 E I}{(KL)^2} = \frac{\pi^2 \times 70{,}000 \times {{I:5}}}{({{K}} \times {{L}}\times1{,}000)^2}\,\text{N} \approx {{Pcr:4}}\times10^3\,\text{N} = {{Pcr:4}}\,\text{kN}$$

  Spread over the wall's area $2\pi r t$, that load is a stress of ${{scr:3}}\,\text{MPa}$, which is below the yield strength of a structural aluminum alloy, so the tube does buckle before it crushes and the Euler formula applies.
```

```problem
id: euler-symbolic
type: expression
level: 1
vars: {E: [50000, 200000], I: [1e5, 1e7], K: [0.5, 2], L: [500, 3000]}
prompt: |
  Write the Euler buckling load of a column with modulus `E`, second moment of area `I`, effective-length factor `K` and length `L`.
answer: pi^2 * E * I / (K * L)^2
answerTex: \frac{\pi^2 E I}{(K L)^2}
solution: |
  For a column pinned at both ends, the bowed shape is half a sine wave, $y = A\sin(\pi x/L)$. Put that into $EI\,y'' = -P\,y$. Differentiating the sine twice brings out $-(\pi/L)^2$, so the equation holds only if $EI\,(\pi/L)^2 = P$, which is $P_{cr} = \pi^2 EI/L^2$. Any other way of holding the ends behaves like a pinned column of effective length $KL$, so $KL$ takes the place of $L$:

  $$P_{cr} = \frac{\pi^2 E I}{(K L)^2}$$
```

```problem
id: buckle-or-crush
level: 2
params:
  r: {range: [20, 60], step: 5}
  t: {range: [1, 3], step: 0.5}
  L: {range: [0.5, 3], step: 0.5}
derived:
  I: pi * r^3 * t
  A: 2 * pi * r * t
  Pcr: pi^2 * 69000 * I / (L * 1000)^2 / 1000
  Py: 275 * A / 1000
  Pf: min(Pcr, Py)
prompt: |
  A pinned–pinned aluminum 6061 tube ($E = 69\,\text{GPa}$, $\sigma_y = 275\,\text{MPa}$) has mean radius ${{r}}\,\text{mm}$, wall ${{t}}\,\text{mm}$ and length ${{L}}\,\text{m}$. What compressive load will it carry before it fails, by buckling or by yielding, whichever comes first?
answer: Pf
unit: kN
hints:
  - There are two loads to work out, the Euler load $\pi^2 EI/L^2$ and the crushing load $\sigma_y A$. The tube fails at the smaller of them.
solution: |
  We don't know yet which way it fails, so we work out both loads. The section first: $I = \pi r^3 t \approx {{I:5}}\,\text{mm}^4$ and $A = 2\pi r t \approx {{A:5}}\,\text{mm}^2$.

  Euler, with the ends pinned so that $K = 1$: $P_{cr} = \dfrac{\pi^2 \times 69{,}000 \times {{I:5}}}{({{L}}\times1{,}000)^2}\,\text{N} \approx {{Pcr:4}}\times10^3\,\text{N} = {{Pcr:4}}\,\text{kN}$.

  Yield, the strength times the area: $P_y = 275 \times {{A:5}}\,\text{N} \approx {{Py:4}}\times10^3\,\text{N} = {{Py:4}}\,\text{kN}$.

  Whichever is smaller is reached first, so the tube carries $P = {{Pf:4}}\,\text{kN}$. If $P_{cr}$ came out above $P_y$, the strut is short enough to crush. If it came out below, the strut is slender and it buckles.
```

## Thin shells: why the wall wrinkles

A rocket tank is a thin cylinder standing on its end with the rest of the rocket on top of it, and it can buckle in a way a column can't. The wall itself wrinkles into a pattern of small dimples, at a compressive stress far below yield, while the cylinder as a whole stays straight. This is [[shell-buckling|shell buckling]], and it's what happened to the can.

The full theory of shells is heavy, but we can see where the answer comes from with what we already have. Cut out, in your head, a narrow strip of the wall running along the axis. It's a thin column under compression, and left to itself it would buckle at almost nothing. It isn't left to itself, though. It's part of a cylinder, and when a patch of it bulges outward by a small distance $w$, the ring of wall running around the tank at that height has to grow from radius $r$ to $r + w$. Its circumference stretches by the fraction $\varepsilon = w/r$, and a stretched ring pulls back.

::figure[Why the wall of a cylinder is stiffer than a loose strip. Where a strip of the wall bulges outward, the ring of wall at that height has to stretch, and it pulls the strip back in.]{src="figures/buckling-shell-strip.svg" alt="A cylinder seen from the side, with a narrow strip of its wall shaded and bulging outward by w under the axial load, and the same cylinder seen from above, where the ring at the bulge has grown from radius r to r plus w and pulls back inward."}

How hard? The strain $w/r$ makes a hoop stress $E\,w/r$ in the ring. And we know from [the last lesson](lesson:pressure-vessels) what pressure goes with a hoop stress, because $\sigma_{\text{hoop}} = p\,r/t$ works in both directions: a hoop stress $\sigma$ in a wall presses inward like a pressure $\sigma\,t/r$. So the bulge is pushed back with a pressure

$$p = \frac{E\,w}{r}\cdot\frac{t}{r} = \frac{Et}{r^2}\,w$$

A restoring push proportional to the displacement is a spring. Every bit of the wall is sitting on a bed of springs, of stiffness $k = Et/r^2$ per unit area, made out of the hoops (a new $k$: a stiffness, not the column's $k$ of the first section). A dimple inward squeezes the ring and is pushed back out the same way.

So our strip has two things holding it straight, its own bending stiffness and the springs, and here's the interesting part: they object to opposite kinds of wrinkle. Bending resists short, sharp wrinkles most, because a short wave means tight curvature. The springs resist long wrinkles most, because a long bulge pushes a lot of ring outward. Somewhere in between is a wavelength that the two together resist least, and that's where the wall goes.

We can already guess how the answer scales. At the wavelength of least resistance the two contributions come out equal (the derivation below shows it), and when two things trade off like that the result goes as their geometric mean, $\sqrt{kD}$, where $D$ is the strip's bending stiffness per unit width. A strip of unit width and thickness $t$ has $I = t^3/12$, so $D$ goes as $Et^3$, and the springs are $Et/r^2$:

$$\sqrt{kD} \;\sim\; \sqrt{\frac{Et}{r^2}\cdot Et^3} = \frac{E\,t^2}{r}$$

That's a force per unit width of wall. Divide by the thickness to get a stress and we have $E\,t/r$. The number in front takes some algebra, and that's in the derivation too. For a perfect cylinder the classical result is

$$\sigma_{cl} = \frac{E}{\sqrt{3(1-\nu^2)}}\,\frac{t}{r} \approx 0.6\,E\,\frac{t}{r}$$

where $\nu \approx 0.3$ is Poisson's ratio.

## Where the 0.6 comes from

The scaling argument gave us $E\,t/r$ and left the number in front open. Getting it means finding the wavelength the wall actually picks, and that's a short calculation with a minimum in it.

:::derivation[Why the answer is $0.6\,E\,t/r$]
Treat a strip of wall of unit width as a column resting on the spring bed of stiffness $k$. Its bending stiffness is $D = Et^3/12(1-\nu^2)$, which is $EI$ for a unit-width strip, $Et^3/12$, with a factor $1/(1-\nu^2)$ because a strip that's part of a wide sheet can't narrow and widen freely as it bends.

Let the wrinkle be a sine wave of half-wavelength $\lambda$, $w = A\sin(\pi x/\lambda)$, and write $s = (\pi/\lambda)^2$ to save ink. The compressive force per unit width, $N$, bends the strip with a moment $N\,w$, just as $P\,y$ bent the column. Two things resist it. One is the strip's own bending, $D\,w''$, and differentiating the sine twice multiplies it by $-s$, so that has size $D\,s\,w$. This is the Euler result again, $D(\pi/\lambda)^2$, with $\lambda$ in place of $L$ and $D$ in place of $EI$. The other is the springs. They push sideways with $k\,w$ per unit length, and a sideways load has to be integrated twice along a beam to give its moment. Integrating a sine twice divides it by $s$, so the springs supply a moment of size $(k/s)\,w$. Balance the three and cancel $w$:

$$N = D\,s + \frac{k}{s}$$

The first term is large for short waves (large $s$) and the second for long ones, as we said. The wall buckles at whichever wavelength makes $N$ smallest. Differentiate with respect to $s$ and set it to zero: $D - k/s^2 = 0$, so $s = \sqrt{k/D}$. Put that back and each term comes out as $\sqrt{kD}$, so the two are equal there:

$$N_{cr} = 2\sqrt{kD} = 2\sqrt{\frac{Et}{r^2}\cdot\frac{Et^3}{12(1-\nu^2)}} = \frac{2}{\sqrt{12(1-\nu^2)}}\,\frac{E t^2}{r} = \frac{E t^2}{r\sqrt{3(1-\nu^2)}}$$

since $2/\sqrt{12} = 1/\sqrt3$. Dividing by $t$ gives the stress above, and with $\nu = 0.3$ the square root is 1.65, so the number in front is 0.6.

The same minimum gives the size of the wrinkles. From $s = \sqrt{k/D}$ the preferred full wavelength, $2\lambda$, works out to about $3.5\sqrt{rt}$. For the Falcon 9 tank that's only about 0.3 m, on a tank 3.66 m across, so the wall would wrinkle into many small dimples.
:::

So the buckling stress is proportional to $E$ and to the thinness ratio $t/r$, and once again the yield strength isn't in it. A stronger alloy buys nothing here.

Let's try it on the Falcon 9 first-stage tank, which has a wall about 4.7 mm thick on a radius of 1.83 m. That's $t/r = 4.7/1{,}830 = 0.00257$, and for aluminum–lithium, with $E = 76\,\text{GPa}$,

$$\sigma_{cl} \approx 0.6 \times 76{,}000\,\text{MPa} \times 0.00257 \approx 117\,\text{MPa}$$

The alloy's yield strength is about 550 MPa. So a smooth wall that thin would buckle at about a fifth of the stress the metal could otherwise carry. You might think of steel, since its $E$ is more than twice as high. But steel is also nearly three times as dense, and when we work it out per kilogram, at the end of the next section, it does no better.

## Imperfections and the knockdown factor

I've been saying "a perfect cylinder", and I have to take it back now, because nobody has ever built one. The classical value is only an upper limit. Real thin shells buckle at a fraction of it, often less than half, and the reason is that this kind of collapse is extremely sensitive to imperfections. A dent a fraction of the wall thickness deep is enough to start it. And once one dimple forms, the shell snaps through into a crumpled shape of much lower energy, with nothing to stop it on the way. That's the soda can going all at once when the pencil touches it.

Nobody can calculate this from first principles for a real tank with its real dents. What engineers do is test shells, see how far below the classical value they fail, and multiply the formula by an empirical [[knockdown-factor]] $\gamma$.

:::key[Shell buckling estimate]
$$\sigma_{cr} \approx 0.6\,\gamma\,E\,\frac{t}{r}$$

This is an engineering estimate, with $\gamma \approx 0.2$ to $0.5$ for an unpressurized cylinder. The knockdown factor depends on $r/t$, on how the shell was made and on the test data behind it. NASA's SP-8007 gives design curves, and real vehicles use values based on tests.
:::

With $\gamma = 0.3$ the Falcon 9 estimate drops from 117 MPa to about $35\,\text{MPa}$.

How thick does that make the wall? Let's size it both ways and compare. Say the tank carries a line load $N$, a force per unit length of circumference, so the stress in a wall of thickness $t$ is $N/t$. For strength, with a safety factor of 1.25 on yield, we need $1.25\,N/t \le \sigma_y$, and solving for the thickness,

$$t_y = \frac{1.25\,N}{\sigma_y}$$

For buckling I'll use a factor of 1.4, and now the allowable stress itself depends on $t$: we need $1.4\,N/t \le 0.6\,\gamma E\,t/r$. Multiply both sides by $t$ and divide by $0.6\gamma E/r$ to get $t^2 \ge 1.4\,N r/(0.6\gamma E)$, so

$$t_b = \sqrt{\frac{1.4\,N\,r}{0.6\,\gamma\,E}}$$

:::example[Thickness for strength versus for buckling]
A compressive load of $5\,\text{MN}$ (an illustrative figure) acts on the Al–Li wall of radius $r = 1.83\,\text{m}$, with $\gamma = 0.3$. Compare the thickness needed against yield with that needed against buckling.

---

The load is spread around the circumference, so the line load is $N = 5\times10^6 / (2\pi \times 1.83) \approx 4.35\times10^5\,\text{N/m} = 435\,\text{kN/m}$.

Against yield, $t_y = 1.25 \times 435{,}000 / (550\times10^6) = 1.0\times10^{-3}\,\text{m}$, or $1.0\,\text{mm}$.

Against buckling,

$$t_b = \sqrt{\frac{1.4 \times 435{,}000 \times 1.83}{0.6 \times 0.3 \times 76\times10^9}} \approx \sqrt{8.1\times10^{-5}\,\text{m}^2} = 9.0\times10^{-3}\,\text{m} = 9.0\,\text{mm}$$

Buckling asks for nine times the thickness that strength does. A smooth shell sized this way is very heavy, with eight-ninths of its metal there only to keep the wall from wrinkling, and that's the reason launch vehicles don't rely on a smooth wall alone.
:::

Now we can settle the question about steel. Look at how the two thicknesses depend on the load: $t_y$ is proportional to $N$, but $t_b$ only to $\sqrt N$, so the mass of a buckling-sized smooth shell goes as $\sqrt N$. And look at how $t_b$ depends on the material. Only $E$ is in it, as $1/\sqrt E$. The wall's mass per unit area is the density times the thickness, $\rho\,t_b$, so for a given load and radius the material comes in only through the combination $\rho/\sqrt{E}$, and smaller is better.

| Material | $\rho$ (kg/m³) | $E$ (GPa) | $\rho/\sqrt{E}$ |
|:--|:--:|:--:|:--:|
| Aluminum–lithium | 2,700 | 76 | 310 |
| Stainless steel | 7,900 | 195 | 566 |

By this measure aluminum beats steel by a factor of about 1.8 for a smooth shell. Steel's extra stiffness comes in under a square root, and its extra density doesn't. That comparison is for buckling, at room temperature. The materials lesson shows what cryogenic temperatures and reentry heating do to the two metals.

```problem
id: shell-buckling-stress
level: 2
cases:
  - {mat: "aluminum–lithium", E: 76}
  - {mat: "stainless steel", E: 195}
  - {mat: "titanium", E: 114}
params:
  r: {range: [1, 4.5], step: 0.25}
  t: {range: [2, 8], step: 0.5}
  g: {choice: [0.2, 0.3, 0.4, 0.5]}
derived:
  sc: 0.6 * E * 1000 * t / (r * 1000)
  scr: g * sc
prompt: |
  A smooth unpressurized cylinder of {{mat}} ($E = {{E}}\,\text{GPa}$) has radius ${{r}}\,\text{m}$ and wall ${{t}}\,\text{mm}$. Estimate its axial buckling stress from $\sigma_{cr} \approx 0.6\,\gamma\,E\,t/r$ with a knockdown factor $\gamma = {{g}}$.
answer: scr
unit: MPa
hints:
  - $t/r$ is a ratio of two lengths, so put both in the same unit before you divide.
solution: |
  The wall is given in millimeters and the radius in meters, so write the radius as ${{r}} \times 1{,}000\,\text{mm}$ to make $t/r$ a pure number. With $E$ in MPa the stress comes out in MPa:

  $$\sigma_{cr} = 0.6 \times {{g}} \times {{E}}{,}000\,\text{MPa} \times \frac{ {{t}} }{ {{r}} \times 1{,}000 } = {{scr:4}}\,\text{MPa}$$

  Leave out $\gamma$ and you get the classical value for a perfect shell, ${{sc:4}}\,\text{MPa}$. The knockdown factor covers the gap between that and what real shells do.
```

```problem
id: thickness-for-buckling
level: 3
params:
  N: {range: [200, 800], step: 50}
  r: {range: [1.5, 3], step: 0.25}
  g: {choice: [0.25, 0.3, 0.4]}
derived:
  ty: 1.25 * N * 1000 / 550e6 * 1000
  tb: sqrt(1.4 * N * 1000 * r / (0.6 * g * 76e9)) * 1000
  ratio: tb / ty
prompt: |
  An unpressurized smooth Al–Li cylinder ($E = 76\,\text{GPa}$, $\sigma_y = 550\,\text{MPa}$) of radius ${{r}}\,\text{m}$ carries an axial line load of ${{N}}\,\text{kN/m}$ (force per meter of circumference). Size the wall twice: once so that $1.25N/t \le \sigma_y$ (strength), and once so that $1.4N/t \le 0.6\gamma E\,t/r$ with $\gamma = {{g}}$ (buckling). How many times thicker must the buckling-sized wall be?
answer: ratio
tolerance: 0.03
hints:
  - Solve each condition for $t$. Strength gives $t_y = 1.25\,N/\sigma_y$. In the buckling condition $t$ is on both sides, so it gives $t_b^2 = 1.4\,N r/(0.6\gamma E)$.
solution: |
  Work in newtons, meters and pascals, and convert to millimeters at the end. For strength the stress $N/t$, with its factor of 1.25, has to stay under yield:

  $$t_y = \frac{1.25 \times {{N}}\times10^3}{550\times10^6}\,\text{m} = {{ty:4}}\times10^{-3}\,\text{m} = {{ty:4}}\,\text{mm}$$

  For buckling the allowable stress depends on $t$ too, so $t$ comes out under a square root:

  $$t_b = \sqrt{\frac{1.4 \times {{N}}\times10^3 \times {{r}}}{0.6 \times {{g}} \times 76\times10^9}}\,\text{m} = {{tb:4}}\times10^{-3}\,\text{m} = {{tb:4}}\,\text{mm}$$

  And the ratio of the two:

  $$\frac{t_b}{t_y} \approx {{ratio:3}}$$

  So buckling sets the thickness of this wall, and strength isn't close. Stiffeners, isogrid and pressure are all ways of closing that gap.
```

## Why pressure helps

Back to the can. Empty and open, it holds a person only until something touches it. Full and sealed, it carries more and doesn't care about the pencil. The drink itself hardly matters. What matters is the pressure inside, a few atmospheres in a can of soda, so pressure must stabilize a shell somehow. It does it in two ways, of quite different kinds, and together they're called [[pressure-stabilization]]. One follows exactly from statics. The other is known from experiment.

The exact one first. In [the last lesson](lesson:pressure-vessels) we found that pressure puts an axial stress $pr/2t$ in the wall of a closed tank, and that stress is a tension. Here that's a help, because buckling needs compression, and whatever compression the stack above puts into the wall has to cancel that tension before any is left over.

It's clearest in terms of forces. The pressure pushes up on the top dome with a force $p\,\pi r^2$, the pressure times the area of the circle. If the stack presses down with a total force $P$, the wall only has to carry the difference, spread over its cross-section $2\pi r t$:

$$\sigma_{\text{net}} = \frac{P - p\,\pi r^2}{2\pi r t}$$

Put in our Falcon 9 figures. At an illustrative $3.5\,\text{bar}$ the pressure force is $3.5\times10^5 \times \pi \times 1.83^2 \approx 3.7\times10^6\,\text{N} = 3.7\,\text{MN}$, which is the weight of about 380 metric tons, held up by gas.

Now take the $5\,\text{MN}$ load of the example above and put it on the real $4.7\,\text{mm}$ wall, whose cross-section $2\pi r t$ is $0.054\,\text{m}^2$. Unpressurized, a smooth wall that thin is asked for $5/0.054 = 93\,\text{MPa}$ and can give about 35, so it buckles. The pressure takes $3.7/0.054 = 69\,\text{MPa}$ of that away, and the net stress is only $93 - 69 = 24\,\text{MPa}$, comfortably under the estimate.

The second effect is the one known from experiment. Besides carrying load, the pressure pushes outward on every dent in the wall and works against a dimple forming, and since dents and dimples are what the knockdown factor is about, $\gamma$ itself goes up. Tests show it rising toward 1 as the pressure increases, though never quite getting there. I'm not going to give you a formula for that. Any number for the gain should come from published design curves based on tests, never from an estimate.

Some tanks have been built to lean on this completely, with walls so thin that they can stand only when pressurized. The Atlas missile, the Centaur upper stage and similar "balloon" vehicles used stainless-steel skins reported to be around a millimeter thick or less, held rigid by the pressure inside and kept pressurized even when empty. The other side of that is a warning about every thin-walled stage: empty and unpressurized is when it's most fragile.

```problem
id: pressure-net-stress
level: 2
quick: true
params:
  P: {range: [3, 6], step: 0.5}
  r: {range: [1.5, 2.5], step: 0.1}
  t: {range: [4, 8], step: 0.5}
  p: {range: [2, 4], step: 0.5}
derived:
  s0: P * 1e6 / (2 * pi * r * t / 1000) / 1e6
  rel: p * 1e5 * pi * r^2 / 1e6
  sn: (P - rel) * 1e6 / (2 * pi * r * t / 1000) / 1e6
require: P > 1.2 * rel
prompt: |
  A closed tank of radius ${{r}}\,\text{m}$ and wall ${{t}}\,\text{mm}$ carries an axial compressive load of ${{P}}\,\text{MN}$ while pressurized to ${{p}}\,\text{bar}$ gauge. What is the net axial compressive stress in the wall?
answer: sn
unit: MPa
hints:
  - The pressure on the end dome holds up $p\,\pi r^2$ of the load. Take that off first, then divide what's left by the wall's area, $2\pi r t$.
solution: |
  The pressure pushes on the end dome and carries part of the load by itself. With the pressure in pascals ($1\,\text{bar} = 10^5\,\text{Pa}$), that part is $p\,\pi r^2 = {{p}}\times10^5 \times \pi \times {{r}}^2 = {{rel:5}}\times10^6\,\text{N} = {{rel:5}}\,\text{MN}$.

  The wall carries only the rest, spread over its cross-section $2\pi r t$, with the wall thickness in meters:

  $$\sigma_{\text{net}} = \frac{P - p\pi r^2}{2\pi r t} = \frac{ ({{P}} - {{rel:5}})\times10^6 }{ 2\pi \times {{r}} \times {{t}}\times10^{-3} } \approx {{sn:4}}\times10^6\,\text{Pa} = {{sn:4}}\,\text{MPa}$$

  Without the pressure the wall would have to carry the whole load, ${{s0:4}}\,\text{MPa}$.
```

## Stiffening a shell

A smooth wall nine times thicker than strength needs is a poor answer, and we now know enough to find better ones.

:::think
Look at $t_b = \sqrt{1.4 N r/(0.6\gamma E)}$ and at the picture behind it, a strip that bends and wrinkles. Can you think of three ways to carry a given compressive line load without making a smooth wall nine times thicker?

---

1. Give the wrinkles less room. Stiffeners at a spacing $b$ cut the skin into small panels, and a wrinkle has to fit inside one. The buckling stress of a panel scales as $E(t/b)^2$, so halving the spacing makes each panel four times harder to buckle.
2. Move material away from the skin, as we did for beams. Bending stiffness comes from material far from the middle of the wall, so a thin skin with deep ribs has far more of it per kilogram than a thick smooth one.
3. Add pressure, which both takes away part of the compression and raises $\gamma$.
:::

All three are used, often together. The oldest way is the one from aircraft fuselages: stiffeners called [[stringer]]s run along the length of the cylinder, crossed, usually, by ring frames that run around it. A newer one is [[isogrid]]. You start with a thick plate and machine most of it away, leaving a thin skin with a lattice of ribs standing on it in equilateral triangles. Because of the triangles it's equally stiff in every direction, and it's used on many launch-vehicle tanks. The figure shows both, seen from inside the tank.

::figure[Two stiffened walls, laid flat and seen from inside. Stringers and frames (left) and isogrid ribs (right) cut the skin into small panels, and they stand material off the skin's midplane, where it adds the most bending stiffness.]{src="figures/buckling-stiffened-skins.svg" alt="Two ways of stiffening a thin tank wall, each seen from inside the tank with the skin laid flat, and in section below. Left: stringers running along the length, crossed by ring frames around the circumference, attached to a thin skin. Right: isogrid, a lattice of ribs in equilateral triangles left standing when a thick plate is machined down to a thin skin."}

A third way is the sandwich panel, two thin skins bonded to a light core that holds them apart.

One more piece of tank structure belongs here, though it saves mass in a different way. A common dome lets two tanks share one bulkhead. That saves the mass of a whole dome, and also the length of structure that would otherwise be needed to join two separate tanks. It has a price: the shared dome has to stand the pressure difference across it, in every case, including the one where one tank is empty and the other full.

Stringers, isogrid and sandwich walls are all after the same thing, more bending stiffness for little more mass. It's what we found for the tube in [the beams lesson](lesson:beams-bending), done to a shell.

```problem
id: why-strong-alloy-fails
type: self
level: 3
prompts:
  - |
    A colleague proposes switching a thin unpressurized tank wall from aluminum to a titanium alloy that is 60% stronger, to avoid buckling. Using the shell buckling formula, explain whether this will work, and suggest what would.
  - |
    Explain why making a thin shell out of a stronger material does not raise its buckling load, and name two design changes that do.
rubric:
  - Buckling stress $\sigma_{cr} \approx 0.6\gamma E t/r$ contains the modulus $E$, not the yield strength
  - A stronger alloy with a similar or higher $E$ does not help (titanium is stiffer than aluminum but also much denser, so mass is not saved)
  - Effective changes are thicker or stiffened skin (stringers, isogrid), a smaller radius, or internal pressure
solution: |
  Look at what's in the formula, $\sigma_{cr} \approx 0.6\gamma E\,t/r$: the modulus $E$ and the ratio $t/r$, and no yield strength anywhere. Strength doesn't come into it because the shell fails by losing its stability, with the material nowhere near overloaded. So a stronger alloy of similar stiffness buckles at the same stress. Take titanium in place of aluminum. It's stiffer, which does help a wall of the same thickness, but it's also more than 60% denser, so that wall is heavier. Per kilogram titanium does worse than aluminum, because the mass of a smooth shell carrying a given load goes as $\rho/\sqrt{E}$.

  What does work is a thicker wall or, better, stiffeners or isogrid, which add bending stiffness for little mass. A smaller radius helps, and so does keeping the shell pressurized.
```

:::recap
- Buckling is a failure of stability: the column or shell finds a sideways way to deform. The load at which it happens depends on the stiffness $E$, not on the strength.
- A pinned–pinned column buckles at $P_{cr} = \pi^2 EI/L^2$, from $EI\,y'' = -P\,y$. The effective-length factor $K$ covers other end conditions ($K = 2$ fixed–free, $0.5$ fixed–fixed). Slender columns buckle and stubby ones crush.
- A thin cylinder buckles at about $0.6\,\gamma E\,t/r$, with a knockdown factor $\gamma \approx 0.2$ to $0.5$ (an engineering estimate). For a rocket tank that's far below yield, so buckling sets the wall thickness.
- Internal pressure helps in two ways: its force $p\pi r^2$ on the domes carries part of the axial load, and it raises the effective knockdown factor.
- Stringers, ring frames, isogrid and sandwich walls gain bending stiffness per kilogram, the same principle as the tube. A common dome saves a bulkhead and the structure between two tanks.
:::
