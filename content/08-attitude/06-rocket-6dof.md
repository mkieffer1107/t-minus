---
id: rocket-6dof
title: The Rocket as a Rigid Body
summary: The six degrees of freedom of a rocket, the three forces on it and their moments, and the pitch-plane
  model that control design starts from.
minutes: 42
prereqs:
  - eulers-equations
  - rocket-stability
  - throttling-gimbaling
exercises:
  - rocket-stability
  - throttling-gimbaling
  - rotational-dynamics
objectives:
  - Write the forces and moments on a rocket from thrust, aerodynamics and gravity
  - Explain how a gimbal deflection creates a control moment about the CG
  - Reduce the 6-DOF dynamics to a pitch-plane model
  - Linearize the pitch-plane model and decide whether it is stable
terms:
  - six-degrees-of-freedom
  - control-moment
  - pitch-plane-model
  - aerodynamic-moment
  - moment-arm
  - jet-damping
  - normal-force-slope
notes: "I θ̈ = F l_cg δ + N_α α l_cp. With CP ahead of CG: θ̈ = μ_α α + μ_c δ, unstable, time to double. This
  model is the input to the TVC lesson; keep the notation (μ_α, μ_c, δ) identical. The test rocket and a Falcon-9-like
  vehicle as numeric examples. Widget pitch-plane (new)."
---

The book's test rocket, the small single-engine vehicle that takes off and lands standing up, is climbing at $50\,\text{m/s}$. It's leaning $4°$ off vertical and isn't turning at that moment, when its flight computer freezes with the engine centered. How long until the $4°$ has become $8°$?

About a second and a half. And $16°$ comes less than a second after that. Most large rockets are aerodynamically unstable, like an arrow flown tail first, and the gimbaled engine is the only thing keeping them upright.

Getting to that second and a half takes nearly everything from [Euler's equations](lesson:eulers-equations) to [aerodynamic stability](lesson:rocket-stability), boiled down to a single line for the tilt. That line is also what the [thrust vector control](lesson:tvc-control) lesson designs its controller for, so I'll use the same symbols here as there.

## Six degrees of freedom

Let's start with how much there is to keep track of. A rigid body can move along three directions and turn about three axes, and those are its [[six-degrees-of-freedom]], three of position and three of attitude. To say what a rocket is doing right now you need its position $\mathbf r$, its velocity $\mathbf v$, its attitude $q$ and its body rates $\boldsymbol\omega$. That's three numbers, three, four (the quaternion carries four) and three, so thirteen in all.

We already know how to carry those thirteen numbers forward in time, in two halves. The translation half is Newton's second law, together with the plain fact that position changes at the velocity. The rotation half is [Euler's equations](lesson:eulers-equations) for the body rates, together with the [quaternion rate equation](lesson:angular-velocity-kinematics) that turns body rates into a changing attitude:

$$\begin{aligned} m\,\dot{\mathbf v} &= R\,(\mathbf F_{\text{thrust}} + \mathbf F_{\text{aero}})_b + m\,\mathbf g, & \dot{\mathbf r} &= \mathbf v \\ \mathbf I\,\dot{\boldsymbol\omega} + \boldsymbol\omega\times\mathbf I\boldsymbol\omega &= \mathbf M_b, & \dot q &= \tfrac12\,q\otimes[0,\boldsymbol\omega] \end{aligned}$$

There's a choice of axes tucked into the first line. The thrust and the aerodynamic force are easiest to describe in body axes, because the engine is bolted to the body and the air pushes on the body's own shape. But the position and velocity are kept in the reference frame, where gravity is simple. So the two forces are worked out in body axes, which is what the subscript $b$ says, and then the rotation matrix $R$ turns them into the reference frame to join $m\mathbf g$. The moments never make that trip. Euler's equations are written in body axes, so $\mathbf M_b$ stays there.

One more thing makes a rocket different from a thrown wrench. Its mass, its inertia and the position of its CG all change as the propellant burns, so none of $m$, $\mathbf I$ or the lever arms is a constant. A simulator looks them up at every time step from tables of [mass properties](lesson:inertia-tensor). Step those four equations forward in a loop, with the lookups, and you have what engineers mean by a "6-DOF simulation".

Now for what goes on the right-hand sides. Three forces act on the rocket, and each acts at its own point.

The thrust $F$ acts along the engine's axis, through the gimbal pivot, which is a distance $l_{cg}$ behind the CG.

The aerodynamic force is spread over the whole skin. At a small angle of attack most of it is usually drag, pushing back along the body's axis, but a force along the axis passes through the CG and can't turn the rocket. What turns it is a *normal force* $N$, pushing across the body, and for a slender body it acts as if it were applied at one point, the [[center-of-pressure]].

Gravity acts at the [[center-of-gravity]].

To turn a force into a moment we multiply it by its [[moment-arm]], the perpendicular distance from the point we're taking moments about to the force's line of action. And we take moments about the CG, for a good reason. Gravity acts there, so its arm is zero and it drops out of the rotation problem completely. That leaves two forces that can turn the rocket, the thrust and the air.

:::think
Gravity pulls the rocket's CG down. Put the engine at the top, above the tanks, and the thrust pulls from above, so the rocket looks like a pendulum hanging from its engine. Is it stable for that reason?

---

No, and the reason is in what each force is attached to.

A pendulum's pivot is fixed in space. When the bob swings aside, its weight acts at an arm from that pivot and swings it back. A rocket has no fixed point anywhere. All that matters for its attitude is its motion about the CG, and the weight acts at the CG, so the weight has no arm. The thrust is bolted to the body. When the rocket tilts, the thrust tilts with it and still points through the CG, so it has no arm either, and nothing is pulling the rocket back upright.

The belief that thrust "from above" (or from below) steadies a rocket is called the *pendulum-rocket fallacy*, and it has caught good people. Robert Goddard's first liquid-fueled rocket (1926) had its engine at the top in the hope of stability, and later designs moved it back to the bottom. The only moments on a rocket come from deflecting the thrust and from the air.
:::

The drawing puts the pendulum and the rocket next to each other. Look for the fixed pivot on the left, and notice that there's nothing like it on the right.

::figure[The pendulum-rocket fallacy. The pendulum is stable because its pivot is fixed. The rocket has no fixed pivot, and both its thrust and its weight act along lines through the CG.]{src="figures/rocket-6dof-pendulum-fallacy.svg" alt="Left: a pendulum hanging from a pivot fixed to the ceiling, swung to one side; its weight acts at the bob, a distance from the fixed pivot, and swings it back. Right: a rocket with its engine at the top, tilted the same way; the thrust points along the body and its line passes through the center of gravity, and the weight acts at the center of gravity, so neither has any moment about it."}

## The moment we control

With the engine centered, the thrust line runs straight through the CG and does nothing to the attitude. So swing the engine. If it's gimbaled by an angle $\delta$, the thrust line leaves the pivot at that angle and passes the CG, which is $l_{cg}$ ahead, at a perpendicular distance of $l_{cg}\sin\delta$. That's the moment arm. Force times arm is the torque we found in [throttling and gimbaling](lesson:throttling-gimbaling), where it was written $\tau = F\,l\sin\delta$, and here we call it the [[control-moment]]:

$$M_c = F\,l_{cg}\sin\delta \approx F\,l_{cg}\,\delta$$

The second form needs $\delta$ in radians, and it costs almost nothing, because gimbals only swing a few degrees. We take $\delta$ positive when it pitches the nose in the positive-$\theta$ direction, so that a positive $\delta$ gives a positive moment and we don't have to carry a sign around.

How much moment is that? The test rocket has $30{,}000\,\text{N}$ of thrust and its pivot is $3.0\,\text{m}$ behind the CG, so $F\,l_{cg} = 30{,}000\times3.0 = 90{,}000\,\text{N·m}$ per radian of gimbal. A radian is $57.3°$, so that's about $1{,}570\,\text{N·m}$ for each degree. That's what the air will have to compete with.

```problem
id: control-moment
level: 1
quick: true
params:
  F: {range: [12, 30], step: 1}
  d: {range: [0.5, 8], step: 0.5}
derived:
  Fn: F * 1000
  M: Fn * 3.0 * rad(d)
  Mexact: Fn * 3.0 * sind(d)
prompts:
  - |
    The test rocket is running at ${{F}}\,\text{kN}$ of thrust and gimbals its engine by ${{d}}^\circ$. The pivot is $3.0\,\text{m}$ behind the CG. Using the small-angle approximation, what control moment does this produce about the CG?
  - |
    The test rocket ($l_{cg} = 3.0\,\text{m}$) is at a thrust of ${{F}}\,\text{kN}$ and deflects its gimbal by ${{d}}^\circ$. What pitching moment about the CG does that give? Use $\sin\delta \approx \delta$.
answer: M
unit: N·m
hint: The small-angle form $F\,l_{cg}\,\delta$ only works with $\delta$ in radians, so convert the gimbal angle before you multiply.
solution: |
  The control moment is the thrust times its arm, and with the small-angle approximation the arm is $l_{cg}\,\delta$ with $\delta$ in radians. So put the thrust in newtons, ${{Fn}}\,\text{N}$, and turn the degrees into radians by multiplying by $\pi/180$:

  $$M_c \approx F\,l_{cg}\,\delta = {{Fn}}\times3.0\times\left({{d}}\times\frac{\pi}{180}\right) = {{M:4}}\,\text{N·m}$$

  How much did the approximation cost? With $\sin\delta$ in place of $\delta$ the exact value is ${{Mexact:4}}\,\text{N·m}$, so the small-angle error is negligible across the whole gimbal range of $\pm8°$.
```

## The moment from the air

The second moment is the one nobody commands. When the body sits at an angle of attack $\alpha$ to the oncoming flow, the air pushes it sideways, and for small angles the push is proportional to $\alpha$:

$$N = N_\alpha\,\alpha, \qquad N_\alpha = q\,S\,C_{N\alpha}$$

This is the normal force of [aerodynamic stability](lesson:rocket-stability), which was written there as $N = C_{N\alpha}\,\alpha\,q\,A$. All I've done is collect everything except $\alpha$ into one factor, $N_\alpha$, the [[normal-force-slope]], in newtons per radian. Here's what's inside it.

| Symbol | What it is |
|:--:|---|
| $q = \tfrac12\rho v^2$ | the [[dynamic-pressure]] |
| $S$ | a reference area, the body's cross-section (the $A$ of the earlier lesson) |
| $C_{N\alpha}$ | a dimensionless slope, roughly $2$ per radian for a nose cone and body without fins, and larger with fins |

The form is what you'd expect. Like every aerodynamic force, it scales as the dynamic pressure times an area times a dimensionless coefficient. And at small angles it has to be proportional to $\alpha$, because it vanishes when the body points straight into the flow and it reverses when $\alpha$ does. The direction matters for what comes next: the normal force pushes the body sideways toward the side it's tilted to *relative to the air*.

:::think
Let $l_{cp}$ be the distance of the center of pressure **ahead** of the CG. With $\alpha > 0$, which way does the [[aerodynamic-moment]] turn the nose? What changes if the CP is behind the CG?

---

The normal force $N_\alpha\,\alpha$ acts at the CP, across the body, in the direction of positive $\alpha$. The CP is a distance $l_{cp}$ from the CG along the body, and the force is perpendicular to the body, so the arm is $l_{cp}$ itself. Force times arm:

$$M_a = N_\alpha\,l_{cp}\,\alpha, \qquad l_{cp} > 0$$

With the CP ahead of the CG, the force is pushing on the nose end, toward the side the nose already leans to. So the moment has the same sense as $\alpha$ and makes $\alpha$ bigger. It's destabilizing.

If the CP is behind the CG we don't need a new formula. $l_{cp}$ is negative, and the same expression gives a moment against $\alpha$. The air is now pushing on the tail end, and the rocket [[weathercocking|weathercocks]] back into the wind, like an arrow with feathers.
:::

Let's see how big this is next to the gimbal. Take the test rocket at $50\,\text{m/s}$ in sea-level air, with the CP $2\,\text{m}$ ahead of the CG. (One of this lesson's practice problems works out $N_\alpha$ for the test rocket; here it's about $3{,}460\,\text{N/rad}$.) At the $4°$ lean of the opening, which is $0.070\,\text{rad}$, the normal force is about $240\,\text{N}$ and its moment is about $480\,\text{N·m}$. One degree of gimbal gives $1{,}570\,\text{N·m}$. So a third of a degree of gimbal would hold this tilt, which is not much to ask. The trouble is that the air's moment grows with the tilt all by itself, while the gimbal's only changes when somebody moves it.

The figure collects the three forces and their arms.

::figure[The pitch plane, with the tilt exaggerated. Gravity acts at the CG and has no arm. The thrust acts at the gimbal pivot, $l_{cg}$ behind the CG, and misses the CG when the engine is deflected by $\delta$. The normal force acts at the CP, $l_{cp}$ ahead of the CG. All angles are drawn in their positive sense.]{src="figures/rocket-6dof-pitch-plane.svg" alt="A rocket tilted from the vertical by the pitch angle theta, climbing straight up, so that its angle of attack alpha equals theta. The center of gravity is marked, with the weight acting straight down from it. The center of pressure lies ahead of the CG along the body, at the distance l cp, with the normal force N acting across the body there, toward the side the nose leans. The gimbal pivot lies behind the CG, at the distance l cg, and the thrust F acts from it along the engine, deflected by the gimbal angle delta, so its line misses the CG."}

There's one more moment, and I'll show you why we can drop it. Exhaust leaving a rotating rocket carries angular momentum away with it. Suppose the vehicle is pitching at a rate $\dot\theta$. Its nozzle exit is a distance $l_e$ behind the CG, so the exit is moving sideways at $l_e\dot\theta$, and the gas leaves with that sideways velocity on top of its exhaust speed. Each second a mass $\dot m$ departs, carrying sideways momentum $\dot m\,l_e\dot\theta$. That momentum sits at an arm $l_e$ from the CG, so the angular momentum leaving each second is $\dot m\,l_e^2\,\dot\theta$, in the same sense as the rotation. What the gas takes, the vehicle loses, so the vehicle feels a moment

$$M_{jd} \approx -\dot m\,l_e^2\,\dot\theta$$

I've cheated a little here. A proper treatment of a body that's losing mass adjusts this somewhat, so take it as a rough picture. The sign is safe, though. This [[jet-damping]] always opposes the rotation, whichever way the vehicle is turning.

Now the size. For the test rocket $\dot m = F/(I_{sp}\,g_0) \approx 12\,\text{kg/s}$ and $l_e \approx 3.8\,\text{m}$, so the damping is about $175\,\text{N·m}$ for each rad/s of pitch rate. A rad/s is a brisk rotation for a rocket, and even then $175\,\text{N·m}$ is only what a ninth of a degree of gimbal gives. Against an inertia of $9{,}000\,\text{kg·m}^2$ it makes $0.02\,\text{rad/s}^2$, which is tiny. It's usually neglected, and we'll neglect it too. High-fidelity simulations keep it.

## The pitch-plane model

Six coupled degrees of freedom are fine for a simulator and hard for a person to reason about. Control engineers cut the problem down by noticing two things about a rocket: it's axisymmetric, and it flies with very little roll. Then pitch and yaw are identical copies of each other that barely interact, and each can be designed on its own. So we keep only the rotation in one plane, the one containing the body axis and the velocity, and hold the roll rate near zero.

Here's what that does to Euler's equations. Call the body's long axis $x$ (roll), and the two axes across it $y$ (pitch) and $z$ (yaw). The pitch line of [Euler's equations](lesson:eulers-equations) is

$$I_{yy}\,\dot\omega_y = (I_{zz} - I_{xx})\,\omega_z\omega_x + M_y$$

The gyroscopic term, $(I_{zz} - I_{xx})\,\omega_z\omega_x$, is a product of the yaw rate and the roll rate. Both are small, so their product is smaller still, and we drop it. What's left is one line, with the two moments we just worked out on the right:

$$I\,\dot\omega_y = M_c + M_a$$

I've written $I$ for the pitch moment of inertia $I_{yy}$. Call the pitch angle from the vertical $\theta$, so that $\dot\omega_y = \ddot\theta$, and put the two moments in:

:::key[The pitch-plane model]
$$I\,\ddot\theta = F\,l_{cg}\,\delta + N_\alpha\,l_{cp}\,\alpha$$

$I$ is the pitch moment of inertia, $l_{cg}$ the arm from the gimbal to the CG, $l_{cp}$ the arm from the CP to the CG (positive when the CP is ahead of the CG), and $N_\alpha$ the normal-force slope.
:::

This is the old $\tau = I\ddot\theta$ with two torques in it, one that we set with $\delta$ and one that the air sets with $\alpha$. Divide both sides by $I$ and give the two coefficients names:

$$\ddot\theta = \mu_c\,\delta + \mu_\alpha\,\alpha, \qquad \mu_c = \frac{F\,l_{cg}}{I}, \qquad \mu_\alpha = \frac{N_\alpha\,l_{cp}}{I}$$

$\mu_c$ is the control effectiveness, the angular acceleration you get per radian of gimbal. $\mu_\alpha$ is the same thing for the air, the angular acceleration per radian of angle of attack, and it's positive when the vehicle is unstable. An angular acceleration per radian is $\text{rad/s}^2$ over rad, so both have units of $\text{s}^{-2}$. This is the [[pitch-plane-model]], and [thrust vector control](lesson:tvc-control) uses exactly these symbols.

Try it on the test rocket. $\mu_c = 30{,}000\times3.0/9{,}000 = 10\,\text{s}^{-2}$ per radian. One degree of gimbal is $0.0175\,\text{rad}$, so it gives $0.17\,\text{rad/s}^2$ of pitch acceleration, which is about $10\,°/\text{s}^2$. Hold one degree for one second and the rocket is turning at ten degrees a second.

The model still has two angles in it, $\theta$ and $\alpha$, and we need to tie them together. The angle of attack is the angle between the body axis and the velocity *relative to the air*. In a vertical climb through still air the velocity is vertical, $\theta$ is measured from the vertical too, and so $\alpha = \theta$. More generally

$$\alpha = \theta - \gamma + \alpha_w$$

where $\gamma$ is the direction of the flight path, measured from the vertical like $\theta$, and $\alpha_w \approx w/v$ is the extra angle a crosswind $w$ adds for a vehicle moving at speed $v$. Here's the simplification that makes the model usable. The flight path turns slowly compared with the attitude, because turning the path means pushing the whole mass sideways and turning the body doesn't. So over the few seconds that matter for control, the model takes $\alpha \approx \theta$ and treats the wind as a disturbance from outside.

The figure below is this model for the test rocket in a vertical climb, so its tilt slider sets $\theta$ and $\alpha$ together. Put it at $50\,\text{m/s}$ with the CP $2\,\text{m}$ ahead and a $4°$ tilt, and find the gimbal angle that makes the net moment zero. It's about a third of a degree, as we worked out above. Then nudge the tilt and watch the balance fail.

::widget{name="pitch-plane"}

```problem
id: mu-alpha-hopper
level: 2
params:
  V: {range: [30, 80], step: 5}
  lcp: {range: [1, 3], step: 0.5}
derived:
  q: 0.5 * 1.225 * V ^ 2
  S: pi * 0.6 ^ 2
  Na: q * S * 2
  mua: Na * lcp / 9000
  t2: ln(2) / sqrt(mua)
prompt: |
  The test rocket climbs vertically through sea-level air ($\rho = 1.225\,\text{kg/m}^3$) at ${{V}}\,\text{m/s}$. Its body is $1.2\,\text{m}$ in diameter, its normal-force coefficient slope is $C_{N\alpha} \approx 2$ per radian (based on the body cross-section), and its center of pressure is ${{lcp}}\,\text{m}$ ahead of the CG. With $I = 9{,}000\,\text{kg·m}^2$, find $\mu_\alpha$.
answer: mua
unit: s⁻²
hints:
  - Start with the normal-force slope, $N_\alpha = q\,S\,C_{N\alpha}$, where $q = \tfrac12\rho v^2$ and $S$ is the body's cross-sectional area.
  - Then $\mu_\alpha = N_\alpha\,l_{cp}/I$.
solution: |
  We need $N_\alpha$ first, and that needs the dynamic pressure and the reference area. The dynamic pressure is $q = \tfrac12\times1.225\times{{V}}^2 = {{q:5}}\,\text{Pa}$. The body is $1.2\,\text{m}$ across, so its radius is $0.6\,\text{m}$ and its cross-section is $S = \pi\times0.6^2 = {{S:5}}\,\text{m}^2$. Multiply those by the slope:

  $$N_\alpha = q\,S\,C_{N\alpha} = {{q:5}}\times{{S:5}}\times2 \approx {{Na:4}}\,\text{N/rad}$$

  That's the sideways force per radian of angle of attack. Multiply it by the arm to get the moment per radian, and divide by the inertia to get the angular acceleration per radian:

  $$\mu_\alpha = \frac{N_\alpha\,l_{cp}}{I} = \frac{ {{Na:4}}\times{{lcp}} }{9{,}000} \approx {{mua:3}}\,\text{s}^{-2}$$

  Set that beside $\mu_c = 10\,\text{s}^{-2}$ and you can see the gimbal has plenty of authority. But $\mu_\alpha > 0$ means that the vehicle is unstable, and the next section shows that its time to double is about ${{t2:2}}\,\text{s}$.
```

## The linearized model

Put $\alpha \approx \theta$ into $\ddot\theta = \mu_c\,\delta + \mu_\alpha\,\alpha$ and move the $\theta$ term to the left:

$$\ddot\theta - \mu_\alpha\,\theta = \mu_c\,\delta$$

That's one linear ODE, and over a few seconds $F$, $I$ and $q$ barely change, so its coefficients are constants. Before solving it, look at what it says with the gimbal at zero: $\ddot\theta = \mu_\alpha\theta$. The angular acceleration is proportional to the tilt and in the same direction. The farther the vehicle leans, the harder the air pushes it over, so it leans faster, and then harder still. You'd guess that runs away exponentially, and you can check the guess the usual way.

:::think
Set $\delta = 0$ and try $\theta = e^{st}$. What are the two values of $s$ when $\mu_\alpha > 0$, and what does a small initial tilt do? What happens if $\mu_\alpha < 0$?

---

Differentiating $e^{st}$ twice gives $s^2e^{st}$, so the equation becomes $(s^2 - \mu_\alpha)\,e^{st} = 0$. The exponential is never zero, so $s^2 - \mu_\alpha = 0$ and $s = \pm\sqrt{\mu_\alpha}$. The general solution is a mix of the two, $\theta = A\,e^{\sqrt{\mu_\alpha}\,t} + B\,e^{-\sqrt{\mu_\alpha}\,t}$.

One root is positive, and that settles it. Release a tilt $\theta_0$ from rest. Then $\theta(0) = A + B = \theta_0$ and $\dot\theta(0) = \sqrt{\mu_\alpha}\,(A - B) = 0$, so $A = B = \theta_0/2$, and the tilt is $\theta_0\cosh(\sqrt{\mu_\alpha}\,t)$. The decaying half dies away and the growing half takes over, so the tilt grows like $e^{\sqrt{\mu_\alpha}\,t}$. This is an inverted pendulum, like a broom balanced on a fingertip.

If $\mu_\alpha < 0$ (CP behind the CG), $s^2$ is negative and $s = \pm j\sqrt{-\mu_\alpha}$. That's an undamped oscillation at $\sqrt{-\mu_\alpha}$ rad/s, which is the weathercock motion of a finned rocket.
:::

Why a square root? Because the air sets an acceleration and not a rate. $\mu_\alpha$ has units of $\text{s}^{-2}$, and the only rate you can make out of it is $\sqrt{\mu_\alpha}$, in $\text{s}^{-1}$.

That growth rate sets how quickly the control system has to act. A quantity growing as $e^{\lambda t}$ has doubled when $e^{\lambda t} = 2$, which is when $\lambda t = \ln 2$. So it doubles every $\ln 2/\lambda$, and with $\lambda = \sqrt{\mu_\alpha}$ that gives the [[time-to-double]]:

$$t_2 = \frac{\ln 2}{\sqrt{\mu_\alpha}}$$

Now we can go back to the frozen flight computer. At $50\,\text{m/s}$ with the CP $2\,\text{m}$ ahead of the CG, the test rocket has $\mu_\alpha = 3{,}460\times2/9{,}000 \approx 0.77\,\text{s}^{-2}$, so $\sqrt{\mu_\alpha} \approx 0.88\,\text{s}^{-1}$ and $t_2 = 0.693/0.88 \approx 0.8\,\text{s}$.

But I said a second and a half at the start, and that wasn't a slip. The rocket began with a tilt and no rotation, so it follows the $\cosh$, which starts out flat and takes a while to get going. It reaches twice its starting value when $\cosh(\sqrt{\mu_\alpha}\,t) = 2$, which is at $\sqrt{\mu_\alpha}\,t = 1.32$, so $t = 1.32/0.88 \approx 1.5\,\text{s}$. For $16°$ we need $\cosh = 4$, at $\sqrt{\mu_\alpha}\,t = 2.06$, so $t \approx 2.35\,\text{s}$, only $0.85\,\text{s}$ later. By then the growing exponential has taken over, and each doubling after that takes very nearly $t_2$.

One more way of saying the same thing, for later. In the language of the [Laplace transform](lesson:laplace-transform), the transfer function from gimbal to pitch is $\theta(s)/\delta(s) = \mu_c/(s^2 - \mu_\alpha)$. Its denominator is zero at $s = \pm\sqrt{\mu_\alpha}$, so it has a pole in the right half-plane at $+\sqrt{\mu_\alpha}$. Moving that pole to the left is the whole job of [thrust vector control](lesson:tvc-control).

```problem
id: time-to-double-expression
type: expression
level: 1
vars: {mua: [0.02, 3]}
prompt: |
  With the gimbal held at zero, a rocket's pitch obeys $\ddot\theta = \mu_\alpha\theta$ with $\mu_\alpha > 0$ (write it `mua`). Write the time for a small tilt to double.
answer: ln(2) / sqrt(mua)
answerTex: \dfrac{\ln 2}{\sqrt{\mu_\alpha}}
solution: |
  Trying $e^{st}$ in the equation gives $s^2 = \mu_\alpha$, so the growing solution is $e^{\sqrt{\mu_\alpha}\,t}$. It has doubled when the exponent reaches $\ln 2$, that is, when $\sqrt{\mu_\alpha}\,t = \ln 2$:

  $$t_2 = \frac{\ln 2}{\sqrt{\mu_\alpha}}$$

  (From rest the tilt follows a $\cosh$, which takes nearly twice as long over the first doubling. After that, the exponential dominates.)
```

```problem
id: stuck-gimbal
level: 3
params:
  mua: {range: [0.3, 1.2], step: 0.1}
  d: {range: [0.2, 1], step: 0.1}
  th: {range: [10, 30], step: 5}
derived:
  ratio: th * mua / (10 * d)
  c: 1 + ratio
  t: ln(c + sqrt(c ^ 2 - 1)) / sqrt(mua)
require: ratio > 0.2
prompt: |
  The test rocket is flying vertically and perfectly upright ($\theta = 0$, $\dot\theta = 0$) with $\mu_c = 10\,\text{s}^{-2}$ and $\mu_\alpha = {{mua}}\,\text{s}^{-2}$, when its gimbal actuator jams at $\delta = {{d}}^\circ$. Take $\alpha = \theta$. How long does it take to pitch over by ${{th}}^\circ$, where the flight-termination system will act?
answer: t
unit: s
hints:
  - The equation is $\ddot\theta - \mu_\alpha\theta = \mu_c\delta$ with $\delta$ constant. Try a constant for the particular solution.
  - With zero initial conditions, $\theta(t) = \frac{\mu_c\delta}{\mu_\alpha}\big(\cosh(\sqrt{\mu_\alpha}\,t) - 1\big)$. You can leave the angles in degrees, since $\delta$ and $\theta$ appear linearly.
solution: |
  The equation is $\ddot\theta - \mu_\alpha\theta = \mu_c\delta$, and the right-hand side is now a constant. Try a constant for the particular solution. Its second derivative is zero, so $-\mu_\alpha\theta_p = \mu_c\delta$ and $\theta_p = -\mu_c\delta/\mu_\alpha$. To that we add the homogeneous solution. The rocket starts with no pitch rate, so it's a $\cosh$ with no $\sinh$, and its size is whatever makes $\theta(0) = 0$:

  $$\theta(t) = \frac{\mu_c\,\delta}{\mu_\alpha}\big(\cosh(\sqrt{\mu_\alpha}\,t) - 1\big)$$

  Now set $\theta = {{th}}^\circ$ and solve for the $\cosh$. Degrees are fine on both sides because the angles appear linearly. We get $\cosh(\sqrt{\mu_\alpha}\,t) = 1 + \dfrac{ {{th}}\times{{mua}} }{10\times{{d}}} = 1 + {{ratio:4}}$, and the inverse hyperbolic cosine gives the time:

  $$t = \frac{\operatorname{arcosh}(1 + {{ratio:4}})}{\sqrt{ {{mua}} }} = {{t:3}}\,\text{s}$$

  A gimbal stuck a degree or less off center tips the vehicle over in a few seconds. That's why gimbal actuators are among the most carefully protected parts of a launch vehicle, often with redundant channels.
```

## A big rocket, and how to read the two numbers

The test rocket is small and quick. A real launch vehicle is a few hundred times heavier and far longer, and you might guess it's either much harder or much easier to hold upright. Let's put numbers in and find out which.

:::example[A Falcon-9-like vehicle at maximum dynamic pressure]
These are illustrative round numbers, not published data. At maximum dynamic pressure (Max-Q) the vehicle looks about like this:

| Quantity | Value |
|---|:--:|
| Dynamic pressure, $q$ | $30\,\text{kPa}$ |
| Thrust, $F$ (throttled back) | $6{,}000\,\text{kN}$ |
| Pitch inertia, $I$ | $1.5\times10^8\,\text{kg·m}^2$ |
| Gimbal to CG, $l_{cg}$ | $30\,\text{m}$ |
| Reference area, $S$ | $10.5\,\text{m}^2$ |
| Normal-force slope coefficient, $C_{N\alpha}$ | $2.5$ per radian |
| CP ahead of CG, $l_{cp}$ | $15\,\text{m}$ |

We want $\mu_c$, $\mu_\alpha$ and the time to double. We also want the gimbal angle that holds the attitude against a crosswind that adds $\alpha_w = 2°$.

---

Start with the control side, since it's one line. The control effectiveness is thrust times arm over inertia:

$$\mu_c = \frac{F\,l_{cg}}{I} = \frac{6\times10^6\times30}{1.5\times10^8} = 1.2\,\text{s}^{-2}$$

For the air we need the normal-force slope first, $N_\alpha = q\,S\,C_{N\alpha} = 30{,}000\times10.5\times2.5 \approx 7.9\times10^5\,\text{N/rad}$. Multiply by the arm and divide by the inertia, and then the time to double follows from $t_2 = \ln 2/\sqrt{\mu_\alpha}$:

$$\mu_\alpha = \frac{7.9\times10^5\times15}{1.5\times10^8} \approx 0.079\,\text{s}^{-2}, \qquad t_2 = \frac{0.693}{\sqrt{0.079}} \approx 2.5\,\text{s}$$

Now the wind. Holding the attitude steady means $\ddot\theta = 0$, and the engine angle that does it is called the *trim* angle. With $\alpha = 2°$ we need $\mu_c\delta + \mu_\alpha\alpha = 0$. Solve for $\delta$:

$$\delta = -\frac{\mu_\alpha}{\mu_c}\,\alpha = -\frac{0.079}{1.2}\times2° \approx -0.13°$$

I left the angles in degrees, which is fine because $\delta$ and $\alpha$ both appear to the first power and the conversion would cancel.

So which is it, harder or easier? Slower, for one thing. The big vehicle diverges about three times more slowly than the test rocket at $50\,\text{m/s}$, whose $t_2$ we found to be about $0.8\,\text{s}$ with $l_{cp} = 2\,\text{m}$. Larger vehicles are slower. But its control effectiveness is also about eight times lower, $1.2\,\text{s}^{-2}$ against $10$. And its flexible structure and sloshing propellant add dynamics of their own, which the rigid-body model ignores.
:::

Those two coefficients are what a control engineer looks at first, and here's what they're read for.

:::rule[Reading $\mu_\alpha$ and $\mu_c$]
- $\mu_\alpha > 0$ means the vehicle is aerodynamically unstable. The controller must respond well within $t_2$, so its bandwidth must be at least about twice $\sqrt{\mu_\alpha}$.
- $\mu_\alpha$ peaks near Max-Q and vanishes at zero airspeed (a hovering test rocket) or in vacuum, because $N_\alpha = q\,S\,C_{N\alpha}$ goes to zero with $q$.
- The trim gimbal angle against a wind-induced $\alpha_w$ is $|\delta| = (\mu_\alpha/\mu_c)\,\alpha_w$. If it approaches the gimbal limit, the vehicle cannot fly through that wind.
- $\mu_c = F\,l_{cg}/I$ grows as propellant burns and $I$ falls, so controller gains are scheduled with time.
:::

```problem
id: trim-gimbal
level: 2
params:
  V: {range: [30, 70], step: 5}
  w: {range: [3, 12], step: 1}
  lcp: {range: [1.5, 3], step: 0.5}
derived:
  q: 0.5 * 1.225 * V ^ 2
  Na: q * pi * 0.36 * 2
  mua: Na * lcp / 9000
  aw: deg(w / V)
  d: -mua / 10 * aw
prompt: |
  The test rocket ($\mu_c = 10\,\text{s}^{-2}$, $I = 9{,}000\,\text{kg·m}^2$, $N_\alpha = q\,S\times2$ per radian with $S = \pi\times0.6^2\,\text{m}^2$) climbs vertically at ${{V}}\,\text{m/s}$ in sea-level air with its CP ${{lcp}}\,\text{m}$ ahead of the CG. A steady crosswind of ${{w}}\,\text{m/s}$ adds an angle of attack $\alpha_w \approx w/v$ while the body stays vertical. Take the dynamic pressure from the climb speed alone, $q = \tfrac12\rho v^2$. What gimbal angle, in degrees, holds the attitude steady?
answer: d
unit: °
abs: 0.02
hints:
  - You need two things before you can balance the moments, $\mu_\alpha$ and the wind's angle $\alpha_w$ in degrees.
  - A steady attitude means $\ddot\theta = \mu_c\delta + \mu_\alpha\alpha = 0$. Solve that for $\delta$.
solution: |
  First the aerodynamic coefficient. The dynamic pressure is $q = \tfrac12\times1.225\times{{V}}^2 = {{q:4}}\,\text{Pa}$, which gives $N_\alpha = q\,S\times2 = {{Na:4}}\,\text{N/rad}$, and then $\mu_\alpha = N_\alpha l_{cp}/I = {{mua:4}}\,\text{s}^{-2}$.

  Next the angle the wind makes. The air comes at the rocket from ahead at ${{V}}\,\text{m/s}$ and from the side at ${{w}}\,\text{m/s}$, so $\alpha_w = {{w}}/{{V}}\,\text{rad} = {{aw:4}}^\circ$. The body is vertical, so that's the whole angle of attack. Now set $\ddot\theta = \mu_c\delta + \mu_\alpha\alpha_w = 0$ and solve for the gimbal angle:

  $$\delta = -\frac{\mu_\alpha}{\mu_c}\,\alpha_w = -\frac{ {{mua:4}} }{10}\times{{aw:4}}^\circ \approx {{d:3}}^\circ$$

  That's well inside the $\pm8°$ limit. The minus sign means that the engine must push the nose back *into* the wind, because the unstable aerodynamics would otherwise turn it downwind.
```

```problem
id: pendulum-fallacy
type: self
level: 2
prompt: |
  A student designs a small rocket with the motor mounted at the very top, pulling the body along behind it "like a pendulum hanging from a pivot, so it will stay upright". Using the moments about the CG, explain whether this works. What actually decides the rocket's stability?
rubric:
  - The thrust is fixed to the body and passes through the CG whatever the rocket's attitude, so it produces no restoring moment wherever the motor is mounted (the pendulum-rocket fallacy)
  - Gravity acts at the CG and gives no moment either; a pendulum is stable only because its pivot is fixed in space, which a rocket's is not
  - Stability is decided by the aerodynamic moment (CP behind the CG, $\mu_\alpha < 0$) or by active control of the thrust direction (gimbal, $\mu_c\delta$)
solution: |
  It doesn't help. A pendulum is stable because its pivot is fixed and the support force doesn't turn with the bob. A rocket's thrust is fixed to the body. When the body tilts, the thrust tilts too and still points through the CG (as long as the engine isn't gimbaled), so its moment about the CG is zero whether the motor is at the top or the bottom. Gravity acts at the CG and contributes no moment either. This is the pendulum-rocket fallacy. Goddard's first liquid-fueled rocket of 1926 had its motor at the top and was no more stable for it.

  What decides stability is one of two things. The first is the aerodynamic moment, where a CP behind the CG gives $\mu_\alpha < 0$ and a restoring moment. The second is active control, gimbaling the thrust so that $\mu_c\delta$ opposes any tilt.
```

:::recap
- A rocket's 6-DOF model is translation ($m\dot{\mathbf v} = R\,\mathbf F_b + m\mathbf g$) plus rotation (Euler's equations and $\dot q = \tfrac12 q\otimes[0,\boldsymbol\omega]$), with mass properties that change in flight.
- About the CG, gravity gives no moment, the gimbaled thrust gives $F l_{cg}\delta$, the normal force gives $N_\alpha l_{cp}\alpha$, and jet damping is small.
- The pitch-plane model is $I\ddot\theta = F l_{cg}\delta + N_\alpha l_{cp}\alpha$, that is, $\ddot\theta = \mu_c\delta + \mu_\alpha\alpha$ with $\mu_c = F l_{cg}/I$ and $\mu_\alpha = N_\alpha l_{cp}/I$.
- With $\alpha \approx \theta$, $\ddot\theta - \mu_\alpha\theta = \mu_c\delta$. A CP ahead of the CG ($\mu_\alpha > 0$) makes an inverted pendulum with a time to double of $\ln 2/\sqrt{\mu_\alpha}$.
- For the test rocket, $\mu_c = 10\,\text{s}^{-2}$ per radian, and $\mu_\alpha$ is of order $1\,\text{s}^{-2}$ at $50\,\text{m/s}$.
:::
