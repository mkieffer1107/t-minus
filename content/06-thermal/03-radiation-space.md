---
id: radiation-space
title: Radiative Balance in Space
summary: Without air, a body's temperature is set by the balance between the sunlight it absorbs and the infrared it emits.
minutes: 36
prereqs:
  - heat-transfer-modes
exercises:
  - heat-transfer-modes
objectives:
  - Distinguish solar absorptivity from infrared emissivity
  - Compute the equilibrium temperature of simple shapes in sunlight
  - Explain how surface coatings set spacecraft temperature through α/ε
  - Account for eclipse, Earth infrared and albedo qualitatively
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

## Equilibrium temperature

Take a body sitting in sunlight, with nothing inside it making heat, and suppose it's all at one temperature. If it absorbs more power than it emits it warms up, and a warmer body emits more, since the emission goes as $T^4$. If it absorbs less than it emits it cools, and emits less. Either way it heads for the one temperature at which the two powers are equal, and that's the [[equilibrium-temperature]].

To find it we need to know how much sunlight there is. At the Earth's distance from the Sun, sunlight delivers $S = 1{,}361\,\text{W/m}^2$ to a surface facing it squarely, a number called the [[solar-constant]]. Farther out the same light is spread over a bigger sphere around the Sun, so the flux falls as $1/d^2$. With the distance $d$ measured in AU, the flux there is $1{,}361/d^2$ watts per square meter.

Let's start with the simplest shape, a sphere of radius $r$.

:::think
Write the power the sphere absorbs and the power it emits. Which area belongs in each? Then solve for $T$.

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
  A sphere with solar absorptivity `alpha` and infrared emissivity `eps` sits in sunlight of flux `S`. Write an expression for its equilibrium temperature, using `sigma` for the Stefan–Boltzmann constant.
answer: (alpha * S / (4 * eps * sigma))^0.25
answerTex: \left(\frac{\alpha S}{4\varepsilon\sigma}\right)^{1/4}
solution: |
  The sphere absorbs over the disk of its shadow, so the power coming in is $\alpha S \pi r^2$. It emits from its whole surface, so the power going out is $\varepsilon\sigma T^4\,4\pi r^2$. In equilibrium the two are equal. Set them equal, cancel the $\pi r^2$ that appears on both sides, and divide by $4\varepsilon\sigma$:

  $$T^4 = \frac{\alpha S}{4\varepsilon\sigma} \quad\Longrightarrow\quad T = \left(\frac{\alpha S}{4\varepsilon\sigma}\right)^{1/4}$$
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

Distance comes in through $S$. Since $S \propto d^{-2}$ and $T$ goes as the fourth root of $S$, we get $T \propto d^{-1/2}$: go four times farther from the Sun and the temperature halves. For a gray sphere,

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

## Coatings as the designer's control

So what can a thermal designer actually choose? Size dropped out, and the distance from the Sun is fixed by the mission. The main thing left in the formula is the ratio $\alpha/\varepsilon$, and that's set by the surface finish.

For a sphere the temperature goes as $(\alpha/\varepsilon)^{1/4}$. A ratio of 1 gives the $278\,\text{K}$ we found, so every other coating can be placed by multiplying 278 by the fourth root of its ratio. White paint, for instance, has $\alpha/\varepsilon \approx 0.28$, and $0.28^{1/4} = 0.73$, so a white sphere sits near $203\,\text{K}$.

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

Polished gold is at the other end. It looks like a mirror, and you'd expect a mirror to run cold. But gold absorbs a modest fraction of the sunlight, and in the infrared it's such a good mirror that it can hardly radiate at all. Heat gets in slowly and gets out far more slowly, so a bare gold sphere runs hot.

I should say that the shiny gold-colored foil on so many spacecraft is something else. It's usually aluminized Kapton, and it's there as insulation (see the multilayer blankets in [Cryogenic Propellants](lesson:cryogenics)).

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

## Earth, eclipse and the real environment

So far the Sun has been the only thing in the sky. A satellite in low orbit has a planet filling much of its view, and the planet adds three things to the balance.

The first is reflected sunlight. The Earth sends back about 30% of the sunlight that reaches it, and that fraction is its [[albedo]], $A \approx 0.3$. A satellite passing over the day side gets this second helping of sunlight from below, on the face it turns toward the Earth.

While we have the albedo in hand, we can use it on the planet itself, because the Earth is a sphere in sunlight too. It absorbs whatever it doesn't reflect, so its solar absorptivity is $1 - A$, and in the infrared it's close to black, so take $\varepsilon = 1$. Put those into the sphere formula, $T = (\alpha S/4\varepsilon\sigma)^{1/4}$:

$$T = \left(\frac{(1-A)S}{4\sigma}\right)^{1/4} \approx 255\,\text{K}$$

That's $-18\,^\circ\text{C}$, which is plainly not the temperature where we live. It's the temperature of the Earth's infrared glow as seen from space. The surface is warmer, about $288\,\text{K}$, because of the greenhouse effect.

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

:::recap
- A surface has two numbers: the solar absorptivity $\alpha$ (for light near $0.5\,\mu\text{m}$) and the infrared emissivity $\varepsilon$ (near $10\,\mu\text{m}$, where the surface itself radiates). They differ because the Sun and a spacecraft radiate at different wavelengths.
- In equilibrium the absorbed power equals the emitted power. For a sphere, $T = (\alpha S/4\varepsilon\sigma)^{1/4}$, which is $278\,\text{K}$ at $1\,\text{AU}$ when $\alpha = \varepsilon$, independent of size.
- Shape enters through the ratio of sunlit to radiating area ($\tfrac14$ for a sphere, $\tfrac12$ for a plate radiating from both faces, $1$ for a plate with an insulated back), and distance through $T \propto d^{-1/2}$.
- Coatings set $\alpha/\varepsilon$: white paint and optical solar reflectors run cold, black paint close to a gray body, polished gold hot.
- Near the Earth, albedo, Earth infrared and eclipse add loads and temperature cycles. Designs use the end-of-life $\alpha$ and must survive the swing every orbit. The next lesson [pushes a heat load through a radiator](lesson:radiators-heat-rejection).
:::
