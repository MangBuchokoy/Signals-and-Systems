# Chapter 1 Assessment Answers

*Source: Foundations of Signals, Systems, and Convolution*

---

## Answer 1

To determine periodicity, examine the angular frequencies of the individual components: $\Omega_1 = 5\pi/6$ and $\Omega_2 = 3\pi/8$.
Check the ratios: $\frac{\Omega_1}{2\pi} = \frac{5\pi/6}{2\pi} = \frac{5}{12}$. Since 5 and 12 are relatively prime, the fundamental period of the first component is $N_1 = 12$.
For the second component: $\frac{\Omega_2}{2\pi} = \frac{3\pi/8}{2\pi} = \frac{3}{16}$. Since 3 and 16 are relatively prime, $N_2 = 16$.
Since both components possess integer periods, the sequence is periodic. The fundamental period of the composite signal is the least common multiple (LCM) of $N_1$ and $N_2$.
LCM(12, 16) = 48.
The fundamental period is $N = 48$ samples.

## Answer 2

Evaluate the total energy $E$:
$E = \int_{-\infty}^{\infty} |x(t)|^2 dt = \int_{0}^{\infty} |4e^{-2t}|^2 dt = \int_{0}^{\infty} 16e^{-4t} dt$
$E = 16 \left[ \frac{e^{-4t}}{-4} \right]_{0}^{\infty} = 16 \left( 0 - \left( \frac{1}{-4} \right) \right) = \frac{16}{4} = 4$ Joules.
Because the total energy $0 < E < \infty$ is finite, $x(t)$ is classified definitively as an energy signal. By definition of energy signals, the average normalized power $P$ is strictly $0$.

## Answer 3

The even component is defined as $x_e(t) = \frac{1}{2}[x(t) + x(-t)]$.
The odd component is defined as $x_o(t) = \frac{1}{2}[x(t) - x(-t)]$.
Evaluate $x(-t) = 1 + (-t)^2 \sin(-3t) + (-t)^3 \cos(-5t)$. 
Using trigonometric symmetry, $\sin(-3t) = -\sin(3t)$ and $\cos(-5t) = \cos(5t)$.
$x(-t) = 1 - t^2 \sin(3t) - t^3 \cos(5t)$.
Substitute into the formulas:
$x_e(t) = \frac{1}{2} [ (1 + t^2\sin(3t) + t^3\cos(5t)) + (1 - t^2\sin(3t) - t^3\cos(5t)) ] = \frac{1}{2}[1] = 1$.
$x_o(t) = \frac{1}{2} [ (1 + t^2\sin(3t) + t^3\cos(5t)) - (1 - t^2\sin(3t) - t^3\cos(5t)) ] = t^2\sin(3t) + t^3\cos(5t)$.

## Answer 4

The original signal $x(t)$ has a support interval of $-1 \le t \le 1$.
To find the support of $y(t) = x(3 - 2t) = x(-2t + 3)$, substitute the argument into the bounds of the original support:
$-1 \le -2t + 3 \le 1$.
Subtract 3 from all sides:
$-4 \le -2t \le -2$.
Divide by $-2$, and because we are dividing by a negative number, the inequality signs reverse:
$2 \ge t \ge 1 \implies 1 \le t \le 2$.
The transformed signal $y(t)$ exists solely on the interval $t \in [1, 2]$.

## Answer 5

The signal $x(t) = 5\sin(2\pi t) + 10\cos(4\pi t)$ is composed of continuous-time periodic sinusoids. All continuous-time periodic functions are power signals (energy is infinite).
To find the average normalized power, we use the fact that orthogonal sinusoids do not generate cross-power. The total power is the sum of the individual powers of each sinusoid.
For a sinusoid $A\cos(\omega t + \theta)$ or $A\sin(\omega t + \theta)$, the average power is $P = A^2/2$.
$P_1 = \frac{5^2}{2} = \frac{25}{2} = 12.5$
$P_2 = \frac{10^2}{2} = \frac{100}{2} = 50$
Total Average Power $P = 12.5 + 50 = 62.5$ Watts.

## Answer 6

Evaluate the total energy of the discrete-time sequence:
$E = \sum_{n=-\infty}^{\infty} |x[n]|^2 = \sum_{n=0}^{\infty} |(0.5)^n|^2 = \sum_{n=0}^{\infty} (0.25)^n$.
This is an infinite geometric series with common ratio $r = 0.25$. The sum formula is $S = \frac{1}{1 - r}$.
$E = \frac{1}{1 - 0.25} = \frac{1}{0.75} = \frac{4}{3}$.
Because $E = 4/3$ is a finite value, $x[n]$ is an energy signal, and its average power $P$ is strictly 0.

## Answer 7

The continuous convolution integral $y(t) = \int_{-\infty}^{\infty} x(\tau)h(t - \tau) d\tau$ requires four specific operations:
Step 1 (Folding/Reversal): Take the system impulse response $h(\tau)$ and time-reverse it to produce $h(-\tau)$.
Step 2 (Shifting): Shift the folded signal by an arbitrary amount $t$, yielding $h(t - \tau)$. The shift $t$ specifies the exact observation instant for the output.
Step 3 (Multiplication): Perform point-by-point (sample-by-sample) multiplication of the input signal $x(\tau)$ and the folded/shifted impulse response $h(t - \tau)$ across the entire $\tau$-axis.
Step 4 (Integration): Integrate the resulting product over all $\tau$ from $-\infty$ to $\infty$ to evaluate the total area, which represents the output amplitude $y(t)$ at the fixed instant $t$. Repeat for all $t$.

## Answer 8

By definition, an even signal $g(t)$ satisfies $g(-t) = g(t)$. An odd signal $h(t)$ satisfies $h(-t) = -h(t)$.
Evaluate $f(-t)$:
$f(-t) = g(-t) \cdot h(-t)$
Substituting the symmetry relations:
$f(-t) = (g(t)) \cdot (-h(t)) = -[g(t)h(t)]$
Since $g(t)h(t) = f(t)$, we have $f(-t) = -f(t)$.
Therefore, by strict definition, the product of an even signal and an odd signal yields an odd signal.

## Answer 9

A sensor’s initial output is an analog signal (continuous-time and continuous-amplitude). Discretization involves two processes: sampling (discretizing time) and quantization (discretizing amplitude). Because both independent and dependent variables are discretized, the resultant signal is categorized as a digital signal.
The number of bits $n$ required to encode $M$ quantization levels is determined by the relation $M = 2^n$.
$256 = 2^n \implies n = \log_2(256) = 8$.
Therefore, 8 binary bits are required for each sample word.

## Answer 10

The total energy for the unit step $u(t)$ is $E = \int_{-\infty}^{\infty} |u(t)|^2 dt = \int_{0}^{\infty} 1 dt = \infty$. Because energy is infinite, we test for power.
$P = \lim_{T \to \infty} \frac{1}{2T} \int_{-T}^{T} |u(t)|^2 dt = \lim_{T \to \infty} \frac{1}{2T} \int_{0}^{T} 1^2 dt$
$P = \lim_{T \to \infty} \frac{1}{2T} [t]_{0}^{T} = \lim_{T \to \infty} \frac{T}{2T} = \frac{1}{2}$.
Since the average normalized power $P = 1/2$ is finite and non-zero, the unit step function $u(t)$ is definitively classified as a power signal.

## Answer 11

To verify linearity, define two arbitrary inputs $x_1[n]$ and $x_2[n]$ yielding respective outputs:
$y_1[n] = x_1[n] + n x_1[n-1]$ and $y_2[n] = x_2[n] + n x_2[n-1]$.
Provide a linearly scaled and combined test input $x_3[n] = a x_1[n] + b x_2[n]$. The system operator processes this combined input to give $y_3[n]$:
$y_3[n] = x_3[n] + n x_3[n-1]$
$y_3[n] = (a x_1[n] + b x_2[n]) + n (a x_1[n-1] + b x_2[n-1])$
By grouping the identical scaling constants, we rewrite this as:
$y_3[n] = a(x_1[n] + n x_1[n-1]) + b(x_2[n] + n x_2[n-1])$
$y_3[n] = a y_1[n] + b y_2[n]$.
Since $y_3[n]$ strictly equals the linear combination of the respective initial outputs, the discrete-time system rigorously satisfies superposition and is therefore entirely linear.

## Answer 12

Apply an arbitrary input $x_1(t) = x(t)$ yielding output $y_1(t) = \cos(3t) x(t)$.
To test for time-invariance, subject the original input to an arbitrary delay $t_0$, generating the test input $x_2(t) = x(t - t_0)$. 
The system maps this to the output $y_2(t)$:
$y_2(t) = \cos(3t) x_2(t) = \cos(3t) x(t - t_0)$.
Conversely, applying an identical absolute delay $t_0$ explicitly to the original output yields:
$y_1(t - t_0) = \cos(3(t - t_0)) x(t - t_0)$.
Since $y_2(t) \neq y_1(t - t_0)$, the system inherently violates the test criterion. The system is structurally time-varying. The physical consequence implies that an input presented to this system later in time interacts with a significantly altered internal modulation factor $\cos(3t)$, producing a highly dissimilar waveform geometry.

## Answer 13

The generalized sifting property governs that multiplying an ordinary continuous function $f(t)$ by an impulse located at $t = t_0$ and integrating globally extracts strictly the amplitude value $f(t_0)$.
In this specific case, $f(t) = t^3 + 5t^2$ and the impulse $\delta(t - 2)$ dictates $t_0 = 2$.
Therefore: $\int_{-\infty}^{\infty} (t^3 + 5t^2) \delta(t - 2) dt = f(2)$.
Evaluate $f(2) = (2)^3 + 5(2)^2 = 8 + 5(4) = 8 + 20 = 28$.
The integral evaluates strictly to $28$.

## Answer 14

According to the Width Property of continuous-time linear convolution, if function $x(t)$ possesses a finite range starting at $t_{x,min}$ and terminating at $t_{x,max}$, and $h(t)$ initiates at $t_{h,min}$ and terminates at $t_{h,max}$, their product width extends bounds directly via sum.
For $x(t)$, $t_{x,min} = 2$ and $t_{x,max} = 5$.
For $h(t)$, $t_{h,min} = -1$ and $t_{h,max} = 3$.
Lower non-zero boundary of $y(t)$: $t_{y,min} = t_{x,min} + t_{h,min} = 2 + (-1) = 1$.
Upper non-zero boundary of $y(t)$: $t_{y,max} = t_{x,max} + t_{h,max} = 5 + 3 = 8$.
The convoluted output strictly evaluates to non-zero entirely within the limit boundaries $1 \le t \le 8$.

## Answer 15

By foundational LTI characterization, the response $y(t)$ to any continuous input $x(t)$ equates identically to the continuous convolution integration:
$y(t) = x(t) * h(t) = \int_{-\infty}^{\infty} x(\tau)h(t-\tau)d\tau = \int_{-\infty}^{\infty} h(\tau)x(t-\tau)d\tau$.
The unit step response $s(t)$ equates to evaluating $y(t)$ when $x(t) = u(t)$. Substituting:
$s(t) = \int_{-\infty}^{\infty} h(\tau)u(t-\tau)d\tau$.
The definition of the shifted continuous step function dictates that $u(t-\tau)$ operates at $1$ strictly while $t-\tau > 0$ (implying $\tau < t$) and zeroes out when $t-\tau < 0$ (implying $\tau > t$). This completely truncates the infinite integration boundaries, cutting the upper limit precisely at $t$.
$s(t) = \int_{-\infty}^{t} h(\tau) (1) d\tau = \int_{-\infty}^{t} h(\tau) d\tau$.
This formally defines the relationship.

## Answer 16

BIBO stability requires absolute integrability of the unit-impulse response profile: $\int_{-\infty}^{\infty} |h(t)| dt < \infty$.
Substitute the specifically mapped response $h(t) = e^{2t}u(-t)$:
$\int_{-\infty}^{\infty} |e^{2t}u(-t)| dt$.
Since $u(-t)$ operates continuously at $1$ strictly for $t < 0$ and $0$ for $t > 0$, the limits naturally restructure:
$\int_{-\infty}^{0} e^{2t} dt$.
Evaluating the integral:
$\left[ \frac{1}{2} e^{2t} \right]_{-\infty}^{0} = \frac{1}{2} (e^0 - e^{-\infty}) = \frac{1}{2}(1 - 0) = \frac{1}{2}$.
Since $\frac{1}{2} < \infty$, the total enclosed area is bounded and finite. The continuous LTI system is definitively BIBO stable.

## Answer 17

The discrete-time convolution width property guarantees that linearly convolving an $M$-point discrete sequence with an $N$-point discrete sequence yields a sequence explicitly constrained to $M + N - 1$ samples.
Given $M = 15$ and $N = 7$:
Length of $y[n] = 15 + 7 - 1 = 21$.
The output sequence $y[n]$ guarantees a total length of precisely $21$ discrete samples.

## Answer 18

For two LTI systems aligned continuously in cascading series, the entire ensemble architecture presents an integrated equivalent impulse response conforming to the continuous convolution:
$h_{eq}(t) = h_1(t) * h_2(t)$.
Substitute the properties:
$h_{eq}(t) = \delta(t - 3) * [e^{-t}u(t)]$.
Applying the fundamental algebraic shift property of convolutional mathematics with impulses, convolving any arbitrary signal $x(t)$ with a uniquely displaced impulse $\delta(t-t_0)$ shifts that underlying signal identically by $t_0$, evaluating to $x(t - t_0)$.
Here, $t_0 = 3$ and $x(t) = e^{-t}u(t)$.
$h_{eq}(t) = e^{-(t-3)}u(t-3)$.

## Answer 19

Evaluate the sum bounds to find the active dependency sequence: $y[n] = x[n] + x[n+1] + x[n+2] + x[n+3]$.
To compute the discrete output explicitly at current index $n$, the formulation demands extraction of the current input $x[n]$, along with progressive inputs existing continuously forward in the timeline ($x[n+1]$, $x[n+2]$, $x[n+3]$).
Because calculation necessitates evaluating signal variables originating strictly from future events ($k > n$), the system defies anticipatory restraints and is aggressively noncausal. Furthermore, since the output expands extraction to sequence indices divorced exclusively from the strict instantaneous bound at $n$, the system exhibits dynamic accumulation behavior and definitively possesses memory.

## Answer 20

A system defines invertibility if unique input mappings trace perfectly to isolated, distinct output signals (one-to-one behavior mapping).
Let $x_1(t) = 5$. The mapped output evaluates $y_1(t) = |5| = 5$.
Let $x_2(t) = -5$. The mapped output evaluates $y_2(t) = |-5| = 5$.
Multiple unrelated continuous inputs independently compute mapped output identities that are indistinguishable. Passing an output mapping of $y(t) = 5$ into any theoretical inverse configuration cannot possibly discern whether the original underlying input amplitude was positive or negative. The operation permanently obscures directional sign parity. Therefore, the system is strictly non-invertible.

