---
id: radiation-space
title: Radiative Balance in Space
summary: Without air, a body's temperature is set by the balance between the sunlight it absorbs and the infrared it emits.
minutes: 95
prereqs:
  - heat-transfer-modes
  - thermal-circuits
exercises:
  - heat-transfer-modes
  - thermal-circuits
objectives:
  - Tell solar absorptivity from infrared emissivity, and say which of them a given test or environment depends on
  - Derive the temperature at which a body in sunlight settles, for any shape and distance, with or without heat made inside it
  - Choose a coating by its α and ε, and allow for what the years do to it
  - Add the Earth's infrared, its reflected sunlight and an eclipse to the balance
practice:
  - warm-satellite
  - array-near-sun
  - which-face
  - six-years-on
  - coat-for-the-trip
  - eclipse-heater
  - lamp-test
terms:
  - emissivity
  - absorptivity
  - solar-constant
  - albedo
  - equilibrium-temperature
  - blackbody
  - optical-solar-reflector
notes: "Sphere: T = [α S / (4 ε σ)]^(1/4) → ~278 K for α=ε at 1 AU. White paint vs black vs gold. Why the
  sun-facing and shadow sides of the ISS differ by ~250 K. Widget: pick shape + coating + distance from Sun →
  equilibrium temperature."
---

The outer surfaces of the International Space Station swing between roughly $-150\,^\circ\text{C}$ and $+120\,^\circ\text{C}$ every 92 minutes, as the station passes in and out of sunlight. Inside, the crew work in shirt sleeves. All that stands between the two is a thin hull, some blankets, and a lot of careful decisions about what color to paint things.

Color sounds like a cosmetic choice, and on the ground it mostly is, because the air around an object carries heat to it and away from it and keeps it near the air's temperature. In space there's no air. The only way a body can gain heat from outside is by absorbing light, and the only way it can lose heat is by glowing in the infrared. So its temperature is whatever makes those two balance, and the color of its surface sits on both sides of that balance.

## Absorptivity and emissivity

Start with what a surface can do with light that falls on it. It can reflect it, let it through, or absorb it, and that's all. A spacecraft's skin is opaque, so nothing gets through, and the absorbed and reflected fractions have to add up to one. We call the fraction absorbed the [[absorptivity]], $\alpha$, so the fraction reflected is $1-\alpha$.

Then there's what the surface gives off on its own. [Two lessons back](lesson:heat-transfer-modes) we had the [[stefan-boltzmann-law|Stefan–Boltzmann law]] for the power a surface at temperature $T$ radiates from each square meter,

$$q = \varepsilon\,\sigma T^4, \quad \sigma = 5.67\times10^{-8}\,\text{W/(m}^2\text{·K}^4)$$

and the [[emissivity]] $\varepsilon$ was the factor, somewhere between 0 and 1, that scales the ideal $\sigma T^4$ down to what a real surface manages. The ideal emitter is called a [[blackbody]]. It's a surface that absorbs all the radiation falling on it, and for the same reason it emits the most that any surface at its temperature can. A real surface emits the fraction $\varepsilon$ of that.

These two properties aren't independent. Kirchhoff's law of thermal radiation says that at any one wavelength a surface absorbs exactly the fraction that it emits, $\alpha_\lambda = \varepsilon_\lambda$. A good absorber of some color of light is a good emitter of that same color.

But then why do engineers carry $\alpha$ and $\varepsilon$ around as two different numbers? If they're equal, one would do.

They're equal at any one wavelength, and the catch is that the absorbing and the emitting happen at very different wavelengths. A hot body and a warm one don't glow in the same part of the spectrum, and the photon picture from two lessons back tells us how far apart they are. The typical photon from a body at temperature $T$ carries an energy of order $k_BT$. A photon of energy $E$ has wavelength $hc/E$, so the typical wavelength is of order $hc/k_BT$, which is inversely proportional to the temperature: the hotter the body, the shorter the waves. Planck's law, which we don't derive in this book, sharpens that. It puts the peak of the spectrum where the photon energy is about $5\,k_BT$, and working out $hc/(4.965\,k_B)$ gives the constant in Wien's law:

$$\lambda_{\text{peak}} \approx \frac{2{,}898\ \mu\text{m·K}}{T}$$

The surface of the Sun is at about $5{,}770\,\text{K}$, so its light peaks at $2{,}898/5{,}770 \approx 0.5\,\mu\text{m}$, which is green, in the middle of the visible. A spacecraft near $300\,\text{K}$ peaks near $2{,}898/300 \approx 10\,\mu\text{m}$, far out in the thermal infrared. The two spectra hardly overlap. So when a spacecraft engineer writes the two symbols, they mean two different measurements:

- $\alpha$ is the solar absorptivity, the fraction of incoming sunlight (visible and near-infrared) that the surface absorbs.
- $\varepsilon$ is the infrared emissivity, how well the surface radiates at its own temperature.

Now there's nothing to stop a surface from being a good mirror around $0.5\,\mu\text{m}$ and nearly black around $10\,\mu\text{m}$. White paint is exactly that. It throws back most of the sunlight and still radiates infrared almost as well as a blackbody. Kirchhoff's law isn't violated, because it only compares the two properties at the same wavelength.

:::note
Absorptivity isn't the same thing as how dark a surface looks, and your eye can't see emissivity at all. A paint that looks white but emits poorly in the infrared would be a bad thermal choice. A coating has to be measured at both ends of the spectrum, which is why the data sheets for spacecraft coatings always list two numbers.
:::

```problem
id: coating-self
type: self
level: 2
prompts:
  - |
    A satellite designer paints a radiator panel white. The black-painted panel next to it runs much hotter in sunlight, even though in the infrared, where a thermal camera looks, the two paints are almost equally black. Explain, using $\alpha$ and $\varepsilon$, why the white paint runs cooler.
  - |
    Spacecraft engineers quote two numbers for a surface, $\alpha$ and $\varepsilon$, where you might expect one. Explain why, and say which you'd want low and which high for a surface that has to stay as cold as possible in sunlight.
rubric:
  - $\alpha$ is absorptivity of sunlight (about 0.5 µm), $\varepsilon$ is emissivity in the infrared (about 10 µm)
  - Sunlight and a room-temperature body radiate at different wavelengths, so one surface can have different values at each
  - A cold surface needs low $\alpha$ (reflect sunlight) and high $\varepsilon$ (radiate well)
solution: |
  Sunlight is mostly visible light, around $0.5\,\mu\text{m}$, and a spacecraft's own radiation is in the thermal infrared, around $10\,\mu\text{m}$. The two numbers describe the surface at those two different wavelengths, so there's nothing to stop a surface from reflecting most visible light (low $\alpha$) and still emitting infrared well (high $\varepsilon$). White paint does exactly that, so it absorbs little power and sheds heat well. Black paint emits about as well, but it absorbs nearly all the sunlight. To stay cold in sunlight a surface needs a low $\alpha$ and a high $\varepsilon$, which is to say a low ratio $\alpha/\varepsilon$. A thermal camera sees only the infrared, where the two paints are alike, so at the same temperature it couldn't tell them apart. The whole difference between them is in how much sunlight they absorb.
```

```problem
id: lamp-test
type: self
level: 3
prompt: |
  A colleague has to choose the paint for the outside of a satellite that will spend most of its life in sunlight. They hung two identical test panels in a vacuum chamber, one black ($\alpha = 0.95$, $\varepsilon = 0.90$) and one white ($\alpha = 0.25$, $\varepsilon = 0.88$), and surrounded them with heater plates at $350\,\text{K}$. Both panels warmed up at the same rate and settled at the same temperature. The report says: "The color makes no difference. Use the black, it's tougher."

  Write a reply. Explain what the test did measure, give a number for what it missed, and say what you'd test instead. (Full sunlight at the satellite is $1{,}361\,\text{W/m}^2$.)
rubric:
  - The heater plates radiate at about 8 µm, so the test compared the two paints only in the infrared, where they're almost equally black
  - Sunlight arrives at about 0.5 µm, where the black paint absorbs 95% and the white 25%, which is about 1,290 against 340 W on each square meter that faces the Sun
  - Proposes a test with sunlight in it, from a solar simulator or by measuring $\alpha$ directly
  - (Bonus) Asks for the $\alpha$ of the white paint after years of ultraviolet light, and not just when new
solution: |
  The test was fair, and it answered a different question. Heater plates at $350\,\text{K}$ glow at around $2{,}898/350 \approx 8\,\mu\text{m}$, far out in the infrared. So what the panels took in and what they gave off both depended on their infrared emissivity, 0.90 against 0.88, and of course they behaved alike. Those plates could never have shown us the color.

  The satellite will be in sunlight, which peaks near $0.5\,\mu\text{m}$, and there the paints are nothing like each other. Each square meter facing the Sun absorbs $0.95 \times 1{,}361 \approx 1{,}290\,\text{W}$ if it's black and $0.25 \times 1{,}361 \approx 340\,\text{W}$ if it's white. That's nearly a kilowatt per square meter, and the report doesn't mention it.

  I'd run the panels again under a solar simulator, a lamp made to have the Sun's spectrum, or simply have $\alpha$ measured. I'd also ask for the white paint's $\alpha$ after a few years of ultraviolet light, because it won't stay at 0.25. If black is still the tougher paint after that, we can talk about whether we can afford the heat.
```

## Equilibrium temperature

Take a body sitting in sunlight, with nothing inside it making heat, and suppose it's all at one temperature. If it absorbs more power than it emits it warms up, and a warmer body emits more, since the emission goes as $T^4$. If it absorbs less than it emits it cools, and emits less. Either way it heads for the one temperature at which the two powers are equal, and that's the [[equilibrium-temperature]].

To find it we need to know how much sunlight there is. At the Earth's distance from the Sun, sunlight delivers $S = 1{,}361\,\text{W/m}^2$ to a surface facing it squarely, a number called the [[solar-constant]]. Farther out the same light is spread over a bigger sphere around the Sun, so the flux falls as $1/d^2$. With the distance $d$ measured in AU, the flux there is $1{,}361/d^2$ watts per square meter.

Let's start with the simplest shape, a sphere of radius $r$.

:::think
Write the power the sphere absorbs and the power it emits. Which area belongs in each? Then solve for $T$.

```formula
lhs: T
answer: (alpha * S / (4 * eps * sigma))^(1/4)
vars: [alpha, S, eps, sigma]
symbols: {alpha: \alpha, eps: \varepsilon, sigma: \sigma}
catch:
  - answer: (alpha * S / (eps * sigma))^(1/4)
    say: That would be right if every part of the surface that radiates also faced the Sun squarely. How much of the sphere does?
  - answer: (alpha * S / (2 * eps * sigma))^(1/4)
    say: Half of the sphere is lit, but most of that half catches the light at a slant. How big a flat plate would stop the same amount of sunlight?
  - answer: alpha * S / (4 * eps * sigma)
    say: That's T to the fourth.
```

---
The two areas aren't the same, and that's the whole trick. Sunlight arrives as a parallel beam, so the sphere catches exactly as much of it as a flat disk of the same radius would. Its shadow is a disk of area $\pi r^2$, and the light that's missing from the shadow is the light the sphere stopped. Of that it absorbs the fraction $\alpha$:

$$P_{\text{in}} = \alpha\,S\,\pi r^2$$

Emission is different. A body at a uniform temperature glows from every part of its surface, the sunlit side and the dark side alike, so the area that counts is the whole $4\pi r^2$. Each square meter gives off $\varepsilon\sigma T^4$, and so

$$P_{\text{out}} = \varepsilon\,\sigma T^4\,4\pi r^2$$

Set the two equal, $\alpha S\,\pi r^2 = \varepsilon\sigma T^4\,4\pi r^2$, and $\pi r^2$ cancels from both sides. That leaves $\varepsilon\sigma T^4 = \alpha S/4$. Divide by $\varepsilon\sigma$ and take the fourth root:

$$T = \left(\frac{\alpha S}{4\varepsilon\sigma}\right)^{1/4}$$
:::

Look at what happened to the radius. It dropped out. A marble and a moon with the same surface settle at the same temperature, because making the sphere bigger raises what it catches and what it sheds in the same proportion. All that's left of the geometry is the 4, the ratio of the area that radiates to the area that catches the sunlight. You can read the intermediate line, $\varepsilon\sigma T^4 = \alpha S/4$, one square meter at a time: averaged over the sunlit and dark sides, each square meter of the sphere's surface receives a quarter of the solar constant, absorbs the fraction $\alpha$ of it, and has to radiate that much away.

::figure[A sphere in sunlight intercepts the beam over a disk of area πr², its shadow, but radiates from its whole surface of area 4πr². The ratio of the two areas is the 4 in the equilibrium temperature.]{src="figures/radiation-space-sphere.svg" alt="Parallel rays of sunlight arrive from the left and fall on a sphere of radius r. The rays that hit it fill a disk of area pi r squared, drawn edge-on as the sphere's silhouette. Infrared arrows leave the sphere in every direction, from the sunlit and the dark side alike, over the full surface area of 4 pi r squared."}

:::key[Equilibrium temperature of a sphere]
$$T = \left(\frac{\alpha\,S}{4\,\varepsilon\,\sigma}\right)^{1/4}$$

The factor $4$ is the ratio of emitting area to sunlit area. Only $\alpha/\varepsilon$ and the distance from the Sun matter, not the size or mass. For $\alpha = \varepsilon$ at $1\,\text{AU}$, $T \approx 278\,\text{K}$ ($5\,^\circ\text{C}$).
:::

Let's put the numbers in for the plainest case, a surface with $\alpha = \varepsilon$, which is called a gray body. The two cancel, and what's left is $S/(4\sigma) = 1{,}361/(4 \times 5.67\times10^{-8}) = 6.0\times10^9\,\text{K}^4$. The fourth root of that is $278\,\text{K}$, about $5\,^\circ\text{C}$. So any gray ball left in sunlight at the Earth's distance, whatever its size, settles a few degrees above freezing.

The fourth root also makes the answer hard to move. Double the absorbed power and $T$ goes up by a factor of $2^{1/4} = 1.19$, which is only 19%.

```problem
id: sphere-equilibrium
level: 1
quick: true
cases:
  - {body: "Venus", d: 0.723}
  - {body: "Earth", d: 1}
  - {body: "Mars", d: 1.524}
  - {body: "Jupiter", d: 5.203}
params:
  alpha: {range: [0.2, 0.95], step: 0.05}
  eps: {range: [0.2, 0.95], step: 0.05}
derived:
  S: 1361 / d^2
  T: (alpha * S / (4 * eps * sigma_sb))^0.25
prompts:
  - |
    A spherical probe with solar absorptivity ${{alpha}}$ and infrared emissivity ${{eps}}$ orbits the Sun at the distance of {{body}} (${{d}}\,\text{AU}$). It makes no heat of its own. What is its equilibrium temperature?
  - |
    A sphere with $\alpha = {{alpha}}$ and $\varepsilon = {{eps}}$ sits at {{body}}'s distance from the Sun (${{d}}\,\text{AU}$), and nothing inside it dissipates any power. What is its equilibrium temperature?
answer: T
unit: K
tolerance: 0.01
hints:
  - Sunlight thins out as $1/d^2$, so with $d$ in AU the flux there is $1{,}361/d^2$ watts per square meter.
  - Then it's the sphere formula, $T = \left(\alpha S/(4\varepsilon\sigma)\right)^{1/4}$, with that $S$.
solution: |
  First we need the sunlight where the sphere is. The flux falls as $1/d^2$ from its value of $1{,}361\,\text{W/m}^2$ at $1\,\text{AU}$, so at ${{d}}\,\text{AU}$ it's $S = 1{,}361/{{d}}^2 = {{S:4}}\,\text{W/m}^2$.

  Now it's the sphere formula with that $S$:

  $$\begin{aligned} T &= \left(\frac{\alpha S}{4\varepsilon\sigma}\right)^{1/4} \\ &= \left(\frac{ {{alpha}} \times {{S:4}} }{4 \times {{eps}} \times 5.67\times10^{-8}}\right)^{1/4} \\ &\approx {{T:4}}\,\text{K} \end{aligned}$$
```

```problem
id: sphere-expression
type: expression
level: 1
vars: {alpha: [0.1, 1], eps: [0.1, 1], S: [100, 1400], sigma: [5.6e-8, 5.8e-8]}
prompt: |
  A sphere with solar absorptivity $\alpha$ and infrared emissivity $\varepsilon$ sits in sunlight of flux $S$. Write its equilibrium temperature, with $\sigma$ for the Stefan–Boltzmann constant.
lhs: T
symbols: {alpha: \alpha, eps: \varepsilon, sigma: \sigma}
catch:
  - {answer: (alpha * S / (eps * sigma))^0.25, say: "Two areas come into this, and they aren't equal. Which one catches the light, and which one radiates?"}
  - {answer: alpha * S / (4 * eps * sigma), say: "That's T to the fourth."}
answer: (alpha * S / (4 * eps * sigma))^0.25
answerTex: \left(\frac{\alpha S}{4\varepsilon\sigma}\right)^{1/4}
solution: |
  The sphere absorbs over the disk of its shadow, so the power coming in is $\alpha S \pi r^2$. It emits from its whole surface, so the power going out is $\varepsilon\sigma T^4\,4\pi r^2$. In equilibrium the two are equal. Set them equal, cancel the $\pi r^2$ that appears on both sides, and divide by $4\varepsilon\sigma$:

  $$T^4 = \frac{\alpha S}{4\varepsilon\sigma} \quad\Longrightarrow\quad T = \left(\frac{\alpha S}{4\varepsilon\sigma}\right)^{1/4}$$
```

```problem
id: warm-satellite
level: 2
params:
  D: {range: [0.5, 1.2], step: 0.1}
  alpha: {range: [0.2, 0.45], step: 0.05}
  eps: {range: [0.4, 0.75], step: 0.05}
  T: {choice: [273, 278, 283]}
derived:
  sg: 5.67e-8
  Ac: sig(pi * D^2 / 4, 4)
  Ar: sig(pi * D^2, 4)
  Qs: sig(alpha * 1361 * Ac, 4)
  Qo: sig(eps * sg * Ar * T^4, 4)
  P: Qo - Qs
require: [P > 0.3 * Qs, P > 20, P < 350]
prompt: |
  This one is half done, and you finish it.

  A small spherical satellite, ${{D}}\,\text{m}$ across, is on its way through deep space at $1\,\text{AU}$ from the Sun. Its surface has $\alpha = {{alpha}}$ and $\varepsilon = {{eps}}$. Something has gone wrong, and the controllers want to switch off everything they can. But the satellite mustn't get colder than ${{T}}\,\text{K}$, or the propellant will freeze in its lines, so some power has to stay on. All of it ends up as heat inside. How many watts, at least?

  **First,** the sunlight. The satellite's shadow is a disk of area $\pi D^2/4 \approx {{Ac}}\,\text{m}^2$, so it absorbs

  $$\alpha\,S\,A_{\text{sun}} = {{alpha}} \times 1{,}361 \times {{Ac}} \approx {{Qs}}\,\text{W}$$

  **Second,** work out what the satellite radiates when it's at the coldest temperature allowed.

  **Third,** the balance now has something in it that the sphere in the lesson didn't have. Write it down and find the power.
answer: P
unit: W
tolerance: 0.04
hints:
  - The whole surface radiates, and a sphere's surface is $\pi D^2$.
  - In the steady state what comes out equals everything that goes in, the sunlight and the electrical power together.
solution: |
  The satellite radiates from its whole surface, $\pi D^2 \approx {{Ar}}\,\text{m}^2$. At ${{T}}\,\text{K}$ that's

  $$\varepsilon\,\sigma\,T^4 A_{\text{rad}} = {{eps}} \times 5.67\times10^{-8} \times {{T}}^4 \times {{Ar}} \approx {{Qo}}\,\text{W}$$

  Two things pay for it now, the absorbed sunlight and the power $P$ used inside. So $\alpha S A_{\text{sun}} + P = \varepsilon\sigma T^4 A_{\text{rad}}$, and

  $$P = {{Qo}} - {{Qs}} \approx {{P:3}}\,\text{W}$$

  With less than that the satellite cools until it finds a new balance below ${{T}}\,\text{K}$. And notice that the size matters here. It dropped out of the sphere formula only because everything there was proportional to an area, and this isn't: a satellite twice as wide would need four times the power.
```

## Other shapes, other distances

Nothing in the argument was special to a sphere except the two areas. For any shape, call the area it presents to the Sun $A_{\text{sun}}$ (the area of its shadow) and the area it radiates from $A_{\text{rad}}$. The balance is $\alpha S A_{\text{sun}} = \varepsilon\sigma T^4 A_{\text{rad}}$, and solving for $T$ the same way gives

$$T = \left(\frac{\alpha}{\varepsilon}\cdot\frac{S\,A_{\text{sun}}}{\sigma A_{\text{rad}}}\right)^{1/4}$$

Check it on the sphere: $A_{\text{sun}}/A_{\text{rad}} = \pi r^2/4\pi r^2 = \tfrac14$, and we're back where we were. Here are a few other shapes, for a gray body at $1\,\text{AU}$.

| Shape | $A_{\text{sun}}/A_{\text{rad}}$ | $T$ for $\alpha = \varepsilon$ at 1 AU |
|:--|:--:|:--:|
| Flat plate facing the Sun, back insulated | $1$ | 394 K |
| Flat plate facing the Sun, both faces radiating | $1/2$ | 331 K |
| Long cylinder, side-on to the Sun | $1/\pi$ | 296 K |
| Sphere | $1/4$ | 278 K |

The plate with the insulated back runs hottest, since every square meter that radiates is also facing the Sun. Let its back radiate too and it has twice the area to shed the same sunlight. The cylinder's ratio comes from a length $L$ of it having a shadow $2rL$ and a curved surface $2\pi rL$.

Distance comes in through $S$, and we can deal with it once for every shape and every coating.

:::think
A body settles at a temperature $T_1$ when it's $1\,\text{AU}$ from the Sun. Where does the same body settle at a distance of $d$ astronomical units?

```formula
lhs: T
answer: T1 / sqrt(d)
vars: [T1, d]
symbols: {T1: T_1}
catch:
  - answer: T1 / d^2
    say: That's how the sunlight falls off. How does the temperature follow the sunlight?
  - answer: T1 / d
    say: Go back a step. The sunlight goes as one over the distance squared, and the temperature goes as which root of the sunlight?
```

---

The sunlight falls as $S \propto d^{-2}$, and everything else in the balance stays the same, so $T$ goes as the fourth root of $S$:

$$T = T_1\left(\frac{1}{d^2}\right)^{1/4} = \frac{T_1}{\sqrt{d}}$$

Go four times farther from the Sun and the temperature halves.
:::

For a gray sphere,

| Distance from the Sun | Gray sphere settles near |
|:--|:--:|
| $0.72\,\text{AU}$ (Venus) | 328 K |
| $1\,\text{AU}$ (Earth) | 278 K |
| $1.52\,\text{AU}$ (Mars) | 226 K |
| $5.2\,\text{AU}$ (Jupiter) | 122 K |

At Jupiter the balance sits about $150\,\text{K}$ below freezing, which is colder than most of what's inside a spacecraft can stand. Probes to the outer planets have to heat themselves.

```problem
id: shape-equilibrium
level: 2
cases:
  - {shape: "a sphere", f: 0.25}
  - {shape: "a long cylinder, side-on to the Sun", f: 0.31831}
  - {shape: "a thin flat plate facing the Sun, both faces radiating", f: 0.5}
  - {shape: "a flat plate facing the Sun with an insulated back", f: 1}
params:
  alpha: {range: [0.2, 0.95], step: 0.05}
  eps: {range: [0.2, 0.95], step: 0.05}
derived:
  T: (alpha * 1361 * f / (eps * sigma_sb))^0.25
prompt: |
  A body with $\alpha = {{alpha}}$ and $\varepsilon = {{eps}}$ sits in sunlight at $1\,\text{AU}$. It's {{shape}}. What is its equilibrium temperature? (For this shape the ratio of sunlit area to radiating area is ${{f}}$.)
answer: T
unit: K
tolerance: 0.01
hint: The sphere's formula has a $\tfrac14$ in it because that's the sphere's area ratio. Put this shape's ratio there instead.
solution: |
  Call the area ratio $f = A_{\text{sun}}/A_{\text{rad}}$. The shape absorbs $\alpha S A_{\text{sun}}$, and if we spread that over the area that radiates, each square meter of it has $\alpha S f$ to get rid of. It gets rid of $\varepsilon\sigma T^4$. Setting those equal and solving for $T$,

  $$T = \left(\frac{\alpha S f}{\varepsilon\sigma}\right)^{1/4} = \left(\frac{ {{alpha}} \times 1{,}361 \times {{f}} }{ {{eps}} \times 5.67\times10^{-8} }\right)^{1/4} \approx {{T:4}}\,\text{K}$$
```

```problem
id: how-far-out
level: 3
params:
  Tt: {range: [120, 200], step: 10}
  ratio: {choice: [0.28, 1, 1.06]}
derived:
  T1: (ratio * 1361 / (4 * sigma_sb))^0.25
  d: (T1 / Tt)^2
prompt: |
  A spherical probe with $\alpha/\varepsilon = {{ratio}}$ and no internal power gets colder as it travels away from the Sun. At what distance (in AU) has its equilibrium temperature fallen to ${{Tt}}\,\text{K}$?
answer: d
unit: AU
tolerance: 0.03
hints:
  - Start where you know the sunlight. What's the probe's temperature at $1\,\text{AU}$?
  - Now scale. $T \propto d^{-1/2}$, so the ratio of the two temperatures gives you $\sqrt{d}$.
solution: |
  Start at $1\,\text{AU}$, where we know the sunlight is $1{,}361\,\text{W/m}^2$. There the probe sits at $T_1 = \left(\dfrac{ {{ratio}} \times 1{,}361}{4 \times 5.67\times10^{-8}}\right)^{1/4} \approx {{T1:4}}\,\text{K}$.

  From there the temperature falls off as $T \propto d^{-1/2}$. So the temperature at $1\,\text{AU}$ divided by the temperature at $d$ is $T_1/T_t = \sqrt{d}$, and squaring both sides gives the distance:

  $$d = \left(\frac{T_1}{T_t}\right)^2 = \left(\frac{ {{T1:4}} }{ {{Tt}} }\right)^2 \approx {{d:3}}\,\text{AU}$$

  Any farther out than this and an unheated probe is colder than the target. To stay at ${{Tt}}\,\text{K}$ it would need heat from inside (electrical heaters or a radioisotope source) or a surface with a higher $\alpha/\varepsilon$.
```

```problem
id: array-near-sun
level: 3
params:
  d: {range: [0.4, 0.6], step: 0.05}
  alpha: {choice: [0.86, 0.88, 0.9, 0.92]}
  eta: {choice: [0.26, 0.28, 0.3]}
  eps: {choice: [0.8, 0.82, 0.85]}
  Tm: {range: [370, 400], step: 10}
derived:
  sg: 5.67e-8
  S: sig(1361 / d^2, 4)
  net: alpha - eta
  T4: net * S / (2 * eps * sg)
  T: T4^0.25
  T4s: T4 / 1e10
  T4m: Tm^4 / 1e10
  cosa: sig(T4m / T4s, 4)
  th: acosd(cosa)
require: [cosa < 0.85, cosa > 0.3]
prompt: |
  A solar array is a thin flat wing in full sunlight. It absorbs the fraction $\alpha$ of the light that falls on it and turns the fraction $\eta$ into electricity, which goes off down a wire. (Both are fractions of the light falling on it.) Its two faces are both good infrared emitters, with the same emissivity $\varepsilon$, and there's nothing near it but the Sun.
steps:
  - ask: |
      The array faces the Sun squarely, in sunlight of flux $S$. At what temperature does it settle?
    lhs: T
    answer: ((alpha - eta) * S / (2 * eps * sigma))^(1/4)
    vars: {alpha: [0.8, 0.95], eta: [0.15, 0.35], S: [500, 9000], eps: [0.6, 0.9], sigma: [5.5e-8, 5.8e-8]}
    symbols: {alpha: \alpha, eta: \eta, eps: \varepsilon, sigma: \sigma}
    catch:
      - {answer: (alpha * S / (2 * eps * sigma))^(1/4), say: "Not everything it absorbs stays as heat. Where does the electricity go?"}
      - {answer: ((alpha - eta) * S / (eps * sigma))^(1/4), say: "How many faces does it radiate from?"}
      - {answer: ((alpha - eta) * S / (4 * eps * sigma))^(1/4), say: "The 4 belongs to a sphere. What are the two areas for a thin flat plate?"}
    hints:
      - Work on one square meter of the wing. What stays in it as heat, and what can it do with that heat?
    solution: |
      Take one square meter. It absorbs $\alpha S$, and $\eta S$ of that leaves as electricity, so $(\alpha - \eta)S$ has to go as heat. It goes from two faces, each radiating $\varepsilon\sigma T^4$:

      $$(\alpha - \eta)\,S = 2\,\varepsilon\,\sigma\,T^4 \qquad\Longrightarrow\qquad T = \left(\frac{(\alpha - \eta)\,S}{2\,\varepsilon\,\sigma}\right)^{1/4}$$
  - ask: |
      A probe is going to work ${{d}}\,\text{AU}$ from the Sun. Its array has $\alpha = {{alpha}}$, $\eta = {{eta}}$ and $\varepsilon = {{eps}}$. How hot does it get if it faces the Sun squarely?
    answer: T
    unit: K
    tolerance: 0.01
    solution: |
      The sunlight there is $1{,}361/{{d}}^2 \approx {{S}}\,\text{W/m}^2$, so

      $$T = \left(\frac{({{alpha}} - {{eta}}) \times {{S}} }{2 \times {{eps}} \times 5.67\times10^{-8}}\right)^{1/4} \approx {{T:4}}\,\text{K}$$
  - ask: |
      The cells aren't to go above ${{Tm}}\,\text{K}$, so the array has to be turned partly away from the Sun. By what angle, in degrees? (Take $\alpha$ and $\eta$ to stay as they are.)
    answer: th
    unit: °
    abs: 1.5
    hints:
      - Turn the wing by an angle $\theta$ and its shadow shrinks. By what factor?
      - The temperature goes as the fourth root of the light it catches.
    solution: |
      Turned by an angle $\theta$, each square meter of the wing casts a shadow of only $\cos\theta$ square meters, so it catches $S\cos\theta$. Both faces still radiate. So $T^4$ goes down in proportion to $\cos\theta$, and

      $$\cos\theta = \left(\frac{T_{\max}}{T}\right)^4 = \left(\frac{ {{Tm}} }{ {{T:4}} }\right)^4 \approx {{cosa:3}} \qquad\Longrightarrow\qquad \theta \approx {{th:3}}^\circ$$

      Probes to Mercury fly with their arrays tilted for this reason. It also means that going closer to the Sun gets you no more electricity from each square meter, once the array has reached its limit.
```

## Coatings as the designer's control

So what can a thermal designer actually choose? Size dropped out, and the distance from the Sun is fixed by the mission. The main thing left in the formula is the ratio $\alpha/\varepsilon$, and that's set by the surface finish.

For a sphere the temperature goes as $(\alpha/\varepsilon)^{1/4}$. A ratio of 1 gives the $278\,\text{K}$ we found, so every other coating can be placed by multiplying 278 by the fourth root of its ratio. White paint, for instance, has $\alpha/\varepsilon \approx 0.28$, and $0.28^{1/4} = 0.73$, so a white sphere sits near $203\,\text{K}$.

:::think
Polished gold is a good mirror and throws back about 70% of the sunlight that falls on it. Black paint throws back about 5%. Leave a sphere of each in sunlight at $1\,\text{AU}$. Which one ends up hotter, and what do you need to know before you can say?

---

You need the other number, how well each one radiates. Black paint takes in a lot of sunlight, but it's nearly black in the infrared too, with $\varepsilon \approx 0.90$, so it sheds what it takes in and settles a few degrees above the gray ball.

You'd expect a mirror to run cold. But gold absorbs a modest fraction of the sunlight, about 0.30, and in the infrared it's such a good mirror that it can hardly radiate at all: $\varepsilon \approx 0.03$. Heat gets in slowly and gets out far more slowly. Its ratio is about 10, and $278 \times 10^{1/4} \approx 495\,\text{K}$, so the bare gold sphere is the hot one, by more than $200\,\text{K}$.
:::

| Surface | $\alpha$ (solar) | $\varepsilon$ (IR) | $\alpha/\varepsilon$ | Sphere at 1 AU |
|:--|:--:|:--:|:--:|:--:|
| Ideal gray body | 1 | 1 | 1 | 278 K |
| Black paint | 0.95 | 0.90 | 1.06 | 282 K |
| White paint | 0.25 | 0.88 | 0.28 | 203 K |
| Optical solar reflector | 0.08 | 0.80 | 0.10 | 157 K |
| Polished gold | 0.30 | 0.03 | 10 | 495 K |

These values are typical and rounded. Real coatings vary with the batch and the thickness, and most of all with age.

Notice that black paint and white paint emit infrared about equally well, 0.90 against 0.88. In the infrared they're both nearly black. They differ only in how much sunlight they take in, and that alone puts nearly $80\,\text{K}$ between them.

The coldest entry is the [[optical-solar-reflector]], and it gets there by doing what white paint does, more thoroughly. It's a thin mirror, a sheet of quartz glass or something like it with a metal film on the back, and the drawing shows how it treats the two bands differently. Visible light goes straight through the glass, bounces off the metal and goes back out, so very little sunlight is absorbed. At infrared wavelengths the same glass is opaque, and an opaque material that doesn't reflect much is a good absorber and so, by Kirchhoff's law, a good emitter. It's the coldest surface available, and it's used on radiators that have to stay cold in full sunlight.

::figure[An optical solar reflector in section. Sunlight passes through the glass and is reflected by the silver behind it, so little is absorbed; in the infrared the glass is opaque and radiates well, so the panel sheds heat.]{src="figures/radiation-space-osr.svg" alt="Cross-section of an optical solar reflector bonded to a spacecraft panel: a thin layer of quartz glass on top, a silver film beneath it, and adhesive below. A ray of sunlight enters the glass, reflects off the silver and leaves again. Wavy infrared arrows leave the top surface of the glass."}

The shiny gold-colored foil on so many spacecraft, I should say, isn't polished gold. It's usually aluminized Kapton, and it's there as insulation (see the multilayer blankets in [Cryogenic Propellants](lesson:cryogenics)).

In the figure below you choose the shape, the surface and the distance from the Sun, and it tells you where the body settles. Compare white paint with polished gold at 1 AU, then carry each of them out toward Jupiter.

::widget{name="equilibrium-temperature"}

:::rule[Reading a spacecraft's colors]
- White paint or optical solar reflectors where heat must be shed: radiators, the sunlit surfaces of tanks.
- Black where light should be absorbed or stray light suppressed, as inside optical baffles.
- Gold or aluminized film (low $\varepsilon$, so weak radiative coupling) where heat should be retained: cold-side electronics, thermal blankets.
- Coatings darken in space, because ultraviolet light, particle radiation and contamination raise $\alpha$ over the years. So designers size for the end-of-life $\alpha$, not the value when new.
:::

```problem
id: alpha-over-eps
level: 2
params:
  T: {range: [250, 320], step: 10}
  d: {choice: [1, 1.5, 2]}
derived:
  S: 1361 / d^2
  ratio: 4 * sigma_sb * T^4 / S
prompt: |
  A spherical spacecraft with no internal power sits ${{d}}\,\text{AU}$ from the Sun, and we'd like it to settle at ${{T}}\,\text{K}$. What value of $\alpha/\varepsilon$ should its coating have?
answer: ratio
tolerance: 0.02
hint: This time $T$ is known and the coating isn't. Solve $T^4 = \alpha S/(4\varepsilon\sigma)$ for $\alpha/\varepsilon$.
solution: |
  The sunlight at ${{d}}\,\text{AU}$ is $S = 1{,}361/d^2 = {{S:4}}\,\text{W/m}^2$. Now run the sphere formula backward. We know the temperature and want the coating, so take $T^4 = \dfrac{\alpha S}{4\varepsilon\sigma}$ and multiply both sides by $4\sigma/S$:

  $$\frac{\alpha}{\varepsilon} = \frac{4\sigma T^4}{S} = \frac{4 \times 5.67\times10^{-8} \times {{T}}^4}{ {{S:4}} } \approx {{ratio:3}}$$

  A ratio above 1 means a surface that takes in sunlight more readily than it gives off infrared, the way gold does. A ratio below 1 means one like white paint.
```

```problem
id: coat-for-the-trip
level: 3
params:
  d0: {choice: [0.7, 0.8, 0.9, 1]}
  Th: {range: [305, 320], step: 5}
  Tc: {range: [240, 265], step: 5}
  D: {choice: [0.6, 0.8, 1, 1.2]}
derived:
  ratio: Th / Tc
  d: d0 * ratio^2
  S0: sig(1361 / d0^2, 4)
  ae: 4 * 5.67e-8 * Th^4 / S0
prompt: |
  A spherical probe ${{D}}\,\text{m}$ across will start out ${{d0}}\,\text{AU}$ from the Sun and drift slowly outward. Its instruments draw next to no power, and there's none to spare for heaters. They work between ${{Tc}}\,\text{K}$ and ${{Th}}\,\text{K}$.

  You can have any coating you like, but you can't change it on the way. How far from the Sun can the probe get before it's too cold to work?
answer: d
unit: AU
tolerance: 0.02
hints:
  - Where on the trip is the probe hottest? You want the coating that makes it as warm as it's allowed to be there.
  - Once the coating is chosen, how does the temperature change with distance?
solution: |
  A warmer coating gets the probe farther, but the probe mustn't overheat at the start, where the sunlight is strongest. So the best we can do is to pick the $\alpha/\varepsilon$ that puts it at exactly ${{Th}}\,\text{K}$ at ${{d0}}\,\text{AU}$. From there on $T \propto d^{-1/2}$ whatever the coating is, so

  $$\frac{ {{Th}} }{ {{Tc}} } = \sqrt{\frac{d}{ {{d0}} }} \qquad\Longrightarrow\qquad d = {{d0}} \times \left(\frac{ {{Th}} }{ {{Tc}} }\right)^2 \approx {{d:3}}\,\text{AU}$$

  The coating isn't in the answer, and neither is the size. For the record, it needs $\alpha/\varepsilon = 4\sigma T^4/S = 4 \times 5.67\times10^{-8} \times {{Th}}^4/{{S0}} \approx {{ae:2}}$, which can be made by mixing patches of two finishes.

  No choice of paint does better than this. To go farther you need heat from inside, or a surface that can change, and spacecraft that travel a long way from the Sun carry heaters for that reason.
```

```problem
id: six-years-on
level: 3
cases:
  - {dark: 1, verdict: "So the paint has darkened. With the Sun off the panel it runs a little cooler than it did at launch, which clears the electronics. I'd keep that side turned away from the Sun where I could."}
  - {dark: 0, verdict: "So the paint is as good as new. The panel is warmer even without sunlight, so it's being given more heat than at launch, and the people to talk to are the ones who own the electronics."}
params:
  a1: {range: [0.2, 0.26], step: 0.01}
  grow: {range: [0.1, 0.24], step: 0.02}
  q1: {range: [180, 240], step: 10}
  more: {range: [50, 110], step: 10}
derived:
  sg: 5.67e-8
  es: 0.88 * sg
  a2: a1 + dark * grow
  q2: q1 + (1 - dark) * more - 40 * dark
  D1: round((q1 / es)^0.25)
  U1: round(((q1 + a1 * 1361) / es)^0.25)
  D2: round((q2 / es)^0.25)
  U2: round(((q2 + a2 * 1361) / es)^0.25)
  s1: sig(es * (U1^4 - D1^4), 4)
  s2: sig(es * (U2^4 - D2^4), 4)
  al1: s1 / 1361
  al2: s2 / 1361
  rise: dark * (al2 - al1)
  i1: es * D1^4
  i2: es * D2^4
prompt: |
  A radiator panel on a deep-space probe, $1\,\text{AU}$ from the Sun, takes heat from the electronics behind it and radiates it from its front face only, which has a coat of white paint. After six years it's running hot. One group says that the paint has darkened. Another says that the electronics behind the panel are giving off more heat than they used to.

  The same test was done just after launch and again this week. The probe was turned until the panel faced the Sun squarely and held there until the temperature settled, and then it was turned until no sunlight fell on the panel at all.

  | Panel temperature | After launch | This week |
  |:--|:--:|:--:|
  | Facing the Sun | ${{U1}}\,\text{K}$ | ${{U2}}\,\text{K}$ |
  | No sunlight | ${{D1}}\,\text{K}$ | ${{D2}}\,\text{K}$ |

  The electronics ran steadily all through each test, but the heat coming from them isn't measured. White paint has an infrared emissivity of $0.88$, and that hardly changes with age. By how much has the panel's solar absorptivity gone up in six years? (If you find that it hasn't, answer 0.)
answer: rise
abs: 0.015
hints:
  - Each test gives you two balances for one square meter of the panel. What do the two have in common, and what differs?
  - Subtract one from the other and the unknown heat from behind drops out.
solution: |
  Write the balance for one square meter. Without sunlight the panel radiates just what comes from behind, $q = \varepsilon\sigma T_{\text{dark}}^4$. Facing the Sun it radiates that and the absorbed sunlight too, $q + \alpha S = \varepsilon\sigma T_{\text{sun}}^4$. We don't know $q$, but it's the same in both, so subtract:

  $$\alpha = \frac{\varepsilon\sigma\,(T_{\text{sun}}^4 - T_{\text{dark}}^4)}{S}$$

  After launch, $0.88 \times 5.67\times10^{-8} \times ({{U1}}^4 - {{D1}}^4) \approx {{s1}}\,\text{W/m}^2$ was absorbed sunlight, and dividing by $1{,}361$ gives $\alpha \approx {{al1:.2f}}$. This week it's ${{s2}}\,\text{W/m}^2$, which gives $\alpha \approx {{al2:.2f}}$. (The temperatures are read to the nearest kelvin, so a difference of 0.01 means nothing.)

  The heat from behind is what the panel radiates in the dark: ${{i1:3}}\,\text{W/m}^2$ then and ${{i2:3}}\,\text{W/m}^2$ now. {{verdict}}

  In sunlight alone the two stories look the same, a panel that's too hot. The reading without the Sun is what tells them apart.
```

## Earth, eclipse and the real environment

So far the Sun has been the only thing in the sky. A satellite in low orbit has a planet filling much of its view, and the planet adds three things to the balance.

The first is reflected sunlight. The Earth sends back about 30% of the sunlight that reaches it, and that fraction is its [[albedo]], $A \approx 0.3$. A satellite passing over the day side gets this second helping of sunlight from below, on the face it turns toward the Earth.

While we have the albedo in hand, we can use it on the planet itself, because the Earth is a sphere in sunlight too.

:::think
Treat the Earth as a ball that's perfectly black in the infrared, $\varepsilon = 1$, with albedo $A$. What's the fourth power of the temperature it settles at?

```formula
lhs: T^4
answer: (1 - A) * S / (4 * sigma)
vars: [A, S, sigma]
symbols: {sigma: \sigma}
catch:
  - answer: A * S / (4 * sigma)
    say: The albedo is the part that's thrown back. Which part warms the planet?
  - answer: (1 - A) * S / sigma
    say: The Earth is a sphere. It catches sunlight on one area and radiates from another.
```

---

It absorbs whatever it doesn't reflect, so its solar absorptivity is $1 - A$. Put that and $\varepsilon = 1$ into the balance for a sphere, $\varepsilon\sigma T^4 = \alpha S/4$:

$$T^4 = \frac{(1-A)S}{4\sigma} \qquad\Longrightarrow\qquad T = \left(\frac{(1-A)S}{4\sigma}\right)^{1/4}$$

With $A = 0.3$ and $S = 1{,}361\,\text{W/m}^2$ that's about $255\,\text{K}$.
:::

$255\,\text{K}$ is $-18\,^\circ\text{C}$, which is plainly not the temperature where we live. It's the temperature of the Earth's infrared glow as seen from space. The surface is warmer, about $288\,\text{K}$, because of the greenhouse effect.

The second thing is that infrared glow itself, which warms any spacecraft from below. It averages about $240\,\text{W/m}^2$ leaving the top of the atmosphere, and it comes from a body that fills much of the sky. Next to the Sun it's a cool source, but it never switches off. And it arrives at around $10\,\mu\text{m}$, the same band the spacecraft's own surfaces radiate in, and there $\alpha_\lambda = \varepsilon_\lambda$ applies with no escape: a surface that emits infrared well absorbs the Earth's infrared just as well. A white radiator can turn away sunlight, but it can't turn away the Earth. This matters a great deal for radiators.

The third is eclipse. In low orbit a satellite can spend up to two-fifths of each 92-minute orbit in the Earth's shadow, about 36 minutes for the ISS. The sunlight is simply gone for that time, and the surfaces start cooling toward a much lower balance, the one with the Earth's infrared alone. They don't get there at once, because the structure has thermal mass, and it follows the swings with the exponential lag we worked out for a lumped body in the [previous lesson](lesson:thermal-circuits), where $\tau = R_{th}C_{th}$. Thin outer surfaces have short time constants and swing a long way, as the station's skin does, and heavy equipment inside swings much less.

So temperatures cycle between a hot extreme and a cold one, once every orbit. The designer has to keep that cycle inside the allowable range of every component, and also has to make sure that all the expanding and shrinking doesn't fatigue the joints. (The same eclipse geometry sets the size of the batteries; see [Space Power](lesson:space-power).)

```problem
id: planet-albedo
level: 2
cases:
  - {body: "Venus", d: 0.723, A: 0.76}
  - {body: "Earth", d: 1, A: 0.30}
  - {body: "Mars", d: 1.524, A: 0.25}
derived:
  S: 1361 / d^2
  T: ((1 - A) * S / (4 * sigma_sb))^0.25
prompt: |
  Treat {{body}} as a sphere that emits as a perfect blackbody in the infrared ($\varepsilon = 1$) and has albedo ${{A}}$, meaning it reflects a fraction ${{A}}$ of the sunlight. It orbits ${{d}}\,\text{AU}$ from the Sun. What is its equilibrium temperature?
answer: T
unit: K
tolerance: 0.01
hint: Whatever the planet doesn't reflect, it absorbs. So the absorbed fraction is $1 - A$, and that's your $\alpha$.
solution: |
  The sunlight at the planet is $S = 1{,}361/{{d}}^2 = {{S:4}}\,\text{W/m}^2$. It reflects the fraction ${{A}}$ and absorbs the rest, so $\alpha = 1 - {{A}}$, and with $\varepsilon = 1$ the sphere formula becomes

  $$T = \left(\frac{(1-A)\,S}{4\sigma}\right)^{1/4} = {{T:4}}\,\text{K}$$

  Try all three planets and you'll find something odd. By this measure Venus, which is nearer the Sun, comes out colder than the Earth, because its clouds reflect most of the sunlight. Its actual surface is hotter than the melting point of lead. That's an extreme greenhouse effect at work, and this simple balance leaves it out.
```

```problem
id: which-face
level: 3
cases:
  - {coat: "quartz mirror tiles", an: 0.08, ae: 0.2, eps: 0.8}
  - {coat: "white paint", an: 0.25, ae: 0.45, eps: 0.88}
  - {coat: "anodized aluminum", an: 0.5, ae: 0.7, eps: 0.8}
  - {coat: "black paint", an: 0.93, ae: 0.95, eps: 0.9}
params:
  sun: {range: [410, 440], step: 10}
  ir: {range: [200, 220], step: 5}
  alb: {range: [90, 120], step: 10}
derived:
  up: ae * sun
  dir: eps * ir
  dal: ae * alb
  down: dir + dal
  x: up - down
prompt: |
  A small satellite in low orbit needs a radiator, and there are two places for it. One panel always faces straight out, away from the Earth. The other always faces straight down. Somebody has worked out what falls on each square meter of them, averaged over an orbit:

  | | Facing out | Facing down |
  |:--|:--:|:--:|
  | Direct sunlight | ${{sun}}\,\text{W/m}^2$ | almost none |
  | Sunlight reflected by the Earth | none | ${{alb}}\,\text{W/m}^2$ |
  | The Earth's own infrared | none | ${{ir}}\,\text{W/m}^2$ |

  The panel's finish has been decided already: {{coat}}, with $\varepsilon = {{eps}}$. Its $\alpha$ is ${{an}}$ when new and ${{ae}}$ after five years, which is how long the satellite has to last.

  The radiator has to be big enough on every day of those five years, and you want the place where it soaks up the least heat. How many watts per square meter do you save by facing it down, on the day that decides its size? Make the answer negative if it's better facing out.
answer: x
unit: W/m²
abs: 3
hints:
  - A panel doesn't absorb everything that falls on it. Which of its two numbers goes with which kind of light?
  - The day that decides the size is the one when the panel absorbs the most. Which $\alpha$ is that?
solution: |
  What matters is how much is absorbed, and that depends on the kind of light. Sunlight is absorbed with $\alpha$, whether it comes straight from the Sun or off the Earth. The Earth's infrared is at about the wavelength the panel itself radiates, so it's absorbed with $\varepsilon$. And the radiator has to work in its last year too, so take the old coating, $\alpha = {{ae}}$.

  Facing out it absorbs ${{ae}} \times {{sun}} = {{up}}\,\text{W/m}^2$. Facing down it absorbs

  $$ {{eps}} \times {{ir}} + {{ae}} \times {{alb}} = {{dir}} + {{dal}} = {{down}}\,\text{W/m}^2$$

  so facing down saves ${{up}} - {{down}} = {{x:3}}\,\text{W/m}^2$, and if that's negative it goes on the outside.

  Add up the incoming light without the coating and facing down looks better every time, since less falls on it. But a finish that turns sunlight away does nothing against the Earth's infrared, so for a good radiator coating the sunny side is the cooler place. Only a surface that soaks up most of the sunlight is better off looking at the Earth.
```

```problem
id: eclipse-heater
level: 3
params:
  m: {range: [8, 24], step: 1}
  A: {range: [0.15, 0.3], step: 0.05}
  eps: {choice: [0.8, 0.85, 0.88]}
  T0: {choice: [288, 290, 293]}
  drop: {choice: [4, 5, 6, 8]}
  P: {range: [10, 30], step: 5}
derived:
  sg: 5.67e-8
  Qo: sig(eps * sg * A * T0^4, 4)
  gap: Qo - P
  E: m * 900 * drop
  st: sig(E / 2160, 4)
  raw: gap - st
  H: max(raw, 0)
require: abs(raw) > 4
prompt: |
  A battery sits behind its own radiator, on the side of a low-orbit satellite that looks out at deep space. The radiator is ${{A}}\,\text{m}^2$ with $\varepsilon = {{eps}}$. The battery and the panel together have a mass of ${{m}}\,\text{kg}$ and an average specific heat of $900\,\text{J/(kg·K)}$, and they're otherwise well insulated.

  The satellite is about to go into the Earth's shadow for 36 minutes. The battery goes in at ${{T0}}\,\text{K}$ and will give off ${{P}}\,\text{W}$ while it's supplying the satellite. It mustn't cool by more than ${{drop}}\,\text{K}$. How much heater power does it need during the eclipse? Answer 0 if it needs none. (The temperature changes so little that you can take the panel to radiate steadily, at what it radiates at the start.)
answer: H
unit: W
abs: 0.8
hints:
  - It isn't in balance, and it doesn't have to be. What can the battery live on for 36 minutes?
  - "Each kelvin it cools gives up $mc$ joules. That's its [thermal capacitance](lesson:thermal-circuits)."
solution: |
  The panel radiates

  $$\varepsilon\,\sigma A\,T^4 = {{eps}} \times 5.67\times10^{-8} \times {{A}} \times {{T0}}^4 \approx {{Qo}}\,\text{W}$$

  and the battery makes ${{P}}\,\text{W}$, so it's short by ${{Qo}} - {{P}} = {{gap}}\,\text{W}$. If this went on forever a heater would have to supply all of that. But it's over in $36 \times 60 = 2{,}160\,\text{s}$, and the battery is allowed to cool a little. From [the circuits lesson](lesson:thermal-circuits), a lump gives up $mc$ joules for each kelvin, so it can pay out

  $$m\,c\,\Delta T = {{m}} \times 900 \times {{drop}} = {{E}}\,\text{J}$$

  which over the eclipse is ${{E}}/2{,}160 \approx {{st}}\,\text{W}$. Take that off the shortfall: ${{gap}} - {{st}} = {{raw:3}}\,\text{W}$. If that's above zero, it's the heater power. If it's negative, the battery's own mass sees it through and the heater can stay off, so the answer is ${{H:3}}\,\text{W}$.

  The heat it gave up has to be put back on the sunlit side of the orbit, before the next eclipse. That's worth checking too.
```

:::recap
- A surface has two numbers: the solar absorptivity $\alpha$ (for light near $0.5\,\mu\text{m}$) and the infrared emissivity $\varepsilon$ (near $10\,\mu\text{m}$, where the surface itself radiates). They differ because the Sun and a spacecraft radiate at different wavelengths.
- In equilibrium the absorbed power equals the emitted power. For a sphere, $T = (\alpha S/4\varepsilon\sigma)^{1/4}$, which is $278\,\text{K}$ at $1\,\text{AU}$ when $\alpha = \varepsilon$, independent of size.
- Shape enters through the ratio of sunlit to radiating area ($\tfrac14$ for a sphere, $\tfrac12$ for a plate radiating from both faces, $1$ for a plate with an insulated back), and distance through $T \propto d^{-1/2}$.
- Coatings set $\alpha/\varepsilon$: white paint and optical solar reflectors run cold, black paint close to a gray body, polished gold hot.
- Near the Earth, albedo, Earth infrared and eclipse add loads and temperature cycles. Designs use the end-of-life $\alpha$ and must survive the swing every orbit. The next lesson [pushes a heat load through a radiator](lesson:radiators-heat-rejection).
:::
