---
id: lab-tvc-hopper
title: "Lab: Fly the Test Rocket"
summary: Steer a simulated rocket with its own engine, hold it upright, hold it in place and hop it to a pad, then find out how it copes with wind, noise and lag.
kind: lab
minutes: 65
prereqs:
  - tvc-control
  - lqr
exercises:
  - tvc-control
  - lqr
  - pid-control
objectives:
  - Stabilize attitude with a PD loop on gimbal angle
  - Add an outer position loop and explain why it has to be the slower of the two
  - Compare hand-tuned PD with LQR
  - Test robustness with Monte-Carlo runs over wind, noise and actuator lag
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
The cascade is $\delta = K_{p\theta}(\theta_\text{cmd} - \theta) - K_{d\theta}\omega$ with $\theta_\text{cmd} = (K_{px}e_x - K_{dx}\dot x)/g$. Write it in the form $\delta = -K\mathbf x$. Can every LQR gain row be flown as a cascade?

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
  Write the cascaded controller of the test rocket as a single full-state gain row, $\delta = -K[x - x_\text{ref}, \dot x, \theta, \omega]$. Give the first entry $K_1$, the gain on position error, in terms of the attitude gain $K_{p\theta}$ (write `kpt`), the position gain $K_{px}$ (write `kpx`) and `g`.
answer: kpt * kpx / g
answerTex: K_1 = \frac{K_{p\theta}K_{px}}{g}
solution: |
  The position loop asks for $\theta_\text{cmd} = K_{px}(x_\text{ref} - x)/g + \dots$, and the attitude loop multiplies whatever it's asked for by $K_{p\theta}$:

  $$\delta = K_{p\theta}\,\frac{K_{px}}{g}(x_\text{ref} - x) + \dots \quad\Longrightarrow\quad K_1 = \frac{K_{p\theta}K_{px}}{g}$$

  Gains multiply as they pass through a cascade, and the factor $1/g$ is what turns a commanded acceleration into a lean.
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

:::rule[What engineers do with a Monte-Carlo run]
Fly hundreds to thousands of dispersed cases, study the failures rather than the average, and fix the design rather than the dispersions. A typical requirement is a probability of success with a stated confidence, such as 99% at 90% confidence. With 256 flights and no failures, we can claim only about 99.1% at 90% confidence, which is why real campaigns fly thousands. The number comes from asking how bad the design could be and still pass. If each flight fails with probability $p$, all 256 succeed with probability $(1-p)^{256}$. Set that equal to 0.1, take the 256th root of both sides and solve for $p$: $p = 1 - 0.1^{1/256} \approx 0.009$. A design any worse than that would come through a clean run less than one time in ten, so a clean run rules it out at 90% confidence.
:::

The reference gains land about 89% of their flights, and the failures touch down 1.5 to 2 m downwind, just outside the limit, which is the steady-wind offset from step 4 again. Stiffening the position loop, or asking LQR for a smaller position error (0.7 m, say), raises the rate to about 98%. Now keep that LQR design and raise the delay. Up to 140 ms hardly anything happens, at 160 ms the rate is down to about 92%, and at 200 ms it's about 35%. The design's robustness is a margin. Worse conditions use it up, and you may not notice until it's gone.

:::recap
- The test rocket's pitch obeys $\ddot\theta = \mu_c\delta$ with $\mu_c = F l_{cg}/I$: 10 s⁻² at full thrust, about 6.5 in a hover and falling as propellant burns, so a loop with fixed gains drifts.
- In cascade control a PD attitude loop on the gimbal sits inside a PD position loop that commands a lean $\theta_\text{cmd} = a_x/g$. The inner loop has to be several times faster than the outer one.
- The gimbal's own side force couples the loops. LQR sees the coupling and chooses all four gains at once, and any LQR gain row can be flown as a cascade.
- With too little attitude gain, gusts win; with too much, lag and delay make the loop oscillate and diverge.
- A Monte-Carlo run over mass, wind, lag and noise turns "it flew once" into a probability of success.
:::
