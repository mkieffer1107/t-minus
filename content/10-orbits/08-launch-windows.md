---
id: launch-windows
title: Launch Windows and Azimuth
summary: When, and in which direction, to launch from a rotating planet to reach a chosen orbit.
minutes: 95
prereqs:
  - oberth-plane-changes
  - reference-frames
exercises:
  - reference-frames
  - rocket-equation
  - orbital-elements
  - oberth-plane-changes
objectives:
  - Compute the launch azimuth for a target inclination from a given latitude
  - Account for the Earth's rotation in the velocity the launch vehicle has to reach
  - Explain why some orbits allow only instantaneous launch windows
  - Explain what a parking orbit buys over direct ascent, and work out how long the coast in it has to last
practice:
  - south-from-vandenberg
  - how-wide-is-the-window
  - table-without-the-spin
  - scrubbed-at-dawn
  - payload-over-the-poles
  - coast-to-the-equator
  - twenty-minutes-late
terms:
  - launch-window
  - launch-azimuth
  - parking-orbit
  - direct-ascent
  - instantaneous-window
notes: "cos i = cos φ sin β. ISS (51.64°) from the Cape (28.5° N): azimuth ≈ 44.9° (inertial). Rotating-Earth
  correction as a worked vector problem. Range-safety constraints as an aside. Earth R = 6378 km, sidereal
  day 86,164 s, equatorial surface speed 465 m/s."
---

When a crew launches to the International Space Station, the [[launch-window]] isn't an afternoon, or even an hour. It's one second. If the countdown holds at T-minus 30 seconds and the hold runs for a minute, everyone goes home and tries again tomorrow.

That seems absurdly strict for a machine that can steer, and the strictness doesn't come from the rocket at all. The station's orbit is a plane that stays fixed against the stars. The launch pad is bolted to a planet that turns underneath that plane, and the pad lies in the plane for only an instant, twice a day. In the [last lesson](lesson:oberth-plane-changes) we found that swinging an orbit into the right plane after the fact costs about 130 m/s for every degree, which is far more than most spacecraft can afford. So the plane has to be right from the start, and the two things we get to choose are the direction we launch in and the moment we go.

## The direction of launch

Start with direction. The [[launch-azimuth]] $\beta$ is the compass heading of the rocket's velocity at the moment it reaches orbit, measured clockwise from north, so 90° is due east and 180° is due south. (It's the angle we called $A_z$ in [reference frames](lesson:reference-frames).)

We already know one case. In the [previous lesson](lesson:oberth-plane-changes) we saw that a launch due east from latitude $\phi$ gives an [[inclination]] $i = \phi$, and that's the lowest inclination you can get from that site without paying for a plane change. If you swing the heading away from east, toward north or toward south, the plane tilts further. By how much?

We got the answer once before, out of ENU vectors, when we were choosing reference frames. Here's how I'd think about it before writing any vectors at all. The inclination is the tilt of the orbit's plane relative to the equator, which is the same as the tilt of the orbit's *normal* (the direction perpendicular to the plane) away from the Earth's axis. So $\cos i$ is just the component of the unit normal along the axis. Now break the direction of flight into an eastward part and a northward part, with sizes $\sin\beta$ and $\cos\beta$, and ask what each part does to the normal.

:::think
Set up axes at the moment of insertion, with the vehicle at latitude $\phi$: $\hat{\mathbf z}$ along the Earth's rotation axis, the vehicle at $\hat{\mathbf r} = (\cos\phi, 0, \sin\phi)$, local east $\hat{\mathbf e} = (0, 1, 0)$ and local north $\hat{\mathbf n} = (-\sin\phi, 0, \cos\phi)$. The direction of the velocity is $\hat{\mathbf v} = \sin\beta\,\hat{\mathbf e} + \cos\beta\,\hat{\mathbf n}$. The inclination is the angle between the orbit normal $\hat{\mathbf r}\times\hat{\mathbf v}$ and $\hat{\mathbf z}$. Find $\cos i$.

```formula
lhs: \cos i
answer: sin(beta) * cos(phi)
vars: [beta, phi]
symbols: {beta: \beta, phi: \phi}
catch:
  - answer: cos(beta) * cos(phi)
    say: The azimuth is measured from north. Try it on a launch due east, where the inclination has to be the latitude.
  - answer: sin(beta) * sin(phi)
    say: Try it from a pad on the equator, launching due east. That orbit stays over the equator.
```

---

You can nearly see it without any algebra. The northward part of the flight does nothing to the axial component. The vehicle's position and the local north direction both lie in the plane of the site's meridian, the vertical slice through the poles and the site, so the normal you'd get from flying straight north is perpendicular to that slice. It points due west along the equator and has no component along the axis at all, which is why a launch due north gives a polar orbit. The eastward part is the due-east launch we already understand, whose normal is tipped away from the axis by exactly the latitude, so its axial component is $\cos\phi$. Weight that by how much of the flight is eastward and we should get $\cos\phi\,\sin\beta$.

Now the vectors. The cross product is linear, so $\hat{\mathbf r}\times\hat{\mathbf v} = \sin\beta\,(\hat{\mathbf r}\times\hat{\mathbf e}) + \cos\beta\,(\hat{\mathbf r}\times\hat{\mathbf n})$, and we only need the two pieces:

$$\hat{\mathbf r}\times\hat{\mathbf e} = (-\sin\phi,\, 0,\, \cos\phi), \qquad \hat{\mathbf r}\times\hat{\mathbf n} = (0,\, -1,\, 0)$$

Only the first has a $z$ component, and it's $\cos\phi$, just as the picture said. The second points along $-\hat{\mathbf y}$, due west. Since $\hat{\mathbf r}$ and $\hat{\mathbf v}$ are perpendicular unit vectors, their cross product is itself a unit vector, so its $z$ component is $\cos i$ with no normalizing to do:

$$\cos i = \sin\beta\,\cos\phi$$
:::

Before trusting it, try the two cases we can answer without any algebra. Due east is $\beta = 90°$, $\sin\beta = 1$, and we get $\cos i = \cos\phi$, so $i = \phi$. Good. Due north is $\beta = 0$, $\sin\beta = 0$, so $\cos i = 0$ and $i = 90°$, a polar orbit. Also good.

There's a second way to see the same result, drawn on the globe itself. Take three points on the Earth's surface: the node, where the orbit's track crosses the equator going north; the launch site; and the point on the equator directly south of the site. Join them along the equator, along the site's meridian and along the orbit's track, and you have a triangle on the sphere. Its angle at the node is $i$, its angle at the site is $\beta$, its side along the meridian is the latitude $\phi$, and its corner on the equator is a right angle, because meridians cross the equator square. For a right spherical triangle, $\cos i = \cos\phi\sin\beta$ is one of the standard relations of spherical trigonometry (Napier's rules), and it's the vector calculation above in another dress.

::figure[The launch-azimuth triangle on the sphere. The orbit's track crosses the equator at the node at angle $i$ and passes over the launch site at azimuth $\beta$; with the site's latitude $\phi$ and the right angle on the equator, these satisfy $\cos i = \cos\phi\sin\beta$.]{src="figures/launch-windows-azimuth-triangle.svg" alt="The Earth as a sphere with the equator, the meridian through the launch site, and the ground track of the target orbit, which crosses the equator northbound at the node at the inclination i. The launch site lies on the orbit's track at latitude phi. At the site, the launch azimuth beta is the angle between local north and the direction of the track. The node, the launch site and the point on the equator directly south of the site form a spherical triangle with a right angle on the equator, which gives cos i equals cos phi times sin beta."}

## Finding the heading

The relation we've just found, $\cos i = \cos\phi\,\sin\beta$, goes from a heading to the inclination it gives. In practice we know the inclination we want and need the heading, so we turn it around:

:::key[Launch azimuth]
$$\cos i = \cos\phi\,\sin\beta \qquad\Longleftrightarrow\qquad \sin\beta = \frac{\cos i}{\cos\phi}$$

A launch due east ($\beta = 90°$) gives $i = \phi$. A launch due north or due south gives $i = 90°$, a polar orbit. If $i < \phi$ there is no solution.
:::

That last line is the equation agreeing with what we already knew. If $i < \phi$ then $\cos i > \cos\phi$, the right-hand side is bigger than 1, and no heading will do.

Now look at the arcsine. Since $\sin\beta = \sin(180° - \beta)$, every reachable inclination has **two** azimuths, one toward the north-east and one toward the south-east (or north-west and south-west, if the orbit is retrograde). They aren't a mathematical curiosity. Twice a day the Earth's turning carries the site through the orbit's plane: once under the part of the orbit that's climbing north, and once under the part that's coming back south. Launch into the first and you head north-east; launch into the second and you head south-east.

:::example[To the ISS from Florida]
The ISS orbits at $i = 51.64°$. Kennedy Space Center is at $\phi = 28.5°$ N. Find the launch azimuths.

---

The inclination is given and the heading is wanted, so it's the turned-around form we need. The orbit is inclined more steeply than the site's latitude, so we expect two answers, and both well away from due east.

$$\sin\beta = \frac{\cos 51.64°}{\cos 28.5°} = \frac{0.6206}{0.8788} = 0.7062 \quad\Longrightarrow\quad \beta = 44.9° \;\text{ or }\; 135.1°$$

Crew and cargo flights to the ISS take the north-easterly one, which runs up the east coast of the United States. Notice what this 44.9° is, though: the heading of the *inertial* velocity at orbit insertion, the velocity as seen from the stars. The rocket starts out riding on a moving pad, and the next section shows how that changes what it actually has to fly.
:::

```problem
id: launch-azimuth
level: 1
quick: true
cases:
  - {site: Cape Canaveral, lat: 28.5, imin: 31.5, imax: 57}
  - {site: Kourou, lat: 5.2, imin: 30, imax: 85}
  - {site: Baikonur, lat: 45.9, imin: 51.6, imax: 71}
  - {site: Plesetsk, lat: 62.9, imin: 66, imax: 83}
params:
  i: {range: [30, 85], step: 0.5}
require: [i >= imin, i <= imax]
derived:
  sb: cosd(i) / cosd(lat)
  beta: asind(sb)
prompts:
  - |
    A rocket is launched north-east from {{site}} (latitude ${{lat}}°$) into an orbit of inclination ${{i}}°$. What launch azimuth, in degrees east of north, must its velocity have at orbit insertion? Ignore the Earth's rotation.
  - |
    From {{site}}, at ${{lat}}°$ latitude, what north-easterly azimuth (in degrees clockwise from north) puts a satellite on an orbit inclined at ${{i}}°$? Use the inertial azimuth.
answer: beta
unit: °
abs: 0.3
hint: Use $\cos i = \cos\phi\sin\beta$, and take the solution between 0° and 90°, since the launch heads north-east.
solution: |
  Turn the launch-azimuth relation around to get $\sin\beta$, and put in the numbers:

  $$\sin\beta = \frac{\cos i}{\cos\phi} = \frac{\cos {{i}}°}{\cos {{lat}}°} = {{sb:5}} \quad\Longrightarrow\quad \beta = {{beta:3}}°$$

  That's the north-easterly answer. The south-easterly launch at $180° - \beta$ reaches the same inclination.
```

## The rotating launch pad

The [[launch-azimuth|azimuth formula]] describes the orbit, and the orbit lives in an [[inertial-frame]], the frame of the stars. The rocket doesn't start there. It starts sitting on the ground, and the ground is already moving east.

How fast? The pad is carried around a circle about the Earth's axis once per sidereal day, 86,164 s (the day measured against the stars, about four minutes shorter than the 24-hour solar day). The radius of that circle isn't the Earth's radius $R$ but the pad's distance from the axis, $R\cos\phi$, which shrinks to nothing at the poles. So

$$v_\text{rot} = \omega_E R \cos\phi, \qquad \omega_E = \frac{2\pi}{86{,}164\,\text{s}}$$

At the equator that's $2\pi \times 6{,}378{,}000\,\text{m} / 86{,}164\,\text{s} = 465\,\text{m/s}$, and at Cape Canaveral, multiplied by $\cos 28.5° = 0.879$, it's $409\,\text{m/s}$. The rocket gets this velocity for nothing just by sitting there. But it changes the sum we have to do, because what the rocket has to *add* is the inertial velocity it needs minus the velocity it already has. Both are vectors, and they don't point the same way, so the subtraction has to be done as vectors.

:::example[What the rocket actually flies to reach the ISS]
At insertion into a 400 km orbit, a vehicle bound for the ISS needs an inertial speed of $7.669\,\text{km/s}$ at azimuth $44.925°$. The Earth's surface at the Cape moves east at $0.409\,\text{km/s}$. What speed and azimuth must the vehicle reach *relative to the ground*?

---

What should we expect? Only part of the required velocity points east, so the ground's eastward push should help by somewhat less than the full 409 m/s. And taking away some of the eastward part while leaving the northward part alone should swing the heading a little toward north.

To subtract two vectors that point in different directions, the easy way is to work in components. Split the inertial velocity into its local east and north parts:

$$v_E = 7.669\sin 44.925° = 5.416\,\text{km/s}, \qquad v_N = 7.669\cos 44.925° = 5.430\,\text{km/s}$$

The ground moves purely east, so it only touches the east component:

$$v_E^\text{rel} = 5.416 - 0.409 = 5.007\,\text{km/s}, \qquad v_N^\text{rel} = 5.430\,\text{km/s}$$

Now put the two components back together, Pythagoras for the size and an arctangent for the heading (east over north, because azimuth is measured from north):

$$v^\text{rel} = \sqrt{5.007^2 + 5.430^2} = 7.386\,\text{km/s}, \qquad \beta^\text{rel} = \arctan\frac{5.007}{5.430} = 42.7°$$

Both guesses hold up. The rocket aims about 2° further north than the inertial azimuth, and the Earth's rotation saves it $7.669 - 7.386 = 0.283\,\text{km/s}$, or $283\,\text{m/s}$, which is real money but well short of the full 409.
:::

Would a pad nearer the equator have saved us more? The ground moves faster there, so you'd think so. Let's see.

:::think
Write $u = \omega_E R\cos\phi$ for the speed of the ground. The subtraction in the example amounts to

$$(v^\text{rel})^2 = (v\sin\beta - u)^2 + (v\cos\beta)^2$$

The ground is slow compared with an orbit, so keep only the first order in $u$. What does the Earth's turning save, $v - v^\text{rel}$? Then use the launch-azimuth relation $\cos i = \cos\phi\,\sin\beta$ to get rid of everything to do with the site, and leave it in terms of $\omega_E$, $R$ and $i$.

```formula
lhs: v - v^\text{rel}
answer: w * R * cos(i)
vars: [w, R, i]
symbols: {w: \omega_E}
catch:
  - answer: w * R
    say: That's how fast the ground moves at the equator. Only the part of it that points along the flight helps.
  - answer: w * R * sin(i)
    say: Try a polar orbit. Does the Earth's turning help a rocket that flies due north?
  - answer: 2 * w * R * cos(i)
    say: Look at the square root. It halves a small change.
```

---

Multiply out the first bracket, and $\sin^2\beta + \cos^2\beta = 1$ tidies up the rest:

$$(v^\text{rel})^2 = v^2 - 2vu\sin\beta + u^2$$

Drop the $u^2$ and take the root. A small change in what's under a square root is halved when it comes out, so $v^\text{rel} \approx v - u\sin\beta$, and the saving is $u\sin\beta$. Now put in $u$:

$$v - v^\text{rel} \approx \omega_E R\,\cos\phi\,\sin\beta = \omega_E R\cos i$$

The latitude has canceled. For the station that's $465 \times \cos 51.64° \approx 289\,\text{m/s}$, against the exact 283.
:::

That isn't what most people would guess. A pad near the equator does move faster, but to get into the same orbit it has to point the rocket further away from east, and the two effects cancel. So for a given inclination the site hardly matters. What a site near the equator gives you is the choice of the low inclinations, and those are where the saving is large: $\cos i$ is close to 1 for an orbit over the equator, zero for one over the poles, and after that it goes negative.

And past the poles there are orbits people want.

:::think
A sun-synchronous orbit has $i \approx 98°$, so it's slightly retrograde: it goes around a little against the Earth's spin. For a launch from Vandenberg (34.7° N), does the Earth's rotation help or hinder, and by roughly how much? And how does that compare with a launch due east from the same place?

---

It hinders. The rule we've just found says $465\cos 98° \approx -65\,\text{m/s}$, a loss. In detail, Vandenberg's pad moves east at $465\cos 34.7° \approx 380\,\text{m/s}$, and a retrograde orbit needs a small *westward* component of velocity, so the rocket first has to cancel the pad's motion and then add the westward part on top. The inertial azimuth comes from $\sin\beta = \cos 98°/\cos 34.7° = -0.169$, which gives $\beta = 189.7°$, just west of south. Doing the same component subtraction as in the example, with the same 7.669 km/s orbital speed, the speed relative to the ground comes out at about $7.74\,\text{km/s}$. That's some $74\,\text{m/s}$ more than on a non-rotating Earth (the $u^2$ we dropped is worth the other 9), and about $450\,\text{m/s}$ more than for a launch due east from the same site. Every polar and sun-synchronous launch pays something like this.
:::

```problem
id: ground-relative-speed
level: 2
cases:
  - {site: Cape Canaveral, lat: 28.5, imin: 50, imax: 57}
  - {site: Kourou, lat: 5.2, imin: 50, imax: 70}
  - {site: Baikonur, lat: 45.9, imin: 52, imax: 70}
params:
  i: {range: [50, 70], step: 1}
  z: {range: [200, 500], step: 50}
require: [i >= imin, i <= imax]
derived:
  v: sqrt(398600 / (6378 + z))
  beta: asind(cosd(i) / cosd(lat))
  vrot: 2 * pi * 6378 / 86164 * cosd(lat)
  ve: v * sind(beta)
  vn: v * cosd(beta)
  ver: ve - vrot
  vrel: sqrt(ver^2 + vn^2)
  brel: atand(ver / vn)
prompts:
  - |
    A rocket from {{site}} (latitude ${{lat}}°$) heads north-east into a ${{z}}\,\text{km}$ circular orbit inclined at ${{i}}°$. What speed must it have at insertion *relative to the rotating Earth*? Answer in km/s. ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$, sidereal day $86{,}164\,\text{s}$.)
  - |
    A vehicle is launched north-east from {{site}} ($\phi = {{lat}}°$) to a ${{z}}\,\text{km}$ circular orbit at $i = {{i}}°$. How fast must it be moving relative to the ground at burnout, in km/s? ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$, sidereal day $86{,}164\,\text{s}$.)
answer: vrel
unit: km/s
tolerance: 0.005
hints:
  - Find the inertial azimuth from $\sin\beta = \cos i / \cos\phi$, and the orbital speed from $\sqrt{\mu/r}$.
  - Split the inertial velocity into east and north components, subtract the ground's eastward speed $\omega_E R\cos\phi$ from the east one, and put them back together.
solution: |
  First the three ingredients. The circular orbital speed is $v = \sqrt{\mu/r} = {{v:.4f}}\,\text{km/s}$, the inertial azimuth from $\sin\beta = \cos i/\cos\phi$ is $\beta = {{beta:.3f}}°$, and the ground moves east at $\omega_E R\cos\phi = {{vrot:.4f}}\,\text{km/s}$.

  Split the inertial velocity into east and north parts, and take the ground's speed off the east part only:

  $$v_E = {{ve:.4f}}, \quad v_N = {{vn:.4f}} \quad\Longrightarrow\quad v_E^\text{rel} = {{ve:.4f}} - {{vrot:.4f}} = {{ver:.3f}}\,\text{km/s}$$

  Then recombine:

  $$v^\text{rel} = \sqrt{ {{ver:.3f}}^2 + {{vn:.4f}}^2 } \approx {{vrel:.3f}}\,\text{km/s}, \qquad \beta^\text{rel} = \arctan\frac{v_E^\text{rel}}{v_N} = {{brel:3}}°$$

  The tolerance is tight because the effect we're after is a saving of only a few percent of the orbital speed.
```

```problem
id: south-from-vandenberg
level: 2
params:
  i: {range: [97, 99], step: 0.1}
  z: {range: [450, 850], step: 50}
derived:
  lat: 34.7
  v: sqrt(398600 / (6378 + z))
  s: -cosd(i) / cosd(lat)
  off: asind(s)
  beta: 180 + off
  w: v * s
  n: v * cosd(off)
  u: 2 * pi * 6378 / 86164 * cosd(lat)
  wr: w + u
  offr: atand(wr / n)
  head: 180 + offr
prompt: |
  This one is half done, and you finish it.

  A rocket is going to fly from Vandenberg in California, at $34.7°$ north, into a circular orbit ${{z}}\,\text{km}$ up with an inclination of ${{i:.1f}}°$. There's only ocean to the south, so that's the way it goes. What compass heading, measured clockwise from north, should its velocity have **relative to the ground** when it reaches orbit?

  **First,** the heading in the frame of the stars. The sine is $\sin\beta = \cos {{i:.1f}}°/\cos 34.7° = -{{s:.4f}}$, and of the two headings with that sine the southerly one is

  $$\beta = 180° + {{off:.2f}}° = {{beta:.2f}}°$$

  **Second,** the velocity along that heading. The orbital speed is ${{v:.4f}}\,\text{km/s}$, which has a part of ${{w:.4f}}\,\text{km/s}$ toward the **west** and a part of ${{n:.4f}}\,\text{km/s}$ toward the **south**.

  **Third,** bring in the ground, and find the heading. The Earth's radius is $6{,}378\,\text{km}$ and it turns once in $86{,}164\,\text{s}$.
answer: head
unit: °
abs: 0.6
hints:
  - How fast is the pad moving, and in which direction? The rocket has that velocity before it starts.
  - The rocket wants to go west and starts out going east. Is there more westward speed to make, or less?
solution: |
  The pad is carried **east** at

  $$\frac{2\pi \times 6{,}378}{86{,}164} \times \cos 34.7° \approx {{u:.4f}}\,\text{km/s}$$

  and the rocket has to end up going west. Relative to the ground it needs the westward part of the orbit's velocity and the ground's speed on top of it, ${{w:.4f}} + {{u:.4f}} \approx {{wr:.4f}}\,\text{km/s}$. The southward part isn't touched. So the heading is west of south by

  $$\arctan\frac{ {{wr:.4f}} }{ {{n:.4f}} } \approx {{offr:.2f}}°$$

  which makes it ${{head:.1f}}°$. Leave the Earth's turning out and you'd aim almost three degrees too far to the east.
```

```problem
id: table-without-the-spin
level: 3
cases:
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Tanegashima, lat: 30.4}
  - {site: Baikonur, lat: 45.9}
  - {site: Kourou, lat: 5.2}
params:
  i: {range: [51, 66], step: 1}
  z: {range: [250, 500], step: 50}
derived:
  v: sqrt(398600 / (6378 + z))
  sb: cosd(i) / cosd(lat)
  beta: asind(sb)
  cb: cosd(beta)
  u: 2 * pi * 6378 / 86164 * cosd(lat)
  g: sqrt(v^2 - (u * cb)^2) - u * sb
  east: g * sb + u
  north: g * cb
  sr: east / v
  br: asind(sr)
  ci: cosd(lat) * sr
  inew: acosd(ci)
  err: i - inew
prompt: |
  A rocket has just flown north-east from {{site}} (latitude ${{lat}}°$). It was meant for a circular orbit ${{z}}\,\text{km}$ up, inclined at ${{i}}°$, and the first tracking data say that the height and the speed are right and the inclination isn't.

  Its guidance steers by the direction of motion relative to the ground. Somebody has a bad feeling about the table of headings it was given, and thinks it was worked out for an Earth that doesn't turn. Suppose that's what happened: the engine cut off at the right orbital speed, with the velocity relative to the *ground* pointing along the heading that was right for the stars. What inclination should the tracking data show? Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$ and a sidereal day of $86{,}164\,\text{s}$.
answer: inew
unit: °
abs: 0.2
hints:
  - Which heading is in the table? And what does the orbit's inclination depend on, the velocity relative to the ground or the one relative to the stars?
  - Add the ground's velocity to the rocket's velocity over the ground. You know the direction of one, the whole of the other, and how long the sum is.
solution: |
  The table has the heading for a still Earth, $\sin\beta = \cos {{i}}°/\cos {{lat}}°$, so $\beta = {{beta:.2f}}°$. The rocket flew that over the ground. But the orbit is made by the velocity relative to the stars, which is this one with the ground's own ${{u:.4f}}\,\text{km/s}$ added toward the east.

  Call the speed over the ground $g$. The sum has to have the size of the orbital speed, $v = {{v:.4f}}\,\text{km/s}$:

  $$(g\sin\beta + u)^2 + (g\cos\beta)^2 = v^2$$

  That's a quadratic, and its positive root is $g = -u\sin\beta + \sqrt{v^2 - u^2\cos^2\beta} \approx {{g:.4f}}\,\text{km/s}$. So the eastward part of the real velocity was $g\sin\beta + u \approx {{east:.4f}}\,\text{km/s}$, and the sine of the real heading was ${{east:.4f}}/{{v:.4f}} \approx {{sr:.4f}}$. The launch-azimuth relation gives

  $$\cos i = \cos {{lat}}° \times {{sr:.4f}} \approx {{ci:.4f}} \quad\Longrightarrow\quad i \approx {{inew:.1f}}°$$

  about ${{err:.1f}}°$ too low, because the ground pushed the rocket toward the east and nobody had allowed for it. If the tracking says that, you've found the mistake, and if it says something else, keep looking.
```

```problem
id: payload-over-the-poles
level: 3
cases:
  - {i2: 90, what: "that passes over the poles, at $i = 90°$"}
  - {i2: 97.6, what: "at $i = 97.6°$, which keeps in step with the Sun"}
params:
  z: {choice: [500, 550]}
  mp: {range: [90, 110], step: 2}
  ms: {range: [4, 5], step: 0.5}
  ml: {range: [11, 16], step: 0.5}
  ve: {range: [3350, 3450], step: 10}
derived:
  i1: 51.6
  lat: 28.5
  v: sqrt(398600 / (6378 + z))
  u: 2 * pi * 6378 / 86164 * cosd(lat)
  s1: cosd(i1) / cosd(lat)
  s2: cosd(i2) / cosd(lat)
  g1: sqrt(v^2 - 2 * v * u * s1 + u^2)
  g2: sqrt(v^2 - 2 * v * u * s2 + u^2)
  more: 1000 * (g2 - g1)
  m0: mp + ms + ml
  mf: ms + ml
  dv1: ve * ln(m0 / mf)
  dv2: dv1 + more
  R2: exp(dv2 / ve)
  mf2: mp / (R2 - 1)
  ml2: mf2 - ms
prompt: |
  A rocket that flies from Cape Canaveral, at latitude $28.5°$, can bring ${{ml:.1f}}\,\text{t}$ of payload to a circular orbit ${{z}}\,\text{km}$ up, inclined at $51.6°$. A customer has a satellite for an orbit at the same height {{what}}, and asks how heavy it may be.

  The second stage holds ${{mp}}\,\text{t}$ of propellant and weighs ${{ms:.1f}}\,\text{t}$ empty, and its engine has $v_e = {{ve}}\,\text{m/s}$. Assume that the first stage does the same for it on either flight and that the losses to gravity and drag are the same too, so whatever is different has to come out of the second stage. How many tons can you offer? Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$ and a sidereal day of $86{,}164\,\text{s}$.
answer: ml2
unit: t
abs: 0.12
hints:
  - The height is the same, so the orbital speed is too. What does the rocket get for nothing on one flight and not on the other?
  - Once you know how many m/s more the second stage must deliver, the [rocket equation](lesson:rocket-equation) gives the burnout mass that allows it.
solution: |
  The two orbits have the same speed, ${{v:.4f}}\,\text{km/s}$. What differs is how much of it the turning Earth supplies, so compare the speeds the rocket must reach over the ground. The pad moves east at ${{u:.4f}}\,\text{km/s}$, and with $\sin\beta = \cos i/\cos\phi$,

  $$v^\text{rel} = \sqrt{v^2 - 2vu\sin\beta + u^2}$$

  comes to ${{g1:.4f}}\,\text{km/s}$ for the old orbit and ${{g2:.4f}}$ for the new one. The second stage has to find another ${{more:.1f}}\,\text{m/s}$.

  With the old payload it delivers ${{ve}} \times \ln({{m0:.1f}}/{{mf:.1f}}) \approx {{dv1:.1f}}\,\text{m/s}$, so now it needs ${{dv2:.1f}}$, and a mass ratio of $e^{ {{dv2:.1f}}/{{ve}} } \approx {{R2:.3f}}$. With ${{mp}}\,\text{t}$ of propellant that fixes what's left at burnout:

  $$m_f = \frac{ {{mp}} }{ {{R2:.3f}} - 1} \approx {{mf2:.2f}}\,\text{t}$$

  Take off the stage's ${{ms:.1f}}\,\text{t}$ and there's room for ${{ml2:.1f}}\,\text{t}$ of satellite. That's a large part of why the payload quoted for a rocket is smaller for orbits over the poles.
```

```problem
id: surface-speed
level: 1
cases:
  - {body: Earth, R: 6378, day: 86164}
  - {body: Mars, R: 3396, day: 88643}
  - {body: the Moon, R: 1737, day: 2360592}
params:
  lat: {range: [0, 60], step: 5}
derived:
  w: 2 * pi / day
  vr: 1000 * w * R * cosd(lat)
prompt: |
  A launch pad sits at latitude ${{lat}}°$ on {{body}}, which has an equatorial radius of ${{R}}\,\text{km}$ and rotates once every ${{day}}\,\text{s}$ relative to the stars. How fast, in m/s, is the pad carried eastward?
answer: vr
unit: m/s
hint: The pad moves on a circle of radius $R\cos\phi$ about the rotation axis.
solution: |
  The angular rate is one turn per rotation period, $\omega = 2\pi/{{day}} = {{w:e4}}\,\text{rad/s}$. The pad sits ${{R}}\cos {{lat}}°\,\text{km}$ from the axis, so its speed is

  $$v = \omega R\cos\phi = {{vr:3}}\,\text{m/s}$$
```

## The time of launch

Now the moment. To keep the picture clean, I'm going to ignore the slow drift of orbital planes, which is real and belongs to [perturbations](lesson:perturbations). Then the target plane is fixed against the stars, and the Earth turns underneath it, carrying the launch site around on its circle of latitude. How often does the site find itself in the plane?

The orbit's plane cuts the Earth's surface along a great circle that reaches up to latitude $i$ in the north and down to $i$ in the south. The site's circle of latitude either crosses that great circle, touches it, or misses it:

- If $i > \phi$, the site passes through the plane **twice** per sidereal day, which gives the north-easterly and south-easterly opportunities we found from the arcsine.
- If $i = \phi$, the site just touches the plane once a day, at the orbit's northernmost point, and the launch is due east.
- If $i < \phi$, the site never reaches the plane.

In the first case, when do the two passes come? That's a question about the longitude of the site, measured in the frame of the stars from the node, the point where the orbit crosses the equator going north.

:::think
Put $\hat{\mathbf x}$ through the node and $\hat{\mathbf z}$ along the Earth's axis. The normal to the orbit's plane is then $(0,\,-\sin i,\,\cos i)$. The site is at $(\cos\phi\cos\Delta\lambda,\ \cos\phi\sin\Delta\lambda,\ \sin\phi)$, where the longitude $\Delta\lambda$ grows steadily as the Earth turns. For which $\Delta\lambda$ is the site in the plane?

```formula
lhs: \sin\Delta\lambda
answer: tan(phi) / tan(i)
vars: [phi, i]
symbols: {phi: \phi}
catch:
  - answer: tan(i) / tan(phi)
    say: That's upside down. A steeper orbit should be met sooner after the node, and this grows with the inclination.
  - answer: -tan(phi) / tan(i)
    say: Check the sign when you move a term across. A site in the north is met after the node, while the orbit climbs.
```

---

The site is in the plane when its position is at right angles to the normal, so set the dot product to zero:

$$-\sin i\,\cos\phi\,\sin\Delta\lambda + \cos i\,\sin\phi = 0 \qquad\Longrightarrow\qquad \sin\Delta\lambda = \frac{\tan\phi}{\tan i}$$

And a sine has two answers, $\Delta\lambda$ and $180° - \Delta\lambda$. The first is the pass under the part of the orbit that climbs north, the second under the part that comes back south. If $i < \phi$ the right-hand side is bigger than 1 and there's no answer, as there should be.
:::

The figure below makes this into an object you can turn: a desk globe that turns once a sidereal day inside a brass hoop (the one hinged on two posts) holding the orbital plane fixed, with a pin at the launch site. Set the latitude and the inclination, and watch the pin pass under the hoop twice a day, once, or never.

::widget{name="launch-window-globe"}

How long does the site stay in the plane? For an instant. Whether that matters depends on how exactly the plane has to be matched.

For a rendezvous, as with the ISS, it has to be matched exactly, and so the window is an [[instantaneous-window]]: launch at the moment the site is in the plane, or don't launch. What does being late cost? The Earth turns $360°$ in a sidereal day of 1,436 minutes, which is

$$\frac{360°}{1{,}436\,\text{min}} = 0.25°\ \text{per minute}$$

So a rocket that leaves a minute late, flying the same azimuth, ends up in an orbit with the right inclination but with its node, the point where it crosses the equator going north, moved 0.25° east of the station's. The two planes now meet at a small angle, and taking that angle out in orbit is a [[plane-change|plane change]], which from the [last lesson](lesson:oberth-plane-changes) costs

$$\Delta v = 2v\sin\frac{\theta}{2}$$

for an angle $\theta$ between the planes at speed $v$. At 7.7 km/s that's the 130 m/s per degree we started with, so a few minutes' delay quickly adds up to more than a spacecraft can spare. In practice the rocket can steer a little sideways during the ascent to soak up a few minutes of error (that's called yaw steering), but every second of it costs payload, and the margin is small.

If only the inclination matters, as it does for a space telescope in low orbit, the window can be hours long. Launch later and the node simply ends up somewhere else, and nobody minds. The limits on timing then come from other places: the lighting at separation, the weather, and whether the launch range is free. Most Earth-observation satellites are in between. Their orbits are sun-synchronous and have to keep a particular local time of day, so the node matters to them too, and their windows are minutes long (Landsat 9 had thirty).

Going to another planet adds a condition of a different kind. Now the planets themselves have to be in the right places, and that only happens once per [[synodic-period]], which is 26 months for Mars. That's the subject of [interplanetary transfers](lesson:interplanetary).

```problem
id: late-launch-cost
level: 2
params:
  late: {range: [1, 10], step: 1}
  i: {range: [40, 70], step: 1}
  z: {range: [300, 500], step: 50}
derived:
  dO: 0.2507 * late
  th: acosd(cosd(i)^2 + sind(i)^2 * cosd(dO))
  v: sqrt(398600 / (6378 + z))
  dv: 1000 * 2 * v * sind(th / 2)
prompt: |
  A rendezvous mission to a ${{z}}\,\text{km}$ circular orbit inclined at ${{i}}°$ is launched ${{late}}\,\text{min}$ after its instantaneous window. The Earth turns $0.2507°$ per minute, so the vehicle's orbit has the right inclination but a node shifted by that amount for each minute of delay. What plane change, in m/s, would correct this in orbit? ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$.)
answer: dv
unit: m/s
hints:
  - The angle $\theta$ between two planes with the same inclination and nodes $\Delta\Omega$ apart satisfies $\cos\theta = \cos^2 i + \sin^2 i\cos\Delta\Omega$ (the dot product of the two orbit normals).
  - Then $\Delta v = 2v\sin(\theta/2)$.
solution: |
  The node has moved by $\Delta\Omega = 0.2507 \times {{late}} = {{dO:.4f}}°$. To find the angle between the two planes, take the angle between their normals. An orbit with inclination $i$ and node $\Omega$ has unit normal $(\sin i\sin\Omega, -\sin i\cos\Omega, \cos i)$, and the dot product of two of these, with the same $i$ and nodes $\Delta\Omega$ apart, gives

  $$\cos\theta = \cos^2 i + \sin^2 i\cos\Delta\Omega \quad\Longrightarrow\quad \theta = {{th:.4f}}°$$

  That's less than the node has moved. (For an orbit along the equator, moving the node wouldn't change the plane at all.) The orbital speed is $v = {{v:.4f}}\,\text{km/s}$, so the plane change costs

  $$\Delta v = 2v\sin\frac\theta2 = {{dv:3}}\,\text{m/s}$$

  A delay of a few minutes costs about as much as a typical satellite's whole propellant budget, which is why rendezvous launches have instantaneous windows.
```

```problem
id: window-spacing
level: 3
cases:
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Baikonur, lat: 45.9}
  - {site: Tanegashima, lat: 30.4}
params:
  i: {range: [50, 75], step: 1}
derived:
  dl: asind(tand(lat) / tand(i))
  gap: (180 - 2 * dl) / 360 * 23.934
prompt: |
  The launch site at {{site}} (${{lat}}°$ N) is carried through a target orbital plane of inclination ${{i}}°$ twice a day. For a plane with its ascending node at longitude 0 (measured in the inertial frame), the first pass, under the part of the orbit that's climbing north, comes when the site is at longitude $\Delta\lambda$, with $\sin\Delta\lambda = \tan\phi / \tan i$, and the second, under the part that's coming back south, when it is at $180° - \Delta\lambda$. Ignoring the slow drift of the plane, how many hours after the first pass does the second come? (The Earth turns through 360° in 23.934 h.)
answer: gap
unit: h
hints:
  - The Earth carries the site eastward, so it reaches $\Delta\lambda$ first and $180° - \Delta\lambda$ later.
  - The angle swept is $180° - 2\Delta\lambda$. Convert it to time at 360° per 23.934 h.
solution: |
  First find where the site is at the first pass:

  $$\sin\Delta\lambda = \frac{\tan {{lat}}°}{\tan {{i}}°} \quad\Longrightarrow\quad \Delta\lambda = {{dl:.3f}}°$$

  The Earth then has to carry the site east from $\Delta\lambda$ to $180° - \Delta\lambda$, through $180° - 2({{dl:.3f}}°)$. At 360° per 23.934 h, that takes

  $$t = \frac{180 - 2\Delta\lambda}{360} \times 23.934\,\text{h} = {{gap:3}}\,\text{h}$$

  A launch at the first pass heads north-east, and at the second south-east. A real launch site often has only one of the two open to it: into orbits like these Baikonur launches north-east, and Tanegashima toward the south-east.

  The site is back at its first pass one sidereal day (23.934 h) later. In reality the target plane drifts westward, by about 5° a day for an orbit like the station's, so its windows come about 20 minutes sooner than a sidereal day would bring them, which is about 24 minutes earlier by the clock each day.
```

```problem
id: how-wide-is-the-window
level: 3
params:
  i: {range: [45, 70], step: 1}
  z: {range: [350, 500], step: 50}
  M: {range: [12, 24], step: 1}
  mp: {range: [150, 450], step: 25}
  ve: {range: [3350, 3450], step: 50}
derived:
  v: sqrt(398600 / (6378 + z))
  vm: 1000 * v
  wE: 2 * pi / 86164
  permin: vm * wE * 60 * sind(i)
  Mk: 1000 * M
  mf: Mk - mp
  dv: ve * ln(Mk / mf)
  each: dv / permin
  width: 2 * each
prompt: |
  A cargo ship has to go into the plane of a space station's orbit. At one moment of the day the pad is in that plane. If the rocket leaves a little early or a little late and flies the same heading, it gets an orbit with the right inclination and the wrong node, and somebody has to pay to turn it. We'd like to know how much time that leaves.
steps:
  - ask: |
      The rocket leaves a time $t$ too late, and meanwhile the Earth turns at the rate $\omega_E$. Two planes with the same inclination $i$ whose nodes are $\Delta\Omega$ apart are at an angle $\theta$ to each other, with $\cos\theta = \cos^2 i + \sin^2 i\,\cos\Delta\Omega$. Find $\theta$ for a small delay.
    lhs: \theta
    answer: w * t * sin(i)
    vars: {w: [0.00007, 0.000075], t: [10, 60], i: [0.6, 1.4]}
    symbols: {w: \omega_E}
    catch:
      - {answer: w * t, say: "That's how far the node has moved. If the orbit lay along the equator, moving its node would change nothing."}
      - {answer: w * t * cos(i), say: "Try a polar orbit. There the two planes really are as far apart as their nodes."}
      - {answer: w * t * sin(i)^2, say: "Expand the cosine on the left as well, and take a root at the end."}
    hints:
      - Use $\cos x \approx 1 - x^2/2$ for both small angles.
    solution: |
      The node moves by $\Delta\Omega = \omega_E t$. Expand both cosines for small angles:

      $$1 - \frac{\theta^2}{2} = \cos^2 i + \sin^2 i\left(1 - \frac{\Delta\Omega^2}{2}\right) = 1 - \frac{\sin^2 i\,\Delta\Omega^2}{2}$$

      so $\theta = \sin i\,\Delta\Omega = \omega_E t\,\sin i$.
  - ask: |
      The station is on a circular orbit ${{z}}\,\text{km}$ up, inclined at ${{i}}°$. How many m/s does each minute of delay cost, if the plane is put right in orbit? Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$ and a sidereal day of $86{,}164\,\text{s}$.
    answer: permin
    unit: m/s
    hints:
      - A small turn of the velocity costs $v\,\theta$, with $\theta$ in radians.
    solution: |
      For a small angle the plane change $2v\sin(\theta/2)$ is just $v\,\theta$. The speed is ${{vm:.0f}}\,\text{m/s}$ and the Earth turns at $2\pi/86{,}164 = {{wE:e3}}\,\text{rad/s}$, so in 60 seconds

      $$v\,\omega_E t\,\sin i = {{vm:.0f}} \times {{wE:e3}} \times 60 \times \sin {{i}}° \approx {{permin:4}}\,\text{m/s}$$
  - ask: |
      When the upper stage reaches orbit it has a mass of ${{M}}\,\text{t}$, cargo and all, and ${{mp}}\,\text{kg}$ of that is propellant it doesn't need for anything else. Its exhaust velocity is ${{ve}}\,\text{m/s}$. How many minutes are there between the earliest and the latest moment it can lift off?
    answer: width
    unit: min
    tolerance: 0.03
    hints:
      - Turn the spare propellant into m/s first.
      - Leaving early is as bad as leaving late, and no worse.
    solution: |
      The spare propellant is worth

      $$\Delta v = {{ve}} \times \ln\frac{ {{Mk}} }{ {{mf}} } \approx {{dv:4}}\,\text{m/s}$$

      which pays for ${{dv:4}}/{{permin:4}} \approx {{each:3}}$ minutes. The pad comes up to the plane from one side and leaves it on the other, so the rocket may go that much early or that much late, and the window is ${{width:3}}$ minutes long. A real rocket does better by steering sideways while it's still slow, and it still comes out in minutes.
```

```problem
id: scrubbed-at-dawn
level: 3
params:
  lat: {choice: [28.5, 30.4]}
  i: {range: [32, 44], step: 0.5}
  A2: {choice: [112, 115, 120]}
  z: {range: [350, 500], step: 50}
derived:
  sb: cosd(i) / cosd(lat)
  beta: asind(sb)
  se: 180 - beta
  x: tand(lat) / tand(i)
  dl: asind(x)
  sweep: 180 - 2 * dl
  gap: sweep / 360 * 23.934
  ok: if(se < A2, 1, 0)
  wait: if(ok > 0, gap, 23.934)
require: [abs(se - A2) > 2, beta > 40]
prompt: |
  At a launch site at latitude ${{lat}}°$ north, a rocket was going to fly north-east this morning, into the plane of a satellite it has to meet. That orbit is ${{z}}\,\text{km}$ up and inclined at ${{i:.1f}}°$. A valve stuck two minutes before liftoff and the moment went by. The valve is working again within the hour.

  The site may launch on headings between $38°$ and ${{A2}}°$, clockwise from north, and nowhere else. (Take these as headings in the frame of the stars.) How many hours after the missed moment is the next chance? Leave out the slow drift of the orbit's plane. The Earth turns once in $23.934\,\text{h}$.
answer: wait
unit: h
tolerance: 0.02
hints:
  - How often in a day is the site in the plane, and which way does the rocket have to fly each time?
  - Check the second heading against what's allowed before you work out when it comes.
  - The passes come at longitudes $\Delta\lambda$ and $180° - \Delta\lambda$ from the node, with $\sin\Delta\lambda = \tan\phi/\tan i$.
solution: |
  The site goes through the plane twice a day. The pass that was missed was the north-easterly one, with $\sin\beta = \cos {{i:.1f}}°/\cos {{lat}}° \approx {{sb:.4f}}$, so $\beta = {{beta:.1f}}°$. The other one needs the south-easterly heading, $180° - {{beta:.1f}}° = {{se:.1f}}°$.

  Is that allowed? The limit is ${{A2}}°$. If the heading is inside it, the crew can go at the second pass. If it isn't, that pass is no use, and they wait for the first one to come around again, a full $23.934\,\text{h}$.

  When the second pass comes follows from $\sin\Delta\lambda = \tan {{lat}}°/\tan {{i:.1f}}° \approx {{x:.4f}}$, so $\Delta\lambda = {{dl:.1f}}°$. From there to $180° - \Delta\lambda$ the Earth has to turn through ${{sweep:.1f}}°$, which takes ${{gap:3}}\,\text{h}$.

  Put the two together, and with a heading of ${{se:.1f}}°$ against a limit of ${{A2}}°$ the next chance is ${{wait:3}}$ hours after the missed one.
```

```problem
id: twenty-minutes-late
type: self
level: 2
prompt: |
  A cargo flight to the Space Station ($400\,\text{km}$ up, $i = 51.6°$, moving at $7.67\,\text{km/s}$) is waiting on the pad at Cape Canaveral when a boat strays into the area that has to be clear. It'll take twenty minutes to get it out. The launch director's assistant says: "Then we go twenty minutes late and point the rocket a little differently. It's got $300\,\text{m/s}$ to spare. Last month we launched a telescope four hours late and nobody minded."

  What do you tell them? Say what twenty minutes would cost, with a number, why a different heading doesn't rescue it, why the telescope was different, and what you'd do now.
rubric:
  - In 20 minutes the Earth turns about 5°, which puts the plane about 3.9° off ($5° \times \sin 51.6°$), and that costs about 520 m/s, more than there is
  - A different heading changes the inclination, and no heading helps enough, because the pad itself is no longer in the station's plane and every orbit from it must pass over it
  - The telescope only needed a certain inclination, so its node could come out anywhere
  - Stand down until the pad is in the plane again and the heading is allowed, which is about a day
solution: |
  We can't go. The Earth turns 0.25° a minute, so in twenty minutes the pad has moved 5° and the orbit we'd get has its node 5° from the station's. The planes would be about $5.0° \times \sin 51.6° \approx 3.9°$ apart, and closing that gap in orbit takes

  $$\Delta v = 2 \times 7.67 \times \sin\frac{3.9°}{2} \approx 0.52\,\text{km/s}$$

  against the 0.3 we have.

  Pointing somewhere else won't save it. Whatever the heading, the orbit has to pass over the pad, and twenty minutes from now the pad won't be in the station's plane anymore. Another heading gives another inclination, and it can take off some of the angle between the two planes but not nearly all of it.

  The telescope only had to be at a certain height and inclination. Four hours later the same heading gave the same inclination, with the node somewhere else, and nothing up there was waiting for it.

  So stand down. The pad goes through the plane once more today, on the way to a south-easterly launch, and if that heading isn't open to us the next chance is a little less than 24 hours after the one we're missing.
```

## Direct ascent or parking orbit

Getting into the right plane is half of it. The other half is what the rocket does once it's up there, and there are two ways to go about it. It can fly straight to its final orbit, which is called [[direct-ascent]], or it can stop in a low circular [[parking-orbit]] and coast for a while before its next burn.

Direct ascent is the simpler of the two. The engine doesn't have to restart, the vehicle doesn't sit around coasting, and so less can go wrong and less of the cryogenic propellant boils off. The catch is where the last burn happens. With direct ascent it happens wherever the ascent ends, which is downrange of the launch site but, on the scale of an orbit, not far from it. That pins down the geometry: the perigee of a transfer orbit ends up near the site's latitude, and the moment of launch alone decides which way it points in space.

A parking orbit cuts that link. Once the vehicle is in orbit it can coast around as far as it likes and make the next burn wherever that burn ought to be. For a geostationary satellite that's over the equator, so that the apogee of the geostationary transfer orbit (GTO) also lands on the equator, where the [combined plane change and circularization burn](lesson:oberth-plane-changes) is cheapest. For a trip to the Moon or Mars it's whatever point the departure geometry demands. What you pay for this freedom is an upper stage that can restart, some propellant spent settling the tanks before the restart and some lost to heating, and an hour or so more of mission time.

:::rule[What is done in practice]
Interplanetary missions almost always use a parking orbit, and so do most geostationary ones. (Ariane 5 was the big exception. From Kourou, only 5° off the equator, its upper stage simply kept burning until it was in GTO.) The Apollo missions coasted in theirs for one and a half to two orbits before the trans-lunar injection burn, and could have waited for up to three. Crew and cargo launches to the ISS fly almost directly to an insertion orbit in the station's plane, and then close the remaining distance over hours to days. The [next lesson](lesson:rendezvous) is about how they do that.
:::

:::aside[Range safety]
Not every azimuth is allowed. The early part of a rocket's flight mustn't pass over populated land, so each launch range has an approved fan of headings. Launches from Florida go out over the Atlantic, roughly between north-east and south-east; polar launches from Florida have become regular only recently, through a narrow corridor down the coast. Vandenberg, in California, launches south over the Pacific, which is why it's the main US site for polar and sun-synchronous missions.
:::

```problem
id: parking-orbit-choice
type: self
level: 2
prompts:
  - |
    A geostationary satellite is launched from Cape Canaveral. Explain why the launch vehicle almost always coasts in a parking orbit before the burn into GTO, rather than burning directly into the transfer orbit.
  - |
    Give one advantage and one disadvantage of direct ascent compared with a parking orbit, and say which you would choose for a lunar mission, and why.
rubric:
  - A parking orbit lets the transfer burn be made at a chosen point (for example over the equator, or at the right point for a lunar or planetary departure), independently of the launch time
  - So a parking orbit is the usual choice wherever the place of the burn matters, as it does for GTO (a burn over the equator puts the apogee on the equator, where the combined plane change and circularization is cheapest) and for a lunar mission (the trans-lunar burn goes where the Moon's position demands, and the window widens)
  - "Costs: an upper-stage restart, propellant boil-off and settling losses, and more mission time; direct ascent avoids these but ties the place of the burn to the time of launch, which narrows the window"
solution: |
  What a parking orbit buys is the freedom to make the next burn where it ought to be. For a geostationary satellite launched from the Cape, the ascent ends at about 28° N. If the vehicle burned straight into GTO there, the perigee of the transfer orbit would sit away from the equator, and so would the apogee on the opposite side. Then the satellite couldn't fold its plane change into the apogee burn at a node. If it coasts in a parking orbit to the equator crossing first, perigee and apogee both land on the line of nodes, and the apogee burn can take out the inclination at the cheapest point.

  The price is a restartable upper stage, some propellant lost to boil-off and settling, and extra time. Direct ascent avoids those costs but ties where the burn happens to when the rocket launched. For a lunar mission I'd take the parking orbit: it widens the launch window and lets the trans-lunar burn be made exactly where the geometry wants it.
```

```problem
id: coast-to-the-equator
level: 3
cases:
  - {i: 28.5, L: 24.5, way: "already coming back south", s: 1}
  - {i: 28.5, L: 26, way: "already coming back south", s: 1}
  - {i: 28.5, L: 27, way: "already coming back south", s: 1}
  - {i: 30.4, L: 27.5, way: "already coming back south", s: 1}
  - {i: 36, L: 31, way: "still going north", s: 0}
  - {i: 38, L: 33, way: "still going north", s: 0}
  - {i: 40, L: 31.5, way: "still going north", s: 0}
params:
  z: {range: [180, 260], step: 10}
  X: {range: [10, 40], step: 1}
  burn: {range: [60, 120], step: 10}
derived:
  r: 6378 + z
  T: 2 * pi * sqrt(r^3 / 398600) / 60
  sq: sind(L) / sind(i)
  q: asind(sq)
  ang: if(s > 0, q, 180 - q)
  t: ang / 360 * T
  m: X - t
require: [abs(m) > 1.5, abs(m) < 15]
prompt: |
  A satellite is on its way to geostationary orbit. The rocket has put it, still attached to the upper stage, on a circular parking orbit ${{z}}\,\text{km}$ up, inclined at ${{i}}°$. When the engine stopped, the stage was over latitude ${{L}}°$ north and {{way}}.

  The stage must light again to raise the apogee. The burn lasts ${{burn}}$ seconds, and the plan is to start it at the moment the stage crosses the equator. Its liquid oxygen and its batteries were only meant for a short wait: the engine has to be lit no more than ${{X}}$ minutes after it stopped. How many minutes are there to spare at the first crossing? Make it negative if the stage can't wait that long. Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}378\,\text{km}$.
answer: m
unit: min
abs: 0.4
hints:
  - How far around its orbit is the stage from the equator, as an angle?
  - "[Orbital elements](lesson:orbital-elements) has the latitude on an orbit: $\\sin\\phi = \\sin i\\,\\sin u$, with $u$ counted from the northbound crossing of the equator."
  - The next crossing is at $u = 180°$. A sine has two answers, and the direction the stage is going tells you which one it is.
solution: |
  We need the angle still to go to the equator, and what we have is a latitude. [The latitude on an orbit](lesson:orbital-elements) is $\sin\phi = \sin i\,\sin u$, with $u$ the angle from the northbound crossing, so

  $$\sin u = \frac{\sin {{L}}°}{\sin {{i}}°} \approx {{sq:.4f}}$$

  The angle with that sine is ${{q:.1f}}°$, and so is $180°$ less that. Going north the stage is at the first of the two, and coming back south at the second. The next crossing of the equator is at $u = 180°$, and this stage is {{way}}, so it has ${{ang:.1f}}°$ to go.

  Once around takes $2\pi\sqrt{r^3/\mu} \approx {{T:.2f}}$ minutes, so the coast lasts

  $$\frac{ {{ang:.1f}} }{360} \times {{T:.2f}} \approx {{t:.1f}}\,\text{min}$$

  Against the limit of ${{X}}$ that leaves ${{m:.1f}}$ minutes (negative means it's too long). A direct ascent would have had no such worry, and would have left the apogee as far south of the equator as the burn was north of it, where the satellite couldn't turn its orbit onto the equator.
```

:::recap
- The launch azimuth from latitude $\phi$ to inclination $i$ satisfies $\cos i = \cos\phi\sin\beta$. A launch due east gives $i = \phi$, and each $i$ between $\phi$ and 90° has a north-easterly and a south-easterly solution. For the ISS from the Cape, $\beta \approx 44.9°$ (inertial).
- The pad moves east at $465\cos\phi\,\text{m/s}$, and this velocity is subtracted as a vector. A launch to the ISS saves about 283 m/s and aims about 2° further north; launches to retrograde orbits pay a penalty instead. To first order the saving is $\omega_E R\cos i$, whatever the site.
- A fixed orbital plane passes over the site twice a day. Rendezvous missions have instantaneous windows because each minute of delay shifts the node by about 0.25°, which for the ISS costs over 100 m/s after five minutes.
- A parking orbit separates the time of launch from the place of the next burn, at the cost of an engine restart and some losses.
:::
