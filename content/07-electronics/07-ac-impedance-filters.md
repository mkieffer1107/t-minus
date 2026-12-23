---
id: ac-impedance-filters
title: AC, Impedance and Filters
summary: How phasors reduce AC circuits to Ohm's law with complex numbers, and how that analysis gives RC filters and Bode plots.
minutes: 95
prereqs:
  - inductors-rlc
  - complex-numbers
  - forced-response
  - circuit-analysis
  - fourier
exercises:
  - complex-numbers
  - circuit-analysis
  - fourier
objectives:
  - Compute the impedances of R, L and C and combine them like resistances
  - Analyze RC low-pass and high-pass filters as complex voltage dividers
  - Find a filter's cutoff frequency and work in decibels
  - Read a Bode magnitude and phase plot, and write the transfer function $H(j\omega)$
practice:
  - finish-the-long-cable
  - pogo-on-the-recorder
  - reads-low-on-the-board
  - antialias-design
  - supply-filter
  - later-than-it-should-be
  - filter-in-software
terms:
  - impedance
  - low-pass-filter
  - high-pass-filter
  - cutoff-frequency
  - decibel
  - bode-plot
  - reactance
notes: "Z_C = 1/(jωC), Z_L = jωL. −3 dB point, −20 dB/decade. Filters appear in sensors (anti-alias), control
  (notch), comms. Widget: filter-response (batch e2, new). circuit-lab presets rc-lowpass (shipped) and
  rc-highpass (batch e2)."
---

Suppose a flight computer reads its accelerometer 1,000 times a second, and the engine is shaking the airframe at 2,050 Hz. You might hope that a vibration too fast for the computer to follow would go unseen. It doesn't. Between one sample and the next the vibration gets through 2.05 cycles, so each sample catches it a twentieth of a cycle further along than the last, and the samples trace out a slow wobble that takes 20 of them to come around. That's 50 Hz. In the data it looks exactly like real motion, and the control loop sets about correcting a wobble that isn't there.

The cure is to take the 2 kHz shaking out *before* the signal is sampled, with a filter, in this case a circuit that lets slow signals through and blocks fast ones. The simplest filter is a resistor and a capacitor, and you know both parts by now. What we don't have yet is a way to work out what a circuit does to a sine wave without solving a [[differential-equation|differential equation]] every time.

Complex numbers give us one. With them a capacitor turns into a resistor whose value depends on frequency, and the filter is a [voltage divider](lesson:kirchhoff-dividers) again.

## Sinusoids as phasors

Drive a linear circuit with a sinusoid at angular frequency $\omega$ and wait for the transients to die away. Every voltage and every current in it is then a sinusoid at that same $\omega$. All the circuit can do to a sinusoid is change its size and shift it in time. So for each voltage there are only two numbers worth carrying around, an amplitude and a phase, and a complex number holds exactly two. That's the [[phasor]] from [complex numbers](lesson:complex-numbers):

$$v(t) = V\cos(\omega t + \varphi) = \operatorname{Re}\!\left\{\tilde V e^{j\omega t}\right\}, \qquad \tilde V = V e^{j\varphi}$$

Here $\tilde V$ is the phasor, an arrow in the complex plane of length $V$ at angle $\varphi$. (Electrical engineers write $j$ for $\sqrt{-1}$, because $i$ is already the current.) The factor $e^{j\omega t}$ swings the arrow around the origin at $\omega$ radians per second, and the real part of the result is the voltage you'd actually measure. Every phasor in the circuit turns with that same factor, so we leave it out and work with the arrows alone.

What makes this worth the trouble is what it does to derivatives. Capacitors and inductors are both defined by a derivative, which is why their circuits have needed differential equations so far. The only thing in $\tilde V e^{j\omega t}$ that depends on time is the exponential, and the derivative of $e^{j\omega t}$ is $j\omega\,e^{j\omega t}$, so

$$\frac{dv}{dt} = \operatorname{Re}\!\left\{j\omega\,\tilde V e^{j\omega t}\right\}$$

That's another sinusoid at the same frequency, and its phasor is $j\omega\tilde V$. So **for phasors, $d/dt$ becomes multiplication by $j\omega$**, and the calculus turns into algebra.

:::think
Try that on the capacitor law $i = C\,dv/dt$ and find the ratio $\tilde V/\tilde I$ for a capacitor. It has a $j$ in it, which the field below can't take, so keep that on paper and enter the size of the ratio. Then do the same on paper for an inductor, $v = L\,di/dt$.

```formula
lhs: \left|\frac{\tilde V}{\tilde I}\right|
answer: 1 / (w * C)
vars: [w, C]
symbols: {w: \omega}
catch:
  - answer: w * C
    say: That's the current over the voltage.
  - answer: 1 / C
    say: Where did the frequency go? The derivative brought one out in front.
```

---

For the capacitor, swap the derivative for $j\omega$ and the law reads $\tilde I = C \cdot j\omega \tilde V$. Divide $\tilde V$ by that:

$$Z_C = \frac{\tilde V}{\tilde I} = \frac{1}{j\omega C}$$

The $j$ has length 1, so the size of that is $1/\omega C$. For the inductor the same swap gives $\tilde V = L \cdot j\omega \tilde I$, so

$$Z_L = j\omega L$$

A ratio of voltage to current is what resistance is in Ohm's law, $V = IR$, and these two ratios are going to do the same job. For a resistor the ratio is plain $R$.
:::

That was quick, and I don't want the algebra to hide what the capacitor is doing, so let's get the same result once without complex numbers. Put $v = V\cos\omega t$ across a capacitor. The capacitor law says the current is $C$ times the slope of the voltage,

$$i = C\,\frac{dv}{dt} = -\omega C V \sin\omega t = \omega C V\cos(\omega t + 90^\circ)$$

Two things have happened to the cosine. The current's amplitude is $\omega CV$, so the voltage amplitude divided by the current amplitude is $1/\omega C$. That makes sense: at a higher frequency the capacitor has to be charged and discharged more times a second, so more current flows for the same voltage, and the capacitor looks like a smaller resistance.

And the current runs a quarter cycle ahead of the voltage, because it's largest where the voltage is changing fastest, and that's where the voltage crosses zero, not where it peaks. A quarter-cycle advance is a turn of 90° in the complex plane, which is multiplication by $j = e^{j\pi/2}$. Put the size and the shift together and you have $\tilde I = j\omega C\,\tilde V$, which is $Z_C = 1/(j\omega C)$ again.

The units come out right too: $1/\omega C$ is seconds per farad, and since a farad is a coulomb per volt that's $\text{s}\cdot\text{V}/\text{C} = \text{V/A}$, an ohm. The inductor goes the same way with voltage and current trading places, so its voltage leads its current by the quarter cycle and $Z_L = j\omega L$.

:::key[Impedance]
$$Z_R = R, \qquad Z_C = \frac{1}{j\omega C}, \qquad Z_L = j\omega L$$

[[impedance|Impedances]], the ratios $\tilde V/\tilde I$, combine exactly like resistances: in series they add, and in parallel their reciprocals add. Kirchhoff's laws, dividers and Thévenin's theorem all work unchanged with phasors.
:::

Now say the two new ones in words. The size of the capacitor's impedance, $1/(\omega C)$, is called its [[reactance]]. At low frequency it's very large, and at DC it's the open circuit that the [capacitor lesson](lesson:capacitors-rc) found. At high frequency it's very small, and the capacitor is nearly a piece of wire. The inductor is the other way around.

```problem
id: capacitor-reactance
level: 1
quick: true
params:
  C: {choice: [10, 47, 100, 470, 1000]}
  f: {log: [50, 50000], sig: 2}
derived:
  X: 1 / (2 * pi * f * C * 1e-9)
prompts:
  - |
    What is the magnitude of the impedance of a ${{C}}\,\text{nF}$ capacitor at ${{f}}\,\text{Hz}$, in ohms?
  - |
    What is the reactance of a ${{C}}\,\text{nF}$ capacitor at a frequency of ${{f}}\,\text{Hz}$?
answer: X
unit: Ω
hint: $|Z_C| = 1/(\omega C)$ with $\omega = 2\pi f$. Put $C$ in farads.
solution: |
  With $\omega = 2\pi f$ and the capacitance in farads,

  $$|Z_C| = \frac{1}{2\pi f C} = \frac{1}{2\pi \times {{f}} \times {{C}}\times10^{-9}} = {{X:3}}\,\Omega$$

  Ten times the frequency would give a tenth of that.
```

## The RC low-pass

Here's the filter. Put a resistor in series with the signal and a capacitor from the far end of it to ground, and take the output across the capacitor. That's a voltage divider. With two resistors, $R_1$ on top and $R_2$ below, the [divider](lesson:kirchhoff-dividers) gives $V_{\text{out}} = V_{\text{in}}\,R_2/(R_1 + R_2)$, and since impedances combine like resistances we can use it as it stands, with $R$ on top and $Z_C$ in place of the lower resistor:

$$H(j\omega) = \frac{\tilde V_{\text{out}}}{\tilde V_{\text{in}}} = \frac{Z_C}{R + Z_C}$$

This complex ratio $H$ is the circuit's [[transfer-function]] evaluated on the imaginary axis, and that has a name of its own, the [[frequency-response]]. It's a complex number for each frequency, so it has a length and an angle. The length says how much of that frequency gets through. The angle says how far the output sinusoid is shifted from the input.

:::think
Put $Z_C = 1/(j\omega C)$ into it and tidy it until there's a single fraction. What's the length of the result, which is the output's amplitude over the input's?

```formula
lhs: '|H|'
answer: 1 / sqrt(1 + (w * R * C)^2)
vars: [w, R, C]
symbols: {w: \omega}
catch:
  - answer: 1 / (1 + w * R * C)
    say: The two terms in the denominator are at right angles in the complex plane, so their lengths don't simply add.
  - answer: 1 / (1 + (w * R * C)^2)
    say: That's the square of the length.
  - answer: w * R * C / sqrt(1 + (w * R * C)^2)
    say: That's the share the resistor gets. The output is across the capacitor.
```

---

Multiply top and bottom by $j\omega C$ to clear the small fractions:

$$H(j\omega) = \frac{Z_C}{R + Z_C} = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC}$$

Now look at the denominator, $1 + j\omega RC$. Its real part is 1 and its imaginary part is $\omega RC$, so its length is $\sqrt{1 + (\omega RC)^2}$. Dividing by a complex number divides by its length, so

$$|H| = \frac{1}{\sqrt{1 + (\omega RC)^2}}$$
:::

The angle comes from the same denominator. The angle of $1 + j\omega RC$ is $\arctan(\omega RC)$, and dividing by a complex number subtracts its angle, so

$$\angle H = -\arctan(\omega RC)$$

and the minus sign means that the output lags.

:::think
Before you put any numbers into those two, look at the ends. At very low frequency, what does the capacitor look like, and so what's $V_{\text{out}}$? What about very high frequency? And roughly where does the changeover between the two come?

---

At low frequency $Z_C$ is enormous, nearly an open circuit. Almost no current flows, so almost nothing drops across $R$, and $V_{\text{out}} \approx V_{\text{in}}$. At high frequency $Z_C$ is nearly a short to ground, so $V_{\text{out}} \approx 0$. You can say the same thing in the time domain: the capacitor can't charge fast enough to keep up with a fast input.

The changeover has to come where neither part of the divider wins, which is where $|Z_C|$ equals $R$. That's $1/\omega C = R$, or $\omega RC = 1$.
:::

You can also read the two results off a drawing, which I find easier to remember than the formula. One current $\tilde I$ flows through both parts, since they're in series. The resistor's voltage is $\tilde I R$, in phase with the current. The capacitor's voltage is $\tilde I/j\omega C$, and dividing by $j$ turns an arrow back by 90°, so it lags the current by a quarter cycle. In the complex plane the two voltages are at right angles.

By Kirchhoff's voltage law they add up to $\tilde V_{\text{in}}$, and adding two perpendicular arrows gives the hypotenuse of a right triangle. Its legs are $IR$ and $I/\omega C$, and the output is the capacitor's leg. So the fraction that gets through is that leg over the hypotenuse,

$$\frac{V_{\text{out}}}{V_{\text{in}}} = \frac{I/\omega C}{\sqrt{(IR)^2 + (I/\omega C)^2}} = \frac{1}{\sqrt{1 + (\omega RC)^2}}$$

where the second step cancels $I$ and multiplies top and bottom by $\omega C$. The angle between the output and the input is the one whose tangent is the opposite leg, $IR$, over the adjacent one, $I/\omega C$. That ratio is $\omega RC$, so the output lags by $\arctan(\omega RC)$. Both agree with what the algebra gave.

::figure[The RC low-pass and its phasor triangle, drawn for $\omega RC = 4/3$. The resistor's voltage is in phase with the current and the capacitor's lags it by 90°, so the input is the hypotenuse. As the frequency goes up the resistor's leg grows, the capacitor's leg shrinks, and the output's lag opens toward 90°.]{src="figures/ac-impedance-filters-phasors.svg" alt="An RC low-pass beside its phasor triangle: the resistor voltage I R along the current, the capacitor voltage, which is the output, at right angles to it, and the input voltage as the hypotenuse, with the output's lag marked."}

## The corner, and the high-pass

Watch the triangle as the frequency goes up. At low frequency the capacitor's leg, $I/\omega C$, is much the longer of the two, and the output is nearly the whole input. At high frequency the resistor's leg has taken over and the output has shrunk to a sliver.

In between there's one frequency where the legs are equal. That's where $R = 1/\omega C$, which is $\omega RC = 1$, the changeover we guessed. There the triangle is isosceles, so the hypotenuse is $\sqrt2$ times a leg and the angle is 45°. The output is $1/\sqrt2$ of the input, and it lags by exactly 45°. This frequency is called the [[cutoff-frequency]], or the corner:

:::key[The RC corner]
$$f_c = \frac{1}{2\pi RC}, \qquad \text{i.e.}\quad \omega_c = \frac{1}{RC} = \frac{1}{\tau}$$

At $f_c$, $|H| = 1/\sqrt2 = 0.707$ and the phase is −45°. Well below it $|H| \approx 1$, and well above it $|H| \approx f_c/f$, a factor of 10 smaller for every factor of 10 in frequency.
:::

Notice the $\tau$. The corner, in radians per second, is one over the same time constant $RC$ that set how fast the capacitor charged, and the $2\pi$ in $f_c$ only converts that to hertz. It also means $\omega RC$ is the same thing as $f/f_c$, so all that matters is how far the signal is from the corner.

A circuit that passes the low frequencies and cuts the high ones is a [[low-pass-filter]]. Now swap R and C, so the capacitor is in series and the output is taken across the resistor. The divider gives $H = R/(R + 1/j\omega C)$, and multiplying top and bottom by $j\omega C$ as before turns that into

$$H = \frac{j\omega RC}{1 + j\omega RC}$$

This is a [[high-pass-filter]], with the same corner. At low frequency the capacitor's large impedance takes nearly all the voltage and leaves almost none for the resistor, and DC it blocks completely. That's how a small AC signal riding on a large DC offset is "AC-coupled" into an amplifier: the capacitor passes the signal and the offset stays behind.

Let's try both in the simulator, the low-pass first.

::widget{name="circuit-lab" circuit="rc-lowpass"}

R1 = 1.6 kΩ and C1 = 100 nF put the corner at $f_c \approx 995\,\text{Hz}$. V1 starts at 300 Hz. Drag its frequency slider up and watch both the readouts and the scope. You should find these:

| Frequency | Output ÷ input |
|---|---|
| 300 Hz | 0.96 |
| about 1 kHz | 0.71, and visibly lagging |
| 3 kHz | 0.31 |
| 10 kHz | 0.10 |

::widget{name="circuit-lab" circuit="rc-highpass"}

Here the same two parts have traded places. Now only 0.29 of the input gets through at 300 Hz, and the output *leads* the input. Sweep up through 1 kHz and the output grows until it's following the input.

```problem
id: corner-frequency
level: 1
params:
  R: {choice: [1, 2.2, 4.7, 10, 22, 47]}
  C: {choice: [10, 22, 47, 100, 220, 470]}
derived:
  fc: 1 / (2 * pi * R * 1e3 * C * 1e-9)
prompts:
  - |
    An RC low-pass filter has $R = {{R}}\,\text{k}\Omega$ and $C = {{C}}\,\text{nF}$. What is its corner frequency, in Hz?
  - |
    A filter is made from ${{R}}\,\text{k}\Omega$ and ${{C}}\,\text{nF}$. What is its corner frequency (also called its −3 dB frequency), in Hz?
answer: fc
unit: Hz
hint: $f_c = 1/(2\pi RC)$. Put $R$ in ohms and $C$ in farads.
solution: |
  Get the time constant first, with $R$ in ohms and $C$ in farads, and then the corner is one over $2\pi$ times it:

  $$RC = {{R}}\times10^{3} \times {{C}}\times10^{-9}\,\text{s}, \qquad f_c = \frac{1}{2\pi RC} = {{fc:4}}\,\text{Hz}$$
```

```problem
id: finish-the-long-cable
level: 2
params:
  Ro: {choice: [1, 1.5, 2.2, 3.3, 4.7]}
  c: {range: [80, 150], step: 10}
  fs: {range: [2, 8], step: 1}
  p: {choice: [2, 3, 5, 10]}
derived:
  g: 1 - p / 100
  x2: 1 / g^2 - 1
  x: sqrt(x2)
  Cn: 1000 * x / (2 * pi * fs * Ro)
  l: 1000 * Cn / c
  fc: fs / x
  up: 1 / x
prompt: |
  This one is half done, and you finish it.

  A pressure transducer on an engine test stand has to follow pressure oscillations up to ${{fs}}\,\text{kHz}$. Seen from its terminals it's a voltage source behind ${{Ro}}\,\text{k}\Omega$. It feeds a recorder, which draws almost no current, through a shielded cable with ${{c}}\,\text{pF}$ of capacitance between the signal wire and the shield for every meter of its length. How long can the cable be, if an oscillation at ${{fs}}\,\text{kHz}$ may be recorded at most ${{p}}\%$ too small?

  **First,** see what circuit it is. The transducer's resistance is in series with the signal and the cable's capacitance goes from the signal to ground, so nobody drew it but it's an RC low-pass.

  **Second,** the recorder has to see at least ${{g:.2f}}$ of the amplitude:

  $$\frac{1}{\sqrt{1 + (\omega RC)^2}} = {{g:.2f}}$$

  **Third,** find the capacitance that just satisfies this, and from it the length.
answer: l
unit: m
tolerance: 0.03
hints:
  - Square both sides and turn them over, and you have $(\omega RC)^2$.
  - The $R$ is the transducer's, and $\omega$ is $2\pi$ times the highest frequency that matters.
solution: |
  Square both sides and turn them over, and

  $$(\omega RC)^2 = \frac{1}{ {{g:.2f}}^2} - 1 \approx {{x2:4}} \quad\Longrightarrow\quad \omega RC \approx {{x:4}}$$

  The highest frequency is the one that suffers most, so use $\omega = 2\pi \times {{fs}}\,\text{kHz}$, and the transducer's own ${{Ro}}\,\text{k}\Omega$ for $R$:

  $$C = \frac{ {{x:4}} }{2\pi \times {{fs}}\times10^{3} \times {{Ro}}\times10^{3} }\,\text{F} \approx {{Cn:3}}\,\text{nF}$$

  At ${{c}}\,\text{pF}$ for each meter that's ${{l:3}}\,\text{m}$ of cable.

  The corner of the whole thing is then at ${{fc:3}}\,\text{kHz}$, which is ${{up:2}}$ times the highest frequency you care about. A corner at that frequency itself would have cost you 29%.
```

```problem
id: highpass-magnitude
type: expression
level: 2
vars: {f: [10, 10000], R: [100, 10000], C: [0.00000001, 0.000001]}
prompt: |
  For an RC high-pass filter (capacitor $C$ in series, resistor $R$ to ground, output across $R$), write the amplitude ratio at a frequency $f$ in hertz.
lhs: \left|\frac{V_{\text{out}}}{V_{\text{in}}}\right|
answer: 2*pi*f*R*C / sqrt(1 + (2*pi*f*R*C)^2)
catch:
  - {answer: 1 / sqrt(1 + (2*pi*f*R*C)^2), say: "That's the low-pass. Which of the two parts is the output across?"}
  - {answer: f*R*C / sqrt(1 + (f*R*C)^2), say: "The impedance has the angular frequency in it, and the question gives you hertz."}
answerTex: \dfrac{2\pi f RC}{\sqrt{1 + (2\pi f RC)^2}}
solution: |
  It's a divider with the resistor on the bottom this time, so $H = \dfrac{R}{R + 1/j\omega C}$. Multiply top and bottom by $j\omega C$, then take the length of the top over the length of the bottom:

  $$H = \frac{j\omega RC}{1 + j\omega RC}, \qquad |H| = \frac{\omega RC}{\sqrt{1 + (\omega RC)^2}}$$

  with $\omega = 2\pi f$. It goes to 0 at DC and to 1 at high frequency, and it's $1/\sqrt2$ at $\omega RC = 1$.
```

```problem
id: pogo-on-the-recorder
level: 2
params:
  tau: {choice: [0.03, 0.05, 0.08, 0.1]}
  f: {range: [2, 8], step: 0.5}
  a: {range: [0.2, 0.9], step: 0.05}
  fr: {choice: [2, 5, 10]}
derived:
  x: 2 * pi * f * tau
  H: x / sqrt(1 + x^2)
  real: a / H
  fc: 1 / (2 * pi * tau)
  low: 100 * (1 - H)
require: [x > 0.5, x < 2.2]
prompt: |
  During a climb, a rocket's structure and its propellant lines can start to shake together along the length of the vehicle, at a few hertz. (It's called pogo.) After a flight the recording from an accelerometer shows a steady oscillation at ${{f}}\,\text{Hz}$ with an amplitude of ${{a}}\,g$.

  The accelerometer's data sheet says that the output is AC-coupled by a first-order circuit with a time constant of ${{tau}}\,\text{s}$, and that the sensor responds up to ${{fr}}\,\text{kHz}$.

  The structures group asks how hard the vehicle was really shaking. What amplitude do you give them?
answer: real
unit: g
tolerance: 0.03
hints:
  - What does AC coupling do to slow signals? Is ${{f}}\,\text{Hz}$ slow, for this circuit?
  - You know the output and want the input.
solution: |
  AC coupling is a high-pass filter. It's there to take out the steady part, and it doesn't stop there, so the thing to find out is where ${{f}}\,\text{Hz}$ lies relative to its corner. A time constant of ${{tau}}\,\text{s}$ puts the corner at $1/(2\pi\tau) \approx {{fc:3}}\,\text{Hz}$, which is close enough to hurt.

  With $\omega RC = \omega\tau = 2\pi \times {{f}} \times {{tau}} \approx {{x:4}}$, the fraction that got through is

  $$|H| = \frac{\omega\tau}{\sqrt{1 + (\omega\tau)^2}} \approx {{H:3}}$$

  The recording is that fraction of the truth, so the truth is ${{a}}/{{H:3}} \approx {{real:3}}\,g$. The recording was ${{low:2}}\%$ low. The ${{fr}}\,\text{kHz}$ at the other end of the sensor's range has nothing to do with it.
```

## Signals that aren't sine waves

Real signals are rarely single sines. The low-pass is easiest to picture on a square wave. A square wave contains a sine at its own frequency, together with weaker ones at three, five, seven times that frequency, and it's those higher ones that build its sharp edges. So a filter that cuts high frequencies ought to round the edges off.

We can see how it does that from the time domain, because there this filter is the RC circuit of [the capacitor lesson](lesson:capacitors-rc). Every time the input jumps to a new level, the capacitor sets off toward that level along the charging curve,

$$v(t) = v_\text{new} + (v_0 - v_\text{new})\,e^{-t/\tau}, \qquad \tau = RC = \frac{1}{2\pi f_c}$$

and it keeps going until the input jumps back. So the only question is how many time constants it gets before that happens. The input holds each level for half a period, $1/(2f)$, and dividing that by $\tau = 1/(2\pi f_c)$ gives $\pi f_c/f$ time constants:

| Square wave at | Each level lasts | What comes out |
|---|---|---|
| $f_c/10$ | $10\pi\tau \approx 31\tau$ | the square wave, with its corners rounded |
| $f_c$ | $\pi\tau \approx 3.1\tau$ | exponential rises and falls, swinging over about 92% of the input's swing |
| $10f_c$ | $0.31\tau$ | a small triangle wave |

Well below the corner the capacitor has all the time it needs. It finishes charging early in each half-period and then sits at the input level, so the output follows the input and only the corners are rounded.

At the corner it gets about three time constants, and it doesn't quite finish, so the output rounds visibly and turns back a little short of each level.

Well above the corner the input turns around when the capacitor has barely started. It only ever gets the first, nearly straight piece of each exponential, up and then down, and what's left is a small triangle wave. Its amplitude falls in proportion to $f_c/f$, as the sine-wave result said it should.

::figure[A square wave through an RC low-pass at a tenth of the corner frequency, at the corner and at ten times it. The input is gray and the output in color. Each edge starts an exponential with time constant RC, and the faster the square wave, the less of each exponential the output gets through.]{src="figures/ac-impedance-filters-square.svg" alt="A square wave and the low-pass output at three frequencies: nearly square with rounded corners well below the corner, exponential rises and falls at the corner, and a small triangle wave well above it."}

## Decibels and Bode plots

A filter's behavior runs over many decades, both of frequency and of how much it cuts, and on ordinary axes most of that is squashed out of sight. So engineers use logarithmic scales for both, and for the gain the logarithmic unit is the [[decibel|decibel]]:

:::key[Decibels]
For amplitudes (volts, amps),

$$G_\text{dB} = 20\log_{10}\frac{A_{\text{out}}}{A_{\text{in}}}$$

and for powers,

$$G_\text{dB} = 10\log_{10}\frac{P_{\text{out}}}{P_{\text{in}}}$$

The two agree because power goes as amplitude squared. Some landmarks, in amplitude: 0 dB is ×1, −3 dB is ×0.707 (half the power), −20 dB is ×0.1, and +6 dB is ×2.
:::

The 20 is there because the logarithm of a square is twice the logarithm, $10\log_{10}(A^2) = 20\log_{10}A$, so you get the same number of decibels whichever of the two you measured.

A decibel figure is always a *ratio*, never an amount of anything. And because logarithms turn multiplication into addition, gains in decibels add. Two filters in a row at −20 dB each give −40 dB, which is a tenth of a tenth. The Comms part does its link budgets in dB for the same reason.

A [[bode-plot]] is the frequency response drawn this way: $20\log_{10}|H|$ on top and the phase below, both against frequency on a log scale. On those axes the low-pass turns into something very simple.

:::think
Take a pencil and sketch the upper plot, $20\log_{10}|H|$ with $|H| = 1/\sqrt{1 + (f/f_c)^2}$, from two decades below the corner to two decades above it. What does it look like far out on each side, and where does it pass at $f_c$?

---

Well below the corner $|H| \approx 1$, which is a flat line at 0 dB. Well above it, the 1 under the square root in $|H| = 1/\sqrt{1 + (f/f_c)^2}$ stops mattering and $|H| \approx f_c/f$. Every time the frequency goes up tenfold the gain drops tenfold, and a tenfold drop is 20 dB, so on log axes that's a straight line with a slope of **−20 dB per decade**.

The two lines meet at $f_c$. The true curve rounds the corner off, and right at $f_c$ it sits 3 dB under the point where the lines meet, since $20\log_{10}(0.707) = -3.0$.
:::

The phase, meanwhile, slides from 0° down to −90°, passing through −45° at $f_c$.

::widget{name="filter-response"}

Start with the default low-pass, which has the simulator's values, 1.6 kΩ and 100 nF. Drag the frequency marker as near to 995 Hz as it will go and you should read about −3.0 dB and −45°. Drag it to about 10 kHz, a decade up, and you should read close to −20 dB. Now change R or C. The curve slides along the frequency axis and doesn't change shape, because the only thing R and C can do is move $f_c$. Then flip to high-pass.

```problem
id: ratio-to-db
level: 1
params:
  vin: {choice: [1, 2, 5]}
  frac: {range: [0.02, 0.7], step: 0.01}
derived:
  vout: vin * frac
  db: 20 * log10(frac)
prompts:
  - |
    A ${{vin}}\,\text{V}$ amplitude sine goes into a filter and comes out with an amplitude of ${{vout:3}}\,\text{V}$. What is the filter's gain at that frequency, in decibels?
  - |
    A filter turns a ${{vin}}\,\text{V}$ amplitude input into a ${{vout:3}}\,\text{V}$ amplitude output. What is its gain in decibels?
answer: db
abs: 0.15
unit: dB
hint: For amplitudes, $G = 20\log_{10}(A_{\text{out}}/A_{\text{in}})$. A ratio below 1 gives a negative number.
solution: |
  These are amplitudes, so it's the formula with the 20. Take the ratio of output to input first, then its logarithm:

  $$G = 20\log_{10}\frac{ {{vout:3}} }{ {{vin}} } = 20\log_{10}({{frac}}) = {{db:3}}\,\text{dB}$$
```

```problem
id: lowpass-gain-db
level: 2
params:
  R: {choice: [1, 2.2, 4.7, 10]}
  C: {choice: [47, 100, 220, 470]}
  k: {log: [0.3, 30], sig: 2}
derived:
  fc: 1 / (2 * pi * R * 1e3 * C * 1e-9)
  f: k * fc
  fr: sig(f, 2)
  x: fr / fc
  mag: 1 / sqrt(1 + x^2)
  db: 20 * log10(mag)
prompt: |
  An RC low-pass filter has $R = {{R}}\,\text{k}\Omega$ and $C = {{C}}\,\text{nF}$. What is its gain at ${{fr}}\,\text{Hz}$, in decibels?
answer: db
abs: 0.2
unit: dB
hints:
  - Find $f_c$ first, then use $|H| = 1/\sqrt{1 + (f/f_c)^2}$.
solution: |
  What matters is where the frequency sits relative to the corner, so find the corner first. It's $f_c = 1/(2\pi RC) = {{fc:5}}\,\text{Hz}$, so $f/f_c \approx {{x:4}}$.

  Put that into the magnitude, and convert the result to decibels:

  $$|H| = \frac{1}{\sqrt{1 + {{x:4}}^2}} \approx {{mag:3}}, \qquad G = 20\log_{10}({{mag:3}}) \approx {{db:.1f}}\,\text{dB}$$
```

```problem
id: lowpass-phase
level: 2
params:
  fc: {choice: [50, 100, 200, 500, 1000]}
  k: {range: [0.1, 5], step: 0.1}
derived:
  f: k * fc
  lag: atand(k)
prompt: |
  A low-pass filter with a corner at ${{fc}}\,\text{Hz}$ is fed a sine at ${{f:3}}\,\text{Hz}$. By how many degrees does the output lag the input?
answer: lag
unit: °
abs: 0.5
hint: $\angle H = -\arctan(f/f_c)$.
solution: |
  The phase of the low-pass is $-\arctan(\omega RC)$, and $\omega RC$ is the same thing as $f/f_c$:

  $$\angle H = -\arctan\frac{f}{f_c} = -\arctan\frac{ {{f:3}} }{ {{fc}} } = -\arctan({{k}}) = -{{lag:3}}^\circ$$

  so the output lags by ${{lag:3}}^\circ$. Well below the corner the lag is roughly $57^\circ \times f/f_c$ (the small-angle approximation, with the 57° turning radians into degrees). At the corner it's exactly 45°.
```

```problem
id: supply-filter
level: 3
params:
  L: {choice: [2.2, 4.7, 10, 22]}
  C: {choice: [4.7, 10, 22]}
  fs: {range: [200, 600], step: 50}
derived:
  w: 2 * pi * fs * 1000
  x: w^2 * L * C * 1e-12
  H: 1 / (x - 1)
  db: 20 * log10(H)
  f0: 1000 / (2 * pi * sqrt(L * C))
  fb: sqrt(2) * f0
prompt: |
  A switching regulator makes the supply for a telemetry radio, and it leaves a residue on its output at the frequency it switches at. You put an inductor $L$ in series with the supply and a capacitor $C$ from there to ground, right at the radio, which is the output. The current the radio takes and the coil's own resistance are small enough to leave out.
steps:
  - ask: |
      How large is the output's amplitude compared with the input's, at an angular frequency $\omega$? Take a frequency above the circuit's resonance, and write the ratio as a positive number.
    lhs: \left|\frac{V_{\text{out}}}{V_{\text{in}}}\right|
    answer: 1 / (w^2 * L * C - 1)
    vars: {w: [130000, 200000], L: [0.00001, 0.000016], C: [0.00001, 0.000016]}
    symbols: {w: \omega}
    catch:
      - {answer: 1 / (1 - w^2 * L * C), say: "That's H itself, and up here it's negative. The minus sign is a shift of half a cycle. What's its size?"}
      - {answer: 1 / (1 + w^2 * L * C), say: "What is j times j?"}
      - {answer: 1 / sqrt(1 + (w^2 * L * C)^2), say: "Are the two terms at right angles this time? Look for the j in each of them."}
    hints:
      - It's a divider again, with $j\omega L$ on top and $1/(j\omega C)$ below.
      - Multiply top and bottom by $j\omega C$.
    solution: |
      It's the divider again, with the inductor in the resistor's place:

      $$H = \frac{Z_C}{Z_L + Z_C} = \frac{1/j\omega C}{j\omega L + 1/j\omega C} = \frac{1}{(j\omega)^2 LC + 1} = \frac{1}{1 - \omega^2LC}$$

      There's no $j$ left. With $\omega^2LC$ above 1 the denominator is negative, so the output is upside down, and its size is

      $$|H| = \frac{1}{\omega^2LC - 1}$$
  - ask: |
      The coil has ${{L}}\,\mu\text{H}$ and the capacitor ${{C}}\,\mu\text{F}$, and the regulator switches at ${{fs}}\,\text{kHz}$. What's the filter's gain there, in decibels?
    answer: db
    unit: dB
    abs: 0.5
    solution: |
      In radians per second the frequency is $\omega = 2\pi \times {{fs}}\times10^{3} = {{w:e3}}$, so $\omega^2LC \approx {{x:4}}$ and

      $$G = 20\log_{10}\frac{1}{ {{x:4}} - 1 } \approx {{db:.1f}}\,\text{dB}$$

      Far above resonance $|H| \approx 1/\omega^2LC$, which falls by a factor of 100 for each decade, or 40 dB. That's twice as steep as an RC filter.
  - ask: |
      A pump controller puts noise of its own on the same supply, at a much lower frequency, and somebody hopes that the filter will take care of that too. From what frequency up does it make noise smaller at all?
    answer: fb
    unit: kHz
    tolerance: 0.03
    hints:
      - The filter helps only where the output is smaller than the input.
      - Set your formula equal to 1.
    solution: |
      The output is as large as the input where $\omega^2LC - 1 = 1$, so $\omega = \sqrt{2/LC}$, and that's

      $$f = \sqrt2 \times \frac{1}{2\pi\sqrt{LC}} = \sqrt2 \times {{f0:4}}\,\text{kHz} \approx {{fb:3}}\,\text{kHz}$$

      Anything slower comes out at least as large as it went in, and near the resonance, at ${{f0:3}}\,\text{kHz}$, very much larger, since we've left out everything that would damp it. So before you fit an LC filter, ask what else is on the supply.
```

```problem
id: later-than-it-should-be
level: 3
params:
  fc0: {range: [30, 80], step: 2}
  d0: {choice: [0, 0, 2, 3, 4, 6]}
  f1: {choice: [15, 20, 25]}
  f2: {choice: [300, 400, 500]}
derived:
  G: round(10 * log10(1 + (f2 / fc0)^2), 1)
  x2: 10^(G / 10) - 1
  x: sqrt(x2)
  fc: f2 / x
  lag0: atand(f1 / fc0)
  lag: round(lag0 + 0.36 * f1 * d0, 1)
  lagf: atand(f1 / fc)
  extra: lag - lagf
  dms: extra / (0.36 * f1)
  d: if(d0 > 0, dms, 0)
prompt: |
  A rocket's control loop is closer to oscillating than it should be, and you suspect that one of its sensors reports late. The maker says there's a first-order low-pass filter in it and nothing else, but can't tell you the corner frequency. So you shake the sensor with sine waves and compare what it reports with what you did to it:

  - at $1\,\text{Hz}$ it reports the full amplitude;
  - at ${{f2}}\,\text{Hz}$ it reports ${{G:.1f}}\,\text{dB}$ less than the full amplitude;
  - at ${{f1}}\,\text{Hz}$, the fastest motion that the loop cares about, its report lags the motion by ${{lag:.1f}}^\circ$.

  Is there a delay in there besides the filter's, one that makes everything late by the same time whatever its frequency? Give it in milliseconds, or answer 0 if the filter accounts for the whole lag.
answer: d
unit: ms
abs: 0.15
hints:
  - Two of the three readings tell you about the filter. Where's its corner?
  - How much lag should that filter give at ${{f1}}\,\text{Hz}$? If there's some left over, turn it from degrees into a fraction of a cycle.
solution: |
  The filter's own lag is known once we have its corner, and the amplitudes give us that, because a pure delay doesn't change an amplitude. At ${{f2}}\,\text{Hz}$ the gain is $-{{G:.1f}}\,\text{dB}$, so $1 + (f/f_c)^2 = 10^{ {{G:.1f}}/10}$ and

  $$\frac{f}{f_c} = \sqrt{10^{ {{G:.1f}}/10} - 1} \approx {{x:4}} \quad\Longrightarrow\quad f_c = \frac{ {{f2}} }{ {{x:4}} } \approx {{fc:3}}\,\text{Hz}$$

  At ${{f1}}\,\text{Hz}$ such a filter lags by $\arctan({{f1}}/{{fc:3}}) \approx {{lagf:.1f}}^\circ$, and the sensor lags by ${{lag:.1f}}^\circ$. One cycle at ${{f1}}\,\text{Hz}$ lasts $1{,}000/{{f1}}\,\text{ms}$ and is $360^\circ$, so the difference comes to ${{d:.1f}}\,\text{ms}$ of delay.

  A digital sensor that averages, computes and waits its turn on a bus can easily be a few milliseconds late, and the amplitude won't show it. If the difference is nothing, the sensor does what its maker says, and I'd look for the missing phase somewhere else in the loop.
```

```problem
id: filter-in-software
type: self
level: 3
prompt: |
  Your board samples an accelerometer 1,000 times a second. The motions you're after are all below $20\,\text{Hz}$, and the engine shakes the airframe at $1{,}985\,\text{Hz}$. You've put an RC low-pass between the sensor and the converter.

  A colleague reviewing the board writes: "Take the RC out. It costs two parts, and it makes the signal late. I'll low-pass the samples in software instead, with a much sharper filter than yours, set at 20 Hz."

  Write your reply. Say what they'd see in the samples, what an RC with its corner at $100\,\text{Hz}$ would do about it and what it costs, each with a number, and suggest something that gives them part of what they want.
rubric:
  - Sampled 1,000 times a second, $1{,}985\,\text{Hz}$ shows up at $15\,\text{Hz}$, inside the band of the real motions, and no software filter can separate the two afterward
  - The RC cuts the vibration by a factor of about 20 (26 dB) before it's sampled
  - Its price is a lag of about 11° at $20\,\text{Hz}$ (about 1.6 ms)
  - A constructive offer, such as sampling much faster behind a filter with a higher corner, and doing the sharp filtering in software from there
solution: |
  By the time the software sees it, it's too late. Between two samples the vibration gets through 1.985 cycles, so each sample catches it a little earlier in its cycle than the one before, and what's in the data is $|1{,}985 - 2 \times 1{,}000| = 15\,\text{Hz}$. That's in the middle of the motions we want. A software filter at 20 Hz would pass it with everything else, however sharp it is.

  So the vibration has to be cut down before it's sampled. With the corner at $100\,\text{Hz}$ the RC lets through $|H| = 1/\sqrt{1 + 19.85^2} \approx 0.050$ of it, about a twentieth, or $-26\,\text{dB}$. You're right that it costs something: at $20\,\text{Hz}$ it lags by $\arctan(0.2) \approx 11^\circ$, which is about $1.6\,\text{ms}$.

  If that's too late for the control loop, let's sample at $10\,\text{kHz}$ and move the corner up to $500\,\text{Hz}$ or so. Then $1{,}985\,\text{Hz}$ is below half the sample rate and shows up where it really is, your sharp filter can take it out, and the RC adds only about $2^\circ$ at $20\,\text{Hz}$. Your filter will have a lag of its own, and we should add that in before we call it a saving.
```

```problem
id: why-low-pass
type: self
level: 2
prompts:
  - |
    Without equations, explain to a colleague why the output of an RC low-pass filter gets smaller *and* lags further behind as the input frequency rises, and how fast it shrinks well above the corner.
  - |
    Explain in words why an RC low-pass falls by 20 dB per decade above its corner, and why its output lags the input.
rubric:
  - The capacitor's voltage changes only as fast as the current through R can charge it ($dv/dt = i/C$)
  - At high frequency the input reverses before the capacitor has charged much, so the output swing is small; its impedance $1/\omega C$ shrinks in proportion to frequency
  - Above the corner the output amplitude is about $f_c/f$, a factor 10 per decade, which is 20 dB
  - The capacitor is still charging after the input has peaked, so the output peaks later, a phase lag approaching 90°
solution: |
  The capacitor's voltage can only change as fast as the current through the resistor charges it. At low frequency there's plenty of time, and the output follows the input. At high frequency the input turns around before the capacitor has charged far, so the output swing is small.

  To put a number on it, the capacitor's impedance $1/\omega C$ falls in proportion to frequency, so well above the corner the output amplitude is about $f_c/f$. That's ten times smaller for each decade, which is −20 dB.

  The lag comes from the same slowness. The capacitor keeps charging for as long as the input is above it, and that's still true after the input has peaked. So the output peaks *after* the input, up to a quarter cycle (90°) late at high frequency.
```

## A filter for the accelerometer

:::example[An anti-alias filter for the accelerometer]
The flight computer of the opening samples at 1 kHz. The motions of the vehicle that we care about are below 20 Hz, and the engine vibration is near 2 kHz. Design an RC low-pass with $R = 10\,\text{k}\Omega$ and a corner near 100 Hz. What does it do at 20 Hz and at 2 kHz?

---

The resistor is given, so the corner is set by the capacitor. Solve $f_c = 1/(2\pi RC)$ for it:

$$C = \frac{1}{2\pi R f_c} = \frac{1}{2\pi \times 10^4\,\Omega \times 100\,\text{Hz}} = 159\,\text{nF}$$

You can't buy 159 nF. Capacitors are mostly sold in the coarser E12 and E6 series, which suit their wider tolerances, and there the nearest value is 150 nF. With that the corner lands at $f_c = 106\,\text{Hz}$, which is near enough.

Before calculating, what do we expect? 20 Hz is well below the corner, so it should pass nearly untouched. And 2 kHz is about a factor of 20 above the corner, where $|H| \approx f_c/f$, so it should be cut to roughly a twentieth.

At 20 Hz, $f/f_c = 20/106 = 0.189$ and $|H| = 1/\sqrt{1 + 0.189^2} = 0.983$, which is −0.15 dB. The signal has lost under 2% of its size. Its phase is shifted by $-\arctan(0.189) = -10.7°$.

At 2 kHz, $f/f_c = 18.9$ and $|H| = 1/\sqrt{1 + 18.9^2} = 0.053$, which is −25.5 dB, about a twentieth, as we guessed.

Is that good enough? I wouldn't count on it. A twentieth of a violently vibrating engine may still be a lot next to the gentle motions we're trying to measure. And the 10.7° of lag at 20 Hz is a real delay, one the control loop has to put up with. To cut harder without moving the corner down you need a steeper filter, with more [[pole|poles]], and those are built with [op-amps](lesson:opamps). What they cost in phase is the subject of [frequency-domain design](lesson:frequency-domain).
:::

:::rule[Filters in practice]
- Put the corner well above the signal you want and well below the noise you don't. A first-order filter only gives you 20 dB for each decade of separation.
- Every low-pass filter delays what it passes. At $f_c/10$ the lag is already about 6°.
- Tolerances move the corner. A ±5% R and a ±10% C shift $f_c$ by up to about ±15%, so design with margin.
- The source and the load matter. The formula $f_c = 1/(2\pi RC)$ assumes a source with low output impedance and a load with high input impedance. If they aren't like that, they become part of the divider.
:::

```problem
id: antialias-design
level: 3
params:
  fn: {choice: [500, 1000, 2000, 5000]}
  A: {choice: [20, 26, 30]}
  fs: {range: [5, 30], step: 5}
derived:
  ratio: 10^(A / 10) - 1
  fcmax: fn / sqrt(ratio)
  lag: atand(fs / fcmax)
prompt: |
  A sensor signal of interest goes up to ${{fs}}\,\text{Hz}$. Vibration noise at ${{fn}}\,\text{Hz}$ must be attenuated by at least ${{A}}\,\text{dB}$ using a single first-order RC low-pass. Choose the highest corner frequency that meets the requirement. How much phase lag, in degrees, does that filter then add at ${{fs}}\,\text{Hz}$?
answer: lag
unit: °
tolerance: 0.03
hints:
  - At the noise frequency the filter needs $1/\sqrt{1 + (f_n/f_c)^2} = 10^{-A/20}$. Square both sides and solve for $f_c$.
  - Then the lag at the signal frequency is $\arctan(f_s/f_c)$.
solution: |
  The highest corner that still does the job is the one that gives exactly ${{A}}\,\text{dB}$ at $f_n$. That means $1/\sqrt{1 + (f_n/f_c)^2} = 10^{-A/20}$. Square both sides, turn them over, and solve for $f_c$:

  $$1 + \left(\frac{f_n}{f_c}\right)^2 = 10^{A/10} \quad\Longrightarrow\quad f_c = \frac{f_n}{\sqrt{10^{A/10} - 1}} = \frac{ {{fn}} }{\sqrt{ {{ratio}} }} = {{fcmax:4}}\,\text{Hz}$$

  Any lower corner would attenuate the noise more, but it would also lag more. At the signal frequency this one lags by

  $$\varphi = \arctan\frac{f_s}{f_c} = \arctan\frac{ {{fs}} }{ {{fcmax:4}} } = {{lag:3}}^\circ$$

  Every filter trades noise rejection against delay. If that's too much lag for the control loop, the way out is a steeper (higher-order) filter, or moving the noise further away in frequency.
```

```problem
id: reads-low-on-the-board
level: 3
params:
  R: {choice: [4.7, 10, 22, 47]}
  C: {choice: [10, 22, 47, 100, 220]}
  Vi: {choice: [2, 2.5, 3]}
  g0: {range: [0.5, 0.88], step: 0.02}
derived:
  Vo: round(Vi * g0, 2)
  g: Vo / Vi
  RL: R * g / (1 - g)
  Rp: g * R
  fc: 1e6 / (2 * pi * R * C)
  fn: fc / g
prompt: |
  You've built an RC low-pass for a slow temperature signal, with ${{R}}\,\text{k}\Omega$ and ${{C}}\,\text{nF}$. On the bench, with nothing but an oscilloscope on its output, it did what you'd calculated.

  On the flight board its output goes on to the next circuit, which takes current from it the way a plain resistor to ground would. Put a steady ${{Vi:.2f}}\,\text{V}$ into the filter there, and only ${{Vo:.2f}}\,\text{V}$ comes out. You can correct for that in software. But the filter is also there to keep out fast noise, so what's its corner frequency now, on the board?
answer: fn
unit: Hz
tolerance: 0.03
hints:
  - At DC the capacitor does nothing. What does the ${{Vo:.2f}}\,\text{V}$ tell you about the next circuit?
  - Seen from the capacitor, the source, your resistor and the next circuit are one source behind one resistance. ([Thévenin's theorem](lesson:circuit-analysis))
solution: |
  For a steady voltage the capacitor is an open circuit, so what's left is a divider, your ${{R}}\,\text{k}\Omega$ over the input resistance $R_L$ of the next circuit. It passes ${{Vo:.2f}}/{{Vi:.2f}} = {{g:4}}$ of the voltage, so

  $$R_L = R\,\frac{ {{g:4}} }{1 - {{g:4}} } \approx {{RL:4}}\,\text{k}\Omega$$

  Now look back from the capacitor. By [Thévenin's theorem](lesson:circuit-analysis) everything that feeds it is one source behind one resistance, and that resistance is $R$ in parallel with $R_L$, which comes to ${{Rp:4}}\,\text{k}\Omega$. So the corner is

  $$f_c = \frac{1}{2\pi\,(R \parallel R_L)\,C} \approx {{fn:3}}\,\text{Hz}$$

  You designed it for ${{fc:3}}\,\text{Hz}$. Noise far above the corner still comes through as large as it did on the bench, because up there nearly all the current through $R$ goes into the capacitor, as before. But the signal has shrunk to ${{g:3}}$ of its size, so when the software scales it back up the noise grows with it. The cure is a smaller $R$ with a larger $C$, or an amplifier in between that draws no current.
```

:::recap
- For sinusoids, $d/dt \to j\omega$. The impedances $R$, $1/(j\omega C)$ and $j\omega L$ combine like resistances, so an RC filter is a complex voltage divider.
- The RC low-pass has $H = 1/(1 + j\omega RC)$ and the high-pass $H = j\omega RC/(1 + j\omega RC)$. Both have their corner at $f_c = 1/(2\pi RC)$, where $|H| = 0.707$ and the phase is ±45°.
- Gain in decibels is $20\log_{10}$ of an amplitude ratio or $10\log_{10}$ of a power ratio. −3 dB is half power; −20 dB is a tenth in amplitude.
- On a Bode plot a first-order filter is two straight lines meeting at $f_c$, one flat and one sloping at 20 dB/decade, and every low-pass filter delays what it passes.
:::
