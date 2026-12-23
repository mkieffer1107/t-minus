---
id: lab-tvc-hopper
title: "Lab: Fly the Test Rocket"
summary: Steer a simulated rocket with its own engine, hold it upright, hold it in place and hop it to a pad, then find out how it copes with wind, noise and lag.
kind: lab
minutes: 130
prereqs:
  - tvc-control
  - lqr
  - rocket-equation
exercises:
  - tvc-control
  - lqr
  - pid-control
  - rocket-equation
objectives:
  - Stabilize attitude with a PD loop on gimbal angle, with gains that hold as the thrust and the mass change
  - Add an outer position loop, and explain why it has to be the slower of the two
  - Predict where the rocket will hover when its controller has the mass or the wind wrong
  - Compare hand-tuned PD with LQR, and say what a row of LQR gains will do before flying it
  - Test robustness with Monte-Carlo runs over wind, noise and actuator lag, and say how much a clean run proves
practice:
  - finish-the-stiffest-hold
  - how-long-has-it-hovered
  - gain-for-a-slow-computer
  - pad-in-the-wind
  - what-the-row-will-do
  - enough-flights
  - explain-time-scale
terms: []
notes: "SIM LAB. Widget hopper-lab (src/widgets/labs/hopper-lab.tsx; helpers _hopper-sim.ts, _hopper-jax.ts; prop
  stage=1..5). 2-D rigid body, test rocket numbers, I and l_cg held constant, mass burns (ṁ = F/(I_sp g₀)), wind side force
  ½ρC_dA(w−ẋ)|w−ẋ| at 1 m above the CG, 50 Hz control, 10 ms physics, delay line, first-order actuator, 0.1 s engine
  lag. Cascade: δ = K_pθ(θ_cmd − θ) − K_dθ ω; θ_cmd = (K_px·clamp(e_x, ±4 m) − K_dx ẋ)/g ≤ 15°; F = m̂(g + PID_z)/cosθ.
  Defaults K_pθ 1.5, K_dθ 1.0, K_pz 1, K_dz 1.6, K_iz 0.2, K_px 0.25, K_dx 0.8 (stage-1 embed starts at 0.3/0.05).
  LQR on [x, ẋ, θ, ω] by matrix-sign-function Riccati solve, Bryson weights, rescheduled with mass. Monte-Carlo: 256
  flights in jax-js (jit(vmap(step))), defaults ≈ 89 %; K_px 0.4–0.45 or LQR with x_max ≈ 0.7 m gives ≈ 98 %.
  Achievements attitude-held, hover-held, hop-complete, gust-survived, robust. Tests in tests/control-labs.test.ts."
---

A small rocket is hovering 10 meters above the ground on one engine. Nothing holds it up except its own thrust, and nothing keeps it upright except the few degrees through which that engine can swing. Let it lean by 2° and the sideways part of its thrust accelerates the rocket at about $g$ times the lean in radians, $9.81 \times 0.035 \approx 0.34\,\text{m/s}^2$. Push the nozzle the wrong way and it's on its side in a couple of seconds.

You've met this problem before. It's the broom balanced on a hand from [the PID lab](lesson:lab-pid-tuning), made harder in three ways. The hand is now an engine on a gimbal, which can only swing so far and so fast. The broom gets lighter every second as it burns its propellant. And the wind is blowing. The rocket is the test rocket of the control lessons, the small single-engine vehicle that takes off and lands vertically, and we designed controllers for it on paper in [thrust vector control](lesson:tvc-control) and [LQR](lesson:lqr). Now you get to fly it: take off, hop 20 meters sideways and land on a pad. At the end we'll find out whether your design survives two hundred and fifty-six bad days at once.

## Attitude first

The simulator keeps the test rocket in one vertical plane. Its state is the position $(x, z)$, the pitch $\theta$ measured from the vertical, the rates of all three, and the mass $m$. The mass goes down as the engine burns, at $\dot m = -F/(I_{sp}\,g_0)$. In a hover at liftoff the thrust just carries the weight, $2{,}000 \times 9.81 \approx 19{,}600\,\text{N}$, and the exhaust velocity $I_{sp}\,g_0$ is $250 \times 9.81 \approx 2{,}450\,\text{m/s}$, so the rocket loses about $19{,}600/2{,}450 \approx 8\,\text{kg}$ every second.

Now the forces, read off a free-body diagram. The body is tilted by $\theta$ from the vertical, and the engine is swung by the gimbal angle $\delta$ relative to the body, so the thrust points at $\theta - \delta$ from the vertical. Its sideways and upward parts are $F\sin(\theta - \delta)$ and $F\cos(\theta - \delta)$. The wind adds a side force $F_w$. Divide each force by the mass to get the accelerations, and take $g$ off the vertical one.

For the turning we take moments about the center of mass. Only the part of the thrust that's square to the body's axis has any leverage, and that part is $F\sin\delta$, pushing on the base at the gimbal, a distance $l_{cg}$ below the center of mass. The wind's force acts $l_{cp} = 1\,\text{m}$ above it. Divide the total moment by the pitch moment of inertia $I$, and we have Newton's second law three times over:

$$\ddot x = \frac{F\sin(\theta - \delta) + F_w}{m}, \qquad \ddot z = \frac{F\cos(\theta-\delta)}{m} - g, \qquad \ddot\theta = \frac{F\,l_{cg}\sin\delta + F_w\,l_{cp}}{I}$$

As for the signs, a positive $\delta$ swings the thrust back toward $-x$, which shoves the base that way and turns the nose toward $+x$, a positive $\ddot\theta$.

Close to a hover the angles are small and $\sin\delta \approx \delta$. With no wind the pitch equation then becomes the hover case of the model from [thrust vector control](lesson:tvc-control), $\ddot\theta = \mu_c\,\delta$, with the control effectiveness

$$\mu_c = \frac{F\,l_{cg}}{I}.$$

That's the angular acceleration you get per radian of gimbal. At full thrust it's $30{,}000 \times 3.0/9{,}000 = 10\,\text{s}^{-2}$. But a hovering rocket isn't at full thrust. It needs only $F = mg$, which gives $\mu_c = 19{,}600 \times 3.0/9{,}000 = 6.5\,\text{s}^{-2}$ at liftoff, and $5.2$ by the time the mass is down to 1,600 kg. So the number we design with drifts as the rocket flies: the lighter it gets, the less thrust it needs, and the less turning each degree of gimbal buys.

I should say what the model leaves out. It holds $I$ and $l_{cg}$ constant as the tanks drain, and it ignores slosh and bending. It also has no aerodynamic instability, the $\mu_\alpha\alpha$ term that made the fast dash in thrust vector control so touchy, because on a short hop the rocket never flies fast enough for it to matter.

The attitude loop is a PD controller that drives the gimbal. The P term pushes against the error in pitch, and the D term pushes against the pitch rate $\omega$, which comes straight from the gyro instead of from differentiating a noisy angle:

$$\delta = K_{p\theta}\,(\theta_\text{cmd} - \theta) - K_{d\theta}\,\omega, \qquad |\delta| \le 8°$$

Between the computer and the nozzle the command also passes through an actuator with a bandwidth of about 10 Hz, and there's a computing delay of 20 ms (the simulator runs its controller 50 times a second, half the rate of the flight computer in [digital control](lesson:digital-control), so its delay comes in whole 20 ms steps). Let's ignore both for now and hold $\theta_\text{cmd} = 0$. Put the controller into $\ddot\theta = \mu_c\delta$, with $\omega = \dot\theta$, and we get

$$\ddot\theta = -\mu_c K_{p\theta}\,\theta - \mu_c K_{d\theta}\,\dot\theta$$

Move everything to the left, $\ddot\theta + \mu_c K_{d\theta}\,\dot\theta + \mu_c K_{p\theta}\,\theta = 0$, and this is a mass on a spring with a damper. Its characteristic equation is

$$s^2 + \mu_c K_{d\theta}\,s + \mu_c K_{p\theta} = 0$$

Compare it term by term with the standard form $s^2 + 2\zeta\omega_n s + \omega_n^2$ from [second-order equations](lesson:second-order-odes). The constant term is $\omega_n^2$ and the middle coefficient is $2\zeta\omega_n$, so the [[natural-frequency|natural frequency]] and [[damping-ratio|damping ratio]] are

$$\omega_n = \sqrt{\mu_c K_{p\theta}}, \qquad \zeta = \frac{\mu_c K_{d\theta}}{2\,\omega_n}$$

So the attitude gain is the spring and the rate gain the damper, and $\mu_c$ multiplies both, which is why its drift matters.

:::think
The figure below starts you off with $K_{p\theta} = 0.3$ and $K_{d\theta} = 0.05\,\text{s}$. Before you fly, predict $\omega_n$ and $\zeta$ at liftoff, and say what you expect to see. Then find the gains that would give $\omega_n = 3\,\text{rad/s}$ and $\zeta \approx 1$.

---

At liftoff $\mu_c = 6.5\,\text{s}^{-2}$, so $\omega_n = \sqrt{6.5 \times 0.3} = 1.4\,\text{rad/s}$ and $\zeta = 6.5 \times 0.05/2.8 = 0.12$. That's a slow, barely damped wobble. One full swing takes about $2\pi/1.4 \approx 4.5\,\text{s}$, each time the rocket comes back to the same side the lean has only shrunk to about half, and the wobble takes the better part of half a minute to die out. All that time the tilt is pushing the vehicle sideways.

For the target, run the two formulas backward: $K_{p\theta} = \omega_n^2/\mu_c = 9/6.5 \approx 1.4$ and $K_{d\theta} = 2\zeta\omega_n/\mu_c = 6/6.5 \approx 0.9\,\text{s}$. The lab's reference design is a little stiffer, $K_{p\theta} = 1.5$ and $K_{d\theta} = 1.0\,\text{s}$, which gives $\omega_n = \sqrt{6.5 \times 1.5} = 3.1\,\text{rad/s}$ and $\zeta \approx 1.0$ at liftoff. It's deliberately well damped, for reasons that only show up once the position loop is closed.
:::

::::step[Hold attitude]{auto="attitude-held"}
Stage 1 puts the test rocket in a hover at 10 m, tilted 10°, with the altitude loop already working and no position loop at all. The attitude gains start out badly under-tuned, at the values from the question above. Press **Fly** and watch the tilt plot. Then tune $K_{p\theta}$ and $K_{d\theta}$ until the vehicle rights itself and stays within ±1° from 3 to 8 seconds after the start (press **Reset** to try again) or after a **Kick**. The readouts give $\omega_n$ and $\zeta$ at the current $\mu_c$, so you can check them against your prediction.

:::sim[Stage 1]
::widget{name="hopper-lab" stage=1}
:::
::::

```problem
id: muc-for-h1
level: 1
quick: true
params:
  m: {range: [1300, 2000], step: 50}
  thr: {range: [0.6, 1.0], step: 0.05}
derived:
  F: thr * 30000
  muc: F * 3.0 / 9000
  pct: thr * 100
  acc: muc * 0.01745
prompts:
  - |
    The test rocket (gimbal-to-CG arm $3.0\,\text{m}$, pitch inertia $9{,}000\,\text{kg·m}^2$) is running at ${{pct:int}}\%$ of its $30\,\text{kN}$ maximum thrust. What's its control effectiveness $\mu_c$?
  - |
    Find $\mu_c = F\,l_{cg}/I$ for the test rocket at a thrust of ${{F:int}}\,\text{N}$, with $l_{cg} = 3.0\,\text{m}$ and $I = 9{,}000\,\text{kg·m}^2$.
answer: muc
unit: 1/s²
hint: Only the thrust, the lever arm and the inertia come into it, $\mu_c = F\,l_{cg}/I$, with the thrust in newtons.
solution: |
  The thrust is $F = {{F:int}}\,\text{N}$, which is ${{pct:int}}\%$ of the $30\,\text{kN}$ maximum. The control effectiveness is that thrust times its lever arm about the center of mass, divided by the pitch inertia:

  $$\mu_c = \frac{F\,l_{cg}}{I} = \frac{ {{F:int}} \times 3.0}{9{,}000} = {{muc}}\,\text{s}^{-2}\ \text{per radian of gimbal}$$

  To get a feel for the size, one degree of gimbal is $0.01745\,\text{rad}$, so it gives an angular acceleration of ${{muc}} \times 0.01745 = {{acc:3}}\,\text{rad/s}^2$.
```

```problem
id: gimbal-for-tilt-command
level: 2
params:
  wn: {range: [2, 4], step: 0.5}
  thr: {range: [0.6, 0.9], step: 0.05}
  dth: {range: [1, 4], step: 0.5}
derived:
  muc: thr * 30000 * 3.0 / 9000
  kp: wn^2 / muc
  delta: kp * dth
require: delta < 8
prompt: |
  The test rocket is flying at ${{thr}}$ of full thrust ($30\,\text{kN}$, $l_{cg} = 3.0\,\text{m}$, $I = 9{,}000\,\text{kg·m}^2$). Its attitude loop is designed for $\omega_n = {{wn}}\,\text{rad/s}$, with the D term acting on the measured rate. Suddenly the position loop asks for a ${{dth}}^\circ$ tilt. What gimbal angle does the attitude loop command at the first instant, in degrees?
answer: delta
unit: deg
hints:
  - Find $\mu_c$ first, then $K_{p\theta} = \omega_n^2/\mu_c$.
  - At the first instant the vehicle hasn't started rotating yet, so only the P term acts.
solution: |
  First the control effectiveness, $\mu_c = {{thr}} \times 30{,}000 \times 3.0 / 9{,}000 = {{muc}}\,\text{s}^{-2}$, and from it the attitude gain that gives the design frequency, $K_{p\theta} = {{wn}}^2/{{muc}} = {{kp}}$.

  At $t = 0^+$ the rocket hasn't begun to turn, so the rate is still zero and the D term contributes nothing. The P term sees the whole step in the command, $\delta = K_{p\theta}\,\Delta\theta = {{kp}} \times {{dth}}^\circ \approx {{delta:3}}^\circ$, which is inside the $\pm 8^\circ$ limit. Look at the sign, though. To tilt toward $+x$ the nozzle first swings the base the other way, so for a moment the gimbal's side force pushes the whole vehicle the wrong way.
```

## Altitude, then position

Holding altitude uses the hover loop from the PID lab. There the controller asked for an acceleration $a$ and turned it into thrust with $F = m\,(a + g)$, the $+g$ being the gravity feed-forward. Here it gets two refinements.

The first is that the engine may be tilted, and then only $F\cos\theta$ of its thrust is holding the rocket up, so the command divides by $\cos\theta$ to make up for what goes sideways. The second is that the flight computer doesn't really know the mass, which is burning away at 8 kg/s, so it uses an estimate, $\hat m$. Put together, with $a_z$ coming from a PID controller on altitude, the thrust command is

$$F = \frac{\hat m\,(g + a_z)}{\cos\theta}$$

Moving sideways is more roundabout, because to do it the rocket has to lean. In a hover the vertical part of the thrust carries the weight, $F\cos\theta \approx mg$, so the horizontal part is

$$F\sin\theta = (F\cos\theta)\tan\theta \approx mg\tan\theta \approx mg\,\theta$$

for a small lean, and dividing by the mass, the rocket accelerates sideways at $g\theta$. That's where the number in the opening came from. Turn it around and it tells us how to steer: to accelerate at $a_x$, lean by $a_x/g$. So the outer loop works out the sideways acceleration it wants with a PD law on position, and asks the attitude loop for the matching lean:

$$\theta_\text{cmd} = \frac{K_{px}\,(x_\text{ref} - x) - K_{dx}\,\dot x}{g}, \qquad |\theta_\text{cmd}| \le 15°$$

The position error going into it is clipped at ±4 m, so that a distant target doesn't ask for a dangerous lean. Without the clip, with the default $K_{px} = 0.25\,\text{s}^{-2}$, a pad 20 m away would ask for $0.25 \times 20/9.81 = 0.51\,\text{rad}$, nearly 30°, and only the 15° limit would stop it. Clipped to 4 m, it asks for about 6°. (The 15° is this controller's own choice, for a gentle hop. In [the landing lab](lesson:lab-landing) the same rocket may point its thrust up to 30° from the vertical.)

Now suppose the attitude loop were instantaneous, so that the rocket leaned the moment it was asked, $\theta = \theta_\text{cmd}$. Then $\ddot x \approx g\theta$, the $g$ cancels the one in the denominator, and with $e = x_\text{ref} - x$,

$$\ddot x = K_{px}\,e - K_{dx}\,\dot x$$

This is another double integrator under PD control, the same as the pitch loop with $\mu_c$ replaced by 1. Its characteristic equation is $s^2 + K_{dx}s + K_{px} = 0$, and reading it off the same way gives $\omega_n = \sqrt{K_{px}}$ and $\zeta = K_{dx}/(2\sqrt{K_{px}})$. With the defaults, $K_{px} = 0.25\,\text{s}^{-2}$ and $K_{dx} = 0.8\,\text{s}^{-1}$, that's $\omega_n = 0.5\,\text{rad/s}$ and $\zeta = 0.8$.

Everything there hangs on "if the attitude loop were instantaneous", and of course it isn't. The way out is the central design rule of [[cascade-control]]: make the inner loop several times faster than the outer one. Then, by the time the outer loop has changed its request by much, the inner loop has long since delivered the last one, and treating it as instantaneous is nearly true. The reference design has the attitude loop at $\omega_n \approx 3.1\,\text{rad/s}$ and the position loop at $0.5\,\text{rad/s}$, a ratio of about six. The drawing shows the two loops, one inside the other.

::figure[The cascade. The position loop's output is a lean command, and the attitude loop turns it into a gimbal angle. The inner loop has to settle several times faster than the outer one.]{src="figures/lab-tvc-hopper-cascade.svg" alt="Block diagram: position loop, then attitude loop, then vehicle; pitch and rate feed back to the attitude loop (fast inner loop, about 3 rad/s), position and velocity to the position loop (slow outer loop, about 0.5 rad/s)."}

::::step[Hold a hover]{auto="hover-held"}
Choose **Stage 2**. The test rocket now starts on the pad, climbs at 2 m/s to 10 m and holds there. The step is complete when it stays within ±0.25 m of 10 m (with the tilt under 2°) for 10 s. Then switch off **Flight computer knows its mass**, set $K_{iz} = 0$, and fly again for a minute. Watch the altitude creep as the propellant burns, and then watch the integral bring it back when you restore $K_{iz}$.

:::sim[Stages 2 and 3]
::widget{name="hopper-lab" stage=2}
:::
::::

:::think
With no mass model, the controller assumes $\hat m = 2{,}000\,\text{kg}$ the whole time. After 50 s of hovering the real mass is about 1,600 kg. With $K_{pz} = 1\,\text{s}^{-2}$ and no integral, where does the vehicle hover?

---

Once it has settled, the thrust has to equal the true weight, $\hat m (g + a_z) = m g$. Solve that for the acceleration the controller must be asking for: $a_z = g(m/\hat m - 1) = 9.81 \times (0.8 - 1) = -1.96\,\text{m/s}^2$. It has to ask for a steady downward acceleration, because otherwise it would be pushing for a vehicle 400 kg heavier than the real one. With P alone, the only way to ask for that is to hold an error of $e = a_z/K_{pz} = -1.96\,\text{m}$, and since $e = z_\text{ref} - z$, the vehicle floats about 2 m above its target. The integral finds the missing term by itself, just as it found gravity in the PID lab.
:::

::::step[Fly the hop]{auto="hop-complete"}
Choose **Stage 3** in the same figure. Now the flight plan is to climb to 10 m, move the position target at $t = 6\,\text{s}$ to the pad 20 m away, and, when the vehicle is within a meter of it and nearly stopped, descend at 1 m/s and land. A good landing is within 1.5 m of the center of the pad, slower than 2 m/s vertically and 1 m/s sideways, and upright (within 5°, without ever having leaned past 30° on the way). The readouts show both natural frequencies and their ratio. Try squeezing the ratio below 3 by raising $K_{px}$, and watch what happens to the hop.
::::

```problem
id: finish-the-stiffest-hold
level: 1
params:
  m: {range: [1250, 1600], step: 50}
  kpt: {range: [1.2, 2.6], step: 0.1}
  k: {choice: [5, 6]}
derived:
  F: m * 9.81
  muc: F * 3 / 9000
  wa: sqrt(muc * kpt)
  wx: wa / k
  kpx: wx^2
prompt: |
  This one is half done, and you finish it.

  The test rocket is near the end of a long hover, down to ${{m}}\,\text{kg}$, with its attitude gain still at $K_{p\theta} = {{kpt}}$. You'd like it to hold its place over the pad as stiffly as possible, but with the attitude loop still ${{k}}$ times as fast as the position loop. How far can you raise $K_{px}$?

  **First,** in a hover the thrust carries the weight, $F = {{m}} \times 9.81 = {{F:5}}\,\text{N}$.

  **Second,** that thrust sets the control effectiveness, $\mu_c = F\,l_{cg}/I = {{F:5}} \times 3.0/9{,}000 \approx {{muc}}\,\text{s}^{-2}$.

  **Third,** find how fast the attitude loop is now, and from that the position loop you may have.
answer: kpx
unit: 1/s²
hints:
  - The attitude loop has $\omega_n = \sqrt{\mu_c K_{p\theta}}$.
  - The position loop's natural frequency is $\sqrt{K_{px}}$.
solution: |
  The attitude loop runs at $\omega_n = \sqrt{\mu_c K_{p\theta}} = \sqrt{ {{muc}} \times {{kpt}} } \approx {{wa}}\,\text{rad/s}$. The position loop may have a ${{k}}\text{th}$ of that:

  $$\omega_n = \frac{ {{wa}} }{ {{k}} } \approx {{wx}}\,\text{rad/s}$$

  and since its natural frequency is $\sqrt{K_{px}}$,

  $$K_{px} = {{wx}}^2 \approx {{kpx:3}}\,\text{s}^{-2}$$

  In a hover the attitude loop slows down as the rocket gets lighter, so it's the end of the flight that sets this limit.
```

```problem
id: how-long-has-it-hovered
level: 3
params:
  Kp: {range: [0.6, 1.5], step: 0.1}
  t0: {range: [30, 100], step: 5}
derived:
  e: round(9.81 * (1 - exp(-t0 / 250)) / Kp, 2)
  a: Kp * e
  fr: 1 - a / 9.81
  m: 2000 * fr
  used: 2000 - m
  t: 250 * ln(2000 / m)
  lin: used / 8
prompt: |
  You're standing at the simulator with the rocket in a hover. **Flight computer knows its mass** is switched off, so the controller believes in $2{,}000\,\text{kg}$, which was right at liftoff. $K_{iz}$ is at zero and $K_{pz} = {{Kp}}\,\text{s}^{-2}$. The rocket has been drifting upward very slowly, and by now it's ${{e}}\,\text{m}$ above the height it was told to hold.

  You forgot to start a watch. For how long has the engine been running? Count the whole time as hovering, with $I_{sp} = 250\,\text{s}$ and $g = 9.81\,\text{m/s}^2$, and take the altitude to be settled at every moment.
answer: t
unit: s
tolerance: 0.03
hints:
  - What does the height error tell you about the rocket's mass?
  - The rocket needs less thrust as it gets lighter, so it doesn't burn the same amount every second. How does the mass fall with time?
  - "Hovering for a time $t$ costs a velocity change of $gt$. [The rocket equation](lesson:rocket-equation) turns that into a mass."
solution: |
  The height error weighs the rocket for us. The controller asks for the acceleration $a_z = -K_{pz} \times {{e}} = -{{a}}\,\text{m/s}^2$ and turns it into thrust with the wrong mass, and the rocket is at rest, so that thrust is the true weight:

  $$mg = 2{,}000 \times (g + a_z) \quad\Longrightarrow\quad m = 2{,}000 \times \left(1 - \frac{ {{a}} }{9.81}\right) \approx {{m}}\,\text{kg}$$

  Now the time. In a hover $F = mg$ and $\dot m = -F/(I_{sp}\,g_0)$, so with $g_0 \approx g$ the mass obeys $\dot m = -m/I_{sp}$. It falls exponentially, with $I_{sp}$ as its time constant. That's [the rocket equation](lesson:rocket-equation) with $\Delta v = gt$ and $v_e = I_{sp}\,g_0$. So

  $$t = I_{sp}\ln\frac{2{,}000}{m} = 250 \times \ln\frac{2{,}000}{ {{m}} } \approx {{t:3}}\,\text{s}$$

  Dividing the ${{used:3}}\,\text{kg}$ that has gone by the $8\,\text{kg/s}$ of the liftoff would have given ${{lin:3}}\,\text{s}$, which is too short, because the flow falls along with the weight.
```

```problem
id: explain-time-scale
type: self
level: 3
prompts:
  - |
    In the test-rocket lab, the attitude loop runs at about 3 rad/s and the position loop at about 0.5 rad/s. In three or four sentences, explain why the position loop has to be the slower one, and what you'd expect to see if you made the two comparable.
  - |
    A colleague proposes making the test rocket's hops faster by raising the position-loop gain until its natural frequency matches the attitude loop's. Using what you saw in the lab, explain what goes wrong and what limits how fast the position loop can be.
rubric:
  - The position loop's actuator is the attitude loop; it can only command a tilt, which the attitude loop takes time to achieve
  - The outer design assumes $\theta \approx \theta_\text{cmd}$; that holds only if the inner loop settles several times faster
  - With comparable speeds the inner loop's lag adds phase to the outer loop, giving overshoot, oscillation or instability
  - The inner loop's own speed is capped by actuator bandwidth, delay and gimbal limit, so the outer loop is capped below that
solution: |
  The position loop can't move the vehicle directly. All it can do is ask for a lean, and then the attitude loop has to produce that lean through the gimbal, which takes time. The outer loop was designed as if $\ddot x \approx g\theta_\text{cmd}$, and that's only true if the tilt arrives almost as soon as it's asked for, which means the inner loop has to settle several times faster than the outer one. The usual rule is a ratio of 5 to 10.

  If the two are comparable, the attitude loop's response becomes a lag sitting inside the position loop. A lag costs phase at the position loop's crossover, so the hop overshoots the pad, oscillates, and with enough gain diverges, and the gimbal's wrong-way side force makes it worse. Nor can you just make the attitude loop faster to stay ahead, because the actuator bandwidth, the computing delay and the ±8° limit cap how fast it can be, and so they cap the position loop too.
```

## Wind, lag and delay

Now we make the day worse. The wind's push on the side of the rocket goes as the square of the air's speed past it, and relative to the rocket the air is moving sideways at $w - \dot x$, where $w$ is the wind speed. So

$$F_w = \tfrac12\rho C_D A\,(w - \dot x)\lvert w - \dot x\rvert$$

The absolute value keeps the sign, so the force has the size of a square and points whichever way the air is going. The test rocket shows the wind $8 \times 1.2 = 9.6\,\text{m}^2$ of side, and with $C_D \approx 0.8$ a 10 m/s wind gives $F_w = \tfrac12 \times 1.225 \times 0.8 \times 9.6 \times 10^2 \approx 470\,\text{N}$. A gust to 20 m/s doubles the speed and so gives four times the force, nearly 1,900 N. And because the force acts a meter above the center of mass, it twists the vehicle as well as pushing it.

::::step[Survive a gust]{auto="gust-survived"}
In this section's figure (stage 3), set a steady wind of 5 m/s and a **Gust size** of at least 8 m/s, switch on **Random gusts**, and fly the hop again. The step is complete when you land on the pad after at least one gust of 8 m/s or more has hit the vehicle in flight. While it hovers in the steady wind, look at where it sits. Where does that position error come from, and how large is it?

:::sim[Stage 3, rough weather]
::widget{name="hopper-lab" stage=3}
:::
::::

::::step[Find both edges]
Now, in the same figure and with the gust controls at hand, explore the trade that the whole Control part has been building toward.

First, soften the attitude loop. Lower $K_{p\theta}$ to 0.3 and $K_{d\theta}$ to 0.2. In calm air the hop still works. Now set the gust size to 15 m/s, turn random gusts on, and fly again. This time the disturbance wins. Each gust tips the vehicle several degrees, the position loop chases the drift with more lean, and the soft attitude loop lets the swings grow until the landing fails.

Then go the other way. Turn the gusts off again, and raise $K_{p\theta}$ to 4 and $K_{d\theta}$ to 1.5. In still air the vehicle flies very well. Now raise the **Delay** in 20 ms steps, and lower the **Actuator bandwidth**. Somewhere around 120 to 140 ms the gimbal starts to buzz between its limits and the vehicle diverges.

Last, do the same with the gains the figure started with, $K_{p\theta} = 1.5$ and $K_{d\theta} = 1.0$. How much delay do they tolerate? (The slider goes to 200 ms.)
::::

:::think
Why does more gain make the vehicle less tolerant of delay, when more gain made it more resistant to gusts?

---

The gain sets how fast the loop reacts, which in [frequency-domain design](lesson:frequency-domain) is its [[crossover-frequency|crossover frequency]] $\omega_c$, where the loop gain falls to 1. For the pitch loop the loop gain at frequency $\omega$ is $\mu_c\lvert K_{p\theta} + j\omega K_{d\theta}\rvert/\omega^2$. When the D term dominates, $\omega K_{d\theta} \gg K_{p\theta}$, that's about $\mu_c K_{d\theta}/\omega$, and it equals 1 at roughly $\omega_c \approx \mu_c K_{d\theta}$.

A pure delay $\tau$ doesn't change the gain at all, but at a frequency $\omega$ it costs a phase of $\omega\tau$ radians, so what counts is the delay multiplied by the crossover frequency. With $K_{d\theta} = 1.5$ the crossover is near $6.5 \times 1.5 \approx 10\,\text{rad/s}$. There, 140 ms of delay costs $10 \times 0.14 = 1.4\,\text{rad}$, about 80°, and the lags of the actuator and the sampling bring it to about 95°. The PD loop's whole [[phase-margin|phase margin]] is its lead, $\arctan(\omega_c K_{d\theta}/K_{p\theta}) = \arctan(10 \times 1.5/4) \approx 75°$, so the delay has used up all of it and more. The default $K_{d\theta} = 1.0$ crosses over near $6.5\,\text{rad/s}$ and loses only about 60° to the same delay and lags.

So there's a window. With too little gain the disturbance wins, and with too much the loop's own lag turns it against itself. Frequency-domain design measures where you sit in that window as margins.
:::

```problem
id: wind-offset
level: 2
params:
  w: {range: [4, 12], step: 1}
  kpx: {range: [0.2, 0.6], step: 0.05}
  m: {range: [1500, 2000], step: 100}
derived:
  Fw: 0.5 * 1.225 * 0.8 * 9.6 * w^2
  aw: Fw / m
  ex: aw / kpx
  lean: deg(aw / 9.80665)
prompt: |
  The test rocket ($m = {{m}}\,\text{kg}$, side area $9.6\,\text{m}^2$, $C_D = 0.8$, $\rho = 1.225\,\text{kg/m}^3$) hovers over a target in a steady ${{w}}\,\text{m/s}$ wind. Its position loop is PD with $K_{px} = {{kpx}}\,\text{s}^{-2}$ and no integral. Treat the wind as a plain sideways push through the center of mass, and the attitude loop as holding exactly the lean it's asked for. How far downwind of the target does it settle?
answer: ex
unit: m
hints:
  - Find the side force and the acceleration it causes.
  - In steady state the position loop has to command exactly the opposite acceleration, using only its P term.
solution: |
  First the side force, $F_w = \tfrac12 \times 1.225 \times 0.8 \times 9.6 \times {{w}}^2 = {{Fw}}\,\text{N}$, and the sideways acceleration it gives the rocket, $a_w = F_w/m = {{Fw}}/{{m}} \approx {{aw:3}}\,\text{m/s}^2$.

  Once the rocket has settled it isn't moving, so $\dot x = 0$ and the D term says nothing. The outer loop's command $K_{px}e$ alone has to cancel the wind's acceleration, and that takes an error $e = a_w/K_{px} = {{Fw}}/({{m}} \times {{kpx}}) \approx {{ex:3}}\,\text{m}$, held by a lean of ${{lean:2}}^\circ$ into the wind. A stiffer position loop or an integral term would shrink the offset, and that matters when a good landing has to end within 1.5 m of the center of the pad.

  In the lab the rocket sits about one and a half times as far downwind as this. There the wind pushes 1 m above the center of mass, so the gimbal has to hold a small steady angle against the twist. Its side force adds to the wind's, and the PD attitude loop can only hold that angle with a standing tilt error. With $l_{cp}/l_{cg} = 1/3$ and $K_{p\theta} = 1.5$ the offset is $(1 + \tfrac13 + \tfrac{1}{3 \times 1.5}) \approx 1.56$ times $a_w/K_{px}$.
```

```problem
id: time-to-double-aero
level: 2
params:
  mua: {range: [0.5, 6], step: 0.5}
derived:
  p: sqrt(mua)
  t2: ln(2) / p
prompt: |
  At speed, a rocket's pitch obeys $\ddot\theta = \mu_\alpha\theta + \mu_c\delta$ with $\mu_\alpha = {{mua}}\,\text{s}^{-2}$ (center of pressure ahead of the center of mass). If the gimbal freezes at $\delta = 0$, how long does a small attitude error take to double?
answer: t2
unit: s
hint: The open-loop poles are at $\pm\sqrt{\mu_\alpha}$.
solution: |
  With the gimbal frozen, $\ddot\theta = \mu_\alpha\theta$, and the unstable pole is at $p = \sqrt{ {{mua}} } = {{p}}\,\text{s}^{-1}$. A small error grows as $e^{pt}$, so it has doubled when $e^{pt} = 2$, which is after

  $$t_2 = \frac{\ln 2}{p} = \frac{0.6931}{ {{p}} } \approx {{t2:3}}\,\text{s}$$

  The attitude loop has to react well inside that time. The minimum-bandwidth rule from [thrust vector control](lesson:tvc-control) asks for a crossover of at least about $2\sqrt{\mu_\alpha}$, twice the rate at which the error grows. The test rocket in a hover has $\mu_\alpha \approx 0$ and so no such lower limit, which is why it puts up with slow gains until the wind arrives.
```

```problem
id: gain-for-a-slow-computer
level: 3
params:
  dms: {range: [40, 80], step: 5}
  fa: {range: [6, 12], step: 1}
  lead: {range: [68, 74], step: 1}
  pm: {range: [30, 40], step: 5}
  m: {range: [1250, 1500], step: 50}
  kp: {range: [0.7, 2.4], step: 0.1}
derived:
  ta: 1 / (2 * pi * fa)
  lag: dms / 1000 + ta
  room: lead - pm
  roomr: rad(room)
  wc: roomr / lag
  kd: wc / 10
  mul: m * 9.81 * 3 / 9000
  wn: sqrt(mul * kp)
  zeta: mul * kd / (2 * wn)
  truelead: deg(atan(wc * kd / kp))
require: abs(truelead - lead) < 5
prompt: |
  The flight computer of the test rocket is to be replaced by a cheaper and slower one. You have to choose the rate gain $K_{d\theta}$ again before anybody flies with it. More rate gain holds the rocket better against gusts, so you want as much as the slower computer allows.
steps:
  - ask: |
      Where the rate term dominates, the pitch loop crosses over at about $\omega_c = \mu_c K_{d\theta}$. There the controller's lead is $\varphi$. The computer takes away $\omega_c\tau$ for its delay $\tau$, and the actuator about $\omega_c\tau_a$. You want a phase margin of $\phi_m$ to be left, with all the angles in radians. What is the largest rate gain you can have?
    lhs: K_{d\theta}
    answer: (phi - pm) / (muc * (tau + ta))
    vars: {phi: [1.1, 1.4], pm: [0.4, 0.8], muc: [4, 10], tau: [0.02, 0.1], ta: [0.01, 0.03]}
    symbols: {phi: \varphi, pm: \phi_m, muc: \mu_c, tau: \tau, ta: \tau_a}
    catch:
      - {answer: (phi - pm) / (tau + ta), say: "That's the crossover frequency. One more step takes you to the gain."}
      - {answer: phi / (muc * (tau + ta)), say: "This one uses up all of the lead and leaves no margin."}
    hints:
      - Write the margin that's left, lead minus lags, and set it equal to $\phi_m$.
    solution: |
      What's left of the lead after the two lags has to be the margin:

      $$\varphi - \omega_c(\tau + \tau_a) = \phi_m \quad\Longrightarrow\quad \omega_c = \frac{\varphi - \phi_m}{\tau + \tau_a}$$

      Put in $\omega_c = \mu_c K_{d\theta}$ and divide by $\mu_c$:

      $$K_{d\theta} = \frac{\varphi - \phi_m}{\mu_c\,(\tau + \tau_a)}$$
  - ask: |
      The new computer brings the delay to ${{dms}}\,\text{ms}$, sampling included, and the actuator has a bandwidth of ${{fa}}\,\text{Hz}$. Count on a lead of ${{lead}}^\circ$ and keep ${{pm}}^\circ$ of margin. One gain has to serve for the whole flight, which runs from liftoff at $2{,}000\,\text{kg}$ down to ${{m}}\,\text{kg}$, sometimes hovering and sometimes at the full $30\,\text{kN}$. What's the largest $K_{d\theta}$ you'd allow?
    answer: kd
    unit: s
    tolerance: 0.03
    hints:
      - The gain that's safe at one $\mu_c$ may not be at another. Where in this flight is the limit lowest?
      - $\tau_a = 1/(2\pi f)$, and the angles go in as radians.
    solution: |
      The formula has $\mu_c$ underneath, so the limit is lowest where $\mu_c$ is largest. The inertia and the arm are held fixed, so that's at full thrust, $\mu_c = 30{,}000 \times 3.0/9{,}000 = 10\,\text{s}^{-2}$, whatever the mass.

      The actuator's time constant is $1/(2\pi \times {{fa}}) \approx {{ta:3}}\,\text{s}$, so the lags come to ${{lag}}\,\text{s}$ together, and the lead has ${{lead}} - {{pm}} = {{room}}^\circ = {{roomr}}\,\text{rad}$ to spare:

      $$K_{d\theta} = \frac{ {{roomr}} }{10 \times {{lag}} } \approx {{kd:3}}\,\text{s}$$
  - ask: |
      You fly with that rate gain and $K_{p\theta} = {{kp}}$. What is the damping ratio of the attitude loop at the other end, hovering at ${{m}}\,\text{kg}$? Leave the lags out of this one.
    answer: zeta
    tolerance: 0.03
    hints:
      - What is $\mu_c$ in that hover?
    solution: |
      In a hover the thrust is only the weight, so $\mu_c = {{m}} \times 9.81 \times 3.0/9{,}000 \approx {{mul}}\,\text{s}^{-2}$, less than half of what we designed for. Then

      $$\omega_n = \sqrt{ {{mul}} \times {{kp}} } \approx {{wn}}\,\text{rad/s}, \qquad \zeta = \frac{\mu_c K_{d\theta}}{2\,\omega_n} = \frac{ {{mul}} \times {{kd:3}} }{2 \times {{wn}} } \approx {{zeta:3}}$$

      The largest $\mu_c$ of the flight sets how much rate gain you may have, and the smallest one has to live with it. The lesson's next section shows how a light rocket with $\zeta \approx 0.5$ here can be left with hardly any damping once the position loop is closed, so I'd look hard at any value near that. If it's too low, the way out is to schedule the gains with $\mu_c$.
```

```problem
id: pad-in-the-wind
level: 3
params:
  m: {range: [1300, 1900], step: 50}
  kpt: {range: [1, 2.4], step: 0.1}
  off: {choice: [-4, -3, -2, 1, 2, 3, 4]}
derived:
  muc: m * 9.81 * 3 / 9000
  wa: sqrt(muc * kpt)
  kpx: muc * kpt / 25
  Fmax: 1.5 * kpx * m
  c: 0.5 * 1.225 * 0.8 * 9.6
  w: sqrt(Fmax / c)
  W: round(w - off)
  margin: w - W
require: abs(margin) > 0.6
prompt: |
  Tomorrow the test rocket is to hop to a pad and touch down within $1.5\,\text{m}$ of its center. The forecast is a steady wind of ${{W}}\,\text{m/s}$ from the side. At touchdown the rocket will weigh ${{m}}\,\text{kg}$ and be as good as hovering.

  Its attitude loop has $K_{p\theta} = {{kpt}}$ and stays as it is. The position loop is a PD loop without an integral, and you may choose its gains overnight, but the rule at your site is that the attitude loop must be at least 5 times as fast as the position loop.

  Would you fly? Answer with the strongest steady wind you could land in, minus the forecast, in m/s, negative if you'd stay on the ground. The rocket shows the wind $9.6\,\text{m}^2$ of side with $C_D = 0.8$, and the air is $1.225\,\text{kg/m}^3$. Take the wind as a plain push through the center of mass, and the lean as exactly what the position loop asks for.
answer: margin
unit: m/s
abs: 0.3
hints:
  - In a steady wind the rocket comes to rest downwind of the target. What decides how far?
  - A stiffer position loop helps. What stops you from making it as stiff as you like?
  - Work from the rule about the two loops to $K_{px}$, from there to the side force you can hold at $1.5\,\text{m}$, and from there to a wind.
solution: |
  With no integral term, the only thing that can hold the rocket against a steady wind is a standing error, $K_{px}\,e = F_w/m$. So the wind you can land in depends on $K_{px}$, and you'd make that as large as the rule allows.

  The attitude loop at touchdown has $\mu_c = {{m}} \times 9.81 \times 3.0/9{,}000 \approx {{muc}}\,\text{s}^{-2}$, so it runs at $\sqrt{ {{muc}} \times {{kpt}} } \approx {{wa}}\,\text{rad/s}$. The position loop may have a fifth of that, and its natural frequency is $\sqrt{K_{px}}$:

  $$K_{px} = \left(\frac{ {{wa}} }{5}\right)^2 \approx {{kpx}}\,\text{s}^{-2}$$

  An error of $1.5\,\text{m}$ then holds a side force of

  $$F_w = m\,K_{px}\,e = {{m}} \times {{kpx}} \times 1.5 \approx {{Fmax}}\,\text{N}$$

  and the wind that pushes that hard is

  $$w = \sqrt{\frac{2F_w}{\rho C_D A}} = \sqrt{\frac{ {{Fmax}} }{ {{c}} }} \approx {{w:3}}\,\text{m/s}$$

  Against a forecast of ${{W}}\,\text{m/s}$ that's a margin of ${{margin:.1f}}\,\text{m/s}$. In the lab the real limit comes sooner, because the wind also twists the rocket and the offset grows by about half.
```

## LQR: letting the Riccati equation choose

Tuning the cascade by hand meant choosing four gains, $K_{p\theta}$, $K_{d\theta}$, $K_{px}$ and $K_{dx}$, with a rule of thumb about time scales and a good deal of flying. [[linear-quadratic-regulator|LQR]] chooses all four at once. For that it needs the sideways motion written as one linear system. Take the lateral state $\mathbf x = [x, \dot x, \theta, \omega]$ and linearize about a hover at mass $m$, where $F \approx mg$ and every angle is small.

Go through the state one entry at a time. The rate of change of $x$ is $\dot x$, and the rate of change of $\theta$ is $\omega$, so those two rows are bookkeeping. The sideways acceleration is $F\sin(\theta - \delta)/m$, which with $F \approx mg$ and small angles is $g(\theta - \delta) = g\theta - g\delta$. And the pitch acceleration is $\mu_c\delta$. Written as $\dot{\mathbf x} = A\mathbf x + B\delta$, that's

$$A = \begin{bmatrix} 0&1&0&0\\ 0&0&g&0\\ 0&0&0&1\\ 0&0&0&0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0\\ -g\\ 0\\ \mu_c \end{bmatrix}.$$

The $-g$ in $B$ deserves a second look. It says the gimbal does two things at once: it turns the vehicle, which is what we want, and its own side force at first pushes the whole vehicle the wrong way, as we saw when we sorted out the signs. A cascade design ignores this coupling. It tunes the inner loop as if the gimbal only turned the rocket, and the outer loop as if the lean simply arrived.

The coupling costs damping, and you can't see that by looking at either loop on its own. Take the rocket near dry mass, 1,200 kg, where $\mu_c$ has fallen to $1{,}200 \times 9.81 \times 3.0/9{,}000 = 3.9\,\text{s}^{-2}$, and give the cascade $K_{d\theta} = 0.6$ instead of $1.0$. Its attitude loop alone then has $\omega_n = \sqrt{3.9 \times 1.5} = 2.4\,\text{rad/s}$ and $\zeta = 3.9 \times 0.6/(2 \times 2.4) \approx 0.5$, which looks perfectly healthy. But close both loops, with the coupling, and the least-damped mode of the whole system has $\zeta \approx 0.05$, and barely decays at all. With the reference $K_{d\theta} = 1.0$, that same mode keeps $\zeta \approx 0.4$, which is one reason the reference attitude loop is so well damped. LQR sees the whole of $A$ and $B$, coupling included.

What LQR needs from us is a statement of what we care about, as a cost

$$J = \int (\mathbf x^\mathsf{T} Q\mathbf x + R\delta^2)\,dt$$

and the figure picks the weights by [[brysons-rule]], dividing each quantity by the largest value we're willing to put up with: $Q = \operatorname{diag}(1/x_\text{max}^2, 1/\dot x_\text{max}^2, 1/\theta_\text{max}^2, 1/\omega_\text{max}^2)$ and $R = 1/\delta_\text{max}^2$. Three sliders set how much position error, tilt and gimbal you'll tolerate. The other two limits are fixed at $\dot x_\text{max} = 1.5\,\text{m/s}$ and $\omega_\text{max} = 0.3\,\text{rad/s}$.

Then the figure solves the [[riccati-equation]] of [the LQR lesson](lesson:lqr),

$$A^\mathsf{T}P + PA - PBR^{-1}B^\mathsf{T}P + Q = 0,$$

for the matrix $P$, and sets $\delta = -K\mathbf x$ with $K = R^{-1}B^\mathsf{T}P$. The numerical method, if you'd like to look it up, is the matrix sign function of the $8\times8$ Hamiltonian matrix built from $A$, $B$, $Q$ and $R$, and it costs about half a dozen $8\times8$ inversions. And since $\mu_c$ falls as propellant burns, it solves again every 10 kg, which is [[gain-scheduling]] at no extra effort.

::::step[Compare LQR with your cascade]
Choose **Stage 4**. The table shows the hand-tuned cascade written as a full-state gain row, next to the LQR gains at the current mass, with the closed-loop poles of each design. Fly the hop with each. Then bring the tolerable position error down to about 0.7 m, and watch which gains change and what happens to the poles.

:::sim[Stage 4]
::widget{name="hopper-lab" stage=4}
:::
::::

:::think
The cascade is $\delta = K_{p\theta}(\theta_\text{cmd} - \theta) - K_{d\theta}\omega$ with $\theta_\text{cmd} = (K_{px}e_x - K_{dx}\dot x)/g$. LQR gives you four numbers instead, for $\delta = -K\mathbf x$ with $K = [K_1, K_2, K_3, K_4]$. Suppose you want to fly LQR's numbers and all you have is the cascade. Which $K_{px}$ would you type in? And can every LQR gain row be flown this way?

```formula
lhs: K_{px}
answer: g * K1 / K3
vars: [g, K1, K2, K3, K4]
symbols: {K1: K_1, K2: K_2, K3: K_3, K4: K_4}
catch:
  - answer: K1 / K3
    say: Nearly. The outer loop also divides by something, to turn an acceleration into a lean.
  - answer: K1 * K3 / g
    say: That's the way from the cascade to the row. You're going back.
  - answer: g * K1
    say: What the outer loop asks for is multiplied by the attitude gain before it reaches the gimbal.
```

---

Put the outer loop into the inner one and multiply out, writing the position error as $e_x = -(x - x_\text{ref})$:

$$\delta = -\frac{K_{p\theta}K_{px}}{g}(x - x_\text{ref}) - \frac{K_{p\theta}K_{dx}}{g}\dot x - K_{p\theta}\theta - K_{d\theta}\omega$$

so $K = [K_{p\theta}K_{px}/g,\ K_{p\theta}K_{dx}/g,\ K_{p\theta},\ K_{d\theta}]$.

Now read it backward. Any $K$ whose third entry is positive is a cascade, with $K_{p\theta} = K_3$ and $K_{d\theta} = K_4$, and dividing the first two entries by $K_3/g$ gives $K_{px} = gK_1/K_3$ and $K_{dx} = gK_2/K_3$. That's exactly how the figure flies LQR, tilt limit included. At 2,000 kg the default weights give about $[0.026, 0.092, 1.34, 0.80]$, against the cascade's $[0.038, 0.122, 1.5, 1.0]$, so every gain is somewhat smaller, the gain on position most of all. LQR hasn't invented a new structure. It has picked the numbers for the same one, with the coupling in view.
:::

```problem
id: cascade-as-k
type: expression
level: 2
vars: {kpt: [0.5, 4], kpx: [0.1, 1], g: [9, 10]}
prompt: |
  Write the cascaded controller of the test rocket as a single full-state gain row, $\delta = -K[x - x_\text{ref}, \dot x, \theta, \omega]$. Give the first entry $K_1$, the gain on position error, in terms of the attitude gain $K_{p\theta}$, the position gain $K_{px}$ and $g$.
symbols: {kpt: "K_{p\\theta}", kpx: "K_{px}"}
lhs: K_1
answer: kpt * kpx / g
answerTex: \frac{K_{p\theta}K_{px}}{g}
catch:
  - {answer: kpt * kpx, say: "The position loop works out an acceleration. What turns that into a lean?"}
solution: |
  The position loop asks for $\theta_\text{cmd} = K_{px}(x_\text{ref} - x)/g + \dots$, and the attitude loop multiplies whatever it's asked for by $K_{p\theta}$:

  $$\delta = K_{p\theta}\,\frac{K_{px}}{g}(x_\text{ref} - x) + \dots \quad\Longrightarrow\quad K_1 = \frac{K_{p\theta}K_{px}}{g}$$

  Gains multiply as they pass through a cascade, and the factor $1/g$ is what turns a commanded acceleration into a lean.
```

```problem
id: what-the-row-will-do
level: 3
cases:
  - {m: 2000, d: 3, x: 2, K1: 0.0262, K2: 0.092, K3: 1.344, K4: 0.795, verdict: "That's comfortably more than 5, so treating the lean as instantaneous is a fair approximation."}
  - {m: 2000, d: 3, x: 1, K1: 0.0524, K2: 0.135, K3: 1.603, K4: 0.910, verdict: "That's still more than 5, so treating the lean as instantaneous is a fair approximation."}
  - {m: 1800, d: 3, x: 0.7, K1: 0.0748, K2: 0.172, K3: 1.871, K4: 1.079, verdict: "That's just above 5, so the position loop is about as quick as the rule of thumb would let you make it by hand."}
  - {m: 1600, d: 2, x: 0.7, K1: 0.0499, K2: 0.124, K3: 1.466, K4: 0.968, verdict: "That's a little under 5, quicker than you'd dare by hand. LQR can go there because it had the coupling between the loops in its model."}
  - {m: 1700, d: 2, x: 0.6, K1: 0.0582, K2: 0.136, K3: 1.522, K4: 0.966, verdict: "That's a little under 5, quicker than you'd dare by hand. LQR can go there because it had the coupling between the loops in its model."}
  - {m: 1600, d: 2, x: 1.5, K1: 0.0233, K2: 0.077, K3: 1.125, K4: 0.799, verdict: "That's still more than 5, so treating the lean as instantaneous is a fair approximation."}
  - {m: 1800, d: 5, x: 2, K1: 0.0436, K2: 0.149, K3: 2.101, K4: 1.133, verdict: "That's comfortably more than 5, so treating the lean as instantaneous is a fair approximation."}
  - {m: 1500, d: 4, x: 2.5, K1: 0.0279, K2: 0.110, K3: 1.743, K4: 1.086, verdict: "That's comfortably more than 5, so treating the lean as instantaneous is a fair approximation."}
derived:
  kpx: 9.81 * K1 / K3
  muc: m * 9.81 * 3 / 9000
  wa: sqrt(muc * K3)
  wx: sqrt(kpx)
  ratio: wa / wx
  first: 4 * d / x
  over: first - 8
prompt: |
  A row of LQR gains is only four numbers, and you'd like to know what the rocket will do with them before you press **Fly**. The weights came from Bryson's rule, with $\delta_\text{max}$ as the gimbal angle and $x_\text{max}$ as the position error you'd put up with.
steps:
  - ask: |
      The first gain, the one on position, can be had without a computer. Look at the top-left entry of the Riccati equation, $A^\mathsf{T}P + PA - PBR^{-1}B^\mathsf{T}P + Q = 0$. The first column of $A$ is all zeros, so the two terms with $A$ in them have nothing there. With $K = R^{-1}B^\mathsf{T}P$, find the size of $K_1$ from the weights.
    lhs: K_1
    answer: dm / xm
    vars: {dm: [0.03, 0.1], xm: [0.5, 3]}
    symbols: {dm: "\\delta_\\text{max}", xm: "x_\\text{max}"}
    catch:
      - {answer: dm^2 / xm^2, say: "That's the ratio of the weights. In the equation the gain is squared."}
      - {answer: xm / dm, say: "Check the units. The gain turns meters into an angle."}
    hints:
      - Write $B^\mathsf{T}P$ as $RK$. The third term is then $-K^\mathsf{T}RK$, and its top-left entry is $-RK_1^2$.
    solution: |
      Since $B^\mathsf{T}P = RK$, the third term is $-K^\mathsf{T}RK$, and its top-left entry is $-RK_1^2$. The terms with $A$ give nothing there, so all that's left of that entry is

      $$-RK_1^2 + Q_{11} = 0 \quad\Longrightarrow\quad K_1 = \sqrt{\frac{Q_{11}}{R}} = \sqrt{\frac{1/x_\text{max}^2}{1/\delta_\text{max}^2}} = \frac{\delta_\text{max}}{x_\text{max}}$$

      It says that at the position error you'd just put up with, the position term asks for the gimbal you'd just put up with. The mass of the rocket isn't in it.
  - ask: |
      The row was made with $\delta_\text{max} = {{d}}^\circ$ and $x_\text{max} = {{x}}\,\text{m}$. The rocket hovers upright and at rest when the target jumps to a pad 20 m away, and the position error that reaches the gains is clipped at 4 m, as in the lab. How far beyond its $8^\circ$ stop does the controller ask the gimbal to go at that instant? Answer in degrees, negative if it stays inside.
    answer: over
    unit: °
    abs: 0.15
    hints:
      - At that instant only one of the four states isn't zero.
    solution: |
      Only the position error isn't zero, so the command is $K_1$ times 4 m:

      $$\delta = \frac{ {{d}}^\circ}{ {{x}}\,\text{m}} \times 4\,\text{m} \approx {{first:3}}^\circ, \qquad {{first:3}}^\circ - 8^\circ \approx {{over:.2f}}^\circ$$

      If that's positive, the gimbal sits against its stop for the first moments of the hop. Bryson's $\delta_\text{max}$ is a price and never a limit.
  - ask: |
      At a mass of ${{m}}\,\text{kg}$ the solver returned $K = [{{K1}},\ {{K2}},\ {{K3}},\ {{K4}}]$. Flown as a cascade, how many times faster would its attitude loop be than its position loop? Use $g = 9.81\,\text{m/s}^2$ and hover thrust.
    answer: ratio
    tolerance: 0.03
    hints:
      - Turn the row back into $K_{p\theta}$ and $K_{px}$.
      - The two natural frequencies are $\sqrt{\mu_cK_{p\theta}}$ and $\sqrt{K_{px}}$.
    solution: |
      As a cascade the row has $K_{p\theta} = K_3 = {{K3}}$ and $K_{px} = gK_1/K_3 = 9.81 \times {{K1}}/{{K3}} \approx {{kpx}}\,\text{s}^{-2}$. In a hover $\mu_c = {{m}} \times 9.81 \times 3.0/9{,}000 \approx {{muc}}\,\text{s}^{-2}$, so

      $$\frac{\sqrt{\mu_c K_{p\theta}}}{\sqrt{K_{px}}} = \frac{\sqrt{ {{muc}} \times {{K3}} }}{\sqrt{ {{kpx}} }} \approx \frac{ {{wa}} }{ {{wx}} } \approx {{ratio:3}}$$

      {{verdict}}
```

## Two hundred and fifty-six bad days

One good flight proves very little. Every real vehicle flies with its own mass, its own actuator, its own wind and its own sensor noise, and the design has to work for all of them. The [[monte-carlo-method]] is the blunt way to find out: fly the design many times, draw each of those things at random for every flight, and count the failures.

Stage 5 of the figure flies 256 hops at once, with jax-js, a library that compiles array arithmetic. One compiled step advances all the flights together by 0.1 s, and a plain loop calls it a few hundred times. Each flight starts hovering 10 m above the start point and flies to the pad, and each gets its own draw of these:

| What varies | How much |
|---|---|
| Initial tilt and pitch rate | σ = 4° and σ = 3°/s |
| Mass | 1,600 to 2,000 kg |
| Steady wind | ±10 m/s |
| A single gust, at a random moment | ±18 m/s |
| Actuator bandwidth | 0.5 to 1.5 times the lab setting |
| IMU noise, on every reading | σ = 0.3° and σ = 1°/s |

Engineers call these variations dispersions. Your delay and your gains apply to every flight.

::::step[Prove it is robust]{auto="robust"}
Choose **Stage 5** and run the Monte-Carlo with the reference gains. Read the scatter plot of miss distance against sideways speed. Where do the failures land, and which way must the wind have been blowing for them? Change one thing (the position loop, the attitude loop or the LQR weights) and run it again. The step is complete when at least 90% of the flights land within the specification. (If you're stuck, remember the steady-wind offset from step 4. The position loop has no integral term, so holding a lean against the wind takes a standing error, and it goes as $F_w/(mK_{px})$.)

:::sim[Stage 5]
::widget{name="hopper-lab" stage=5}
:::
::::

The reference gains land about 89% of their flights, and the failures touch down 1.5 to 2 m downwind, just outside the limit, which is the steady-wind offset from step 4 again. Stiffening the position loop, or asking LQR for a smaller position error (0.7 m, say), raises the rate to about 98%. Now keep that LQR design and raise the delay. Up to 140 ms hardly anything happens, at 160 ms the rate is down to about 92%, and at 200 ms it's about 35%. The design's robustness is a margin. Worse conditions use it up, and you may not notice until it's gone.

Suppose, though, that every flight had landed. It's tempting to call such a design perfect, but a poor one can have a lucky day.

:::think
You fly $N$ of these flights and they all land. Say the design really fails with a probability $p$ on each flight, independently of the others. How large would $p$ have to be for a clean run like yours to come up only one time in ten?

```formula
lhs: p
answer: 1 - 0.1^(1 / N)
vars: [N]
catch:
  - answer: 0.1^(1 / N)
    say: That's the chance that one flight goes well. You want the chance that it fails.
  - answer: 1 - 0.9^(1 / N)
    say: A design that bad would still come through clean nine times in ten. You want one time in ten.
  - answer: 0.1 / N
    say: Start from the chance that all N flights go well, and set that equal to 0.1.
```

---

One flight goes well with probability $1 - p$, so all $N$ go well with probability $(1-p)^N$. Set that equal to 0.1, take the $N$th root of both sides and solve for $p$:

$$(1-p)^N = 0.1 \quad\Longrightarrow\quad p = 1 - 0.1^{1/N}$$

For our 256 flights that's $1 - 0.1^{1/256} \approx 0.009$. A design any worse than that would come through a clean run less than one time in ten, so a clean run rules it out at 90% confidence. What we may claim is a success rate of about 99.1%, at 90% confidence, and no more.
:::

:::rule[What engineers do with a Monte-Carlo run]
Fly hundreds to thousands of dispersed cases, study the failures rather than the average, and fix the design rather than the dispersions. A typical requirement is a probability of success with a stated confidence, such as 99% at 90% confidence. With 256 flights and no failures we can only just claim that, which is why real campaigns fly thousands.
:::

:::recap
- The test rocket's pitch obeys $\ddot\theta = \mu_c\delta$ with $\mu_c = F l_{cg}/I$: 10 s⁻² at full thrust, about 6.5 in a hover and falling as propellant burns, so a loop with fixed gains drifts.
- In cascade control a PD attitude loop on the gimbal sits inside a PD position loop that commands a lean $\theta_\text{cmd} = a_x/g$. The inner loop has to be several times faster than the outer one.
- The gimbal's own side force couples the loops. LQR sees the coupling and chooses all four gains at once, and any LQR gain row can be flown as a cascade.
- With too little attitude gain, gusts win; with too much, lag and delay make the loop oscillate and diverge.
- A Monte-Carlo run over mass, wind, lag and noise turns "it flew once" into a probability of success.
:::

```problem
id: enough-flights
level: 2
params:
  Rp: {choice: [99, 99.5, 99.7]}
  Cp: {choice: [90, 95]}
  N: {choice: [128, 256, 512]}
derived:
  qp: 100 - Cp
  q: qp / 100
  R: Rp / 100
  exact: ln(q) / ln(R)
  need: ceil(exact)
  more: max(0, need - N)
  lnq: ln(q)
  lnR: ln(R)
prompt: |
  Your landing design has just come through ${{N}}$ Monte-Carlo flights without a single failure. The customer's requirement says that at least ${{Rp}}\%$ of flights must succeed, and that this must be shown with ${{Cp}}\%$ confidence.

  How many more flights, all of them clean, do you need before you can say so? Answer 0 if you have enough already.
answer: more
abs: 6
hints:
  - Take a design that only just misses the requirement. How likely is it to come through $N$ flights without a failure?
  - ${{Cp}}\%$ confidence means that such a design would get through clean at most ${{qp}}\%$ of the time.
solution: |
  Take a design that just fails to meet the requirement, with a success rate of ${{R}}$. It comes through $N$ flights clean with probability ${{R}}^N$. To rule it out with ${{Cp}}\%$ confidence, that has to be ${{q}}$ or less. Take logarithms:

  $${{R}}^N \le {{q}} \quad\Longrightarrow\quad N \ge \frac{\ln {{q}} }{\ln {{R}} } = \frac{ {{lnq}} }{ {{lnR}} } \approx {{exact:int}}$$

  So the campaign needs ${{need}}$ clean flights in all. You have ${{N}}$, which leaves ${{more}}$ to fly.

  And that's if they all succeed. A single failure would mean a different formula and a longer campaign.
```
