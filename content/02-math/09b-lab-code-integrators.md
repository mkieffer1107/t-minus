---
id: lab-code-integrators
title: "Lab: Write Your Own Integrator"
summary: Write forward Euler and RK4 in Python, one function at a time, and measure their errors on a decay and on an orbit with your own code.
kind: lab
tier: core
minutes: 75
prereqs:
  - numerical-integration
exercises:
  - numerical-integration
objectives:
  - Implement forward Euler and RK4 as interchangeable one-step functions
  - Write an integration loop that works for numbers and for state vectors
  - Measure first- and fourth-order convergence with your own code
  - Reproduce Euler's energy gain and RK4's slow energy loss on a low Earth orbit
terms: []
notes: "CODING LAB (code-step blocks, MicroPython in the browser). Steps build on each other: integrate (2) takes
  the step function as an argument so that RK4 (5) and the orbit (6) reuse it. All numbers come from the
  numerical-integration lesson and were recomputed: decay errors at t = 1 (Euler 0.0402, 0.0192, 0.00939; RK4
  5.8e-6, 3.3e-7, 2.0e-8); oscillator with dt = 0.1, 63 steps: amplitude 1.368; 400 km orbit (R = 6378 km,
  mu = 3.986e14, period 92.56 min): Euler with 10 s ends orbit 1 926 km high, RK4 with 10 s loses 0.2 mm, RK4
  with 60 s loses 1.7 m of semi-major axis per orbit. Measured orders at dt = 0.1: Euler 1.03, midpoint 2.06,
  RK4 4.06. Avoid dt = 0.4 on t_end = 1: round(2.5) is 2."
---

The [numerical-integration lesson](lesson:numerical-integration) made a claim with numbers attached. Simulate the space station with forward Euler and a 10-second step, and it ends its first orbit more than 900 km too high. Keep the 10 seconds, switch the stepping rule to RK4, and it's off by less than two centimeters along its path, and by a fraction of a millimeter in radius, which is the error we'll print. Numbers like that are easy to believe and easy to forget, and I don't think they become yours until your own code prints them. So in this lab we'll write both methods ourselves, in a few dozen lines of Python, and get those numbers out of our own code.

Each step below asks you for a function or two. The editor starts you off with the signature and a docstring that says what the function has to return. **Run** (or ⌘/Ctrl+Enter) executes the code and shows what it prints and plots. **Check** runs hidden tests against it and reports on each one, and when they all pass the step ticks itself.

The steps build on each other. Once your `euler_step` passes, step 2 calls your version of it, and you don't have to paste it in again. Until a step passes, the later steps fall back on its reference solution so you can take them in any order. The interpreter is MicroPython, a small Python 3 that runs in the page. It has `math` and everything else we use here, and `plot(xs, ys, label="…")` draws under the editor.

## Euler, one step and then many

All of forward Euler is one line. We know the state now, and the rate function $f$ tells us how fast it's changing now, so we pretend that rate holds for the whole step:

$$x_{n+1} = x_n + \Delta t\,f(t_n, x_n)$$

That's the [[euler-method|Euler method]] as the lesson had it. We'll write it as a function that takes `f` as one of its arguments, so that nothing about the decay or the orbit is built into the stepper and the same code does for every system in the course.

::::step[One Euler step]
Write `euler_step(f, t, x, dt)`. It advances $\dot x = f(t, x)$ by one step of size `dt` and returns the new $x$. For now $x$ is a plain number. In step 4 it becomes a list.

```code-step
id: euler-step
starter: |
  def euler_step(f, t, x, dt):
      """Advance dx/dt = f(t, x) by one forward-Euler step of size dt.

      f is a function of (t, x) that returns the rate of change.
      Return the new x (a number). The caller keeps track of t.
      """
      return x  # replace this line


  # Try it: one step of dx/dt = -x from x = 1 with dt = 0.1.
  print(euler_step(lambda t, x: -x, 0.0, 1.0, 0.1))
solution: |
  def euler_step(f, t, x, dt):
      """Advance dx/dt = f(t, x) by one forward-Euler step of size dt."""
      return x + dt * f(t, x)


  print(euler_step(lambda t, x: -x, 0.0, 1.0, 0.1))
checks:
  - name: One step of $\dot x = -x$ from $x = 1$ with $\Delta t = 0.1$ gives 0.9
    code: |
      _r = euler_step(lambda t, x: -x, 0.0, 1.0, 0.1)
      assert _r is not None, "euler_step returned None: is the return statement missing?"
      assert abs(_r - 0.9) < 1e-12, "got %r, expected 0.9 = 1 + 0.1 * (-1)" % (_r,)
  - name: The rate is taken at the start of the step, at time `t`
    code: |
      _r = euler_step(lambda t, x: t, 2.0, 0.0, 0.5)
      assert abs(_r - 1.0) < 1e-12, "with f(t, x) = t from t = 2, x = 0 and dt = 0.5 the step should give 0.5 * 2 = 1.0, got %r" % (_r,)
  - name: "`f` is called once per step"
    code: |
      _calls = []
      def _f(t, x):
          _calls.append(t)
          return -x
      euler_step(_f, 0.0, 1.0, 0.1)
      assert len(_calls) == 1, "euler_step called f %d times; one Euler step needs the rate once" % len(_calls)
hints:
  - The rate at the start of the step is `f(t, x)`. Euler assumes it holds for the whole step.
  - "`x + dt * f(t, x)`"
```
::::

One step isn't a simulation yet. The loop that repeats it is the same whichever method does the stepping, so we'll write it once and hand it the method as an argument, just as we handed `f` to the stepper.

There's one trap in it. The obvious loop adds `dt` to `t` until `t` passes `t_end`. The trouble is that $0.1$ has no exact binary representation, so the computer stores something very slightly different, and ten additions of it don't quite make $1$. A loop that stops by comparing `t` with `t_end` can then take one step more or fewer than you meant, depending on which way the rounding fell. So we count the steps once, at the start, as `round(t_end / dt)`. For the same reason the time of step $i$ is best computed as `i * dt`.

::::step[The integration loop]
Write `integrate(step, f, x0, t_end, dt)`. It starts at $t = 0$ with `x0`, calls `step(f, t, x, dt)` over and over, and returns two lists: every time and every state, the starting ones included. Then run the script below it, which plots a coarse Euler solution of the decay against the exact curve.

```code-step
id: integrate
starter: |
  import math

  def integrate(step, f, x0, t_end, dt):
      """Integrate dx/dt = f(t, x) from t = 0, where x = x0, to t = t_end.

      step is a one-step method such as euler_step, called as
      step(f, t, x, dt). Take round(t_end / dt) steps. Return two
      lists (ts, xs) holding every time and every state, starting
      with 0.0 and x0.
      """
      ts = [0.0]
      xs = [x0]
      # your loop here
      return ts, xs


  # The decay dx/dt = -x with a coarse step, against the exact curve.
  ts, xs = integrate(euler_step, lambda t, x: -x, 1.0, 4.0, 0.5)
  plot(ts, xs, label="Euler, dt = 0.5")
  fine = [i * 0.05 for i in range(81)]
  plot(fine, [math.exp(-t) for t in fine], label="exact")
  print("x(4) =", xs[-1], "  exact:", math.exp(-4))
solution: |
  import math

  def integrate(step, f, x0, t_end, dt):
      """Integrate dx/dt = f(t, x) from t = 0, where x = x0, to t = t_end."""
      n = round(t_end / dt)
      ts = [0.0]
      xs = [x0]
      x = x0
      for i in range(n):
          x = step(f, i * dt, x, dt)
          ts.append((i + 1) * dt)
          xs.append(x)
      return ts, xs


  ts, xs = integrate(euler_step, lambda t, x: -x, 1.0, 4.0, 0.5)
  plot(ts, xs, label="Euler, dt = 0.5")
  fine = [i * 0.05 for i in range(81)]
  plot(fine, [math.exp(-t) for t in fine], label="exact")
  print("x(4) =", xs[-1], "  exact:", math.exp(-4))
checks:
  - name: The lists start at $t = 0$ with `x0`
    code: |
      _ts, _xs = integrate(euler_step, lambda t, x: -x, 2.0, 1.0, 0.25)
      assert _ts[0] == 0 and _xs[0] == 2.0, "the lists should start with t = 0 and x0 = 2.0, got t = %r, x = %r" % (_ts[0], _xs[0])
  - name: From 0 to 1 with $\Delta t = 0.1$ there are 11 entries, the last at $t = 1$
    code: |
      _ts, _xs = integrate(euler_step, lambda t, x: -x, 1.0, 1.0, 0.1)
      assert len(_ts) == 11 and len(_xs) == 11, "got %d times and %d states; 10 steps plus the starting point make 11" % (len(_ts), len(_xs))
      assert abs(_ts[-1] - 1.0) < 1e-9, "the last time is %r, not 1.0" % (_ts[-1],)
  - name: Euler on $\dot x = -x$ with $\Delta t = 0.5$ reaches 0.25 at $t = 1$
    code: |
      _ts, _xs = integrate(euler_step, lambda t, x: -x, 1.0, 1.0, 0.5)
      assert abs(_xs[-1] - 0.25) < 1e-12, "got %r; two steps that each multiply by 0.5 give 0.25" % (_xs[-1],)
  - name: It uses the method it is given, with the time of each step
    code: |
      _seen = []
      def _fake(f, t, x, dt):
          _seen.append(t)
          return x + 1
      _ts, _xs = integrate(_fake, None, 0, 0.3, 0.1)
      assert _xs == [0, 1, 2, 3], "with a method that adds 1 per step the states should be [0, 1, 2, 3], got %r" % (_xs,)
      assert len(_seen) == 3 and all(abs(a - b) < 1e-12 for a, b in zip(_seen, [0.0, 0.1, 0.2])), "the method was called at times %r, expected 0, 0.1, 0.2" % (_seen,)
hints:
  - "Inside the loop: `x = step(f, i * dt, x, dt)`, then append the new time and the new state."
  - The new time after step `i` (counting from 0) is `(i + 1) * dt`.
```
::::

:::think
The plot from step 2 shows Euler with $\Delta t = 0.5$ sitting below the exact curve at every point after the first. Before you run step 3, predict the error at $t = 1$ for $\Delta t = 0.2$, $0.1$ and $0.05$, at least roughly. What should each halving of the step do to it?

---

Euler is first order. That means its error at a fixed time is proportional to $\Delta t$, so each halving of the step should halve the error. The lesson's table had these three:

| $\Delta t$ | Error at $t = 1$ |
|:--:|:--:|
| $0.2$ | $4.0\times10^{-2}$ |
| $0.1$ | $1.9\times10^{-2}$ |
| $0.05$ | $9.4\times10^{-3}$ |

The ratios aren't exactly 2 (worked out from the unrounded errors, they're 2.09 and 2.04). The error also has smaller terms in $\Delta t^2$ and beyond, and those fade as the step shrinks.
:::

::::step[Measure Euler's error]
Write `final_error(step, dt)`. It integrates the decay $\dot x = -x$ from $x = 1$ to $t = 1$ with whatever method and step it's given, and returns the size of the error against the exact answer, $e^{-1}$. The script prints the error for three steps, and the factor by which each halving has reduced it.

```code-step
id: euler-error
starter: |
  import math

  def final_error(step, dt):
      """Integrate dx/dt = -x from x = 1 at t = 0 to t = 1 with the given
      one-step method and step size. Return the size of the error at t = 1
      against the exact answer exp(-1)."""
      return 0.0


  previous = None
  for dt in [0.2, 0.1, 0.05]:
      e = final_error(euler_step, dt)
      note = ""
      if previous is not None and e > 0:
          note = "   (%.2f times smaller)" % (previous / e)
      print("dt = %-5s error = %.2e%s" % (dt, e, note))
      previous = e
solution: |
  import math

  def final_error(step, dt):
      """Error at t = 1 of dx/dt = -x, x(0) = 1, against exp(-1)."""
      ts, xs = integrate(step, lambda t, x: -x, 1.0, 1.0, dt)
      return abs(xs[-1] - math.exp(-1))


  previous = None
  for dt in [0.2, 0.1, 0.05]:
      e = final_error(euler_step, dt)
      note = ""
      if previous is not None and e > 0:
          note = "   (%.2f times smaller)" % (previous / e)
      print("dt = %-5s error = %.2e%s" % (dt, e, note))
      previous = e
checks:
  - name: With $\Delta t = 0.1$ the error is 0.0192
    code: |
      _e = final_error(euler_step, 0.1)
      assert abs(_e - 0.019201) < 1e-6, "got %r; Euler with dt = 0.1 gives 0.9**10 = 0.348678 against exp(-1) = 0.367879" % (_e,)
  - name: The error is a size, so it is positive
    code: |
      _e = final_error(euler_step, 0.2)
      assert _e > 0, "got %r: Euler ends below the exact value, so return abs(...) of the difference" % (_e,)
  - name: Halving $\Delta t$ roughly halves the error
    code: |
      _q = final_error(euler_step, 0.1) / final_error(euler_step, 0.05)
      assert 1.9 < _q < 2.15, "halving the step from 0.1 to 0.05 reduced the error by a factor of %.3f, not about 2" % _q
  - name: It works with any method passed in, not only Euler
    code: |
      import math as _m
      _e = final_error(lambda f, t, x, dt: x * _m.exp(-dt), 0.1)
      assert _e < 1e-12, "with a method that is exact for this equation the error should be zero, got %r; does final_error use its step argument?" % (_e,)
hints:
  - "`integrate(step, lambda t, x: -x, 1.0, 1.0, dt)` returns the times and states; the answer is the last state."
  - "`abs(xs[-1] - math.exp(-1))`"
```
::::

## State vectors and RK4

So far the state has been a single number. A rocket's state is a list of them: position, velocity, mass, attitude. That list is the [[state-vector|state vector]] $\mathbf{x}$, and Euler's rule for it is the same rule, $\mathbf{x}_{n+1} = \mathbf{x}_n + \Delta t\,\mathbf{f}(t_n, \mathbf{x}_n)$, applied to every element at once.

Here Python makes a little trouble. Its `+` and `*` don't act element by element on lists: `[1, 2] + [3]` is `[1, 2, 3]`, the two lists joined end to end. So we'll write the one operation every integrator needs, $\mathbf{x} + a\,\mathbf{k}$, as a small function of our own. It's called `axpy`, after the routine in the linear-algebra libraries that does the same thing.

The mistake nearly everybody makes at this point is to change the list in place, `x[i] += a * k[i]`, and return it. It looks harmless. But each step is now handing back the very same list object it was given, and `integrate` appends that one object to its history every time. At the end the history holds one list many times over, and every entry in it equals the final state. So `axpy` has to build a new list and return that.

The script in this step gives us a prediction to test. It runs an undamped oscillator for 63 steps of $\Delta t = 0.1$, and the lesson showed that each Euler step multiplies the amplitude of an oscillation at frequency $\omega$ by

$$|1 + j\omega\Delta t| = \sqrt{1 + \omega^2\Delta t^2}$$

Here $\omega = 1$, so that's $\sqrt{1.01}$ a step, and after 63 of them the amplitude should have grown by a factor of $1.01^{31.5} \approx 1.37$. Let's see whether your code agrees.

::::step[State vectors]
Write `axpy(x, a, k)`, which returns a new list $\mathbf{x} + a\,\mathbf{k}$, and `euler_step_vec(f, t, x, dt)`, the Euler step for a list. The script runs the undamped oscillator $\ddot x = -x$ for one period with $\Delta t = 0.1$ and prints how much the amplitude has grown.

```code-step
id: state-vectors
starter: |
  import math

  def axpy(x, a, k):
      """Return a new list x + a*k, element by element.

      x and k are lists of the same length and a is a number.
      Leave x unchanged.
      """
      return x


  def euler_step_vec(f, t, x, dt):
      """One forward-Euler step for a state vector: x is a list, and f(t, x)
      returns the list of rates."""
      return x


  # An undamped oscillator, x'' = -x, as the state [position, velocity].
  def oscillator(t, s):
      return [s[1], -s[0]]

  ts, ss = integrate(euler_step_vec, oscillator, [1.0, 0.0], 6.3, 0.1)
  amplitude = math.sqrt(ss[-1][0] ** 2 + ss[-1][1] ** 2)
  print("amplitude after one period: %.3f" % amplitude)
  plot(ts, [s[0] for s in ss], label="Euler, position")
  plot(ts, [math.cos(t) for t in ts], label="exact")
solution: |
  import math

  def axpy(x, a, k):
      """Return a new list x + a*k, element by element."""
      return [xi + a * ki for xi, ki in zip(x, k)]


  def euler_step_vec(f, t, x, dt):
      """One forward-Euler step for a state vector."""
      return axpy(x, dt, f(t, x))


  def oscillator(t, s):
      return [s[1], -s[0]]

  ts, ss = integrate(euler_step_vec, oscillator, [1.0, 0.0], 6.3, 0.1)
  amplitude = math.sqrt(ss[-1][0] ** 2 + ss[-1][1] ** 2)
  print("amplitude after one period: %.3f" % amplitude)
  plot(ts, [s[0] for s in ss], label="Euler, position")
  plot(ts, [math.cos(t) for t in ts], label="exact")
checks:
  - name: "`axpy([1, 2], 0.5, [2, -4])` is `[2, 0]`"
    code: |
      _r = axpy([1.0, 2.0], 0.5, [2.0, -4.0])
      assert isinstance(_r, list), "axpy should return a list, got %s" % type(_r).__name__
      assert len(_r) == 2 and abs(_r[0] - 2.0) < 1e-12 and abs(_r[1]) < 1e-12, "got %r, expected [2.0, 0.0]" % (_r,)
  - name: "`axpy` returns a new list and leaves `x` as it was"
    code: |
      _x = [1.0, 2.0]
      _r = axpy(_x, 1.0, [1.0, 1.0])
      assert _x == [1.0, 2.0], "axpy changed its argument x to %r; build and return a new list instead" % (_x,)
      assert _r is not _x, "axpy returned the list it was given; return a new one"
  - name: One Euler step of the oscillator from $[1, 0]$ with $\Delta t = 0.1$ gives $[1, -0.1]$
    code: |
      _r = euler_step_vec(lambda t, s: [s[1], -s[0]], 0.0, [1.0, 0.0], 0.1)
      assert len(_r) == 2 and abs(_r[0] - 1.0) < 1e-12 and abs(_r[1] + 0.1) < 1e-12, "got %r, expected [1.0, -0.1]" % (_r,)
  - name: The history from `integrate` keeps every state
    code: |
      _ts, _ss = integrate(euler_step_vec, lambda t, s: [s[1], -s[0]], [1.0, 0.0], 0.2, 0.1)
      assert _ss[0] == [1.0, 0.0], "the first state in the history is now %r: a step changed the list it was given, so the history holds one list many times" % (_ss[0],)
      assert abs(_ss[1][1] + 0.1) < 1e-12, "the second state is %r, expected [1.0, -0.1]" % (_ss[1],)
  - name: After one period Euler's amplitude has grown by about 37%
    code: |
      import math as _m
      _ts, _ss = integrate(euler_step_vec, lambda t, s: [s[1], -s[0]], [1.0, 0.0], 6.3, 0.1)
      _a = _m.sqrt(_ss[-1][0] ** 2 + _ss[-1][1] ** 2)
      assert 1.36 < _a < 1.38, "the amplitude after 63 steps of 0.1 is %.4f; the lesson predicts 1.01**31.5 = 1.368" % _a
hints:
  - "A list comprehension over `zip(x, k)` builds the new list: `[xi + a * ki for xi, ki in zip(x, k)]`."
  - "`euler_step_vec` is `euler_step` with `axpy` in place of `+` and `*`: `axpy(x, dt, f(t, x))`."
```
::::

Now RK4, the classical fourth-order [[runge-kutta|Runge–Kutta]] method. Where Euler looks at the slope once, RK4 samples it four times in a step: at the start, twice at the midpoint, and at the end. Each sample is taken at a state reached by following the sample before it:

$$
\begin{aligned}
k_1 &= f(t,\; x) \\
k_2 &= f\big(t + \tfrac12\Delta t,\; x + \tfrac12\Delta t\,k_1\big) \\
k_3 &= f\big(t + \tfrac12\Delta t,\; x + \tfrac12\Delta t\,k_2\big) \\
k_4 &= f\big(t + \Delta t,\; x + \Delta t\,k_3\big)
\end{aligned}
$$

Then the real step is taken along a weighted average of the four, with weights $1, 2, 2, 1$:

$$x_{n+1} = x_n + \frac{\Delta t}{6}\,\big(k_1 + 2k_2 + 2k_3 + k_4\big)$$

The lesson wrote this as six lines of pseudo-code, and with `axpy` the Python is hardly longer. Watch which time each slope is sampled at. Get one of them wrong and you still have a method that converges, only more slowly, so nothing looks broken. On the decay you'd never see it at all, since $f = -x$ doesn't look at $t$. One of the checks below uses a rate that depends only on the time, and that one catches it.

::::step[RK4]
Write `rk4_step(f, t, x, dt)` for a state vector. The script repeats the lesson's worked example, a single step of $\Delta t = 0.5$ on the decay. There Euler gives 0.5 and RK4 gives 0.60677, and the exact answer is 0.60653.

```code-step
id: rk4-step
starter: |
  import math

  def rk4_step(f, t, x, dt):
      """One step of the classical fourth-order Runge-Kutta method for a
      state vector x (a list). Use axpy to form the states at which k2, k3
      and k4 are sampled, and return a new list."""
      return x


  # One coarse step on the decay, as in the worked example of the lesson.
  decay = lambda t, x: [-x[0]]
  print("Euler:", euler_step_vec(decay, 0.0, [1.0], 0.5)[0])
  print("RK4:  ", rk4_step(decay, 0.0, [1.0], 0.5)[0])
  print("exact:", math.exp(-0.5))
solution: |
  import math

  def rk4_step(f, t, x, dt):
      """One classical RK4 step for a state vector."""
      k1 = f(t, x)
      k2 = f(t + dt / 2, axpy(x, dt / 2, k1))
      k3 = f(t + dt / 2, axpy(x, dt / 2, k2))
      k4 = f(t + dt, axpy(x, dt, k3))
      return [xi + dt / 6 * (a + 2 * b + 2 * c + d)
              for xi, a, b, c, d in zip(x, k1, k2, k3, k4)]


  decay = lambda t, x: [-x[0]]
  print("Euler:", euler_step_vec(decay, 0.0, [1.0], 0.5)[0])
  print("RK4:  ", rk4_step(decay, 0.0, [1.0], 0.5)[0])
  print("exact:", math.exp(-0.5))
checks:
  - name: One step of $\dot x = -x$ from 1 with $\Delta t = 0.5$ gives 0.606771
    code: |
      _r = rk4_step(lambda t, x: [-x[0]], 0.0, [1.0], 0.5)
      assert isinstance(_r, list) and len(_r) == 1, "rk4_step should return a list of the same length as x, got %r" % (_r,)
      assert abs(_r[0] - 0.6067708333) < 1e-9, "got %r, expected 0.6067708 (the worked example: k1 = -1, k2 = -0.75, k3 = -0.8125, k4 = -0.59375)" % (_r[0],)
  - name: It is exact when the rate is a cubic in time, as Simpson's rule is
    code: |
      _r = rk4_step(lambda t, x: [4 * t ** 3], 1.0, [0.0], 1.0)
      assert abs(_r[0] - 15.0) < 1e-12, "integrating 4 t**3 from t = 1 to 2 should give exactly 15, got %r; check the times: k2 and k3 at t + dt/2, k4 at t + dt" % (_r[0],)
  - name: It calls `f` four times per step
    code: |
      _calls = []
      def _f(t, x):
          _calls.append(t)
          return [-x[0]]
      rk4_step(_f, 0.0, [1.0], 0.1)
      assert len(_calls) == 4, "rk4_step called f %d times; RK4 samples the slope four times" % len(_calls)
  - name: It leaves the state it is given unchanged
    code: |
      _x = [1.0, 0.0]
      rk4_step(lambda t, s: [s[1], -s[0]], 0.0, _x, 0.1)
      assert _x == [1.0, 0.0], "rk4_step changed its argument to %r" % (_x,)
  - name: Integrated to $t = 1$ with $\Delta t = 0.1$, the decay is off by only $3.3\times10^{-7}$
    code: |
      import math as _m
      _ts, _xs = integrate(rk4_step, lambda t, x: [-x[0]], [1.0], 1.0, 0.1)
      _e = abs(_xs[-1][0] - _m.exp(-1))
      assert 3.0e-7 < _e < 3.6e-7, "the error at t = 1 is %.3e, expected 3.3e-7 as in the lesson's table" % _e
hints:
  - "Each slope uses the one before it: `k2 = f(t + dt / 2, axpy(x, dt / 2, k1))`, and `k3` the same with `k2`."
  - "`k4 = f(t + dt, axpy(x, dt, k3))`. The step is `x + dt/6 * (k1 + 2*k2 + 2*k3 + k4)`, element by element."
```
::::

## An orbit

Now the satellite. Its state in the plane of the orbit is $[x, y, v_x, v_y]$, where it is and how fast it's moving, with the Earth's center at the origin. The position changes at the velocity, which is already sitting in the state, and the velocity changes at the acceleration, which is gravity pulling the satellite toward the Earth's center:

$$\ddot{\mathbf{r}} = -\frac{\mu\,\mathbf{r}}{r^3}$$

Here $\mathbf{r} = (x, y)$, $r$ is its length, and $\mu$ is the Earth's [[gravitational-parameter|gravitational parameter]]. It's the inverse-square law: one power of the $r^3$ turns $\mathbf{r}$ into a unit vector, and $\mu/r^2$ is left as the size.

How will we know how well an integrator has done? We need something the true motion holds fixed, and an orbit has one: its specific energy, the energy per kilogram of satellite,

$$\varepsilon = \frac{v^2}{2} - \frac{\mu}{r}$$

which a real orbit keeps exactly constant. Whatever change we find in it from one orbit to the next was put there by the integrator. We'll start the satellite in a circular orbit 400 km up, like the space station's.

:::think
Before you run step 6, predict the sign of the energy change after each orbit, for Euler with $\Delta t = 10\,\text{s}$ and for RK4 with $\Delta t = 60\,\text{s}$. Will RK4's change grow from orbit to orbit, or stay put?

---

Euler gains energy on every step. An orbit is an undamped oscillation, and one Euler step multiplies each oscillating mode by a factor of magnitude $\sqrt{1 + \omega^2\Delta t^2} > 1$, as the lesson showed. So the satellite climbs, by more than 900 km in the first orbit.

RK4's factor has magnitude slightly *below* 1, so it loses energy. It loses the same small amount on every orbit, so the loss grows in proportion to the number of orbits. With a 60 s step the orbit's size (its semi-major axis, $a = -\mu/2\varepsilon$) shrinks by about 1.7 m per orbit.
:::

::::step[A satellite around the Earth]
Write `gravity(t, s)`, the rate function for the state $[x, y, v_x, v_y]$, and `energy(s)`, the specific orbital energy. The script runs three orbits with Euler at 10 s and with RK4 at 10 s and at 60 s. For each it prints the change in energy and in radius at the end of every orbit, and it plots the altitude.

```code-step
id: satellite
starter: |
  import math

  MU = 3.986e14        # Earth's gravitational parameter, m^3/s^2
  R_EARTH = 6378e3     # equatorial radius, m

  def gravity(t, s):
      """Rates for a satellite moving in a plane around the Earth.

      s = [x, y, vx, vy] in meters and meters per second, with the Earth's
      center at the origin. Return [vx, vy, ax, ay], where the acceleration
      is -MU * (x, y) / r**3.
      """
      return [0.0, 0.0, 0.0, 0.0]


  def energy(s):
      """Specific orbital energy v**2/2 - MU/r of the state s, in J/kg."""
      return 0.0


  # A circular orbit 400 km up.
  r0 = R_EARTH + 400e3
  s0 = [r0, 0.0, 0.0, math.sqrt(MU / r0)]
  period = 2 * math.pi * math.sqrt(r0 ** 3 / MU)

  runs = [("Euler", euler_step_vec, 10.0),
          ("RK4", rk4_step, 10.0),
          ("RK4", rk4_step, 60.0)]
  for name, method, dt in runs:
      ts, ss = integrate(method, gravity, s0, 3 * period, dt)
      print("%s, dt = %g s" % (name, dt))
      for k in (1, 2, 3):
          s = ss[round(k * period / dt)]
          r = math.sqrt(s[0] ** 2 + s[1] ** 2)
          print("  orbit %d: energy change %+.3e J/kg, radius change %+.3e m"
                % (k, energy(s) - energy(s0), r - r0))
      minutes = [t / 60 for t in ts]
      altitude = [(math.sqrt(s[0] ** 2 + s[1] ** 2) - R_EARTH) / 1e3 for s in ss]
      plot(minutes, altitude, label="%s, %g s" % (name, dt))

  plot_axes(xlabel="time (min)", ylabel="altitude (km)")
solution: |
  import math

  MU = 3.986e14
  R_EARTH = 6378e3

  def gravity(t, s):
      """Rates [vx, vy, ax, ay] for a satellite in the plane."""
      x, y, vx, vy = s
      r = math.sqrt(x * x + y * y)
      k = -MU / r ** 3
      return [vx, vy, k * x, k * y]


  def energy(s):
      """Specific orbital energy v**2/2 - MU/r."""
      x, y, vx, vy = s
      return 0.5 * (vx * vx + vy * vy) - MU / math.sqrt(x * x + y * y)


  r0 = R_EARTH + 400e3
  s0 = [r0, 0.0, 0.0, math.sqrt(MU / r0)]
  period = 2 * math.pi * math.sqrt(r0 ** 3 / MU)

  runs = [("Euler", euler_step_vec, 10.0),
          ("RK4", rk4_step, 10.0),
          ("RK4", rk4_step, 60.0)]
  for name, method, dt in runs:
      ts, ss = integrate(method, gravity, s0, 3 * period, dt)
      print("%s, dt = %g s" % (name, dt))
      for k in (1, 2, 3):
          s = ss[round(k * period / dt)]
          r = math.sqrt(s[0] ** 2 + s[1] ** 2)
          print("  orbit %d: energy change %+.3e J/kg, radius change %+.3e m"
                % (k, energy(s) - energy(s0), r - r0))
      minutes = [t / 60 for t in ts]
      altitude = [(math.sqrt(s[0] ** 2 + s[1] ** 2) - R_EARTH) / 1e3 for s in ss]
      plot(minutes, altitude, label="%s, %g s" % (name, dt))

  plot_axes(xlabel="time (min)", ylabel="altitude (km)")
checks:
  - name: "`gravity` at $[r, 0, 0, v]$ is $[0, v, -\\mu/r^2, 0]$"
    code: |
      _r = gravity(0.0, [7e6, 0.0, 0.0, 7500.0])
      assert len(_r) == 4, "gravity should return four rates, got %r" % (_r,)
      _g = -3.986e14 / 7e6 ** 2
      assert abs(_r[0]) < 1e-9 and abs(_r[1] - 7500.0) < 1e-9, "the first two rates are the velocity [0, 7500], got %r" % (_r[:2],)
      assert abs(_r[2] - _g) < 1e-9 * abs(_g) and abs(_r[3]) < 1e-12, "the acceleration at x = 7000 km should be [%.4f, 0], got %r" % (_g, _r[2:])
  - name: The acceleration points at the Earth's center from anywhere
    code: |
      _r = gravity(0.0, [3e6, 4e6, 0.0, 0.0])
      _g = 3.986e14 / 5e6 ** 2
      assert abs(_r[2] + 0.6 * _g) < 1e-9 * _g and abs(_r[3] + 0.8 * _g) < 1e-9 * _g, "at (3000, 4000) km the acceleration should be %.4f m/s^2 toward the center, i.e. [%.4f, %.4f]; got %r" % (_g, -0.6 * _g, -0.8 * _g, _r[2:])
  - name: The energy of a circular orbit is $-\mu/2r$
    code: |
      import math as _m
      _e = energy([7e6, 0.0, 0.0, _m.sqrt(3.986e14 / 7e6)])
      _want = -3.986e14 / (2 * 7e6)
      assert abs(_e - _want) < 1e-9 * abs(_want), "got %r J/kg, expected %r" % (_e, _want)
  - name: Euler with $\Delta t = 10$ s ends the first orbit about 926 km too high
    code: |
      import math as _m
      _r0 = 6778e3
      _P = 2 * _m.pi * _m.sqrt(_r0 ** 3 / 3.986e14)
      _ts, _ss = integrate(euler_step_vec, gravity, [_r0, 0.0, 0.0, _m.sqrt(3.986e14 / _r0)], _P, 10.0)
      _dr = _m.sqrt(_ss[-1][0] ** 2 + _ss[-1][1] ** 2) - _r0
      assert 9.0e5 < _dr < 9.5e5, "after one orbit the radius changed by %.4g m; expected about +926 km" % _dr
  - name: RK4 with $\Delta t = 60$ s loses about 1.7 m of orbit size per orbit
    code: |
      import math as _m
      _r0 = 6778e3
      _P = 2 * _m.pi * _m.sqrt(_r0 ** 3 / 3.986e14)
      _ts, _ss = integrate(rk4_step, gravity, [_r0, 0.0, 0.0, _m.sqrt(3.986e14 / _r0)], _P, 60.0)
      _a = -3.986e14 / (2 * energy(_ss[-1]))
      assert -1.8 < _a - _r0 < -1.6, "the semi-major axis -MU/(2*energy) changed by %.3f m in one orbit; expected about -1.7 m" % (_a - _r0)
hints:
  - "Unpack the state with `x, y, vx, vy = s`, and compute `r = math.sqrt(x*x + y*y)` once."
  - "The acceleration is `[-MU * x / r**3, -MU * y / r**3]`; the energy is `0.5 * (vx*vx + vy*vy) - MU / r`."
```
::::

There are the lesson's numbers, from your own code. Euler's altitude climbs on every orbit, by roughly 900 km in the first and by less in each one after (about 800 km in the second and 300 km in the third), as the growing orbit slows the satellite down. RK4 at 10 s prints a radius change of a fraction of a millimeter. At 60 s its energy falls by almost exactly the same amount on every orbit, and that steady drift is what matters over months of simulated time.

```problem
id: explain-energy-drift
type: self
level: 2
prompts:
  - |
    In step 6, Euler with a 10 s step gained energy on every orbit, while RK4 with a 60 s step lost a small, nearly constant amount per orbit. Explain in three or four sentences where each of these comes from, and what halving the step would do to each.
  - |
    A colleague's orbit simulator uses forward Euler, and the satellite climbs by hundreds of kilometers per orbit with no thrust in the model. Another colleague's uses RK4, and it loses a meter or two per orbit with no drag in the model. Explain both, and say what one test would show that neither effect is physical.
rubric:
  - An orbit is an undamped oscillation; each Euler step multiplies its amplitude by $\sqrt{1 + \omega^2\Delta t^2} > 1$, so energy is added on every step
  - RK4's per-step factor is slightly below 1, so it loses a little energy on every step, always with the same sign, and the loss accumulates in proportion to the number of orbits
  - Halving the step roughly halves Euler's gain (first order) and divides RK4's loss per orbit by about 32 (it scales as $\Delta t^5$)
  - A physical effect would not depend on the step, so the halving test separates it from integrator error
solution: |
  An orbit is an oscillation with no damping. One Euler step follows the tangent to the true path and lands slightly outside it. In the lesson's language, the step multiplies each oscillating mode by a factor of magnitude $\sqrt{1 + \omega^2\Delta t^2}$, which is greater than one. So every step adds energy and the satellite spirals outward.

  RK4's factor is very slightly less than one, about $1 - (\omega\Delta t)^6/144$, so it takes a tiny amount of energy away on every step. The sign never changes, so the loss piles up steadily, orbit after orbit.

  Halving the step roughly halves Euler's gain, since Euler is first order, and it divides RK4's loss per orbit by about $2^5 = 32$. A real force like thrust or drag wouldn't change when the step is halved. So the halving test shows at once that both effects belong to the integrators.
```

## Measuring the order of accuracy

The last step turns the lesson's error table into a measurement. A method's [[order-of-accuracy|order of accuracy]] is the $p$ in an error that behaves like $C\,\Delta t^p$: 1 for Euler, 4 for RK4. Suppose you're handed a stepper and don't know its $p$. Can you measure it?

The awkward part is $C$, which you don't know either. But run the same problem twice, once with $\Delta t$ and once with half of it, and look at the two errors:

$$\begin{aligned} \text{error}(\Delta t) &= C\,\Delta t^p \\ \text{error}(\Delta t/2) &= C\left(\frac{\Delta t}{2}\right)^p = \frac{C\,\Delta t^p}{2^p} \end{aligned}$$

Divide the first by the second. The $C\,\Delta t^p$ cancels and only $2^p$ is left, so

$$p = \log_2\frac{\text{error}(\Delta t)}{\text{error}(\Delta t/2)}$$

Try it on numbers we already have. Step 3 gave Euler an error of $0.0192$ at $\Delta t = 0.1$ and $0.00939$ at $0.05$. The ratio is $2.04$, and $\log_2 2.04 = 1.03$. That's first order, and the bit over 1 is those higher terms again.

This is how a new integrator, or a new simulator, gets tested in practice. You run it on a problem whose solution you know, and the measured order has to come out as the method's design order. A wrong coefficient anywhere usually shows up as a lower one.

::::step[Measure the order of accuracy]
Write `decay_error(step, dt)`, the error at $t = 1$ of the decay written as a one-element state `[x]` (so that it works with the vector methods), and `observed_order(step, dt)` from the formula above. The script prints the measured order of Euler and of RK4. Then it plots both errors against $\Delta t$ on logarithmic axes, where a method of order $p$ shows up as a straight line of slope $p$.

```code-step
id: observed-order
starter: |
  import math

  def decay_error(step, dt):
      """Integrate dx/dt = -x as the one-element state [x], from [1.0] at
      t = 0 to t = 1, with the given method and step. Return the size of the
      error against exp(-1)."""
      return 0.0


  def observed_order(step, dt):
      """Measure a method's order of accuracy from two runs of the decay,
      with dt and with dt/2: log2(error(dt) / error(dt/2))."""
      return 0.0


  for name, method in [("Euler", euler_step_vec), ("RK4", rk4_step)]:
      print("%-5s measured order %.2f" % (name, observed_order(method, 0.1)))

  dts = [0.2, 0.1, 0.05, 0.025, 0.0125]
  plot(dts, [decay_error(euler_step_vec, h) for h in dts], label="Euler")
  plot(dts, [decay_error(rk4_step, h) for h in dts], label="RK4")
  plot_axes(xlabel="time step", ylabel="error at t = 1",
            logx=True, logy=True)
solution: |
  import math

  def decay_error(step, dt):
      """Error at t = 1 of the decay as a one-element state."""
      ts, xs = integrate(step, lambda t, x: [-x[0]], [1.0], 1.0, dt)
      return abs(xs[-1][0] - math.exp(-1))


  def observed_order(step, dt):
      """log2(error(dt) / error(dt/2)) on the decay."""
      ratio = decay_error(step, dt) / decay_error(step, dt / 2)
      return math.log(ratio) / math.log(2)


  for name, method in [("Euler", euler_step_vec), ("RK4", rk4_step)]:
      print("%-5s measured order %.2f" % (name, observed_order(method, 0.1)))

  dts = [0.2, 0.1, 0.05, 0.025, 0.0125]
  plot(dts, [decay_error(euler_step_vec, h) for h in dts], label="Euler")
  plot(dts, [decay_error(rk4_step, h) for h in dts], label="RK4")
  plot_axes(xlabel="time step", ylabel="error at t = 1",
            logx=True, logy=True)
checks:
  - name: "`decay_error(euler_step_vec, 0.1)` is 0.0192, as in step 3"
    code: |
      _e = decay_error(euler_step_vec, 0.1)
      assert abs(_e - 0.019201) < 1e-6, "got %r, expected 0.019201" % (_e,)
  - name: Euler's measured order is close to 1
    code: |
      _p = observed_order(euler_step_vec, 0.1)
      assert 0.95 < _p < 1.1, "measured %.3f; Euler at dt = 0.1 and 0.05 should give about 1.03" % _p
  - name: RK4's measured order is close to 4
    code: |
      _p = observed_order(rk4_step, 0.1)
      assert 3.85 < _p < 4.2, "measured %.3f; RK4 at dt = 0.1 and 0.05 should give about 4.06" % _p
  - name: It measures any method; the midpoint method comes out close to 2
    code: |
      def _midpoint(f, t, x, dt):
          return axpy(x, dt, f(t + dt / 2, axpy(x, dt / 2, f(t, x))))
      _p = observed_order(_midpoint, 0.1)
      assert 1.9 < _p < 2.2, "the second-order midpoint method measured %.3f; is observed_order using its step argument?" % _p
hints:
  - "`decay_error` is `final_error` from step 3 with the state as a list: the rate is `lambda t, x: [-x[0]]` and the result is `xs[-1][0]`."
  - "`math.log(a / b) / math.log(2)` is $\\log_2(a/b)$."
```
::::

:::recap
- A one-step method is a function `step(f, t, x, dt)`. The integration loop doesn't care which one it's given, so you can swap Euler for RK4 by changing one argument.
- Count the steps once with `round(t_end / dt)` and compute each time as `i * dt`. Adding `dt` repeatedly accumulates rounding error.
- Return a new state list from every step. Changing a list in place makes the history hold one list many times.
- Euler's measured order on the decay is 1 and RK4's is 4. Measuring the order on a problem with a known answer is the standard test of an integrator.
- On a 400 km orbit with a 10 s step, Euler gains 926 km in one orbit and RK4 loses a fraction of a millimeter. At 60 s RK4 loses about 1.7 m per orbit, steadily.
:::

```problem
id: order-from-two-runs
level: 1
params:
  p: {choice: [1, 2, 4]}
  e1: {choice: [0.02, 0.005, 0.0004]}
  j: {choice: [0.93, 0.97, 1.03, 1.07]}
derived:
  e2: e1 / 2 ^ p * j
  pm: log2(e1 / e2)
prompts:
  - |
    A new integrator is tested on $\dot x = -x$ up to $t = 1$. With $\Delta t = 0.1$ its error is ${{e1}}$, and with $\Delta t = 0.05$ it's ${{e2}}$. What order of accuracy do these two runs measure? Give the measured value to two decimal places, not the nearest whole number.
  - |
    Two runs of a simulation, on a problem with a known answer, give errors of ${{e1}}$ at $\Delta t = 0.2$ and ${{e2}}$ at $\Delta t = 0.1$. What order of accuracy do the two runs measure? Give the measured value to two decimal places, not the nearest whole number.
answer: pm
tolerance: 0.03
hints:
  - If the error is $C\,\Delta t^p$, the ratio of the two errors is $2^p$.
solution: |
  The second run has half the step of the first, and halving the step divides an error $C\,\Delta t^p$ by $2^p$. So the ratio of the two errors is $2^p$:

  $$p = \log_2\frac{ {{e1}} }{ {{e2}} } = {{pm:.2f}}$$

  So the method is of order {{p}}. The measured value isn't exactly {{p}} because the error also has higher-order terms, and at these step sizes they haven't yet died away.
```

```problem
id: rk4-drift-smaller-step
level: 2
params:
  dt: {choice: [10, 20, 30, 40]}
derived:
  ratio: (60 / dt) ^ 5
  loss: 1.7 / ratio
  lossmm: 1000 * loss
prompt: |
  In step 6, RK4 with a 60 s step lost about $1.7\,\text{m}$ of orbit size per orbit. The lesson showed that RK4's amplitude error per step goes as $(\omega\Delta t)^6$. An orbit takes a number of steps proportional to $1/\Delta t$, so the loss per orbit goes as $\Delta t^5$. How much does the orbit shrink per orbit with a ${{dt}}\,\text{s}$ step? Give the answer in millimeters.
answer: lossmm
unit: mm
hints:
  - The step is $60/{{dt}}$ times smaller, so the loss is $(60/{{dt}})^5$ times smaller.
solution: |
  The loss per orbit scales as $\Delta t^5$. So cutting the step from $60\,\text{s}$ to ${{dt}}\,\text{s}$ divides the loss by

  $$\left(\frac{60}{ {{dt}} }\right)^5 = {{ratio}}$$

  and $1.7\,\text{m}$ is $1{,}700\,\text{mm}$, so that gives $1{,}700/{{ratio}} = {{lossmm:3}}\,\text{mm}$ per orbit. With a 10 s step it comes to about $0.2\,\text{mm}$, which is what step 6 printed.

  Halve the step on this simulation and the drift falls by a factor of 32 each time, which is how you'd recognize it as the integrator's doing and not physics.
```
