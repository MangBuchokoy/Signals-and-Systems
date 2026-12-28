# Worked Examples — All Chapters

*End-of-chapter assessment questions converted to worked examples (solutions collapsed in HTML)*

*ECEP353 — Signal, Spectra, and Signal Processing*
*Tarlac State University, College of Engineering*
*1st Semester, Academic Year 2025–2026*

---

## Chapter 1: Foundations of Signals, Systems, and Convolution

20 worked examples.

---

### Q1.1

Determine if the discrete-time sequence $x[n] = 3\cos(5\pi n/6) + 2\sin(3\pi n/8)$ is periodic. If it is periodic, calculate the fundamental period $N$.

**Solution:**

To determine periodicity, examine the angular frequencies of the individual components: $\Omega_1 = 5\pi/6$ and $\Omega_2 = 3\pi/8$.
Check the ratios: $\frac{\Omega_1}{2\pi} = \frac{5\pi/6}{2\pi} = \frac{5}{12}$. Since 5 and 12 are relatively prime, the fundamental period of the first component is $N_1 = 12$.
For the second component: $\frac{\Omega_2}{2\pi} = \frac{3\pi/8}{2\pi} = \frac{3}{16}$. Since 3 and 16 are relatively prime, $N_2 = 16$.
Since both components possess integer periods, the sequence is periodic. The fundamental period of the composite signal is the least common multiple (LCM) of $N_1$ and $N_2$.
LCM(12, 16) = 48.
The fundamental period is $N = 48$ samples.

---

### Q1.2

Determine whether the continuous-time signal $x(t) = 4e^{-2t}u(t)$ is an energy signal or a power signal. Calculate its total energy and average power.

**Solution:**

Evaluate the total energy $E$:
$E = \int_{-\infty}^{\infty} |x(t)|^2 dt = \int_{0}^{\infty} |4e^{-2t}|^2 dt = \int_{0}^{\infty} 16e^{-4t} dt$
$E = 16 \left[ \frac{e^{-4t}}{-4} \right]_{0}^{\infty} = 16 \left( 0 - \left( \frac{1}{-4} \right) \right) = \frac{16}{4} = 4$ Joules.
Because the total energy $0 < E < \infty$ is finite, $x(t)$ is classified definitively as an energy signal. By definition of energy signals, the average normalized power $P$ is strictly $0$.

---

### Q1.3

A continuous-time signal is defined mathematically as $x(t) = 1 + t^2 \sin(3t) + t^3 \cos(5t)$. Extract and write the closed-form mathematical expressions for the even and odd components, $x_e(t)$ and $x_o(t)$, of this signal.

**Solution:**

The even component is defined as $x_e(t) = \frac{1}{2}[x(t) + x(-t)]$.
The odd component is defined as $x_o(t) = \frac{1}{2}[x(t) - x(-t)]$.
Evaluate $x(-t) = 1 + (-t)^2 \sin(-3t) + (-t)^3 \cos(-5t)$. 
Using trigonometric symmetry, $\sin(-3t) = -\sin(3t)$ and $\cos(-5t) = \cos(5t)$.
$x(-t) = 1 - t^2 \sin(3t) - t^3 \cos(5t)$.
Substitute into the formulas:
$x_e(t) = \frac{1}{2} [ (1 + t^2\sin(3t) + t^3\cos(5t)) + (1 - t^2\sin(3t) - t^3\cos(5t)) ] = \frac{1}{2}[1] = 1$.
$x_o(t) = \frac{1}{2} [ (1 + t^2\sin(3t) + t^3\cos(5t)) - (1 - t^2\sin(3t) - t^3\cos(5t)) ] = t^2\sin(3t) + t^3\cos(5t)$.

---

### Q1.4

Given a rectangular signal $x(t) = rect(t/2)$ which exists from $t = -1$ to $t = 1$ with amplitude 1. Mathematically describe and sketch the support interval for the transformed signal $y(t) = x(3 - 2t)$.

**Solution:**

The original signal $x(t)$ has a support interval of $-1 \le t \le 1$.
To find the support of $y(t) = x(3 - 2t) = x(-2t + 3)$, substitute the argument into the bounds of the original support:
$-1 \le -2t + 3 \le 1$.
Subtract 3 from all sides:
$-4 \le -2t \le -2$.
Divide by $-2$, and because we are dividing by a negative number, the inequality signs reverse:
$2 \ge t \ge 1 \implies 1 \le t \le 2$.
The transformed signal $y(t)$ exists solely on the interval $t \in [1, 2]$.

---

### Q1.5

Prove whether the signal $x(t) = 5\sin(2\pi t) + 10\cos(4\pi t)$ is a power signal. Calculate the exact average normalized power of this signal.

**Solution:**

The signal $x(t) = 5\sin(2\pi t) + 10\cos(4\pi t)$ is composed of continuous-time periodic sinusoids. All continuous-time periodic functions are power signals (energy is infinite).
To find the average normalized power, we use the fact that orthogonal sinusoids do not generate cross-power. The total power is the sum of the individual powers of each sinusoid.
For a sinusoid $A\cos(\omega t + \theta)$ or $A\sin(\omega t + \theta)$, the average power is $P = A^2/2$.
$P_1 = \frac{5^2}{2} = \frac{25}{2} = 12.5$
$P_2 = \frac{10^2}{2} = \frac{100}{2} = 50$
Total Average Power $P = 12.5 + 50 = 62.5$ Watts.

---

### Q1.6

For the discrete-time sequence $x[n] = (0.5)^n u[n]$, analytically determine if it is an energy signal or power signal by computing its energy $E$.

**Solution:**

Evaluate the total energy of the discrete-time sequence:
$E = \sum_{n=-\infty}^{\infty} |x[n]|^2 = \sum_{n=0}^{\infty} |(0.5)^n|^2 = \sum_{n=0}^{\infty} (0.25)^n$.
This is an infinite geometric series with common ratio $r = 0.25$. The sum formula is $S = \frac{1}{1 - r}$.
$E = \frac{1}{1 - 0.25} = \frac{1}{0.75} = \frac{4}{3}$.
Because $E = 4/3$ is a finite value, $x[n]$ is an energy signal, and its average power $P$ is strictly 0.

---

### Q1.7

Describe the theoretical four-step operational sequence necessary to evaluate the convolution integral $y(t) = x(t) * h(t)$ using the auxiliary variable $\tau$.

**Solution:**

The continuous convolution integral $y(t) = \int_{-\infty}^{\infty} x(\tau)h(t - \tau) d\tau$ requires four specific operations:
Step 1 (Folding/Reversal): Take the system impulse response $h(\tau)$ and time-reverse it to produce $h(-\tau)$.
Step 2 (Shifting): Shift the folded signal by an arbitrary amount $t$, yielding $h(t - \tau)$. The shift $t$ specifies the exact observation instant for the output.
Step 3 (Multiplication): Perform point-by-point (sample-by-sample) multiplication of the input signal $x(\tau)$ and the folded/shifted impulse response $h(t - \tau)$ across the entire $\tau$-axis.
Step 4 (Integration): Integrate the resulting product over all $\tau$ from $-\infty$ to $\infty$ to evaluate the total area, which represents the output amplitude $y(t)$ at the fixed instant $t$. Repeat for all $t$.

---

### Q1.8

Let $f(t)$ be the product of an even signal $g(t)$ and an odd signal $h(t)$. Prove using fundamental symmetry definitions whether $f(t)$ is even or odd.

**Solution:**

By definition, an even signal $g(t)$ satisfies $g(-t) = g(t)$. An odd signal $h(t)$ satisfies $h(-t) = -h(t)$.
Evaluate $f(-t)$:
$f(-t) = g(-t) \cdot h(-t)$
Substituting the symmetry relations:
$f(-t) = (g(t)) \cdot (-h(t)) = -[g(t)h(t)]$
Since $g(t)h(t) = f(t)$, we have $f(-t) = -f(t)$.
Therefore, by strict definition, the product of an even signal and an odd signal yields an odd signal.

---

### Q1.9

A digital communication system discretizes a sensor's analog voltage output into 256 distinct levels using an analog-to-digital converter. How many binary bits are required for each sample word, and why is the resulting data categorized as both discrete-time and discrete-amplitude?

**Solution:**

A sensor’s initial output is an analog signal (continuous-time and continuous-amplitude). Discretization involves two processes: sampling (discretizing time) and quantization (discretizing amplitude). Because both independent and dependent variables are discretized, the resultant signal is categorized as a digital signal.
The number of bits $n$ required to encode $M$ quantization levels is determined by the relation $M = 2^n$.
$256 = 2^n \implies n = \log_2(256) = 8$.
Therefore, 8 binary bits are required for each sample word.

---

### Q1.10

Calculate the normalized average power $P$ for the unit step function $x(t) = u(t)$. Based on this result, definitively classify the unit step function as an energy or power signal.

**Solution:**

The total energy for the unit step $u(t)$ is $E = \int_{-\infty}^{\infty} |u(t)|^2 dt = \int_{0}^{\infty} 1 dt = \infty$. Because energy is infinite, we test for power.
$P = \lim_{T \to \infty} \frac{1}{2T} \int_{-T}^{T} |u(t)|^2 dt = \lim_{T \to \infty} \frac{1}{2T} \int_{0}^{T} 1^2 dt$
$P = \lim_{T \to \infty} \frac{1}{2T} [t]_{0}^{T} = \lim_{T \to \infty} \frac{T}{2T} = \frac{1}{2}$.
Since the average normalized power $P = 1/2$ is finite and non-zero, the unit step function $u(t)$ is definitively classified as a power signal.

---

### Q1.11

Determine if the discrete-time system described by the relation $y[n] = x[n] + n x[n-1]$ satisfies the property of linearity. Show explicit mathematical proof using the additivity and homogeneity criteria.

**Solution:**

To verify linearity, define two arbitrary inputs $x_1[n]$ and $x_2[n]$ yielding respective outputs:
$y_1[n] = x_1[n] + n x_1[n-1]$ and $y_2[n] = x_2[n] + n x_2[n-1]$.
Provide a linearly scaled and combined test input $x_3[n] = a x_1[n] + b x_2[n]$. The system operator processes this combined input to give $y_3[n]$:
$y_3[n] = x_3[n] + n x_3[n-1]$
$y_3[n] = (a x_1[n] + b x_2[n]) + n (a x_1[n-1] + b x_2[n-1])$
By grouping the identical scaling constants, we rewrite this as:
$y_3[n] = a(x_1[n] + n x_1[n-1]) + b(x_2[n] + n x_2[n-1])$
$y_3[n] = a y_1[n] + b y_2[n]$.
Since $y_3[n]$ strictly equals the linear combination of the respective initial outputs, the discrete-time system rigorously satisfies superposition and is therefore entirely linear.

---

### Q1.12

Validate whether the continuous-time system characterized by $y(t) = \cos(3t) x(t)$ is time-invariant or time-varying. Explain the physical consequence.

**Solution:**

Apply an arbitrary input $x_1(t) = x(t)$ yielding output $y_1(t) = \cos(3t) x(t)$.
To test for time-invariance, subject the original input to an arbitrary delay $t_0$, generating the test input $x_2(t) = x(t - t_0)$. 
The system maps this to the output $y_2(t)$:
$y_2(t) = \cos(3t) x_2(t) = \cos(3t) x(t - t_0)$.
Conversely, applying an identical absolute delay $t_0$ explicitly to the original output yields:
$y_1(t - t_0) = \cos(3(t - t_0)) x(t - t_0)$.
Since $y_2(t) \neq y_1(t - t_0)$, the system inherently violates the test criterion. The system is structurally time-varying. The physical consequence implies that an input presented to this system later in time interacts with a significantly altered internal modulation factor $\cos(3t)$, producing a highly dissimilar waveform geometry.

---

### Q1.13

Utilize the sifting property of the unit impulse function to analytically evaluate the integral: $\int_{-\infty}^{\infty} (t^3 + 5t^2) \delta(t - 2) dt$.

**Solution:**

The generalized sifting property governs that multiplying an ordinary continuous function $f(t)$ by an impulse located at $t = t_0$ and integrating globally extracts strictly the amplitude value $f(t_0)$.
In this specific case, $f(t) = t^3 + 5t^2$ and the impulse $\delta(t - 2)$ dictates $t_0 = 2$.
Therefore: $\int_{-\infty}^{\infty} (t^3 + 5t^2) \delta(t - 2) dt = f(2)$.
Evaluate $f(2) = (2)^3 + 5(2)^2 = 8 + 5(4) = 8 + 20 = 28$.
The integral evaluates strictly to $28$.

---

### Q1.14

An analog signal $x(t)$ defined as a rectangular pulse ranging from $t = 2$ to $t = 5$ is convolved with a triangular pulse $h(t)$ stretching from $t = -1$ to $t = 3$. Identify the absolute minimum and maximum time limits where the resulting convolution $y(t) = x(t) * h(t)$ evaluates to non-zero.

**Solution:**

According to the Width Property of continuous-time linear convolution, if function $x(t)$ possesses a finite range starting at $t_{x,min}$ and terminating at $t_{x,max}$, and $h(t)$ initiates at $t_{h,min}$ and terminates at $t_{h,max}$, their product width extends bounds directly via sum.
For $x(t)$, $t_{x,min} = 2$ and $t_{x,max} = 5$.
For $h(t)$, $t_{h,min} = -1$ and $t_{h,max} = 3$.
Lower non-zero boundary of $y(t)$: $t_{y,min} = t_{x,min} + t_{h,min} = 2 + (-1) = 1$.
Upper non-zero boundary of $y(t)$: $t_{y,max} = t_{x,max} + t_{h,max} = 5 + 3 = 8$.
The convoluted output strictly evaluates to non-zero entirely within the limit boundaries $1 \le t \le 8$.

---

### Q1.15

Prove the fundamental relationship establishing that the unit step response $s(t)$ of an LTI system equals the running integral of its impulse response $h(t)$.

**Solution:**

By foundational LTI characterization, the response $y(t)$ to any continuous input $x(t)$ equates identically to the continuous convolution integration:
$y(t) = x(t) * h(t) = \int_{-\infty}^{\infty} x(\tau)h(t-\tau)d\tau = \int_{-\infty}^{\infty} h(\tau)x(t-\tau)d\tau$.
The unit step response $s(t)$ equates to evaluating $y(t)$ when $x(t) = u(t)$. Substituting:
$s(t) = \int_{-\infty}^{\infty} h(\tau)u(t-\tau)d\tau$.
The definition of the shifted continuous step function dictates that $u(t-\tau)$ operates at $1$ strictly while $t-\tau > 0$ (implying $\tau < t$) and zeroes out when $t-\tau < 0$ (implying $\tau > t$). This completely truncates the infinite integration boundaries, cutting the upper limit precisely at $t$.
$s(t) = \int_{-\infty}^{t} h(\tau) (1) d\tau = \int_{-\infty}^{t} h(\tau) d\tau$.
This formally defines the relationship.

---

### Q1.16

Examine the continuous-time system mapped by the impulse response $h(t) = e^{2t}u(-t)$. Evaluate the absolute integrability criterion to definitively classify whether this LTI system is BIBO stable or unstable.

**Solution:**

BIBO stability requires absolute integrability of the unit-impulse response profile: $\int_{-\infty}^{\infty} |h(t)| dt < \infty$.
Substitute the specifically mapped response $h(t) = e^{2t}u(-t)$:
$\int_{-\infty}^{\infty} |e^{2t}u(-t)| dt$.
Since $u(-t)$ operates continuously at $1$ strictly for $t < 0$ and $0$ for $t > 0$, the limits naturally restructure:
$\int_{-\infty}^{0} e^{2t} dt$.
Evaluating the integral:
$\left[ \frac{1}{2} e^{2t} \right]_{-\infty}^{0} = \frac{1}{2} (e^0 - e^{-\infty}) = \frac{1}{2}(1 - 0) = \frac{1}{2}$.
Since $\frac{1}{2} < \infty$, the total enclosed area is bounded and finite. The continuous LTI system is definitively BIBO stable.

---

### Q1.17

A discrete-time signal sequence $x[n]$ possesses a finite duration of $M = 15$ samples. It is applied to an FIR filter characterized by an impulse response $h[n]$ consisting of exactly $N = 7$ samples. Mathematically dictate the total exact number of samples defining the output sequence $y[n]$.

**Solution:**

The discrete-time convolution width property guarantees that linearly convolving an $M$-point discrete sequence with an $N$-point discrete sequence yields a sequence explicitly constrained to $M + N - 1$ samples.
Given $M = 15$ and $N = 7$:
Length of $y[n] = 15 + 7 - 1 = 21$.
The output sequence $y[n]$ guarantees a total length of precisely $21$ discrete samples.

---

### Q1.18

LTI System 1, governed by $h_1(t) = \delta(t - 3)$, is cascaded in series with LTI System 2, governed by $h_2(t) = e^{-t}u(t)$. Find the overall equivalent impulse response of the combined system $h_{eq}(t)$ using convolution properties.

**Solution:**

For two LTI systems aligned continuously in cascading series, the entire ensemble architecture presents an integrated equivalent impulse response conforming to the continuous convolution:
$h_{eq}(t) = h_1(t) * h_2(t)$.
Substitute the properties:
$h_{eq}(t) = \delta(t - 3) * [e^{-t}u(t)]$.
Applying the fundamental algebraic shift property of convolutional mathematics with impulses, convolving any arbitrary signal $x(t)$ with a uniquely displaced impulse $\delta(t-t_0)$ shifts that underlying signal identically by $t_0$, evaluating to $x(t - t_0)$.
Here, $t_0 = 3$ and $x(t) = e^{-t}u(t)$.
$h_{eq}(t) = e^{-(t-3)}u(t-3)$.

---

### Q1.19

A discrete-time system executes the relationship $y[n] = \sum_{k=n}^{n+3} x[k]$. Critically analyze this equation and classify the system based on causality and memory.

**Solution:**

Evaluate the sum bounds to find the active dependency sequence: $y[n] = x[n] + x[n+1] + x[n+2] + x[n+3]$.
To compute the discrete output explicitly at current index $n$, the formulation demands extraction of the current input $x[n]$, along with progressive inputs existing continuously forward in the timeline ($x[n+1]$, $x[n+2]$, $x[n+3]$).
Because calculation necessitates evaluating signal variables originating strictly from future events ($k > n$), the system defies anticipatory restraints and is aggressively noncausal. Furthermore, since the output expands extraction to sequence indices divorced exclusively from the strict instantaneous bound at $n$, the system exhibits dynamic accumulation behavior and definitively possesses memory.

---

### Q1.20

Determine whether the system described by the non-linear algebraic map $y(t) = |x(t)|$ is invertible. Provide explicit mathematical logic to justify the claim.

**Solution:**

A system defines invertibility if unique input mappings trace perfectly to isolated, distinct output signals (one-to-one behavior mapping).
Let $x_1(t) = 5$. The mapped output evaluates $y_1(t) = |5| = 5$.
Let $x_2(t) = -5$. The mapped output evaluates $y_2(t) = |-5| = 5$.
Multiple unrelated continuous inputs independently compute mapped output identities that are indistinguishable. Passing an output mapping of $y(t) = 5$ into any theoretical inverse configuration cannot possibly discern whether the original underlying input amplitude was positive or negative. The operation permanently obscures directional sign parity. Therefore, the system is strictly non-invertible.

---

## Chapter 2: Continuous-Time System Realization and the Laplace Transform

40 worked examples.

---

### Q2.1

Write the rigorous mathematical definition for the unilateral Laplace transform of a continuous-time signal $x(t)$. Explain why the lower limit is strictly denoted as $0^{-}$ rather than $0$.

**Solution:**

The unilateral Laplace transform is defined precisely as $X(s) = \int_{0^{-}}^{\infty} x(t)e^{-st} dt$. 
The integration strictly initiates at $0^{-}$ (an infinitesimal instant prior to absolute zero time) to guarantee that any singular transient inputs applied exactly at $t=0$, such as the Dirac delta impulse $\delta(t)$, or instantaneous initial energy states stored within capacitive/inductive elements, are completely enveloped and incorporated within the integration bounds.

---

### Q2.2

Given the input $x(t) = t e^{-2t} u(t)$, evaluate its Laplace transform $X(s)$ utilizing the specific property of time-domain multiplication by $t$. Specify the Region of Convergence.

**Solution:**

Let $x_1(t) = e^{-2t}u(t)$. Its fundamental Laplace transform is $X_1(s) = \frac{1}{s+2}$ with an ROC of $Re\{s\} > -2$.
The time-differentiation property dictates that multiplying a time signal by $t$ corresponds to differentiating its transform with respect to $s$ and multiplying by $-1$: $\mathcal{L}\{t \cdot x_1(t)\} = -\frac{d}{ds}X_1(s)$.
Evaluate the derivative:
$X(s) = -\frac{d}{ds}\left( (s+2)^{-1} \right) = -(-1)(s+2)^{-2} = \frac{1}{(s+2)^2}$.
The ROC remains identical to the base function, strictly bounded by $Re\{s\} > -2$.

---

### Q2.3

A continuous-time LTI system is internally governed by the differential equation $\frac{d^3y(t)}{dt^3} + 4\frac{d^2y(t)}{dt^2} + 5\frac{dy(t)}{dt} + 2y(t) = 3\frac{dx(t)}{dt} + x(t)$. Assuming the system is initially relaxed, systematically derive the transfer function $H(s)$.

**Solution:**

Initialize the time-differentiation property of the unilateral Laplace transform, asserting $y(0^{-}) = \dot{y}(0^{-}) = \ddot{y}(0^{-}) = 0$ for a relaxed state.
$\mathcal{L}\left\{\frac{d^ky(t)}{dt^k}\right\} = s^k Y(s)$.
Applying this to the entire differential equation yields:
$(s^3 + 4s^2 + 5s + 2)Y(s) = (3s + 1)X(s)$.
Algebraically isolating the ratio of output to input produces the transfer function:
$H(s) = \frac{Y(s)}{X(s)} = \frac{3s + 1}{s^3 + 4s^2 + 5s + 2}$.

---

### Q2.4

Calculate the exact locations of the poles for the transfer function obtained in Question 3. Based on these complex pole locations, deduce whether the LTI system is bounded-input bounded-output (BIBO) stable.

**Solution:**

Poles are defined absolutely as the complex roots of the denominator characteristic polynomial $Q(s) = s^3 + 4s^2 + 5s + 2 = 0$.
By inspection or synthetic division, $s=-1$ is a root (since $(-1)^3 + 4(-1)^2 + 5(-1) + 2 = -1 + 4 - 5 + 2 = 0$).
Factoring out $(s+1)$ leaves a quadratic: $(s+1)(s^2 + 3s + 2) = 0$.
Factoring the quadratic yields: $(s+1)(s+1)(s+2) = 0$.
The system features a repeated pole at $s_1, s_2 = -1$ and a simple pole at $s_3 = -2$.
Because the real parts of all isolated poles are strictly negative ($\sigma < 0$, situated entirely in the open left-half $s$-plane), the LTI system is definitively classified as BIBO stable.

---

### Q2.5

Prove the fundamental relationship that defines how an ideal continuous-time integrator modifies a signal in the complex frequency domain. Write the corresponding $s$-domain block operator.

**Solution:**

Let an integrated time signal be $g(t) = \int_{0^{-}}^{t} x(\tau) d\tau$. By the fundamental theorem of calculus, differentiating this generates $x(t) = \dot{g}(t)$.
Transforming the derivative into the Laplace domain establishes: $X(s) = sG(s) - g(0^{-})$.
Because the continuous integral evaluates strictly to zero at the lower limit boundary, $g(0^{-}) = 0$.
Thus, $X(s) = sG(s)$.
Isolating the integral transform establishes $G(s) = \frac{X(s)}{s} = \frac{1}{s}X(s)$.
Consequently, the continuous-time integration process maps explicitly to an $s$-domain block operator scaling by a factor of $1/s$.

---

### Q2.6

An LTI subsystem with transfer function $H_1(s) = \frac{2}{s+3}$ is cascaded in series with $H_2(s) = \frac{s}{s+1}$. This entire cascaded pair is then placed in parallel with a third subsystem $H_3(s) = \frac{1}{s+3}$. Derive the simplified equivalent transfer function $H_{eq}(s)$ from input to output.

**Solution:**

First, resolve the cascading series block. The equivalent series transfer function is the direct analytical product:
$H_{series}(s) = H_1(s) \cdot H_2(s) = \left( \frac{2}{s+3} \right) \left( \frac{s}{s+1} \right) = \frac{2s}{(s+3)(s+1)}$.
Next, map the parallel integration. The total equivalent block is the sum of the series path and the parallel path $H_3(s)$:
$H_{eq}(s) = H_{series}(s) + H_3(s) = \frac{2s}{(s+3)(s+1)} + \frac{1}{s+3}$.
Establish a common polynomial denominator to sum the fractions:
$H_{eq}(s) = \frac{2s}{(s+3)(s+1)} + \frac{s+1}{(s+3)(s+1)} = \frac{3s+1}{(s+3)(s+1)} = \frac{3s+1}{s^2 + 4s + 3}$.

---

### Q2.7

A massive automated control plant features a forward path consisting of a gain controller $K$ and a plant $G(s) = \frac{1}{s(s+2)}$. The system employs a negative feedback sensor loop characterized by $H(s) = s+1$. Derive the closed-loop transfer function $H_{closed}(s)$.

**Solution:**

The total forward path equivalent transfer function incorporates the cascaded controller and plant: 
$G_{fwd}(s) = K \cdot G(s) = \frac{K}{s(s+2)} = \frac{K}{s^2 + 2s}$.
The negative feedback closed-loop reduction formula guarantees:
$H_{closed}(s) = \frac{G_{fwd}(s)}{1 + G_{fwd}(s)H(s)}$.
Substitute the defined block equations:
$H_{closed}(s) = \frac{\frac{K}{s^2+2s}}{1 + \left( \frac{K}{s^2+2s} \right)(s+1)}$.
Multiply the numerator and denominator comprehensively by $(s^2+2s)$ to eliminate the complex fractions:
$H_{closed}(s) = \frac{K}{(s^2+2s) + K(s+1)} = \frac{K}{s^2 + (2+K)s + K}$.

---

### Q2.8

Construct the differential equation that corresponds perfectly to a system featuring the transfer function $H(s) = \frac{5s^2 - s + 4}{s^3 + 2s^2 + 7s + 1}$.

**Solution:**

Equate the transfer function to the ratio of transformed operational variables:
$H(s) = \frac{Y(s)}{X(s)} = \frac{5s^2 - s + 4}{s^3 + 2s^2 + 7s + 1}$.
Cross-multiply to isolate input and output polynomials dynamically:
$(s^3 + 2s^2 + 7s + 1)Y(s) = (5s^2 - s + 4)X(s)$.
$s^3Y(s) + 2s^2Y(s) + 7sY(s) + Y(s) = 5s^2X(s) - sX(s) + 4X(s)$.
Execute the inverse Laplace transformation directly into the time domain by reversing the time-differentiation rule ($s^k \leftrightarrow d^k/dt^k$):
$\frac{d^3y(t)}{dt^3} + 2\frac{d^2y(t)}{dt^2} + 7\frac{dy(t)}{dt} + y(t) = 5\frac{d^2x(t)}{dt^2} - \frac{dx(t)}{dt} + 4x(t)$.

---

### Q2.9

Determine the explicit number of integrator blocks required to realize the system in Question 8 utilizing a Direct Form I topological structure versus a Direct Form II topological structure.

**Solution:**

The provided system is defined inherently as a 3rd-order system ($N=3$), determined absolutely by the highest exponent power ($s^3$) residing in the denominator polynomial.
The Direct Form I structural topology segregates the feedforward zeros and feedback poles into isolated, independent sequential chains. It fundamentally requires $N$ integrators for the zero polynomial and an additional redundant $N$ integrators for the pole polynomial. Thus, Direct Form I explicitly requires $2N = 6$ integrator blocks.
Conversely, the Direct Form II architecture merges the redundant integration sequences into a singular, unified delay column. Because it is a mathematically canonical form, it dictates the absolute minimum possible elements. It explicitly requires exactly $N = 3$ integrator blocks.

---

### Q2.10

For the system modeled by $\ddot{y}(t) + 6\dot{y}(t) + 8y(t) = \dot{x}(t) + 5x(t)$, analytically establish the intermediate signal equation $W(s)$ and the output equation $Y(s)$ required to construct the canonical Direct Form II block diagram.

**Solution:**

First, map the dynamic differential equation straight into a complex $s$-domain transfer function normalized by the highest power $s^2$:
$(s^2 + 6s + 8)Y(s) = (s + 5)X(s) \implies H(s) = \frac{s^{-1} + 5s^{-2}}{1 + 6s^{-1} + 8s^{-2}}$.
By Direct Form II operational design, we forcefully split this into an intermediate processing signal node $W(s)$ governing the feedback matrix, and an output generation node $Y(s)$ governing the feedforward matrix.
The feedback portion evaluating the intermediate signal extracts from the denominator parameters mapping current input and past memory:
$W(s) = X(s) - 6s^{-1}W(s) - 8s^{-2}W(s)$.
The feedforward portion evaluates the output mapped exclusively from the central memory sequence scaled by the numerator parameters:
$Y(s) = 1s^{-1}W(s) + 5s^{-2}W(s)$.
These two definitive equations explicitly map the routing to construct the Direct Form II schematic.

---

### Q2.11

Articulate the conceptual difference between analyzing an LTI system's total response via the Zero-Input/Zero-State framework versus the Natural/Forced Response framework. Why do both methods ultimately yield the identical mathematical total?

**Solution:**

The Zero-Input/Zero-State (ZI/ZS) framework decomposes the system based entirely on the *causation* of the response. The ZIR isolates the effect of the pre-existing internal energy (initial conditions), while the ZSR isolates the effect of the applied external input. Conversely, the Natural/Forced framework decomposes the system based on the *structural mathematical form* of the response. The Natural response aggregates all terms conforming to the system's internal characteristic modes, while the Forced response isolates the term conforming to the shape of the external input. Because the LTI system is subject to the superposition principle, evaluating all localized phenomena (ZIR and ZSR) and summing them encompasses the entire physical trajectory. Regrouping these identical terms purely by algebraic shape (Natural and Forced) preserves the exact same mathematical sum, satisfying equivalence.

---

### Q2.12

Determine the distinct roots of the characteristic polynomial for a system modeled by the differential equation $(D^2 + 7D + 12)y(t) = (D+2)x(t)$. Write the generalized algebraic form of its zero-input response.

**Solution:**

The characteristic equation is directly extracted from the denominator operator $Q(D)$ by substituting $D \to \lambda$:
$Q(\lambda) = \lambda^2 + 7\lambda + 12 = 0$.
Factoring the polynomial yields $(\lambda + 3)(\lambda + 4) = 0$.
The characteristic roots are distinct: $\lambda_1 = -3$ and $\lambda_2 = -4$.
The generalized algebraic form of the zero-input response is a linear combination of these exponential modes:
$y_0(t) = c_1 e^{-3t} + c_2 e^{-4t}$.

---

### Q2.13

Calculate the exact mathematical expression for the zero-input response of the LTI system $(D^2 + 6D + 9)y(t) = 0$ subjected to the initial conditions $y(0) = 2$ and $\dot{y}(0) = -4$.

**Solution:**

The characteristic polynomial is $Q(\lambda) = \lambda^2 + 6\lambda + 9 = (\lambda + 3)^2 = 0$.
The system possesses a repeated root at $\lambda = -3$. Thus, the zero-input response requires the modified form:
$y_0(t) = (c_1 + c_2 t)e^{-3t}$.
Differentiating to apply the initial velocity condition yields:
$\dot{y}_0(t) = c_2 e^{-3t} - 3(c_1 + c_2 t)e^{-3t}$.
Applying boundary conditions at $t=0$:
$y_0(0) = c_1 = 2$.
$\dot{y}_0(0) = c_2 - 3c_1 = -4 \implies c_2 - 3(2) = -4 \implies c_2 = 2$.
The specific zero-input response is: $y_0(t) = (2 + 2t)e^{-3t}$.

---

### Q2.14

Provide the generalized equation that relates the linear differential operators $P(D)$ and $Q(D)$ to the continuous-time unit impulse response $h(t)$ of the system. Define the precise boundary constraints required to compute the intermediate function $y_n(t)$.

**Solution:**

The unit impulse response $h(t)$ is extracted via the equation:
$h(t) = b_N \delta(t) + [P(D)y_n(t)]u(t)$
where $b_N$ represents the coefficient corresponding to the $N$-th order derivative of the input (if $M=N$, otherwise $b_N=0$).
The intermediate function $y_n(t)$ is explicitly defined as the localized zero-input response solving $Q(D)y_n(t) = 0$, constrained strictly by the normalized set of $N$ boundary initial conditions:
$y_n(0) = \dot{y}_n(0) = \dots = y_n^{(N-2)}(0) = 0$, and $y_n^{(N-1)}(0) = 1$.

---

### Q2.15

An LTIC system possesses an impulse response $h(t) = e^{-4t}u(t)$. Using the convolution integral, evaluate the rigorous zero-state response when the system is excited by the input signal $x(t) = e^{-2t}u(t)$.

**Solution:**

The zero-state response evaluates the causal convolution integral:
$y_{zs}(t) = \int_0^t x(\tau)h(t-\tau) d\tau = \int_0^t e^{-2\tau} e^{-4(t-\tau)} d\tau$.
Factor out constants with respect to the integration variable $\tau$:
$y_{zs}(t) = e^{-4t} \int_0^t e^{-2\tau} e^{4\tau} d\tau = e^{-4t} \int_0^t e^{2\tau} d\tau$.
Evaluating the integration:
$y_{zs}(t) = e^{-4t} \left[ \frac{1}{2} e^{2\tau} \right]_0^t = \frac{1}{2} e^{-4t} (e^{2t} - 1) = \frac{1}{2}(e^{-2t} - e^{-4t})u(t)$.

---

### Q2.16

Explain the strictly physical rationale behind the requirement that the order of the numerator polynomial $M$ must not exceed the order of the denominator polynomial $N$ ($M \le N$) in a standard differential equation model.

**Solution:**

If the numerator degree $M$ strictly exceeds the denominator degree $N$, the physical system behaves as an $(M-N)$-th order macroscopic differentiator. Because the fundamental mathematical process of differentiation amplifies the amplitude of signals linearly proportionally to their frequency ($\omega$), such a physical system wildly amplifies high-frequency wideband noise. In any practical environment, omnipresent background noise would undergo near-infinite magnification, completely swamping and destroying the underlying deterministic information signal.

---

### Q2.17

A system's total evaluated time-domain response to an input $x(t) = e^{-6t}$ is $y(t) = 3e^{-2t} - 5te^{-2t} + 8e^{-6t}$. Explicitly identify and isolate the analytical Natural Response component and the Forced Response component.

**Solution:**

The Natural Response $y_n(t)$ encapsulates all modes structurally endemic to the internal unforced characteristics of the system. These are represented by the decaying terms $3e^{-2t}$ and $-5te^{-2t}$. Thus, $y_n(t) = (3 - 5t)e^{-2t}$.
The Forced Response $y_\phi(t)$ encapsulates the specific term mapped perfectly to the mathematical shape of the driving forcing input $x(t) = e^{-6t}$. Thus, $y_\phi(t) = 8e^{-6t}$.

---

### Q2.18

Determine the characteristic modes of a system defined by $(D^2 + 2D + 10)y(t) = 5x(t)$. Write the generalized real-valued form of the zero-input response utilizing trigonometric functions.

**Solution:**

Determine the characteristic equation from $Q(D)$:
$\lambda^2 + 2\lambda + 10 = 0$.
Applying the quadratic equation yields roots $\lambda_{1,2} = -1 \pm j3$. The roots are complex conjugates where $\alpha = -1$ and $\beta = 3$.
The generalized zero-input response, utilizing purely real-valued trigonometric identities, is:
$y_0(t) = c e^{-t} \cos(3t + \theta)$, where constants $c$ and $\theta$ depend entirely on boundary initial conditions.

---

### Q2.19

Determine the explicit zero-state response of an ideal continuous-time integrator $h(t) = u(t)$ subjected to a rectangular pulse input $x(t) = u(t) - u(t-2)$. Sketch the resulting mathematical bounds.

**Solution:**

Convolve the input $x(t) = u(t) - u(t-2)$ with the integrator impulse response $h(t) = u(t)$.
$y_{zs}(t) = \int_{0}^t [u(\tau) - u(\tau-2)] u(t-\tau) d\tau$.
For $0 \le t \le 2$: Only the first term is active. $y_{zs}(t) = \int_0^t 1 d\tau = t$.
For $t > 2$: Both terms are active, meaning the input pulse has shut off but integration area holds steady. $y_{zs}(t) = \int_0^2 1 d\tau = 2$.
Therefore, the piecewise zero-state response is:
$y_{zs}(t) = t [u(t) - u(t-2)] + 2u(t-2)$.

---

### Q2.20

A dynamic system is defined by $Dy(t) + 5y(t) = x(t)$. Compute the total response for $t \ge 0$ given an external excitation $x(t) = 10u(t)$ and an internal initial state $y(0) = 4$.

**Solution:**

Step 1: Compute ZIR. $Q(\lambda) = \lambda + 5 = 0 \implies \lambda = -5$.
$y_0(t) = c e^{-5t}$. Applying condition $y(0) = 4 \implies c = 4$.
ZIR = $4e^{-5t}$.
Step 2: Compute ZSR. $h(t) = e^{-5t}u(t)$. Input is $x(t) = 10u(t)$.
$y_{zs}(t) = \int_0^t 10 e^{-5(t-\tau)} d\tau = 10 e^{-5t} \left[ \frac{1}{5} e^{5\tau} \right]_0^t = \frac{10}{5} e^{-5t} (e^{5t} - 1) = 2(1 - e^{-5t}) = 2 - 2e^{-5t}$.
Step 3: Sum to find Total Response.
$y_{total}(t) = ZIR + ZSR = 4e^{-5t} + 2 - 2e^{-5t} = 2e^{-5t} + 2$.

---

### Q2.21

Determine the bilateral Laplace transform and specify the precise Region of Convergence (ROC) for the time-domain signal $x(t) = 3e^{-2t}u(t) - 4e^{5t}u(-t)$.

**Solution:**

The signal combines a causal right-sided exponential and an anti-causal left-sided exponential.
Transform of the causal part: $L[3e^{-2t}u(t)] = \frac{3}{s+2}$, with ROC defined by $Re\{s\} > -2$.
Transform of the anti-causal part: $L[-4e^{5t}u(-t)] = \frac{-4}{s-5}$ (since $L[e^{bt}u(-t)] = \frac{-1}{s-b}$ for $Re\{s\} < b$), with ROC defined by $Re\{s\} < 5$.
Summing the individual transforms provides the total transform:
$X(s) = \frac{3}{s+2} - \frac{4}{s-5}$
The combined Region of Convergence is the absolute intersection of the constituent ROCs. Therefore, the ROC is strictly defined as the open vertical strip $-2 < Re\{s\} < 5$.

---

### Q2.22

An LTI system exhibits a causal impulse response $h(t) = e^{2t}u(t)$. Determine the system transfer function $H(s)$ and its ROC. From this information, analyze and declare whether the system is BIBO stable.

**Solution:**

For the causal impulse response $h(t) = e^{2t}u(t)$, the associated transfer function evaluates geometrically to:
$H(s) = \frac{1}{s-2}$.
Because the function evaluates right-sided mapping, the ROC inherently extends to the right of the single simple pole localized at $s = 2$.
ROC: $Re\{s\} > 2$.
BIBO stability enforces a rigorous parameter constraint dictating that the region of convergence must comprehensively enclose the strictly defined $j\omega$-axis ($Re\{s\} = 0$). Since the system ROC is entirely constrained to $Re\{s\} > 2$, it does not encompass the imaginary axis. Therefore, the system is fundamentally **unstable**.

---

### Q2.23

A signal $x(t)$ has the unilateral Laplace transform $X(s) = \frac{s+3}{(s+1)(s+2)}$. Utilize the Initial Value Theorem and Final Value Theorem to analytically deduce $x(0^+)$ and $x(\infty)$. Ensure that the conditions for applying the Final Value Theorem are strictly met.

**Solution:**

Initial Value Theorem validates that $x(0^+) = \lim_{s \to \infty} sX(s)$.
$x(0^+) = \lim_{s \to \infty} s \left[ \frac{s+3}{s^2+3s+2} \right] = \lim_{s \to \infty} \frac{s^2+3s}{s^2+3s+2} = 1$.
Before applying the Final Value Theorem, evaluate the localized poles of $sX(s)$.
$sX(s) = \frac{s(s+3)}{(s+1)(s+2)}$. The poles sit exclusively at $s = -1$ and $s = -2$. Because all poles reside identically in the open strict left-half plane, the physical limit safely bounds to a non-oscillatory constant, validating the application.
Final Value Theorem confirms $x(\infty) = \lim_{s \to 0} sX(s)$.
$x(\infty) = \lim_{s \to 0} \frac{s(s+3)}{(s+1)(s+2)} = \frac{0(3)}{(1)(2)} = 0$.

---

### Q2.24

Provide mathematical proof mapping the derivative operator in the time domain, $\frac{dx(t)}{dt}$, to the unilateral Laplace transform operator $[sX(s) - x(0^-)]$.

**Solution:**

By the strict mathematical definition of the unilateral Laplace transform:
$L\left[\frac{dx(t)}{dt}\right] = \int_{0^-}^{\infty} \frac{dx(t)}{dt} e^{-st} dt$.
Execute standard integration by parts, setting $u = e^{-st}$ and $dv = \frac{dx(t)}{dt}dt$.
This establishes $du = -se^{-st}dt$ and $v = x(t)$.
$\int_{0^-}^{\infty} u \, dv = [uv]_{0^-}^{\infty} - \int_{0^-}^{\infty} v \, du$.
$= \left[ x(t)e^{-st} \right]_{0^-}^{\infty} - \int_{0^-}^{\infty} x(t)(-se^{-st}) dt$.
Provided that $x(t)$ evaluates to exponential order constraints, $\lim_{t \to \infty} x(t)e^{-st} = 0$.
The boundary computation resolves exactly to:
$= [0 - x(0^-)] + s \int_{0^-}^{\infty} x(t)e^{-st} dt = sX(s) - x(0^-)$.

---

### Q2.25

Use the s-domain differentiation property (multiplication by $t$) to establish the unilateral Laplace transform of $x(t) = t^2 e^{-3t} u(t)$.

**Solution:**

Begin with the foundational building block signal $x_1(t) = e^{-3t}u(t)$.
Its Laplace transform maps cleanly to $X_1(s) = \frac{1}{s+3}$.
Apply the $s$-domain differentiation identity: $L[t x(t)] = -\frac{d}{ds}X(s)$.
For $t e^{-3t}u(t)$, the transform resolves to $-\frac{d}{ds}\left[ (s+3)^{-1} \right] = (s+3)^{-2}$.
Apply the differentiation property a sequential second time for the $t^2$ factor: $L[t^2 e^{-3t}u(t)] = -\frac{d}{ds}\left[ (s+3)^{-2} \right]$.
Evaluating the derivative produces: $-(-2)(s+3)^{-3} = \frac{2}{(s+3)^3}$.

---

### Q2.26

An input sequence $x(t) = u(t)$ excites a relaxed continuous-time causal LTI system defined by the differential equation $\ddot{y}(t) + 5\dot{y}(t) + 6y(t) = 2x(t)$. Apply unilateral Laplace transforms to algebraically determine the total output response $Y(s)$.

**Solution:**

Taking the unilateral Laplace transform of both entire bounds of the differential equation, recognizing zero initial conditions ($\dot{y}(0^-) = y(0^-) = 0$) for a strictly relaxed framework:
$(s^2 + 5s + 6)Y(s) = 2X(s)$.
Solve cleanly to isolate the system transfer function:
$H(s) = \frac{Y(s)}{X(s)} = \frac{2}{s^2+5s+6} = \frac{2}{(s+2)(s+3)}$.
The operational input defines as a unit step, translating perfectly to $X(s) = 1/s$.
Therefore, the mapped $s$-domain overall output response equates analytically to:
$Y(s) = H(s)X(s) = \frac{2}{s(s+2)(s+3)}$.

---

### Q2.27

Using partial fraction expansion, derive the continuous-time signal $y(t)$ by executing the inverse unilateral Laplace transform on the result obtained in Question 26.

**Solution:**

Expand $Y(s) = \frac{2}{s(s+2)(s+3)}$ rigorously into simple partial fractions.
$Y(s) = \frac{A}{s} + \frac{B}{s+2} + \frac{C}{s+3}$.
Isolate parameters by calculating the explicit residue limits evaluated at respective pole parameters:
$A = \left[ s \frac{2}{s(s+2)(s+3)} \right]_{s=0} = \frac{2}{(2)(3)} = \frac{1}{3}$.
$B = \left[ (s+2) \frac{2}{s(s+2)(s+3)} \right]_{s=-2} = \frac{2}{(-2)(1)} = -1$.
$C = \left[ (s+3) \frac{2}{s(s+2)(s+3)} \right]_{s=-3} = \frac{2}{(-3)(-1)} = \frac{2}{3}$.
$Y(s) = \frac{1/3}{s} - \frac{1}{s+2} + \frac{2/3}{s+3}$.
Executing direct table lookup inversions mapped across $t > 0$:
$y(t) = \left[ \frac{1}{3} - e^{-2t} + \frac{2}{3} e^{-3t} \right] u(t)$.

---

### Q2.28

An anti-causal left-sided signal $x(t)$ possesses a rational Laplace transform with poles situated at $s = -1$ and $s = 4$. Geometrically describe the absolute ROC for $X(s)$.

**Solution:**

The signal restricts explicitly to a left-sided anti-causal envelope ($t < 0$). By mapping theory, the resulting ROC expands exclusively as an infinite unbounded half-plane constrained permanently to the *left* of the system's leftmost absolute geometric pole.
The mapping roots manifest clearly at $s = -1$ and $s = 4$.
The leftmost isolated pole parameter is exactly $s = -1$.
Therefore, the ROC represents $Re\{s\} < -1$.

---

### Q2.29

A two-sided signal is given as $x(t) = e^{-a|t|}$ where $a > 0$. Compute the analytical bilateral Laplace transform and dictate the specific vertical boundaries of its ROC strip.

**Solution:**

Decompose the absolute mapping function analytically into pure directional causality elements:
$x(t) = e^{-a|t|} = e^{at}u(-t) + e^{-at}u(t)$.
The right-sided causal component $e^{-at}u(t)$ transforms structurally to $\frac{1}{s+a}$ subject strictly to ROC: $Re\{s\} > -a$.
The left-sided anti-causal component $e^{at}u(-t)$ transforms structurally to $\frac{-1}{s-a}$ subject strictly to ROC: $Re\{s\} < a$.
Compile the overall topological system addition:
$X(s) = \frac{1}{s+a} - \frac{1}{s-a} = \frac{s-a - (s+a)}{(s+a)(s-a)} = \frac{-2a}{s^2-a^2}$.
The geometric intersection establishes the definitive open strip: $-a < Re\{s\} < a$.

---

### Q2.30

A continuous-time LTI system possesses the rational transfer function $H(s) = \frac{s - 2}{s^2 + 4}$. Identify all pole and zero coordinates. Determine the distinct ROC if the system is known definitively to be causal, and deduce the system's structural stability.

**Solution:**

Isolating parameters from the operational polynomials provides analytical zeros and poles:
Zero: $s - 2 = 0 \implies s = 2$.
Poles: $s^2 + 4 = 0 \implies s^2 = -4 \implies s = \pm j2$.
The poles establish strict vertical boundaries precisely on the imaginary $j\omega$-axis without real damping elements.
If the layout forces the system to be intrinsically causal, the geometric right-half plane expansion traces exclusively outward strictly from the highest localized real pole coordinate, which evaluates geometrically to $Re\{s_{pole}\} = 0$.
The derived causal ROC enforces $Re\{s\} > 0$.
To guarantee explicit BIBO operational stability, the resulting evaluated bounding region definitively must engulf the absolute $j\omega$-axis ($Re\{s\} = 0$). Since the exact evaluated mathematical constraint is strictly $Re\{s\} > 0$ (not inclusive), the pure imaginary bounding line is completely excluded, evaluating the system to explicitly represent a **marginally unstable** (or structurally marginally stable oscillatory) architecture.

---

### Q2.31

Transform the general third-order linear differential equation $\frac{d^3y}{dt^3} + 4\frac{d^2y}{dt^2} + 5\frac{dy}{dt} + 2y = \frac{dx}{dt} + 3x$ into an algebraic $s$-domain equation, explicitly incorporating the generic initial conditions $y(0^-)$, $\dot{y}(0^-)$, and $\ddot{y}(0^-)$ assuming $x(0^-) = 0$.

**Solution:**

Apply the time-differentiation properties to each derivative term.
$\mathcal{L}\{\frac{d^3y}{dt^3}\} = s^3Y(s) - s^2y(0^-) - s\dot{y}(0^-) - \ddot{y}(0^-)$
$\mathcal{L}\{\frac{d^2y}{dt^2}\} = s^2Y(s) - sy(0^-) - \dot{y}(0^-)$
$\mathcal{L}\{\frac{dy}{dt}\} = sY(s) - y(0^-)$
$\mathcal{L}\{\frac{dx}{dt}\} = sX(s) - x(0^-) = sX(s)$ (since $x(0^-) = 0$).
Substitute these into the differential equation:
$[s^3Y(s) - s^2y(0^-) - s\dot{y}(0^-) - \ddot{y}(0^-)] + 4[s^2Y(s) - sy(0^-) - \dot{y}(0^-)] + 5[sY(s) - y(0^-)] + 2Y(s) = sX(s) + 3X(s)$
Group the $Y(s)$ terms:
$(s^3 + 4s^2 + 5s + 2)Y(s) - [s^2y(0^-) + s\dot{y}(0^-) + \ddot{y}(0^-)] - 4[sy(0^-) + \dot{y}(0^-)] - 5y(0^-) = (s+3)X(s)$.
This establishes the algebraic $s$-domain formulation perfectly bridging initial conditions.

---

### Q2.32

Given the input-output differential equation $\ddot{y}(t) + 7\dot{y}(t) + 12y(t) = 5\dot{x}(t) + x(t)$, systematically derive the algebraic continuous-time transfer function $H(s)$. Identify the exact coordinates of all system poles and zeros.

**Solution:**

Assuming zero initial conditions ($y(0^-) = \dot{y}(0^-) = x(0^-) = 0$), map the equation to the $s$-domain:
$(s^2 + 7s + 12)Y(s) = (5s + 1)X(s)$.
The transfer function is defined explicitly as $H(s) = \frac{Y(s)}{X(s)}$.
$H(s) = \frac{5s + 1}{s^2 + 7s + 12}$.
Zeros evaluate where the numerator $P(s) = 5s + 1 = 0 \implies z_1 = -1/5 = -0.2$.
Poles evaluate where the denominator $Q(s) = s^2 + 7s + 12 = (s+3)(s+4) = 0 \implies p_1 = -3, p_2 = -4$.

---

### Q2.33

A circuit containing energy storage elements is modeled by the integro-differential equation $\frac{dv(t)}{dt} + 6v(t) + 8\int_{0^-}^{t} v(\tau)d\tau = x(t)$. Determine the transfer function $H(s) = V(s)/X(s)$ under relaxed initial conditions.

**Solution:**

Invoke the Laplace transform utilizing the time-integration property $\mathcal{L}\{\int v d\tau\} = V(s)/s$ and setting the initial condition $v(0^-) = 0$ for transfer function extraction:
$sV(s) + 6V(s) + \frac{8}{s}V(s) = X(s)$.
Factor $V(s)$:
$V(s)\left[ s + 6 + \frac{8}{s} \right] = X(s)$.
Multiply terms strictly by $s/s$ to rationalize the bracket:
$V(s)\left[ \frac{s^2 + 6s + 8}{s} \right] = X(s)$.
Isolating the transfer function ratio:
$H(s) = \frac{V(s)}{X(s)} = \frac{s}{s^2 + 6s + 8}$.

---

### Q2.34

An LTI system is defined by $\ddot{y}(t) + 3\dot{y}(t) + 2y(t) = x(t)$. The system possesses initial conditions $y(0^-) = 2$ and $\dot{y}(0^-) = 1$. If the input is $x(t) = e^{-3t}u(t)$, determine the explicit algebraic $s$-domain equation for the zero-input response $Y_{zi}(s)$ and the zero-state response $Y_{zs}(s)$.

**Solution:**

Transform the differential equation taking the specific initial conditions into account:
$[s^2Y(s) - sy(0^-) - \dot{y}(0^-)] + 3[sY(s) - y(0^-)] + 2Y(s) = X(s)$.
Substitute $y(0^-) = 2$ and $\dot{y}(0^-) = 1$:
$[s^2Y(s) - 2s - 1] + 3[sY(s) - 2] + 2Y(s) = X(s)$.
Group $Y(s)$ to the left, move state initializations to the right:
$Y(s)[s^2 + 3s + 2] - 2s - 1 - 6 = X(s)$.
$Y(s)[s^2 + 3s + 2] = X(s) + (2s + 7)$.
Divide strictly by the characteristic polynomial $A(s) = s^2 + 3s + 2$:
$Y(s) = \underbrace{\frac{1}{s^2 + 3s + 2}X(s)}_{Y_{zs}(s)} + \underbrace{\frac{2s + 7}{s^2 + 3s + 2}}_{Y_{zi}(s)}$.
With input $x(t) = e^{-3t}u(t) \implies X(s) = \frac{1}{s+3}$:
$Y_{zs}(s) = \frac{1}{(s+3)(s^2 + 3s + 2)} = \frac{1}{(s+1)(s+2)(s+3)}$.
$Y_{zi}(s) = \frac{2s + 7}{s^2 + 3s + 2} = \frac{2s+7}{(s+1)(s+2)}$.

---

### Q2.35

Compute the complete time-domain response $y(t)$ for the system defined in Question 4 by applying partial fraction expansion and inverse Laplace transforms to both $Y_{zi}(s)$ and $Y_{zs}(s)$.

**Solution:**

Expand $Y_{zi}(s)$:
$Y_{zi}(s) = \frac{2s+7}{(s+1)(s+2)} = \frac{A}{s+1} + \frac{B}{s+2}$.
$A = \left. \frac{2s+7}{s+2} \right|_{s=-1} = \frac{5}{1} = 5$.
$B = \left. \frac{2s+7}{s+1} \right|_{s=-2} = \frac{3}{-1} = -3$.
$y_{zi}(t) = (5e^{-t} - 3e^{-2t})u(t)$.

Expand $Y_{zs}(s)$:
$Y_{zs}(s) = \frac{1}{(s+1)(s+2)(s+3)} = \frac{C}{s+1} + \frac{D}{s+2} + \frac{E}{s+3}$.
$C = \left. \frac{1}{(s+2)(s+3)} \right|_{s=-1} = \frac{1}{(1)(2)} = 0.5$.
$D = \left. \frac{1}{(s+1)(s+3)} \right|_{s=-2} = \frac{1}{(-1)(1)} = -1$.
$E = \left. \frac{1}{(s+1)(s+2)} \right|_{s=-3} = \frac{1}{(-2)(-1)} = 0.5$.
$y_{zs}(t) = (0.5e^{-t} - e^{-2t} + 0.5e^{-3t})u(t)$.

Total response $y(t) = y_{zi}(t) + y_{zs}(t) = (5.5e^{-t} - 4e^{-2t} + 0.5e^{-3t})u(t)$.

---

### Q2.36

Determine the transfer function $H(s)$ for an LTI system if its bounded unit-impulse response is definitively measured as $h(t) = 4te^{-2t}u(t)$. Is the system BIBO stable?

**Solution:**

The transfer function $H(s)$ equals the Laplace transform of the impulse response $h(t)$.
Using the frequency-shifting property mapping $t \cdot u(t) \leftrightarrow \frac{1}{s^2}$:
$H(s) = \mathcal{L}\{4te^{-2t}u(t)\} = \frac{4}{(s+2)^2}$.
The characteristic equation dictates roots at $s = -2$ (a repeated pole). Because the real part of all localized poles is strictly negative ($Re\{s\} < 0$), the LTI system is definitively classified as BIBO stable.

---

### Q2.37

An LTI system possesses the transfer function $H(s) = \frac{s - 2}{s^2 + 4s + 3}$. A unit step input $x(t) = u(t)$ is applied. Employ the Initial Value Theorem and the Final Value Theorem strictly in the $s$-domain to determine $y(0^+)$ and $y(\infty)$. Verify that the conditions for the Final Value Theorem are met.

**Solution:**

First, calculate $Y(s) = H(s)X(s)$. Given $x(t) = u(t) \implies X(s) = 1/s$.
$Y(s) = \frac{s - 2}{s(s^2 + 4s + 3)} = \frac{s-2}{s(s+1)(s+3)}$.
Initial Value Theorem:
$y(0^+) = \lim_{s \to \infty} sY(s) = \lim_{s \to \infty} s \frac{s - 2}{s(s^2 + 4s + 3)} = \lim_{s \to \infty} \frac{s - 2}{s^2 + 4s + 3}$.
Because the denominator polynomial degree strictly exceeds the numerator degree, the limit bounds to $0$. Thus, $y(0^+) = 0$.
Final Value Theorem requires all poles of $sY(s)$ to be in the open left-half plane.
$sY(s) = \frac{s-2}{(s+1)(s+3)}$. The poles are $s = -1$ and $s = -3$. Both are strictly stable (LHP). The conditions are met.
$y(\infty) = \lim_{s \to 0} sY(s) = \lim_{s \to 0} \frac{s - 2}{(s+1)(s+3)} = \frac{-2}{(1)(3)} = -\frac{2}{3}$.

---

### Q2.38

Find the inverse Laplace transform of the complex output response $Y(s) = \frac{2s + 1}{s^2 + 2s + 5}$ utilizing the method of completing the square.

**Solution:**

The denominator polynomial $s^2 + 2s + 5$ cannot be factored into real roots. We complete the square:
$s^2 + 2s + 5 = (s^2 + 2s + 1) + 4 = (s+1)^2 + 2^2$.
We rewrite $Y(s)$ to match damped sinusoidal and cosinusoidal transforms tables ($\frac{s+a}{(s+a)^2 + \omega^2}$ and $\frac{\omega}{(s+a)^2 + \omega^2}$):
$Y(s) = \frac{2s + 1}{(s+1)^2 + 2^2}$.
Add and subtract identically to shift the numerator $s$ variable to $s+1$:
$Y(s) = \frac{2(s+1) - 2 + 1}{(s+1)^2 + 2^2} = \frac{2(s+1) - 1}{(s+1)^2 + 2^2}$.
Split into explicitly matched fractions:
$Y(s) = 2 \left[ \frac{s+1}{(s+1)^2 + 2^2} \right] - \frac{1}{2} \left[ \frac{2}{(s+1)^2 + 2^2} \right]$.
Taking the inverse Laplace transform directly yields:
$y(t) = \left( 2e^{-t}\cos(2t) - 0.5e^{-t}\sin(2t) \right) u(t)$.

---

### Q2.39

A causal system exhibits a transfer function $H(s) = \frac{s+1}{s^2 - s - 6}$. Mathematically deduce the roots of the characteristic equation and explicitly define the stability of the continuous-time system. Provide the physical reason for this classification based on the corresponding time-domain modes.

**Solution:**

The characteristic equation equates the denominator polynomial to zero:
$Q(s) = s^2 - s - 6 = 0$.
Factoring the polynomial yields $(s - 3)(s + 2) = 0$.
The roots (poles) are $p_1 = 3$ and $p_2 = -2$.
Because the causal system possesses a right-half plane pole at $s = 3$ ($Re\{s\} > 0$), the entire system is strictly classified as physically UNSTABLE.
The physical consequence maps directly to the inverse Laplace operation: the root $p_1 = 3$ spawns a natural characteristic mode $e^{3t}$ in the time domain, which dictates an unbounded, exponentially growing trajectory driving the output to infinity.

---

### Q2.40

Two identical subsystems with transfer function $H_1(s) = \frac{1}{s+2}$ are interconnected. First, calculate the overall equivalent transfer function if they are connected in series cascade. Second, calculate the overall equivalent transfer function if they are connected in parallel.

**Solution:**

Series cascade interconnection dictates that the equivalent transfer function is the strict mathematical product of the parallel blocks:
$H_{eq\_series}(s) = H_1(s) \cdot H_1(s) = \left(\frac{1}{s+2}\right) \left(\frac{1}{s+2}\right) = \frac{1}{(s+2)^2}$.
Parallel interconnection dictates that the equivalent transfer function evaluates as the strict algebraic sum of the routing blocks:
$H_{eq\_parallel}(s) = H_1(s) + H_1(s) = \frac{1}{s+2} + \frac{1}{s+2} = \frac{2}{s+2}$.

---

## Chapter 3: Discrete-Time System Realization and the Z-Transform

30 worked examples.

---

### Q3.1

Articulate the mathematical difference between the bilateral and unilateral $z$-transforms. Why is the unilateral $z$-transform explicitly required for solving linear difference equations initialized with non-zero past states?

**Solution:**

The bilateral $z$-transform integrates from $n = -\infty$ to $\infty$, thereby capturing the entirety of an everlasting two-sided sequence. The unilateral $z$-transform artificially truncates the integration, starting strictly at $n = 0$ to $\infty$. The unilateral form is explicitly mandated for solving difference equations with initial conditions because its time-shifting property mathematically extracts elements occurring prior to the initial observation instant (e.g., $y[-1], y[-2]$) and injects them algebraically into the transformed expression as standalone driving constants. The bilateral transform simply wraps these shifts back into the infinite summation, rendering it blind to discrete initialization boundaries.

---

### Q3.2

Given the general form of a linear constant-coefficient difference equation governing a relaxed discrete-time system, analytically derive the rational system transfer function $H(z)$ using the shifting property.

**Solution:**

A generic relaxed LCCDE takes the form $\sum_{k=0}^{N} a_k y[n-k] = \sum_{m=0}^{M} b_m x[n-m]$.
Applying the unilateral $z$-transform to both boundaries under strictly zero initial conditions ($y[-k]=0$, $x[-m]=0$) yields isolated multiplication via the shifting property:
$\sum_{k=0}^{N} a_k z^{-k} Y(z) = \sum_{m=0}^{M} b_m z^{-m} X(z)$.
Extracting the sequence transformations as common factors establishes:
$Y(z) \left( \sum_{k=0}^{N} a_k z^{-k} \right) = X(z) \left( \sum_{m=0}^{M} b_m z^{-m} \right)$.
Isolating the transfer function ratio completes the derivation:
$H(z) = \frac{Y(z)}{X(z)} = \frac{\sum_{m=0}^{M} b_m z^{-m}}{\sum_{k=0}^{N} a_k z^{-k}}$.

---

### Q3.3

Distinguish the fundamental operational differences between recursive and nonrecursive difference equations. In your explanation, link the terms to Finite Impulse Response (FIR) and Infinite Impulse Response (IIR) system classifications.

**Solution:**

A recursive difference equation contains feedback terms derived from past output variables ($a_k \neq 0$ for $k \ge 1$). Because energy recirculates through the system continuously, the impulse response never fully dies out, natively classifying the system as an Infinite Impulse Response (IIR) architecture. It must be computed in strict sequential chronological order.
A nonrecursive difference equation utilizes strictly feedforward terms derived entirely from present and past input variables ($a_k = 0$ for $k \ge 1$). Because no feedback exists, the internal memory perfectly clears once the input pulse passes through all delays, classifying the system as a Finite Impulse Response (FIR) architecture. These calculations can theoretically be executed arbitrarily out of order or concurrently in parallel.

---

### Q3.4

Calculate the discrete-time zero-input response $y_{zi}[n]$ for a system characterized by the difference equation $y[n] - 0.81y[n-2] = 0$, given the initial boundary states $y[-1] = 1$ and $y[-2] = 0$.

**Solution:**

Map the recursive equation $y[n] - 0.81y[n-2] = 0$ utilizing the initial condition shift property:
$Y(z) - 0.81[z^{-2}Y(z) + y[-1]z^{-1} + y[-2]] = 0$.
Substitute $y[-1] = 1$ and $y[-2] = 0$:
$Y(z) - 0.81z^{-2}Y(z) - 0.81(1)z^{-1} - 0.81(0) = 0$.
Group $Y(z)$ variables:
$Y(z)[1 - 0.81z^{-2}] = 0.81z^{-1}$.
$Y(z) = \frac{0.81z^{-1}}{1 - 0.81z^{-2}} = \frac{0.81z}{z^2 - 0.81} = \frac{0.81z}{(z-0.9)(z+0.9)}$.
Execute partial fraction expansion over $Y(z)/z$:
$\frac{Y(z)}{z} = \frac{0.81}{(z-0.9)(z+0.9)} = \frac{0.45}{z-0.9} - \frac{0.45}{z+0.9}$.
Remultiply by $z$:
$Y(z) = 0.45\frac{z}{z-0.9} - 0.45\frac{z}{z+0.9}$.
Applying the inverse table yields the zero-input response:
$y_{zi}[n] = 0.45(0.9)^n u[n] - 0.45(-0.9)^n u[n]$.

---

### Q3.5

A discrete-time LTI system possesses the $z$-domain transfer function $H(z) = \frac{z}{z-0.5}$. Derive the exact closed-form algebraic expression for the zero-state response $y_{zs}[n]$ if the system is excited by the discrete-time unit step input $x[n] = u[n]$.

**Solution:**

The zero-state response forces evaluation mapping $Y_{zs}(z) = H(z)X(z)$.
For a unit step input $x[n] = u[n]$, the transformed input resolves to $X(z) = \frac{z}{z-1}$.
Multiply the transfer functions:
$Y_{zs}(z) = \left( \frac{z}{z-0.5} \right) \left( \frac{z}{z-1} \right) = \frac{z^2}{(z-0.5)(z-1)}$.
Execute partial fractions across $Y_{zs}(z)/z$:
$\frac{Y_{zs}(z)}{z} = \frac{z}{(z-0.5)(z-1)} = \frac{A}{z-0.5} + \frac{B}{z-1}$.
$A = \left. \frac{z}{z-1} \right|_{z=0.5} = \frac{0.5}{-0.5} = -1$.
$B = \left. \frac{z}{z-0.5} \right|_{z=1} = \frac{1}{0.5} = 2$.
Reconstruct the full $z$-domain algebraic expression:
$Y_{zs}(z) = -1\frac{z}{z-0.5} + 2\frac{z}{z-1}$.
Map inversely into the discrete-time domain:
$y_{zs}[n] = \left( 2 - (0.5)^n \right) u[n]$.

---

### Q3.6

Design and draw the complete Direct Form I block diagram realization for the LTID system governed by the difference equation: $y[n] = 0.6y[n-1] - 0.08y[n-2] + x[n] + 2x[n-1]$. Explicitly specify the total number of necessary unit delay operators ($z^{-1}$).

**Solution:**

The equation $y[n] = 0.6y[n-1] - 0.08y[n-2] + x[n] + 2x[n-1]$ describes an LCCDE with $M=1$ (one past input) and $N=2$ (two past outputs).
In Direct Form I, the feedforward sequence creates delays exclusively for $x[n]$ and the feedback sequence creates delays exclusively for $y[n]$. 
The feedforward branch mandates $1$ delay block tracking $x[n-1]$. The feedback branch mandates $2$ delay blocks tracking $y[n-1]$ and $y[n-2]$.
Consequently, the complete Direct Form I schematic dictates the strict consumption of $1 + 2 = 3$ unit delay operators ($z^{-1}$) structured in fully independent parallel paths leading into cascaded summation junctions.

---

### Q3.7

Transform the difference equation from Question 6 into the canonical Direct Form II architecture. Write the explicit algebraic equations governing the intermediate sequence variable $v[n]$ and the output variable $y[n]$. Explain how many memory units are saved.

**Solution:**

Direct Form II canonically merges identical delayed signal chains. We insert the intermediate placeholder variable $v[n]$.
The feedback operations build the central spine memory structure isolated to the input:
$v[n] = x[n] + 0.6v[n-1] - 0.08v[n-2]$.
The feedforward operations extract from the finalized memory spine to render the terminal output:
$y[n] = v[n] + 2v[n-1]$.
The architecture requires a maximum depth of exactly $N=2$ delay operators along the $v[n]$ spine. Compared to Direct Form I (which required 3 delays), this optimization strictly saves 1 physical memory unit.

---

### Q3.8

An LTID system is described by the transfer function $H(z) = \frac{2 - z^{-2}}{1 + 0.64z^{-2}}$. Map this $z$-domain algebraic expression backwards into its equivalent time-domain linear constant-coefficient difference equation.

**Solution:**

Equate the transfer function to the $Z$-domain ratio of signal outputs to inputs:
$H(z) = \frac{Y(z)}{X(z)} = \frac{2 - z^{-2}}{1 + 0.64z^{-2}}$.
Cross-multiply to isolate dynamic components structurally:
$Y(z)[1 + 0.64z^{-2}] = X(z)[2 - z^{-2}]$.
$Y(z) + 0.64z^{-2}Y(z) = 2X(z) - z^{-2}X(z)$.
Operate the inverse $z$-transform mapping delay factors ($z^{-k} \leftrightarrow [n-k]$):
$y[n] + 0.64y[n-2] = 2x[n] - x[n-2]$.
Rearranging into explicit computing syntax resolves strictly to:
$y[n] = -0.64y[n-2] + 2x[n] - x[n-2]$.

---

### Q3.9

Determine the explicit location of all poles for the transfer function $H(z) = \frac{z^2 - 1}{z^2 - 1.5z + 0.5}$. Based on the geometric placement of these poles relative to the unit circle, definitively classify the BIBO stability of this causal system.

**Solution:**

Poles explicitly correspond to the complex roots of the denominator characteristic equation $D(z) = 0$.
$z^2 - 1.5z + 0.5 = 0$.
Factoring the polynomial directly provides: $(z - 1)(z - 0.5) = 0$.
The system poles manifest cleanly at $p_1 = 1$ and $p_2 = 0.5$.
BIBO stability enforces that all valid poles must geometrically reside strictly within the absolute boundary of the unit circle ($|p| < 1$).
While $p_2 = 0.5$ is stable, the pole $p_1 = 1$ sits directly atop the perimeter of the unit circle, rendering the system strictly incapable of absolute decay. Therefore, the discrete system is classified definitively as unstable (specifically, marginally unstable or oscillatory).

---

### Q3.10

A digital filter relies on the transfer function $H(z) = 1 - z^{-1} + z^{-2} - z^{-3}$. Is this system recursive or nonrecursive? Will its impulse response persist infinitely or truncate?

**Solution:**

The transfer function identifies explicitly as $H(z) = 1 - z^{-1} + z^{-2} - z^{-3}$.
Writing this as a rational fractional polynomial yields $H(z) = \frac{z^3 - z^2 + z - 1}{z^3}$.
The denominator roots are strictly confined to the origin ($z^3 = 0 \implies p = 0$), dictating that absolutely no autoregressive feedback loops ($a_k$ parameters for $k \ge 1$) exist within the derived difference equation $y[n] = x[n] - x[n-1] + x[n-2] - x[n-3]$.
Because it lacks autoregressive dependencies entirely, the system is fundamentally nonrecursive. Correspondingly, its operational impulse response completely truncates after 4 samples ($h[n] = \{1, -1, 1, -1\}$) and will not persist infinitely.

---

### Q3.11

Formulate the explicit defining difference equation for an FIR filter of length $M=4$. Identify the highest order feedback coefficient $a_k$ present in this formulation.

**Solution:**

An FIR filter of length $M=4$ strictly utilizes only the present input and the three immediately preceding past inputs. The defining non-recursive difference equation is $y[n] = b_0 x[n] + b_1 x[n-1] + b_2 x[n-2] + b_3 x[n-3]$. By strict architectural definition, an FIR filter does not depend on any past output samples, meaning the feedback mechanism is completely severed. Therefore, the highest order feedback coefficient, and indeed all feedback coefficients $a_k$ for $k \ge 1$, evaluate identically to $0$.

---

### Q3.12

Define the fundamental property of recursive computation in discrete-time systems. Explain why IIR filters strictly mandate a recursive computational structure.

**Solution:**

Recursive computation describes a dynamic processing algorithm wherein the evaluation of the current output variable $y[n]$ strictly necessitates the explicit numerical values of previously computed output variables $y[n-1], y[n-2]$, etc. Because an IIR filter defines an impulse response that extends infinitely across the time axis, direct feedforward calculation utilizing the convolution sum demands infinite arithmetic multipliers and infinite memory locations. Therefore, IIR filters bypass this mathematical impossibility by folding the infinite geometric progression into a compact, localized feedback loop, mandating a recursive computational structure that iteratively references its own recent outputs.

---

### Q3.13

A discrete-time filter possesses the mathematical transfer function $H(z) = \frac{2 + z^{-1}}{1 - 0.25z^{-2}}$. Characterize this system strictly as FIR or IIR, and justify your classification based on the location of its poles.

**Solution:**

The transfer function $H(z) = \frac{2 + z^{-1}}{1 - 0.25z^{-2}}$ features a characteristic denominator polynomial $Q(z) = 1 - 0.25z^{-2}$. Evaluating the roots of the denominator yields $z^2 = 0.25$, which isolates two distinct poles located away from the origin at $z = \pm 0.5$. Because the system possesses poles displaced from $z=0$, the inverse transform guarantees the presence of exponential modes extending infinitely in time. Therefore, the system is definitively classified as an Infinite Impulse Response (IIR) filter.

---

### Q3.14

Calculate the discrete-time Zero-Input Response $y_{zi}[n]$ for a recursive system defined by $y[n] - 0.81y[n-2] = x[n]$, given the precise initial boundary states $y[-1] = 1$ and $y[-2] = 0$.

**Solution:**

Isolate the dynamic recursive equation mapping $y[n] - 0.81y[n-2] = 0$ explicitly using the initial condition time-shifting property of the unilateral $z$-transform:
$Y(z) - 0.81 [ z^{-2}Y(z) + z^{-1}y[-1] + y[-2] ] = 0$.
Substitute the initial memory boundaries $y[-1] = 1$ and $y[-2] = 0$:
$Y(z) - 0.81z^{-2}Y(z) - 0.81(1)z^{-1} - 0.81(0) = 0$.
Factor $Y(z)$ and isolate algebraically:
$Y(z) [ 1 - 0.81z^{-2} ] = 0.81z^{-1}$.
$Y_{zi}(z) = \frac{0.81z^{-1}}{1 - 0.81z^{-2}} = \frac{0.81z}{z^2 - 0.81} = \frac{0.81z}{(z - 0.9)(z + 0.9)}$.
Perform partial fraction expansion upon $Y_{zi}(z)/z$:
$\frac{Y_{zi}(z)}{z} = \frac{0.81}{(z - 0.9)(z + 0.9)} = \frac{0.45}{z - 0.9} - \frac{0.45}{z + 0.9}$.
$Y_{zi}(z) = \frac{0.45z}{z - 0.9} - \frac{0.45z}{z + 0.9}$.
The absolute inverse mapping yields the zero-input time response:
$y_{zi}[n] = \left[ 0.45(0.9)^n - 0.45(-0.9)^n \right] u[n]$.

---

### Q3.15

Prove logically why any discrete-time LTI system possessing an exclusively finite impulse response (FIR) is unconditionally bounded-input bounded-output (BIBO) stable.

**Solution:**

The strict condition for the BIBO stability of an arbitrary discrete-time LTI system requires its impulse response to be absolutely summable, mathematically formulated as $\sum_{k=-\infty}^{\infty} |h[k]| < \infty$. For any FIR filter, the impulse response sequence $h[n]$ exists solely for a finite integer bound $M$, truncating definitively to zero for all terms extending beyond. Because the evaluation fundamentally constitutes the finite sum of a finite number of bounded scalar coefficients, the resulting numerical total is strictly guaranteed to remain a bounded finite constant. Consequently, the stability inequality is permanently satisfied, rendering all FIR systems unconditionally BIBO stable.

---

### Q3.16

For the generalized IIR transfer function $H(z) = \frac{1 - 1.5z^{-1}}{1 - 1.2z^{-1} + 0.35z^{-2}}$, determine the absolute locations of all poles in the complex $z$-plane. Based on these locations, formally evaluate the stability of the causal system.

**Solution:**

Poles explicitly correspond to the complex roots of the factored characteristic equation $Q(z) = 1 - 1.2z^{-1} + 0.35z^{-2} = 0$.
Multiplying uniformly by $z^2$ formats the positive polynomial $z^2 - 1.2z + 0.35 = 0$.
Factoring the polynomial directly provides: $(z - 0.7)(z - 0.5) = 0$.
The system poles manifest cleanly and distinctly at $p_1 = 0.7$ and $p_2 = 0.5$.
BIBO stability rigorously enforces the constraint that all valid poles governing a causal system must geometrically reside strictly within the absolute boundary of the unit circle ($|p_i| < 1$). Since $|0.7| < 1$ and $|0.5| < 1$, both poles are safely encapsulated within the interior stable region. The causal discrete system is definitively evaluated as BIBO stable.

---

### Q3.17

A digital control algorithm utilizes the relationship $y[n] = 0.5y[n-1] + x[n]$. If the initial state of the memory element is $y[-1] = 4$, utilize the unilateral $z$-transform to completely derive the Zero-Input Response $Y_{zi}(z)$.

**Solution:**

Execute the unilateral $z$-transform upon the governing differential relation $y[n] - 0.5y[n-1] = x[n]$.
Incorporating the strict time-shifting definition for a first-order lag:
$Y(z) - 0.5[z^{-1}Y(z) + y[-1]] = X(z)$.
The Zero-Input Response fundamentally mandates isolating the autonomous unforced behavior, assuming identically that external excitation $X(z) = 0$.
$Y(z)(1 - 0.5z^{-1}) - 0.5(4) = 0$.
$Y(z)(1 - 0.5z^{-1}) = 2$.
$Y_{zi}(z) = \frac{2}{1 - 0.5z^{-1}}$.

---

### Q3.18

An anti-causal discrete system possesses a characteristic pole at $z = 2$. Discuss how the magnitude of this pole interacts with the Region of Convergence (ROC) to permit BIBO stability, defying standard causal stability expectations.

**Solution:**

By foundational definition, an anti-causal left-sided sequence extends toward $-\infty$ and truncates at a finite boundary prior to $+\infty$. For such a left-sided sequence, convergence mathematics forces the Region of Convergence (ROC) to project inward toward the origin, occupying the geometric space explicitly strictly to the *left* of the system's innermost limiting pole. Given the pole coordinates at $z = 2$, the resulting ROC manifests as the interior circular disk $|z| < 2$. Because the strict stability criterion exclusively dictates that the ROC must encapsulate the unit circle ($|z|=1$), and the disk extending radially to $2$ safely encloses $1$, the anti-causal system remains unconditionally BIBO stable, despite harboring a pole conventionally associated with causal instability.

---

### Q3.19

Contrast the necessary number of discrete memory registers ($z^{-1}$ delay units) required to implement an $N$-th order IIR system utilizing a Direct Form I non-canonical structure versus a Direct Form II canonical architecture.

**Solution:**

The Direct Form I structural topology segregates the feedforward zeros and feedback poles into isolated, independent sequential chains, fundamentally requiring a dedicated shift register for the input variables and a parallel dedicated shift register for the output variables. Thus, realizing an $N$-th order transfer function demands a maximum of up to $2N$ discrete memory delay units.
Conversely, the Direct Form II canonical architecture merges the redundant integration sequences into a singular, unified central delay spine. By evaluating an intermediate memory node, the requirement collapses, dictating an absolute minimum possible hardware allocation of exactly $N$ discrete memory delay units.

---

### Q3.20

True or False: Because IIR filters contain infinite geometric series within their impulse responses, they are intrinsically incapable of achieving bounded-input bounded-output stability regardless of the specific scaling coefficients chosen. Provide a mathematical justification.

**Solution:**

False. IIR filters produce infinite sequences formed by recursive geometric power series. The mathematical sum of an infinite geometric progression converges strictly to a finite, bounded limiting value if and only if the absolute magnitude of its common ratio parameter is strictly less than unity (i.e., $|r| < 1$). In the context of difference equations, this fundamental ratio correlates identically to the radial distance of the transfer function's complex poles from the origin. Provided the scaling coefficients are explicitly engineered such that all system poles are rigorously confined to the interior of the unit circle ($|p_i| < 1$), the infinite impulse response will decay asymptotically to absolute zero, guaranteeing that the area bounded under the curve evaluates to a safe finite constant, thereby satisfying the criterion for unconditional BIBO stability.

---

### Q3.21

Determine the analytical Z-transform and define the strict geometric Region of Convergence (ROC) for the composite sequence $x[n] = 2(0.5)^n u[n] - 3(2)^n u[-n-1]$.

**Solution:**

The total signal merges a causal right-sided envelope and an anti-causal left-sided envelope.
For the right-sided term: $\mathcal{Z}\{2(0.5)^n u[n]\} = \frac{2z}{z-0.5}$, bound by ROC: $|z| > 0.5$.
For the left-sided term: $\mathcal{Z}\{-3(2)^n u[-n-1]\} = \frac{3z}{z-2}$, bound by ROC: $|z| < 2$.
Applying strict linearity, the composite algebraic sum is:
$X(z) = \frac{2z}{z-0.5} + \frac{3z}{z-2}$.
The comprehensive system ROC is the explicit geometric intersection of the constituent ROCs. Hence, it forms an annular convergence ring defined perfectly as $0.5 < |z| < 2$.

---

### Q3.22

Validate the mathematical Z-domain differentiation property by finding the closed-form Z-transform of the discrete-time sequence $x[n] = n^2 a^n u[n]$.

**Solution:**

Start with the foundational base pair: $\mathcal{Z}\{a^n u[n]\} = \frac{z}{z-a}$.
Apply the differentiation property once to multiply the discrete sequence by $n$:
$\mathcal{Z}\{n a^n u[n]\} = -z \frac{d}{dz} \left( \frac{z}{z-a} \right) = \frac{az}{(z-a)^2}$.
Apply the differentiation property a sequential second time for the factor $n^2$:
$\mathcal{Z}\{n^2 a^n u[n]\} = -z \frac{d}{dz} \left( \frac{az}{(z-a)^2} \right)$.
Utilize the analytical quotient rule:
$-z \left[ \frac{(a)(z-a)^2 - (az)(2(z-a))}{(z-a)^4} \right] = -z \left[ \frac{a(z-a) - 2az}{(z-a)^3} \right] = -z \left[ \frac{-az - a^2}{(z-a)^3} \right]$.
The final closed-form identity executes as: $\mathcal{Z}\{n^2 a^n u[n]\} = \frac{az(z+a)}{(z-a)^3}$.

---

### Q3.23

A relaxed discrete-time LTI system governs its input-output relationship via the difference equation $y[n] - 0.25y[n-2] = x[n] + x[n-1]$. Using the time-shifting identity, extract the rational transfer function $H(z)$.

**Solution:**

Employ the unilateral Z-transform to both extents of the chronological difference equation under assumed relaxed (zero initial energy) constraints:
$Y(z) - 0.25z^{-2}Y(z) = X(z) + z^{-1}X(z)$.
Extract common dynamic variables to opposite sides of the mathematical equality:
$Y(z) [1 - 0.25z^{-2}] = X(z) [1 + z^{-1}]$.
Isolate the pure geometric transfer function ratio:
$H(z) = \frac{Y(z)}{X(z)} = \frac{1 + z^{-1}}{1 - 0.25z^{-2}} = \frac{z^2 + z}{z^2 - 0.25}$.

---

### Q3.24

Map the poles and zeros of the transfer function $H(z)$ derived in Question 3 onto the complex $z$-plane. Based strictly on the physical pole coordinates, determine if this causal system represents a stable architecture.

**Solution:**

Based on the defined transfer function $H(z) = \frac{z(z+1)}{z^2 - 0.25}$, we parse the characteristic polynomial roots.
Zeros ($H(z) = 0$): $z(z+1) = 0 \implies z_1 = 0$, $z_2 = -1$.
Poles ($denominator = 0$): $z^2 - 0.25 = 0 \implies z_{p1} = 0.5$, $z_{p2} = -0.5$.
A discrete causal system is defined as strictly BIBO stable if and only if every analytical pole rests deeply inside the geometrical unit circle. Since $|z_{p1}| = 0.5 < 1$ and $|z_{p2}| = 0.5 < 1$, both physical roots comply with the absolute bounding parameter constraint. Therefore, the architectural system is unconditionally stable.

---

### Q3.25

Utilize the Partial Fraction Expansion (PFE) method to compute the inverse Z-transform $x[n]$ for $X(z) = \frac{z}{(z-1)(z-0.5)}$, adhering to the causal constraint $|z| > 1$.

**Solution:**

Divide the target expression symmetrically by $z$ to map the partial fractions to standard dynamic inversion pairs:
$\frac{X(z)}{z} = \frac{1}{(z-1)(z-0.5)} = \frac{A}{z-1} + \frac{B}{z-0.5}$.
Evaluate the analytical residue $A$:
$A = \left. \frac{1}{z-0.5} \right|_{z=1} = \frac{1}{0.5} = 2$.
Evaluate the analytical residue $B$:
$B = \left. \frac{1}{z-1} \right|_{z=0.5} = \frac{1}{-0.5} = -2$.
Remultiply structurally by $z$:
$X(z) = 2 \frac{z}{z-1} - 2 \frac{z}{z-0.5}$.
Applying identical table lookups configured to the causal right-sided ROC $|z| > 1$:
$x[n] = 2(1)^n u[n] - 2(0.5)^n u[n] = \left[ 2 - 2(0.5)^n \right] u[n]$.

---

### Q3.26

For the discrete signal sequence possessing $X(z) = \ln(1 + a z^{-1})$ for $|z| > |a|$, derive the exact time-domain expression $x[n]$ utilizing power series expansion (Maclaurin series equivalence).

**Solution:**

The generalized Maclaurin power series expansion for the natural logarithm function evaluates universally to:
$\ln(1 + v) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n} v^n \quad for  |v| < 1$.
Map the given complex variable substitution $v = a z^{-1}$:
$X(z) = \ln(1 + a z^{-1}) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n} a^n z^{-n}$.
By fundamental Z-transform definition, $X(z) = \sum_{n=-\infty}^{\infty} x[n] z^{-n}$. Extracting strictly the coefficients mapped to $z^{-n}$ reveals the deterministic time-domain formulation:
$x[n] = \frac{(-1)^{n-1}}{n} a^n$ for $n \ge 1$, and identically $x[n] = 0$ for $n \le 0$.

---

### Q3.27

Execute the Initial Value Theorem to deduce the initial origin sample $x$ for a system characterized by the strictly proper transfer function $X(z) = \frac{3z^2 + 2z}{z^3 + 5z^2 + z - 1}$.

**Solution:**

The Initial Value Theorem strictly mandates evaluating the terminal limit of the Z-domain block at infinity:
$x = \lim_{z \to \infty} X(z)$.
Substitute the explicit target expression:
$x = \lim_{z \to \infty} \frac{3z^2 + 2z}{z^3 + 5z^2 + z - 1}$.
Divide both numerator and denominator aggressively by the supreme order sequence element $z^3$:
$x = \lim_{z \to \infty} \frac{\frac{3}{z} + \frac{2}{z^2}}{1 + \frac{5}{z} + \frac{1}{z^2} - \frac{1}{z^3}}$.
As $z$ breaches toward $\infty$, all isolated fractional quotients crush to zero, yielding:
$x = \frac{0}{1} = 0$.

---

### Q3.28

Evaluate the final steady-state condition $x[\infty]$ for a step-excited sequence manifesting $X(z) = \frac{z}{(z-1)(z-0.8)}$ using the Final Value Theorem, carefully verifying all theoretical constraints.

**Solution:**

The Final Value Theorem extracts the absolute limit $\lim_{n \to \infty} x[n] = \lim_{z \to 1} (z-1)X(z)$.
Before applying the theorem mathematically, verifying the strict boundary constraint is paramount: the complex poles of $(z-1)X(z)$ must reside explicitly within the strict boundaries of the open left-half unit circle mapping $|z| < 1$.
Evaluate $(z-1)X(z) = (z-1) \left[ \frac{z}{(z-1)(z-0.8)} \right] = \frac{z}{z-0.8}$.
The sole bounding pole exists at $z = 0.8$. Because $|0.8| < 1$, the bounding test is verified and steady-state limit application proceeds flawlessly.
$x[\infty] = \lim_{z \to 1} \frac{z}{z-0.8} = \frac{1}{1 - 0.8} = \frac{1}{0.2} = 5$.

---

### Q3.29

Determine the explicit Inverse Z-transform using the rigorous Cauchy Residue integration method for $X(z) = \frac{z}{z-a}$ under the causal region constraint $|z| > |a|$.

**Solution:**

By definition of the Cauchy Inverse Integral Theorem:
$x[n] = \frac{1}{2\pi j} \oint_{\mathcal{C}} X(z) z^{n-1} dz = \sum Residues of  \{X(z)z^{n-1}\}$.
Substitute $X(z) = \frac{z}{z-a}$:
$x[n] = \sum Residues of  \left\{ \frac{z^n}{z-a} \right\}$.
For $n \ge 0$, the dynamic evaluation contains one singular unrepeated pole specifically trapped inside the converging boundary at $z = a$.
The corresponding residue equates analytically to:
$Residue = \lim_{z \to a} (z-a) \left[ \frac{z^n}{z-a} \right] = \lim_{z \to a} z^n = a^n$.
Thus, for the causal mapping envelope, $x[n] = a^n$ for strictly $n \ge 0$. Since contour constraints reject bounds for $n<0$, the total absolute inversion maps definitively to $x[n] = a^n u[n]$.

---

### Q3.30

A digital filter designer places a complex conjugate pair of zeros strictly at $z = e^{\pm j \pi/4}$ and a complex conjugate pair of poles strictly at $z = 0.9 e^{\pm j \pi/4}$. Predict and describe the topological shape of the frequency response magnitude across the spectrum $0 \le \omega \le \pi$.

**Solution:**

The paired coordinates strictly denote a digital Notch Filter architecture designed at the angular center frequency $\omega_0 = \pi/4$.
Because the explicit zeros $z = e^{\pm j \pi/4}$ physically touch the precise perimeter of the unit circle boundary, the filter's output will violently plunge to absolute zero transmission (infinite attenuation) explicitly at frequency $\omega = \pi/4$. 
Meanwhile, placing companion physical poles immediately proximal behind those zeros at $0.9 e^{\pm j \pi/4}$ ensures rapid geometric gain recovery. Vector magnitude ratio calculations prove the attenuation trench remains extremely sharp and narrow. Throughout the remaining vast expanse of the normalized spectrum ($0$ to $\pi$, distinct from $\pi/4$), the vector lengths roughly neutralize each other, locking the geometric frequency magnitude response consistently near unity (a roughly flat transmission plateau).

---

## Chapter 4: Statistical Signal Concepts: Advanced Convolution and Correlation

10 worked examples.

---

### Q4.1

Employ the frequency-convolution theorem to establish the rigorous continuous-time Fourier transform for the signal $y(t) = x(t) \cos(\omega_c t)$.

**Solution:**

By the frequency-convolution modulation theorem, multiplying signals in time dictates convolution of their respective spectra in frequency, scaled by $\frac{1}{2\pi}$.
$Y(\omega) = \frac{1}{2\pi} \left[ X(\omega) * \mathcal{F}\{\cos(\omega_c t)\} \right]$.
The Fourier transform of the carrier evaluates strictly to impulses: $\mathcal{F}\{\cos(\omega_c t)\} = \pi \left[ \delta(\omega - \omega_c) + \delta(\omega + \omega_c) \right]$.
Applying the convolution integral with impulses strictly executes frequency shifting:
$Y(\omega) = \frac{1}{2\pi} \left[ X(\omega) * \left( \pi \delta(\omega - \omega_c) + \pi \delta(\omega + \omega_c) \right) \right] = \frac{1}{2} \left[ X(\omega - \omega_c) + X(\omega + \omega_c) \right]$.
This confirms the classic double-sideband amplitude modulation spectral mapping.

---

### Q4.2

Define the statistical autocorrelation function $R_{XX}(\tau)$ for a Wide-Sense Stationary random process. Execute a mathematical proof demonstrating that $R_{XX}(\tau)$ exhibits absolute even symmetry.

**Solution:**

The statistical autocorrelation for a real WSS random process is defined by the expected value across any arbitrary time lag:
$R_{XX}(\tau) = E[X(t+\tau)X(t)]$.
To test for even symmetry, evaluate the function precisely at negative lag ($-\tau$):
$R_{XX}(-\tau) = E[X(t - \tau)X(t)]$.
Because the process is explicitly Wide-Sense Stationary, the expectation relies solely on the absolute separation between the two observation instants, oblivious to the absolute timeline. Define a dummy time variable translation $t' = t - \tau$. 
Substituting $t'$ provides $t = t' + \tau$.
$R_{XX}(-\tau) = E[X(t')X(t' + \tau)]$.
By the commutative property of scalar algebraic multiplication inside the expectation operand:
$E[X(t')X(t' + \tau)] = E[X(t' + \tau)X(t')] = R_{XX}(\tau)$.
Thus, $R_{XX}(-\tau) = R_{XX}(\tau)$, proving strict even symmetry.

---

### Q4.3

A continuous energy signal $x(t) = e^{-3t}u(t)$ is passed into a matched filter. Analytically derive the impulse response $h(t)$ of the matched filter if the target evaluation period is fixed at $T = 2$ seconds.

**Solution:**

The matched filter requires synthesizing an impulse response that geometrically mirrors the anticipated target pattern chronologically and delays it strictly by the selected observation instant $T$.
The defining relation is $h(t) = \eta(T - t)$.
Substitute the target signal geometry $\eta(t) = e^{-3t}u(t)$ and the delay $T = 2$:
$h(t) = e^{-3(2 - t)}u(2 - t) = e^{-6 + 3t} u(-(t - 2))$.
The bounding operation $u(-(t-2))$ physically dictates the matched filter possesses an anti-causal left-sided support structure completely truncating at $t=2$.

---

### Q4.4

Calculate the exact deterministic auto-correlation function $r_{xx}(\tau)$ for the infinite power signal $x(t) = A \sin(\omega_0 t)$.

**Solution:**

For a periodic power signal, the autocorrelation calculates utilizing the time-averaged integral across a single infinite limit constraint, or explicitly over one fundamental period $T_0 = 2\pi/\omega_0$:
$r_{xx}(\tau) = \frac{1}{T_0} \int_{0}^{T_0} \left( A \sin(\omega_0 t) \right) \left( A \sin(\omega_0(t - \tau)) \right) dt$.
Extract the constant $A^2$ and employ the trigonometric identity $\sin(\alpha)\sin(\beta) = \frac{1}{2}[\cos(\alpha - \beta) - \cos(\alpha + \beta)]$:
$r_{xx}(\tau) = \frac{A^2}{2T_0} \int_{0}^{T_0} \left[ \cos(\omega_0 \tau) - \cos(2\omega_0 t - \omega_0 \tau) \right] dt$.
The second term integrates a pure double-frequency sinusoid over a full integer period, which universally evaluates to strictly zero enclosed area.
$r_{xx}(\tau) = \frac{A^2}{2T_0} \left[ t \cos(\omega_0 \tau) \right]_{0}^{T_0} = \frac{A^2}{2T_0} [T_0 \cos(\omega_0 \tau)] = \frac{A^2}{2} \cos(\omega_0 \tau)$.
The autocorrelation of a sine wave evaluates uniquely to a cosine wave peaking at zero lag.

---

### Q4.5

Utilize the Wiener-Khinchin theorem to determine the Power Spectral Density (PSD) $S_{XX}(\omega)$ of a WSS random process possessing the autocorrelation function $R_{XX}(\tau) = e^{-\alpha|\tau|}$ where $\alpha > 0$.

**Solution:**

The Wiener-Khinchin theorem forces PSD evaluation strictly via the continuous-time Fourier transform mapping of the autocorrelation sequence:
$S_{XX}(\omega) = \int_{-\infty}^{\infty} R_{XX}(\tau) e^{-j\omega \tau} d\tau = \int_{-\infty}^{\infty} e^{-\alpha|\tau|} e^{-j\omega \tau} d\tau$.
Separate the absolute value bounds physically into anti-causal and causal integration intervals:
$S_{XX}(\omega) = \int_{-\infty}^{0} e^{\alpha \tau} e^{-j\omega \tau} d\tau + \int_{0}^{\infty} e^{-\alpha \tau} e^{-j\omega \tau} d\tau$.
$S_{XX}(\omega) = \left[ \frac{e^{(\alpha - j\omega)\tau}}{\alpha - j\omega} \right]_{-\infty}^{0} + \left[ \frac{e^{-(\alpha + j\omega)\tau}}{-(\alpha + j\omega)} \right]_{0}^{\infty}$.
Because $\alpha > 0$, boundary limits traversing toward infinity crush cleanly to zero:
$S_{XX}(\omega) = \left( \frac{1}{\alpha - j\omega} - 0 \right) + \left( 0 - \frac{1}{-(\alpha + j\omega)} \right) = \frac{1}{\alpha - j\omega} + \frac{1}{\alpha + j\omega}$.
Unifying fractions yields: $S_{XX}(\omega) = \frac{(\alpha + j\omega) + (\alpha - j\omega)}{(\alpha - j\omega)(\alpha + j\omega)} = \frac{2\alpha}{\alpha^2 + \omega^2}$.

---

### Q4.6

A discrete-time radar pulse sequence is transmitted as $p[n] = \{1, 1, 1, -1\}$. The returned signal array reflects as $v[n] = \{0, 0, 0, 0, 0.5, 0.5, 0.5, -0.5\}$. Calculate the discrete cross-correlation $r_{vp}[m]$ and identify the integer lag parameter $m$ defining the target location.

**Solution:**

Discrete cross-correlation evaluates the sliding summation product $r_{vp}[m] = \sum_{n} v[n]p[n-m]$. 
Observing the sequences, the target pattern $p = \{1, 1, 1, -1\}$ is scaled by an attenuation of $0.5$ and injected directly into $v[n]$ starting explicitly at position index $n = 4$. 
Aligning the arrays physically to test overlap limits:
At lag $m=4$, the shifted vector $p[n-4]$ maps exactly onto indices 4, 5, 6, 7. 
$r_{vp} = (0.5)(1) + (0.5)(1) + (0.5)(1) + (-0.5)(-1) = 0.5 + 0.5 + 0.5 + 0.5 = 2.0$.
Since the sequence $p[n]$ holds total unscaled energy $\sum |p|^2 = 4$, evaluating the overlap precisely at $m=4$ delivers the theoretical maximum bounded correlation peak $2.0$ ($0.5 \times 4$). Thus, the target radar distance maps unambiguously to exactly $m=4$ sample units.

---

### Q4.7

Prove the fundamental bound $|r_{xy}(\tau)| \le \sqrt{r_{xx}(0)r_{yy}(0)}$ for two continuous energy signals utilizing the integration properties of squared magnitude combinations.

**Solution:**

Construct a generic bounded energy integral mapping the magnitude difference between two arbitrary scaled energy signals:
$\int |x(t) - c \cdot y(t-\tau)|^2 dt \ge 0$ for any arbitrary complex scaling constant $c$.
Expanding the squared magnitude algebraically ensures:
$\int |x(t)|^2 dt - c \int x(t)y^*(t-\tau)dt - c^* \int x^*(t)y(t-\tau)dt + |c|^2 \int |y(t-\tau)|^2 dt \ge 0$.
Substitute explicit correlation definitions:
$r_{xx}(0) - c \cdot r_{xy}(\tau) - c^* \cdot r_{yx}(-\tau) + |c|^2 r_{yy}(0) \ge 0$.
Select the optimizing scaling constant uniquely minimizing the bound: $c = r_{yx}(-\tau) / r_{yy}(0)$.
$r_{xx}(0) - \frac{|r_{xy}(\tau)|^2}{r_{yy}(0)} - \frac{|r_{yx}(-\tau)|^2}{r_{yy}(0)} + \frac{|r_{yx}(-\tau)|^2}{r_{yy}(0)} \ge 0$.
Simplifying enforces: $r_{xx}(0) - \frac{|r_{xy}(\tau)|^2}{r_{yy}(0)} \ge 0$.
Rearranging forces the isolated inequality $|r_{xy}(\tau)|^2 \le r_{xx}(0)r_{yy}(0)$. Taking the absolute square root completes the fundamental proof bounds establishing Cauchy-Schwarz validation.

---

### Q4.8

Construct the autocorrelation matrix $\mathbf{R}_x$ for a discrete random process vector size $M=3$, given $R_{XX} = 5$, $R_{XX} = 2$, and $R_{XX} = 0.5$. Verify its Toeplitz architecture explicitly.

**Solution:**

The $M \times M$ autocorrelation matrix evaluates index shifts corresponding purely to row and column displacement mapping $R_{XX}[|row - col|]$ due to WSS properties and reality constraints.
For matrix size $3 \times 3$, coordinate rows $i \in \{0, 1, 2\}$ and columns $j \in \{0, 1, 2\}$ dictating lags $m = |i - j|$:
$\mathbf{R}_x = \begin{bmatrix} 
R_{XX} & R_{XX} & R_{XX} \\ 
R_{XX} & R_{XX} & R_{XX} \\ 
R_{XX} & R_{XX} & R_{XX} 
\end{bmatrix}$
Substitute explicit values:
$\mathbf{R}_x = \begin{bmatrix} 
5 & 2 & 0.5 \\ 
2 & 5 & 2 \\ 
0.5 & 2 & 5 
\end{bmatrix}$
The main leading diagonal strictly contains identical constant elements $5$. The subsequent off-diagonals contain uniform elements $2$, and the outermost corners contain uniform $0.5$. The elements are constant purely along every descending left-to-right diagonal slice, verifying absolutely its formal Toeplitz structure classification.

---

### Q4.9

Determine the continuous cross-correlation function $r_{xy}(\tau)$ between two identical rectangular pulses $x(t) = rect(t/2)$ and $y(t) = rect((t-3)/2)$.

**Solution:**

Cross-correlation isolates the sliding boundary integral $r_{xy}(\tau) = \int x(t)y(t-\tau)dt$.
Both given pulses are identical rectangular shapes of fundamental width $T = 2$, but $y(t)$ is statically delayed by $3$ seconds relative to the origin coordinate system framing $x(t)$.
The autocorrelation of the base unshifted rectangular pulse $x(t) = rect(t/2)$ forms a triangular pulse apexing perfectly at origin $\tau = 0$, defined fundamentally as $r_{xx}(\tau) = 2 \Delta(\tau/2)$ where $2$ evaluates maximum overlap area.
Because cross-correlation explicitly integrates delayed signal boundaries linearly without flipping shapes, $r_{xy}(\tau) = r_{xx}(\tau - t_d)$. 
Substituting the known constant displacement $t_d = 3$ translates the evaluation to:
$r_{xy}(\tau) = 2 \Delta\left(\frac{\tau - 3}{2}\right)$.
The result evaluates as a perfectly symmetric triangular geometric pulse holding base width 4, peak amplitude 2, localized distinctly centered at exactly $\tau = 3$.

---

### Q4.10

Analyze the relationship between linear convolution and correlation. If a deterministic signal $x(t)$ possesses an even symmetry such that $x(t) = x(-t)$, prove that the convolution $x(t) * x(t)$ evaluates perfectly identical to its autocorrelation $r_{xx}(\tau)$.

**Solution:**

By fundamental mathematical definition, the convolution integral flips and slides one bounded function against another:
$y(t) = x(t) * x(t) = \int x(\lambda) x(t - \lambda) d\lambda$.
Similarly, the unscaled auto-correlation formula dictates sliding a function purely without evaluating geometric reversal:
$r_{xx}(\tau) = \int x(\lambda) x(\lambda - \tau) d\lambda$.
In convolution, if the designated signal intrinsically possesses strict even symmetry, the time-reversal action becomes mathematically meaningless because folding an even signal completely preserves its geometric boundaries: $x(-\lambda) = x(\lambda)$. 
Substituting $x(t - \lambda) = x(-(t - \lambda)) = x(\lambda - t)$ directly inside the convolution framework forces the expression to identically match:
$y(t) = \int x(\lambda) x(\lambda - t) d\lambda$.
By direct variable substitution mapping continuous evaluation, $y(t) = r_{xx}(t)$. This explicitly proves that convolving any strictly even bounded signal with itself generates an exact identical structural output identically matching its own autocorrelation trace.

---

## Chapter 5: Fourier Analysis, Frequency Response, and Filter Design

30 worked examples.

---

### Q5.1

Formally define the orthogonality property for continuous-time complex exponential basis functions. Execute a rigorous mathematical proof demonstrating that $\phi_m(t) = e^{jm\omega_0 t}$ and $\phi_n(t) = e^{jn\omega_0 t}$ are orthogonal over the interval $[0, T_0]$.

**Solution:**

Two complex basis functions $\phi_m(t)$ and $\phi_n(t)$ are orthogonal over an interval $T_0$ if the integral of their product (with one complex conjugated) strictly equals zero for $m \neq n$.
To prove this for $\phi_k(t) = e^{jk\omega_0 t}$ where $\omega_0 = 2\pi/T_0$:
Evaluate the integral $I = \int_{0}^{T_0} e^{jm\omega_0 t} \left(e^{jn\omega_0 t}\right)^* dt$.
Taking the complex conjugate gives $e^{-jn\omega_0 t}$. Thus, $I = \int_{0}^{T_0} e^{j(m-n)\omega_0 t} dt$.
Case 1: If $m = n$, then $(m-n) = 0$. The integrand evaluates to $e^0 = 1$. The integral is $\int_{0}^{T_0} 1 dt = T_0$.
Case 2: If $m \neq n$, we evaluate the exponential integration analytically:
$I = \left[ \frac{e^{j(m-n)\omega_0 t}}{j(m-n)\omega_0} \right]_{0}^{T_0} = \frac{e^{j(m-n)\omega_0 T_0} - 1}{j(m-n)\omega_0}$.
Substituting $\omega_0 T_0 = 2\pi$ yields: $e^{j(m-n)2\pi} - 1$.
Because $(m-n)$ is strictly a non-zero integer, $e^{j(integer)2\pi}$ evaluates identically to $1$. 
Thus, the numerator is $1 - 1 = 0$, satisfying the strict orthogonality condition.

---

### Q5.2

An LTI system is driven by the periodic continuous-time signal $x(t) = \cos(\omega_0 t) + \sin(2\omega_0 t)$. Analytically derive the complex exponential Continuous-Time Fourier Series (CTFS) coefficients $D_k$ for this signal.

**Solution:**

Expand the signal $x(t) = \cos(\omega_0 t) + \sin(2\omega_0 t)$ exclusively using Euler's identity:
$x(t) = \frac{1}{2}\left( e^{j\omega_0 t} + e^{-j\omega_0 t} \right) + \frac{1}{2j}\left( e^{j2\omega_0 t} - e^{-j2\omega_0 t} \right)$.
Convert the $1/j$ terms to $-j$:
$x(t) = \frac{1}{2} e^{j(1)\omega_0 t} + \frac{1}{2} e^{j(-1)\omega_0 t} - \frac{j}{2} e^{j(2)\omega_0 t} + \frac{j}{2} e^{j(-2)\omega_0 t}$.
By equating this structurally to the complex Fourier series synthesis formula $x(t) = \sum_{k=-\infty}^{\infty} D_k e^{jk\omega_0 t}$, we extract the coefficients directly by inspection mapping the $k$ index to the exponential multiplier:
$D_1 = 1/2$
$D_{-1} = 1/2$
$D_2 = -j/2$
$D_{-2} = j/2$
All other coefficients $D_k = 0$.

---

### Q5.3

A periodic rectangular pulse train $x(t)$ with period $T_0$, amplitude $A$, and width $\tau$ is centered at the origin, yielding CTFS coefficients $D_n = \frac{A\tau}{T_0} sinc(\frac{n\omega_0 \tau}{2})$. If the entire pulse train is rigidly delayed by $t_0 = T_0/4$, calculate the explicit closed-form expression for the new Fourier coefficients $D'_n$.

**Solution:**

The time-shifting property of the CTFS dictates that a delay of $t_0$ in the time domain corresponds explicitly to multiplying the original spectral coefficients $D_n$ by a complex exponential phase shifter $e^{-jn\omega_0 t_0}$.
The new coefficients $D'_n$ are mathematically defined as:
$D'_n = D_n e^{-jn\omega_0 t_0}$.
Given $D_n = \frac{A\tau}{T_0} sinc\left(\frac{n\omega_0 \tau}{2}\right)$ and the defined delay parameter $t_0 = T_0/4$, we substitute the fundamental relationship $\omega_0 T_0 = 2\pi$:
$e^{-jn\omega_0 (T_0/4)} = e^{-jn(2\pi)/4} = e^{-jn\pi/2}$.
Therefore, the closed-form expression for the delayed spectrum is:
$D'_n = \frac{A\tau}{T_0} sinc\left(\frac{n\omega_0 \tau}{2}\right) e^{-jn\pi/2}$.
The magnitude spectrum remains rigorously identical, while a linear phase vector of $-n\pi/2$ radians is algebraically superimposed.

---

### Q5.4

Provide a comprehensive technical discussion on the Gibbs phenomenon. What is the precise numerical threshold of the overshoot percentage? Does increasing the number of truncated harmonic terms $N$ in the approximation sequence reduce the maximum amplitude of this overshoot?

**Solution:**

The Gibbs phenomenon describes the oscillatory ringing that manifests when a discontinuous periodic signal is mathematically approximated utilizing a truncated, finite set of Fourier harmonic components. Due to the non-uniform convergence of the series at abrupt jump boundaries, the approximation consistently overshoots the true geometric value of the signal. 
The absolute numerical threshold of this overshoot converges mathematically to approximately 9\% of the magnitude of the respective jump discontinuity.
Critically, arbitrarily increasing the number of truncated harmonic terms $N$ toward infinity does NOT reduce the peak amplitude of this 9\% overshoot. Increasing $N$ solely forces the spatial frequency of the ringing to intensify, subsequently compressing the physical width of the ripple tightly against the vertical discontinuity axis, but the absolute magnitude of the overshoot remains perpetually locked at $\approx 9\%$.

---

### Q5.5

State the three strict Dirichlet conditions that a continuous-time periodic signal must satisfy to guarantee the convergence of its infinite Fourier series representation.

**Solution:**

To absolutely guarantee the analytical convergence of an infinite Fourier series approximation to the physical signal $x(t)$, the signal must rigorously satisfy the three Dirichlet constraints over any single fundamental period $T_0$:
1. Absolute Integrability: The area under the absolute envelope of the signal must evaluate to a finite constant: $\int_{T_0} |x(t)| dt < \infty$.
2. Finite Extrema: The waveform must exhibit a strictly finite number of local maxima and minima within one period.
3. Finite Discontinuities: The waveform may only possess a finite number of jump discontinuities within one period, and the absolute geometric magnitude of every single discontinuity must be strictly bounded and finite.

---

### Q5.6

Formulate the mathematical rationale explaining why the Continuous-Time Fourier Series mandates an infinite number of harmonic coefficients ($k$ from $-\infty$ to $\infty$), whereas the Discrete-Time Fourier Series (DTFS) for a periodic sequence of length $N$ requires exclusively exactly $N$ distinct coefficients.

**Solution:**

In the continuous-time domain, the harmonic basis functions $e^{jk\omega_0 t}$ evaluate to uniquely distinct complex exponential trajectories for every single integer value of $k$ from $-\infty$ to $\infty$. Consequently, characterizing a continuous signal demands infinite dimensions.
Conversely, discrete-time basis functions $e^{jk\Omega_0 n}$ are evaluated exclusively at integer time intervals $n$. If the fundamental period is bounded by an integer $N$ such that $\Omega_0 = 2\pi/N$, then evaluating the $(k+N)$-th harmonic yields $e^{j(k+N)\Omega_0 n} = e^{jk\Omega_0 n} \cdot e^{jN(2\pi/N)n} = e^{jk\Omega_0 n} \cdot e^{j2\pi n}$. Because $n$ is unconditionally an integer, $e^{j2\pi n}$ perpetually evaluates to exactly 1. Thus, $e^{j(k+N)\Omega_0 n} = e^{jk\Omega_0 n}$. The discrete harmonics are explicitly periodic. Expanding beyond $N$ contiguous indices merely regenerates exact duplicate basis vectors, artificially creating redundant information. Thus, the DTFS mandates strictly $N$ distinct coefficients.

---

### Q5.7

Determine the fundamental period $N$ and analytically calculate the complete set of DTFS coefficients $X_k$ for the discrete-time sequence $x[n] = \sin\left(\frac{2\pi n}{5}\right)$ within the fundamental bounds $0 \le k \le N-1$.

**Solution:**

Extract the fundamental parameters from $x[n] = \sin\left(\frac{2\pi n}{5}\right)$.
The frequency is $\Omega_0 = 2\pi/5$. The fundamental period is definitively $N = 2\pi/\Omega_0 = 5$. The DTFS will formulate precisely 5 indices: $k \in \{0, 1, 2, 3, 4\}$.
Expand using Euler's identity:
$x[n] = \frac{1}{2j} e^{j\frac{2\pi}{5}n} - \frac{1}{2j} e^{-j\frac{2\pi}{5}n} = \frac{1}{2j} e^{j(1)\Omega_0 n} - \frac{1}{2j} e^{j(-1)\Omega_0 n}$.
Match against the synthesis vector $x[n] = \sum_{k=0}^{4} X_k e^{jk\Omega_0 n}$.
For $k=1$, the amplitude aligns directly: $X_1 = \frac{1}{2j} = -j/2$.
For $k=-1$, we employ the inherent DTFS periodicity identity $X_k = X_{k+N}$. Therefore, the coefficient aligns mathematically to $X_{-1} = X_{-1+5} = X_4$. Thus, $X_4 = -\frac{1}{2j} = j/2$.
All other harmonics are absent. The total array evaluates precisely to:
$X_0 = 0$, $X_1 = -j/2$, $X_2 = 0$, $X_3 = 0$, $X_4 = j/2$.

---

### Q5.8

Define Parseval's theorem for continuous-time periodic signals. Utilize this theorem to evaluate the total average power $P_{avg}$ of a periodic signal defined exclusively by the non-zero Fourier coefficients $D_0 = 4$, $D_1 = 3j$, $D_{-1} = -3j$, $D_2 = 2$, and $D_{-2} = 2$.

**Solution:**

Parseval's theorem rigorously maps the principle of total energy conservation between geometric and spectral spaces. It declares that the total average power measured in the chronological time domain equates precisely to the algebraic sum of the squared absolute magnitudes of all harmonic Fourier coefficients in the frequency domain:
$P_{avg} = \sum_{n=-\infty}^{\infty} |D_n|^2$.
For the specified operational spectrum, isolate the absolute magnitudes of the non-zero parameters:
$|D_0| = |4| = 4 \implies |D_0|^2 = 16$.
$|D_1| = |3j| = 3 \implies |D_1|^2 = 9$.
$|D_{-1}| = |-3j| = 3 \implies |D_{-1}|^2 = 9$.
$|D_2| = |2| = 2 \implies |D_2|^2 = 4$.
$|D_{-2}| = |2| = 2 \implies |D_{-2}|^2 = 4$.
Summing the individual harmonic power yields:
$P_{avg} = 16 + 9 + 9 + 4 + 4 = 42$ Watts (or normalized power units).

---

### Q5.9

Analyze the structural impact of waveform symmetries on CTFS coefficients. Specifically, declare the required mathematical properties of the coefficients $a_k$, $b_k$, and $D_k$ if the time-domain signal exhibits strict odd symmetry.

**Solution:**

A continuous-time signal exhibits strict odd symmetry if its spatial geometry mirrors inversely across the origin: $x(t) = -x(-t)$. 
When expanding an odd signal into the trigonometric Fourier series $x(t) = a_0 + \sum [a_k \cos(k\omega_0 t) + b_k \sin(k\omega_0 t)]$, the product of the odd function $x(t)$ against the even basis function $\cos(k\omega_0 t)$ evaluates globally as an odd product. Integrating any strictly odd product across a symmetric period bounds unconditionally to zero. Consequently, all cosine amplitudes $a_k = 0$, and the DC offset $a_0 = 0$. The signal reconstructs entirely from sinusoidal basis elements $b_k$.
When mapping to the complex exponential framework via $D_k = \frac{1}{2}(a_k - jb_k)$, substituting the nullified $a_k$ forces $D_k = -j \frac{b_k}{2}$. Therefore, the complex coefficients $D_k$ for any odd symmetric signal are universally guaranteed to be strictly and purely imaginary parameters.

---

### Q5.10

Contrast the periodicity properties of the time-domain signals and their respective frequency-domain representations for both continuous-time and discrete-time architectures. Specifically, evaluate if $D_k$ (CTFS) and $X_k$ (DTFS) are periodic in the frequency index $k$.

**Solution:**

For continuous-time systems: The original time-domain signal $x(t)$ is perpetually periodic with fundamental interval $T_0$. However, its corresponding spectral sequence evaluated via the CTFS generates complex coefficients $D_k$ that traverse an infinite, non-repeating algebraic trajectory from $-\infty$ to $\infty$. The sequence $D_k$ inherently possesses NO frequency-domain periodicity.
For discrete-time systems: The original discrete time sequence $x[n]$ is periodic bounding across $N$ physical samples. Crucially, due to fundamental alias phenomena within discrete exponential vectors, its corresponding frequency-domain representation evaluated via the DTFS formulates a coefficient array $X_k$ that is ALSO rigorously periodic with identical integer period $N$ (i.e., $X_{k+N} = X_k$). Both analytical domains display symmetric structural periodicity.

---

### Q5.11

Define the explicit analytical integral required to calculate the Continuous-Time Fourier Transform (CTFT) of an aperiodic signal $x(t)$. Explain the mathematical function of the complex exponential basis $e^{-j\omega t}$ within this integral.

**Solution:**

The CTFT is mathematically calculated using the analysis integral: $X(\omega) = \int_{-\infty}^{\infty} x(t) e^{-j\omega t} dt$. The complex exponential basis function $e^{-j\omega t}$ serves to probe the signal $x(t)$ at every possible continuous angular frequency $\omega$. By integrating the product of the signal and this everlasting sinusoid from $-\infty$ to $\infty$, the transform rigorously extracts the degree of correlation (both amplitude mapping and phase alignment) between the signal and that specific frequency component.

---

### Q5.12

Contrast the spectral boundaries of the CTFT and the DTFT. Why is the DTFT spectrum inherently constrained to be periodic with a period of $2\pi$, while the CTFT spectrum of an aperiodic signal is generally aperiodic?

**Solution:**

The CTFT maps a continuous-time aperiodic signal onto continuous frequency basis functions $e^{j\omega t}$, which represent unique, distinct oscillating trajectories for all values from $-\infty$ to $\infty$. Thus, the CTFT spectrum spans aperiodic infinity. Conversely, the DTFT maps a discrete sequence sampled at integer indices $n$ onto basis functions $e^{j\Omega n}$. Because $n$ is constrained strictly to integers, evaluating the frequency at $\Omega + 2\pi$ generates $e^{j(\Omega + 2\pi)n} = e^{j\Omega n} e^{j2\pi n}$. Since $e^{j2\pi n} = 1$ identically for all integers, the exponential bases themselves are explicitly periodic. This forces the resulting DTFT continuous spectrum to endlessly replicate itself identically every $2\pi$ radians.

---

### Q5.13

State the synthesis equation (Inverse DTFT) for recovering a discrete-time sequence $x[n]$ from its continuous spectrum $X(\Omega)$. Defend the utilization of finite integration bounds such as $[-\pi, \pi]$ rather than $[-\infty, \infty]$.

**Solution:**

The IDTFT synthesis equation is: $x[n] = \frac{1}{2\pi} \int_{-\pi}^{\pi} X(\Omega) e^{j\Omega n} d\Omega$. Finite integration bounds (such as $[-\pi, \pi]$ spanning precisely $2\pi$) are mandated because the DTFT spectrum $X(\Omega)$ is infinitely periodic with a fundamental period of exactly $2\pi$. Integrating over an infinite boundary from $-\infty$ to $\infty$ would sum redundant periods infinitely, leading to gross divergence. A single period encapsulates the entirety of the unique spectral information.

---

### Q5.14

An analog signal $x(t)$ with a bounded frequency spectrum $X(\omega)$ is subjected to a rigid temporal delay of $t_0 = 5$ seconds. Detail the precise geometric effects this delay will impose upon the magnitude spectrum $|X(\omega)|$ and the phase spectrum $\angle X(\omega)$.

**Solution:**

According to the time-shifting property of the Fourier Transform, translating a signal in time structurally multiplies its frequency spectrum by a complex exponential $e^{-j\omega t_0}$. Consequently, the magnitude spectrum remains completely rigid and invariant ($|X(\omega)e^{-j5\omega}| = |X(\omega)|$). However, the phase spectrum is fundamentally altered by the superposition of an additive linear phase shift proportional to the delay. The new phase evaluates geometrically to $\angle X(\omega) - 5\omega$ radians.

---

### Q5.15

A rectangular pulse $x(t)$ of duration $T$ possesses a frequency spectrum defined by a standard sinc function. Apply the time-scaling property to logically deduce the structural alteration of the frequency spectrum if the duration of the time-domain pulse is abruptly compressed to $T/4$.

**Solution:**

The time-scaling property dictates that $x(at) \leftrightarrow \frac{1}{|a|} X(\frac{\omega}{a})$. Compressing the physical duration of the rectangular pulse from $T$ to $T/4$ equates to establishing a time-scaling factor of $a = 4$. Geometrically mapping this to the frequency domain requires dividing the spectral magnitude scalar by $4$ and replacing the variable $\omega$ with $\omega/4$. This effectively stretches (expands) the original sinc function bandwidth uniformly outward by a factor of 4, proving the inverse relationship bounding time and frequency localization.

---

### Q5.16

Formulate the frequency-domain relationship governing the output $Y(\omega)$ of an LTI system stimulated by an input $X(\omega)$, assuming the system possesses an impulse response $h(t)$. What time-domain operation does this simple algebraic relationship replace?

**Solution:**

The frequency-domain relationship maps strictly as $Y(\omega) = X(\omega)H(\omega)$, where $H(\omega)$ represents the Continuous-Time Fourier Transform of the system's impulse response $h(t)$. This highly efficient, point-by-point algebraic scalar multiplication explicitly replaces the mathematically intensive operation of continuous linear convolution $y(t) = \int x(\tau)h(t-\tau)d\tau$ mandated within the chronological time domain.

---

### Q5.17

State Parseval's theorem for continuous-time energy signals. What specific physical metric does the squared magnitude spectrum $|X(\omega)|^2$ quantify as a consequence of this theorem?

**Solution:**

Parseval's theorem asserts that $\int_{-\infty}^{\infty} |x(t)|^2 dt = \frac{1}{2\pi} \int_{-\infty}^{\infty} |X(\omega)|^2 d\omega$. This validates the fundamental law of energy conservation spanning the two dimensional domains. Consequently, the squared magnitude spectrum $|X(\omega)|^2$ physically quantifies the Energy Spectral Density (ESD), explicitly denoting how the signal's total absolute energy is systematically distributed as a function of the frequency continuum.

---

### Q5.18

A discrete-time signal $x[n]$ is defined as strictly real-valued. Articulate the Hermitian symmetry properties this condition physically enforces upon the magnitude spectrum $|X(\Omega)|$ and the phase spectrum $\angle X(\Omega)$ with respect to positive and negative frequencies.

**Solution:**

When the discrete time-sequence $x[n]$ is restricted to purely real values, the complex DTFT spectrum structurally enforces Hermitian conjugate symmetry, yielding $X(-\Omega) = X^*(\Omega)$. This rigorously demands that the magnitude spectrum must evaluate as a geometrically even function ($|X(-\Omega)| = |X(\Omega)|$) symmetric across the vertical origin axis. Simultaneously, it demands the phase spectrum evaluate as an odd function ($\angle X(-\Omega) = -\angle X(\Omega)$), achieving rotational anti-symmetry mapping through the origin.

---

### Q5.19

A discrete-time aperiodic sequence $x[n]$ is processed utilizing the DTFT. Does the resultant spectrum $X(\Omega)$ exist exclusively at discrete harmonic frequencies, or does it occupy a continuous frequency variable? Provide a theoretical justification.

**Solution:**

The resultant DTFT spectrum $X(\Omega)$ occupies a continuous frequency variable ranging fundamentally from $-\pi \le \Omega \le \pi$. A discrete harmonic spectrum (displaying isolated lines) is strictly generated only if the time-domain signal inherently exhibits infinite periodic replication (as modeled by Fourier Series). Because the specified sequence $x[n]$ is definitively aperiodic and of finite physical structure, projecting it into the frequency domain requires a continuous continuum of varying exponential frequencies to accurately synthesize its transient, unrepeated temporal envelope.

---

### Q5.20

Detail the three strict Dirichlet conditions that a continuous-time signal $x(t)$ must successfully satisfy to absolutely guarantee the mathematical convergence of its Continuous-Time Fourier Transform integral.

**Solution:**

To absolutely guarantee the analytical convergence of the infinite CTFT integration toward a bounded continuous function, $x(t)$ must rigidly satisfy the three Dirichlet conditions:
1. Absolute Integrability: The total area bounded under the absolute magnitude of the signal must strictly evaluate to a finite constant: $\int_{-\infty}^{\infty} |x(t)| dt < \infty$.
2. Finite Extrema: The geometric waveform must exhibit only a finite number of localized maxima and minima bounds within any specific finite temporal segment.
3. Finite Discontinuities: The waveform may only harbor a strictly finite amount of jump discontinuities over any bounded interval, and the absolute spatial leap of every distinct discontinuity must remain definitively finite.

---

### Q5.21

State the absolute analytical definition of the magnitude response $|H(j\omega)|$ and the phase response $\angle H(j\omega)$ of a continuous-time LTI system with transfer function $H(s)$. Explain their independent physical effects on a steady-state sinusoidal input.

**Solution:**

Evaluating the generalized transfer function $H(s)$ exclusively along the imaginary axis $s=j\omega$ yields the continuous frequency response $H(j\omega)$. 
The magnitude response $|H(j\omega)|$ acts as a frequency-dependent scalar gain parameter; it explicitly amplifies or attenuates the amplitude of a sinusoidal input based strictly upon its localized frequency.
The phase response $\angle H(j\omega)$ imparts a frequency-dependent angular shift parameter; it translates the relative timing sequence of the sinusoidal input wave strictly backward or forward against the absolute time axis. 
Combined, an input $A \cos(\omega t)$ maps flawlessly into the output $A|H(j\omega)| \cos(\omega t + \angle H(j\omega))$.

---

### Q5.22

Formulate the asymptotic magnitude characteristics of a Bode plot evaluated for a simple first-order highpass filter. At what precise decibel level does the exact magnitude response intersect the corner frequency $\omega_0$?

**Solution:**

A simple first-order highpass filter possesses a zero at the origin ($s=0$) and a pole at $\omega_0$. On a logarithmic Bode plot, the magnitude response is asymptotically approximated by two rigid lines.
The low-frequency asymptote ($\omega \ll \omega_0$) originates from minus infinity and travels dynamically upward at a positive continuous slope of exactly $+20$ dB per decade.
The high-frequency asymptote ($\omega \gg \omega_0$) is a perfectly horizontal, flat line traversing infinitely at 0 dB.
At the exact intersection mapped by the geometric corner frequency $\omega_0$, the accurate true magnitude response resides explicitly at $-3$ dB, residing precisely below the intersection junction of the two asymptotic boundary lines.

---

### Q5.23

Elaborate strictly on the geometric constraints mapping an ideal lowpass filter. Why does the phase response of such an ideal construct demand absolute linearity defined by $-\omega t_d$?

**Solution:**

An ideal lowpass filter requires the magnitude response $|H(j\omega)|$ to evaluate identically to 1 exclusively within the passband limits $(-\omega_c < \omega < \omega_c)$, and identically to 0 universally across the infinite stopband. 
The phase response demands strict mathematical linearity, defined as $\angle H(j\omega) = -\omega t_d$. This linearity enforces that the absolute group delay, computed structurally via the derivative $-\frac{d}{d\omega}\angle H(j\omega)$, evaluates smoothly to a constant temporal translation parameter $t_d$. A purely constant temporal delay perfectly guarantees that every localized frequency harmonic constituting the input signal maintains exact synchronized alignment, preserving the input waveform entirely without morphological phase distortion.

---

### Q5.24

Provide mathematical proof detailing why an ideal frequency-selective bandpass filter cannot be physically synthesized utilizing real-world electronic components. State the specific analytical frequency-domain criterion it directly violates.

**Solution:**

Physical realization of an analog filter fundamentally mandates causality; the impulse response must not originate preceding the $t=0$ boundary limit.
Evaluating the inverse Fourier transform of an ideal geometric bandpass filter extracts a mapping structured by continuous sinc functions. Sinc functions hold infinitely extending bounds in both negative and positive time boundaries, establishing a purely noncausal impulse response.
Analytically, to synthesize a valid causal sequence, the geometric magnitude array must rigidly obey the Paley-Wiener absolute criterion: $\int_{-\infty}^{\infty} \frac{|\ln |H(j\omega)||}{1 + \omega^2} d\omega < \infty$.
Because an ideal bandpass filter completely extinguishes transmission across the stopbands, $|H(j\omega)|$ evaluates dynamically to exactly 0. The natural logarithm $\ln(0)$ explodes to negative infinity, explicitly forcing the mandatory integral bound to diverge, permanently rendering the target mathematically and physically unrealizable.

---

### Q5.25

Compare and contrast the structural passband characteristics of a Type I Chebyshev filter versus a Type II Chebyshev filter. Which architecture maintains strict monotonic behavior in the passband?

**Solution:**

The Type I Chebyshev architecture strictly confines its ripple oscillations exclusively within the passband, mapping a jagged magnitude profile up to the cutoff boundary, but structurally guarantees a flawlessly smooth, monotonic attenuation roll-off dropping sharply across the entire continuous stopband.
The Type II Chebyshev architecture conversely enforces a completely smooth, maximally flat monotonic passband profile mirroring Butterworth behavior, but structurally confines rapid, violent magnitude ripple fluctuations strictly throughout the infinite operational stopband limits.

---

### Q5.26

An LTI filter contains system poles defined closely along the imaginary axis at $s = -0.05 \pm j100$, paired with an explicit zero locked at the origin $s = 0$. Identify the explicit frequency-selective classification of this filter and detail the influence of the unassigned zero.

**Solution:**

The topological configuration features a pair of complex conjugate poles stationed heavily underdamped and intensely near the imaginary $j\omega$-axis at $\pm j100$, paired with an explicit zero permanently stationed at the origin $s=0$. 
This configuration mandates a Bandpass Filter. 
The complex poles situated proximate to the $j\omega$-axis induce a massive resonant spike, selectively amplifying signals grouped closely around the exact center frequency $\omega_0 = 100$ rad/s.
The lone unassigned zero placed cleanly at the origin structurally maps the magnitude sequence to exactly 0 at $\omega = 0$, explicitly forcing total attenuation of DC signal parameters and isolating the low-frequency boundary decay.

---

### Q5.27

A system designer is tasked with synthesizing a generic filter capable of aggressive transition band attenuation utilizing the absolute minimum number of passive components. Which standard polynomial approximation should be selected, and what specific degradation in signal quality must be tolerated?

**Solution:**

The designer must strictly deploy an Elliptic (Cauer) filter approximation. 
Elliptic filters utilize Jacobi elliptic relationships to strategically distribute violent mathematical magnitude ripples indiscriminately across both the passband and stopband domains. Releasing the monotonic constraint universally allows the mathematical polynomial structure to produce the absolute sharpest, steepest geometric transition band theoretically valid for any fixed finite polynomial order $N$. This extracts the sharpest edge using the minimal element component array count.
Consequently, the designer must tolerate tremendous nonlinear degradation across the operational phase response contour, potentially injecting catastrophic time-domain shape distortion onto multi-harmonic digital and analog transmission envelopes.

---

### Q5.28

In the context of discrete-time analysis, justify the fundamental cause for the $2\pi$ periodic repetition uniquely observed within the spectral magnitude array of the DTFT filter response $H(e^{j\Omega})$.

**Solution:**

The Discrete-Time Fourier Transform evaluates sequences strictly mapping sampled data boundaries residing exclusively at integer time indices $n$. 
The fundamental complex exponential basis function dictating frequency evaluation constructs as $e^{j\Omega n}$.
By sliding the evaluated frequency variable across a displacement of $2\pi$ parameter units, the equation forms $e^{j(\Omega + 2\pi)n} = e^{j\Omega n} \cdot e^{j2\pi n}$.
Because the sample vector $n$ maintains discrete integer limits forever, the modifying scalar exponent $e^{j2\pi n}$ rigorously evaluates identically to 1 universally. 
Thus, evaluating frequencies offset by $2\pi$ generates duplicate geometric values, explicitly forcing the resultant magnitude DTFT continuous spectrum to endlessly replicate itself identically every $2\pi$ radians.

---

### Q5.29

Analyze the pole-zero interaction formulating a structural Notch (Bandstop) filter. Describe the precise requirement governing the geometric placement of the system zeros.

**Solution:**

A Notch (Bandstop) filter is configured strategically to completely annihilate a unique, targeted frequency $\omega_0$. 
This physical rejection is constructed mathematically by positioning complex conjugate system zeros flawlessly atop the continuous imaginary $j\omega$-axis precisely at spatial locations $s = \pm j\omega_0$. 
When the input signal stimulation matches $\omega_0$, the transfer evaluation collapses to exactly 0 magnitude, triggering infinite decibel rejection. To guarantee standard constant gain universally throughout the remainder of the spectrum, corresponding complex conjugate system poles are deposited directly backward behind the established zeros deep into the left-half geometric stability plane.

---

### Q5.30

Calculate the theoretical low-frequency and high-frequency gain asymptotes (in dB) of a generic second-order Butterworth lowpass filter. What is the fundamental slope parameter mapping the attenuation decay?

**Solution:**

A generic second-order Butterworth lowpass filter possesses an explicit magnitude-squared transfer limit proportional to $\frac{1}{1 + (\omega/\omega_c)^4}$. 
For low frequencies ($\omega \ll \omega_c$), the normalized proportion term dissipates rapidly to zero, bounding the low-frequency logarithmic magnitude strictly along the 0 dB horizontal asymptote constraint.
For high frequencies ($\omega \gg \omega_c$), the exponent dominates heavily, structuring the boundary explicitly to approximate $-20 \log_{10}((\omega/\omega_c)^2)$. 
Because the filter dictates order $N=2$, the mapping establishes a definitive high-frequency slope decay parameter of strictly $-40$ dB per decade (equivalent to $-12$ dB per octave).

---

## Chapter 6: Sampling, Reconstruction, and Practical Applications of Digital Signal Processing

10 worked examples.

---

### Q6.1

Define the mathematical model of ideal impulse-train sampling for a continuous-time signal $x(t)$. Explain how this mathematical multiplication in the time domain explicitly relates to the periodic replication of the signal's spectrum in the frequency domain.

**Solution:**

Ideal impulse-train sampling models the continuous-time signal $x(t)$ being multiplied by an infinite train of Dirac delta impulses, $p(t) = \sum_{n=-\infty}^{\infty} \delta(t - nT_s)$. 
Because the multiplication of two signals in the time domain is mathematically identical to the convolution of their respective Fourier transforms in the frequency domain, the baseband spectrum $X(\omega)$ is convolved with $P(\omega)$ (which is itself an impulse train in the frequency domain). Convolving any spectrum with an impulse train simply copies and shifts the original spectrum to the location of every impulse. This explicitly results in the periodic replication of the original baseband spectrum $X(\omega)$ at infinite integer multiples of the sampling frequency ($0, \pm\omega_s, \pm 2\omega_s \dots$).

---

### Q6.2

State the strict Nyquist-Shannon sampling criterion. If an audio signal possesses a strictly defined maximum frequency of $15$ kHz, determine the absolute minimum sampling frequency required to completely evade spectral aliasing.

**Solution:**

The Nyquist-Shannon sampling criterion rigorously states that to prevent destructive spectral overlap (aliasing) and permit flawless signal reconstruction, the sampling frequency $f_s$ must be strictly greater than twice the maximum frequency component $B$ present in the continuous-time signal ($f_s > 2B$). 
For an audio signal with a maximum bounded frequency of $B = 15$ kHz, the absolute minimum required sampling frequency is $f_s > 2 \times 15$ kHz. Therefore, the sampling rate must strictly exceed $30$ kHz.

---

### Q6.3

A continuous-time signal containing frequency components up to $30$ kHz is sampled uniformly at exactly $40$ kHz. Calculate the folding frequency. Identify exactly where the $30$ kHz component will manifest (alias) within the baseband of the reconstructed digital signal.

**Solution:**

The folding frequency (or Nyquist frequency) acts as the spectral mirror and is defined precisely as $f_s/2$. Given a sampling rate of $f_s = 40$ kHz, the folding frequency evaluates to $20$ kHz.
Because the $30$ kHz component strictly exceeds the $20$ kHz folding boundary, it will experience aliasing. The aliased frequency manifests at $|f_{sampled} - f_s|$. Evaluating $|30 kHz - 40 kHz| = |-10 kHz| = 10 kHz$.
Thus, the $30$ kHz high-frequency component will destructively impersonate a $10$ kHz baseband component in the reconstructed digital signal.

---

### Q6.4

Provide a comprehensive technical explanation dictating the necessity of an analog anti-aliasing filter in a digital signal processing architecture. Where exactly is it situated in the signal flow, and what must its ideal cutoff frequency be?

**Solution:**

Real-world analog signals are never perfectly band-limited; they inherently harbor high-frequency noise and transient spikes that extend indefinitely across the spectrum. If these unrestricted high frequencies are allowed to enter the sampler, they will irrevocably alias into the operational baseband, permanently corrupting the integrity of the digital data. 
To prevent this, an analog low-pass anti-aliasing filter must be physically situated strictly before the Analog-to-Digital Converter (ADC). Its ideal cutoff frequency must be positioned precisely at or below the folding frequency ($f_c \le f_s/2$) to ruthlessly eliminate any spectral energy that could fold back during the sampling operation.

---

### Q6.5

The Whittaker-Shannon interpolation formula mathematically guarantees error-free signal recovery using an infinite summation of shifted continuous-time functions. Identify this specific interpolation function and explain why its physical realization is impossible in real-world real-time hardware.

**Solution:**

The Whittaker-Shannon formula interpolates the discrete samples using the strictly band-limited sinc function: $sinc(t/T_s) = \frac{\sin(\pi t / T_s)}{\pi t / T_s}$. 
Physical realization of this ideal sinc interpolator is strictly impossible in real-world hardware because the mathematical sinc function extends infinitely along the time axis from $t = -\infty$ to $t = \infty$. This requires the reconstruction filter to perfectly know the amplitude values of future samples that have not yet occurred (rendering the system violently non-causal), as well as forcing the system to maintain an infinite memory array to process every past sample simultaneously.

---

### Q6.6

Describe the physical operation of a Zero-Order Hold (ZOH) circuit within a digital-to-analog converter. Explain how the frequency response of the ZOH negatively impacts the amplitude spectrum of the baseband signal.

**Solution:**

A Zero-Order Hold (ZOH) circuit captures a discrete input amplitude sample and mechanically clamps (holds) that voltage absolutely constant for the entire duration of the sampling interval $T_s$, outputting a physical staircase approximation of the original continuous wave.
In the frequency domain, the ZOH operation imparts a sinc-shaped spectral envelope upon the reconstructed signal. This sinc envelope induces a noticeable magnitude attenuation (droop) upon the highest frequencies within the desired baseband. Simultaneously, its slowly decaying side-lobes fail to entirely extinguish the periodic high-frequency replicas introduced by the sampling process, necessitating subsequent analog filtering.

---

### Q6.7

Differentiate between the phenomena of sampling and quantization. Detail how the number of bits $b$ assigned to an ADC fundamentally defines the total number of discrete amplitude levels $L$.

**Solution:**

Sampling isolates a continuous-time signal strictly at discrete temporal instants, mapping continuous time to a discrete integer sequence. Conversely, quantization isolates the continuous amplitude of the signal, forcibly rounding its continuous voltage or current value to the nearest permissible discrete digital value.
Digital hardware represents data via binary words consisting of $b$ bits. Because each bit can assume exactly two binary states (0 or 1), the total combinations scale exponentially. The fundamental relationship dictates that the total number of discrete amplitude levels $L$ structurally assigned to the ADC evaluates exactly to $L = 2^b$.

---

### Q6.8

In digital audio applications, calculate the exact number of available quantization levels for a standard 16-bit analog-to-digital converter. Estimate the theoretical maximum Signal-to-Quantization-Noise Ratio (SQNR) using the 6-dB-per-bit rule of thumb.

**Solution:**

For a standard 16-bit analog-to-digital converter, the total number of discrete quantization levels evaluates to $L = 2^{16} = 65,536$ unique amplitude states.
The rule of thumb states that each additional bit of quantization resolution improves the Signal-to-Quantization-Noise Ratio (SQNR) by approximately 6 dB. Therefore, the theoretical maximum SQNR for a 16-bit system evaluates to $16  bits \times 6  dB/bit \approx 96$ dB.

---

### Q6.9

Analyze the structural concept of oversampling in a digital-to-analog output chain (such as a CD player). How does oversampling the digital sequence before the ZOH drastically simplify the physical design of the required analog anti-imaging filter?

**Solution:**

If a baseband audio signal is reconstructed strictly at its native sampling rate (e.g., 44.1 kHz), the first high-frequency replica is located hazardously close to the upper edge of the audio baseband (at 20 kHz). Filtering this replica out requires an exceptionally steep, complex, and highly phase-distorting analog "brick-wall" filter.
By digitally oversampling the signal (e.g., artificially increasing the digital sampling rate to $352.8$ kHz by zero-padding and digital low-pass filtering) prior to feeding it into the physical ZOH DAC, the distance between the audio baseband and the first physical high-frequency replica is expanded massively. This vast, empty frequency guard band allows the engineer to deploy an extremely simple, cheap, and phase-linear first-order analog RC filter to gently smooth the final output waveform without interfering with the 20 kHz audio spectrum.

---

### Q6.10

Discuss the role of digital signal processing within Software-Defined Radios (SDR). Explain the theoretical principle of bandpass undersampling (subsampling) and how it permits the purposeful use of aliasing to down-convert high-frequency radio signals directly to baseband.

**Solution:**

Software-Defined Radios (SDR) push the analog-to-digital conversion boundary directly to the RF antenna, minimizing the use of bulky, inflexible analog hardware mixers and discrete filters. 
Bandpass undersampling (subsampling) purposely violates the standard baseband Nyquist criterion by sampling an ultra-high-frequency radio signal at a rate $f_s$ that is much slower than twice its maximum frequency, but strictly greater than twice its narrow informational bandwidth. By carefully selecting $f_s$, the engineer purposefully forces the targeted high-frequency RF band to alias flawlessly and directly down to the digital baseband without overlapping itself. This elegantly replaces complex analog down-conversion hardware with a highly efficient mathematical sampling operation, allowing the DSP core to process the telecommunications data instantly.

---

