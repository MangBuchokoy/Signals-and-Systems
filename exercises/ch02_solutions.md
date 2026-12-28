# Chapter 2 Assessment Answers

*Source: Continuous-Time System Realization and the Laplace Transform*

---

## Answer 1

The unilateral Laplace transform is defined precisely as $X(s) = \int_{0^{-}}^{\infty} x(t)e^{-st} dt$. 
The integration strictly initiates at $0^{-}$ (an infinitesimal instant prior to absolute zero time) to guarantee that any singular transient inputs applied exactly at $t=0$, such as the Dirac delta impulse $\delta(t)$, or instantaneous initial energy states stored within capacitive/inductive elements, are completely enveloped and incorporated within the integration bounds.

## Answer 2

Let $x_1(t) = e^{-2t}u(t)$. Its fundamental Laplace transform is $X_1(s) = \frac{1}{s+2}$ with an ROC of $Re\{s\} > -2$.
The time-differentiation property dictates that multiplying a time signal by $t$ corresponds to differentiating its transform with respect to $s$ and multiplying by $-1$: $\mathcal{L}\{t \cdot x_1(t)\} = -\frac{d}{ds}X_1(s)$.
Evaluate the derivative:
$X(s) = -\frac{d}{ds}\left( (s+2)^{-1} \right) = -(-1)(s+2)^{-2} = \frac{1}{(s+2)^2}$.
The ROC remains identical to the base function, strictly bounded by $Re\{s\} > -2$.

## Answer 3

Initialize the time-differentiation property of the unilateral Laplace transform, asserting $y(0^{-}) = \dot{y}(0^{-}) = \ddot{y}(0^{-}) = 0$ for a relaxed state.
$\mathcal{L}\left\{\frac{d^ky(t)}{dt^k}\right\} = s^k Y(s)$.
Applying this to the entire differential equation yields:
$(s^3 + 4s^2 + 5s + 2)Y(s) = (3s + 1)X(s)$.
Algebraically isolating the ratio of output to input produces the transfer function:
$H(s) = \frac{Y(s)}{X(s)} = \frac{3s + 1}{s^3 + 4s^2 + 5s + 2}$.

## Answer 4

Poles are defined absolutely as the complex roots of the denominator characteristic polynomial $Q(s) = s^3 + 4s^2 + 5s + 2 = 0$.
By inspection or synthetic division, $s=-1$ is a root (since $(-1)^3 + 4(-1)^2 + 5(-1) + 2 = -1 + 4 - 5 + 2 = 0$).
Factoring out $(s+1)$ leaves a quadratic: $(s+1)(s^2 + 3s + 2) = 0$.
Factoring the quadratic yields: $(s+1)(s+1)(s+2) = 0$.
The system features a repeated pole at $s_1, s_2 = -1$ and a simple pole at $s_3 = -2$.
Because the real parts of all isolated poles are strictly negative ($\sigma < 0$, situated entirely in the open left-half $s$-plane), the LTI system is definitively classified as BIBO stable.

## Answer 5

Let an integrated time signal be $g(t) = \int_{0^{-}}^{t} x(\tau) d\tau$. By the fundamental theorem of calculus, differentiating this generates $x(t) = \dot{g}(t)$.
Transforming the derivative into the Laplace domain establishes: $X(s) = sG(s) - g(0^{-})$.
Because the continuous integral evaluates strictly to zero at the lower limit boundary, $g(0^{-}) = 0$.
Thus, $X(s) = sG(s)$.
Isolating the integral transform establishes $G(s) = \frac{X(s)}{s} = \frac{1}{s}X(s)$.
Consequently, the continuous-time integration process maps explicitly to an $s$-domain block operator scaling by a factor of $1/s$.

## Answer 6

First, resolve the cascading series block. The equivalent series transfer function is the direct analytical product:
$H_{series}(s) = H_1(s) \cdot H_2(s) = \left( \frac{2}{s+3} \right) \left( \frac{s}{s+1} \right) = \frac{2s}{(s+3)(s+1)}$.
Next, map the parallel integration. The total equivalent block is the sum of the series path and the parallel path $H_3(s)$:
$H_{eq}(s) = H_{series}(s) + H_3(s) = \frac{2s}{(s+3)(s+1)} + \frac{1}{s+3}$.
Establish a common polynomial denominator to sum the fractions:
$H_{eq}(s) = \frac{2s}{(s+3)(s+1)} + \frac{s+1}{(s+3)(s+1)} = \frac{3s+1}{(s+3)(s+1)} = \frac{3s+1}{s^2 + 4s + 3}$.

## Answer 7

The total forward path equivalent transfer function incorporates the cascaded controller and plant: 
$G_{fwd}(s) = K \cdot G(s) = \frac{K}{s(s+2)} = \frac{K}{s^2 + 2s}$.
The negative feedback closed-loop reduction formula guarantees:
$H_{closed}(s) = \frac{G_{fwd}(s)}{1 + G_{fwd}(s)H(s)}$.
Substitute the defined block equations:
$H_{closed}(s) = \frac{\frac{K}{s^2+2s}}{1 + \left( \frac{K}{s^2+2s} \right)(s+1)}$.
Multiply the numerator and denominator comprehensively by $(s^2+2s)$ to eliminate the complex fractions:
$H_{closed}(s) = \frac{K}{(s^2+2s) + K(s+1)} = \frac{K}{s^2 + (2+K)s + K}$.

## Answer 8

Equate the transfer function to the ratio of transformed operational variables:
$H(s) = \frac{Y(s)}{X(s)} = \frac{5s^2 - s + 4}{s^3 + 2s^2 + 7s + 1}$.
Cross-multiply to isolate input and output polynomials dynamically:
$(s^3 + 2s^2 + 7s + 1)Y(s) = (5s^2 - s + 4)X(s)$.
$s^3Y(s) + 2s^2Y(s) + 7sY(s) + Y(s) = 5s^2X(s) - sX(s) + 4X(s)$.
Execute the inverse Laplace transformation directly into the time domain by reversing the time-differentiation rule ($s^k \leftrightarrow d^k/dt^k$):
$\frac{d^3y(t)}{dt^3} + 2\frac{d^2y(t)}{dt^2} + 7\frac{dy(t)}{dt} + y(t) = 5\frac{d^2x(t)}{dt^2} - \frac{dx(t)}{dt} + 4x(t)$.

## Answer 9

The provided system is defined inherently as a 3rd-order system ($N=3$), determined absolutely by the highest exponent power ($s^3$) residing in the denominator polynomial.
The Direct Form I structural topology segregates the feedforward zeros and feedback poles into isolated, independent sequential chains. It fundamentally requires $N$ integrators for the zero polynomial and an additional redundant $N$ integrators for the pole polynomial. Thus, Direct Form I explicitly requires $2N = 6$ integrator blocks.
Conversely, the Direct Form II architecture merges the redundant integration sequences into a singular, unified delay column. Because it is a mathematically canonical form, it dictates the absolute minimum possible elements. It explicitly requires exactly $N = 3$ integrator blocks.

## Answer 10

First, map the dynamic differential equation straight into a complex $s$-domain transfer function normalized by the highest power $s^2$:
$(s^2 + 6s + 8)Y(s) = (s + 5)X(s) \implies H(s) = \frac{s^{-1} + 5s^{-2}}{1 + 6s^{-1} + 8s^{-2}}$.
By Direct Form II operational design, we forcefully split this into an intermediate processing signal node $W(s)$ governing the feedback matrix, and an output generation node $Y(s)$ governing the feedforward matrix.
The feedback portion evaluating the intermediate signal extracts from the denominator parameters mapping current input and past memory:
$W(s) = X(s) - 6s^{-1}W(s) - 8s^{-2}W(s)$.
The feedforward portion evaluates the output mapped exclusively from the central memory sequence scaled by the numerator parameters:
$Y(s) = 1s^{-1}W(s) + 5s^{-2}W(s)$.
These two definitive equations explicitly map the routing to construct the Direct Form II schematic.

## Answer 11

The Zero-Input/Zero-State (ZI/ZS) framework decomposes the system based entirely on the *causation* of the response. The ZIR isolates the effect of the pre-existing internal energy (initial conditions), while the ZSR isolates the effect of the applied external input. Conversely, the Natural/Forced framework decomposes the system based on the *structural mathematical form* of the response. The Natural response aggregates all terms conforming to the system's internal characteristic modes, while the Forced response isolates the term conforming to the shape of the external input. Because the LTI system is subject to the superposition principle, evaluating all localized phenomena (ZIR and ZSR) and summing them encompasses the entire physical trajectory. Regrouping these identical terms purely by algebraic shape (Natural and Forced) preserves the exact same mathematical sum, satisfying equivalence.

## Answer 12

The characteristic equation is directly extracted from the denominator operator $Q(D)$ by substituting $D \to \lambda$:
$Q(\lambda) = \lambda^2 + 7\lambda + 12 = 0$.
Factoring the polynomial yields $(\lambda + 3)(\lambda + 4) = 0$.
The characteristic roots are distinct: $\lambda_1 = -3$ and $\lambda_2 = -4$.
The generalized algebraic form of the zero-input response is a linear combination of these exponential modes:
$y_0(t) = c_1 e^{-3t} + c_2 e^{-4t}$.

## Answer 13

The characteristic polynomial is $Q(\lambda) = \lambda^2 + 6\lambda + 9 = (\lambda + 3)^2 = 0$.
The system possesses a repeated root at $\lambda = -3$. Thus, the zero-input response requires the modified form:
$y_0(t) = (c_1 + c_2 t)e^{-3t}$.
Differentiating to apply the initial velocity condition yields:
$\dot{y}_0(t) = c_2 e^{-3t} - 3(c_1 + c_2 t)e^{-3t}$.
Applying boundary conditions at $t=0$:
$y_0(0) = c_1 = 2$.
$\dot{y}_0(0) = c_2 - 3c_1 = -4 \implies c_2 - 3(2) = -4 \implies c_2 = 2$.
The specific zero-input response is: $y_0(t) = (2 + 2t)e^{-3t}$.

## Answer 14

The unit impulse response $h(t)$ is extracted via the equation:
$h(t) = b_N \delta(t) + [P(D)y_n(t)]u(t)$
where $b_N$ represents the coefficient corresponding to the $N$-th order derivative of the input (if $M=N$, otherwise $b_N=0$).
The intermediate function $y_n(t)$ is explicitly defined as the localized zero-input response solving $Q(D)y_n(t) = 0$, constrained strictly by the normalized set of $N$ boundary initial conditions:
$y_n(0) = \dot{y}_n(0) = \dots = y_n^{(N-2)}(0) = 0$, and $y_n^{(N-1)}(0) = 1$.

## Answer 15

The zero-state response evaluates the causal convolution integral:
$y_{zs}(t) = \int_0^t x(\tau)h(t-\tau) d\tau = \int_0^t e^{-2\tau} e^{-4(t-\tau)} d\tau$.
Factor out constants with respect to the integration variable $\tau$:
$y_{zs}(t) = e^{-4t} \int_0^t e^{-2\tau} e^{4\tau} d\tau = e^{-4t} \int_0^t e^{2\tau} d\tau$.
Evaluating the integration:
$y_{zs}(t) = e^{-4t} \left[ \frac{1}{2} e^{2\tau} \right]_0^t = \frac{1}{2} e^{-4t} (e^{2t} - 1) = \frac{1}{2}(e^{-2t} - e^{-4t})u(t)$.

## Answer 16

If the numerator degree $M$ strictly exceeds the denominator degree $N$, the physical system behaves as an $(M-N)$-th order macroscopic differentiator. Because the fundamental mathematical process of differentiation amplifies the amplitude of signals linearly proportionally to their frequency ($\omega$), such a physical system wildly amplifies high-frequency wideband noise. In any practical environment, omnipresent background noise would undergo near-infinite magnification, completely swamping and destroying the underlying deterministic information signal.

## Answer 17

The Natural Response $y_n(t)$ encapsulates all modes structurally endemic to the internal unforced characteristics of the system. These are represented by the decaying terms $3e^{-2t}$ and $-5te^{-2t}$. Thus, $y_n(t) = (3 - 5t)e^{-2t}$.
The Forced Response $y_\phi(t)$ encapsulates the specific term mapped perfectly to the mathematical shape of the driving forcing input $x(t) = e^{-6t}$. Thus, $y_\phi(t) = 8e^{-6t}$.

## Answer 18

Determine the characteristic equation from $Q(D)$:
$\lambda^2 + 2\lambda + 10 = 0$.
Applying the quadratic equation yields roots $\lambda_{1,2} = -1 \pm j3$. The roots are complex conjugates where $\alpha = -1$ and $\beta = 3$.
The generalized zero-input response, utilizing purely real-valued trigonometric identities, is:
$y_0(t) = c e^{-t} \cos(3t + \theta)$, where constants $c$ and $\theta$ depend entirely on boundary initial conditions.

## Answer 19

Convolve the input $x(t) = u(t) - u(t-2)$ with the integrator impulse response $h(t) = u(t)$.
$y_{zs}(t) = \int_{0}^t [u(\tau) - u(\tau-2)] u(t-\tau) d\tau$.
For $0 \le t \le 2$: Only the first term is active. $y_{zs}(t) = \int_0^t 1 d\tau = t$.
For $t > 2$: Both terms are active, meaning the input pulse has shut off but integration area holds steady. $y_{zs}(t) = \int_0^2 1 d\tau = 2$.
Therefore, the piecewise zero-state response is:
$y_{zs}(t) = t [u(t) - u(t-2)] + 2u(t-2)$.

## Answer 20

Step 1: Compute ZIR. $Q(\lambda) = \lambda + 5 = 0 \implies \lambda = -5$.
$y_0(t) = c e^{-5t}$. Applying condition $y(0) = 4 \implies c = 4$.
ZIR = $4e^{-5t}$.
Step 2: Compute ZSR. $h(t) = e^{-5t}u(t)$. Input is $x(t) = 10u(t)$.
$y_{zs}(t) = \int_0^t 10 e^{-5(t-\tau)} d\tau = 10 e^{-5t} \left[ \frac{1}{5} e^{5\tau} \right]_0^t = \frac{10}{5} e^{-5t} (e^{5t} - 1) = 2(1 - e^{-5t}) = 2 - 2e^{-5t}$.
Step 3: Sum to find Total Response.
$y_{total}(t) = ZIR + ZSR = 4e^{-5t} + 2 - 2e^{-5t} = 2e^{-5t} + 2$.

## Answer 21

The signal combines a causal right-sided exponential and an anti-causal left-sided exponential.
Transform of the causal part: $L[3e^{-2t}u(t)] = \frac{3}{s+2}$, with ROC defined by $Re\{s\} > -2$.
Transform of the anti-causal part: $L[-4e^{5t}u(-t)] = \frac{-4}{s-5}$ (since $L[e^{bt}u(-t)] = \frac{-1}{s-b}$ for $Re\{s\} < b$), with ROC defined by $Re\{s\} < 5$.
Summing the individual transforms provides the total transform:
$X(s) = \frac{3}{s+2} - \frac{4}{s-5}$
The combined Region of Convergence is the absolute intersection of the constituent ROCs. Therefore, the ROC is strictly defined as the open vertical strip $-2 < Re\{s\} < 5$.

## Answer 22

For the causal impulse response $h(t) = e^{2t}u(t)$, the associated transfer function evaluates geometrically to:
$H(s) = \frac{1}{s-2}$.
Because the function evaluates right-sided mapping, the ROC inherently extends to the right of the single simple pole localized at $s = 2$.
ROC: $Re\{s\} > 2$.
BIBO stability enforces a rigorous parameter constraint dictating that the region of convergence must comprehensively enclose the strictly defined $j\omega$-axis ($Re\{s\} = 0$). Since the system ROC is entirely constrained to $Re\{s\} > 2$, it does not encompass the imaginary axis. Therefore, the system is fundamentally **unstable**.

## Answer 23

Initial Value Theorem validates that $x(0^+) = \lim_{s \to \infty} sX(s)$.
$x(0^+) = \lim_{s \to \infty} s \left[ \frac{s+3}{s^2+3s+2} \right] = \lim_{s \to \infty} \frac{s^2+3s}{s^2+3s+2} = 1$.
Before applying the Final Value Theorem, evaluate the localized poles of $sX(s)$.
$sX(s) = \frac{s(s+3)}{(s+1)(s+2)}$. The poles sit exclusively at $s = -1$ and $s = -2$. Because all poles reside identically in the open strict left-half plane, the physical limit safely bounds to a non-oscillatory constant, validating the application.
Final Value Theorem confirms $x(\infty) = \lim_{s \to 0} sX(s)$.
$x(\infty) = \lim_{s \to 0} \frac{s(s+3)}{(s+1)(s+2)} = \frac{0(3)}{(1)(2)} = 0$.

## Answer 24

By the strict mathematical definition of the unilateral Laplace transform:
$L\left[\frac{dx(t)}{dt}\right] = \int_{0^-}^{\infty} \frac{dx(t)}{dt} e^{-st} dt$.
Execute standard integration by parts, setting $u = e^{-st}$ and $dv = \frac{dx(t)}{dt}dt$.
This establishes $du = -se^{-st}dt$ and $v = x(t)$.
$\int_{0^-}^{\infty} u \, dv = [uv]_{0^-}^{\infty} - \int_{0^-}^{\infty} v \, du$.
$= \left[ x(t)e^{-st} \right]_{0^-}^{\infty} - \int_{0^-}^{\infty} x(t)(-se^{-st}) dt$.
Provided that $x(t)$ evaluates to exponential order constraints, $\lim_{t \to \infty} x(t)e^{-st} = 0$.
The boundary computation resolves exactly to:
$= [0 - x(0^-)] + s \int_{0^-}^{\infty} x(t)e^{-st} dt = sX(s) - x(0^-)$.

## Answer 25

Begin with the foundational building block signal $x_1(t) = e^{-3t}u(t)$.
Its Laplace transform maps cleanly to $X_1(s) = \frac{1}{s+3}$.
Apply the $s$-domain differentiation identity: $L[t x(t)] = -\frac{d}{ds}X(s)$.
For $t e^{-3t}u(t)$, the transform resolves to $-\frac{d}{ds}\left[ (s+3)^{-1} \right] = (s+3)^{-2}$.
Apply the differentiation property a sequential second time for the $t^2$ factor: $L[t^2 e^{-3t}u(t)] = -\frac{d}{ds}\left[ (s+3)^{-2} \right]$.
Evaluating the derivative produces: $-(-2)(s+3)^{-3} = \frac{2}{(s+3)^3}$.

## Answer 26

Taking the unilateral Laplace transform of both entire bounds of the differential equation, recognizing zero initial conditions ($\dot{y}(0^-) = y(0^-) = 0$) for a strictly relaxed framework:
$(s^2 + 5s + 6)Y(s) = 2X(s)$.
Solve cleanly to isolate the system transfer function:
$H(s) = \frac{Y(s)}{X(s)} = \frac{2}{s^2+5s+6} = \frac{2}{(s+2)(s+3)}$.
The operational input defines as a unit step, translating perfectly to $X(s) = 1/s$.
Therefore, the mapped $s$-domain overall output response equates analytically to:
$Y(s) = H(s)X(s) = \frac{2}{s(s+2)(s+3)}$.

## Answer 27

Expand $Y(s) = \frac{2}{s(s+2)(s+3)}$ rigorously into simple partial fractions.
$Y(s) = \frac{A}{s} + \frac{B}{s+2} + \frac{C}{s+3}$.
Isolate parameters by calculating the explicit residue limits evaluated at respective pole parameters:
$A = \left[ s \frac{2}{s(s+2)(s+3)} \right]_{s=0} = \frac{2}{(2)(3)} = \frac{1}{3}$.
$B = \left[ (s+2) \frac{2}{s(s+2)(s+3)} \right]_{s=-2} = \frac{2}{(-2)(1)} = -1$.
$C = \left[ (s+3) \frac{2}{s(s+2)(s+3)} \right]_{s=-3} = \frac{2}{(-3)(-1)} = \frac{2}{3}$.
$Y(s) = \frac{1/3}{s} - \frac{1}{s+2} + \frac{2/3}{s+3}$.
Executing direct table lookup inversions mapped across $t > 0$:
$y(t) = \left[ \frac{1}{3} - e^{-2t} + \frac{2}{3} e^{-3t} \right] u(t)$.

## Answer 28

The signal restricts explicitly to a left-sided anti-causal envelope ($t < 0$). By mapping theory, the resulting ROC expands exclusively as an infinite unbounded half-plane constrained permanently to the *left* of the system's leftmost absolute geometric pole.
The mapping roots manifest clearly at $s = -1$ and $s = 4$.
The leftmost isolated pole parameter is exactly $s = -1$.
Therefore, the ROC represents $Re\{s\} < -1$.

## Answer 29

Decompose the absolute mapping function analytically into pure directional causality elements:
$x(t) = e^{-a|t|} = e^{at}u(-t) + e^{-at}u(t)$.
The right-sided causal component $e^{-at}u(t)$ transforms structurally to $\frac{1}{s+a}$ subject strictly to ROC: $Re\{s\} > -a$.
The left-sided anti-causal component $e^{at}u(-t)$ transforms structurally to $\frac{-1}{s-a}$ subject strictly to ROC: $Re\{s\} < a$.
Compile the overall topological system addition:
$X(s) = \frac{1}{s+a} - \frac{1}{s-a} = \frac{s-a - (s+a)}{(s+a)(s-a)} = \frac{-2a}{s^2-a^2}$.
The geometric intersection establishes the definitive open strip: $-a < Re\{s\} < a$.

## Answer 30

Isolating parameters from the operational polynomials provides analytical zeros and poles:
Zero: $s - 2 = 0 \implies s = 2$.
Poles: $s^2 + 4 = 0 \implies s^2 = -4 \implies s = \pm j2$.
The poles establish strict vertical boundaries precisely on the imaginary $j\omega$-axis without real damping elements.
If the layout forces the system to be intrinsically causal, the geometric right-half plane expansion traces exclusively outward strictly from the highest localized real pole coordinate, which evaluates geometrically to $Re\{s_{pole}\} = 0$.
The derived causal ROC enforces $Re\{s\} > 0$.
To guarantee explicit BIBO operational stability, the resulting evaluated bounding region definitively must engulf the absolute $j\omega$-axis ($Re\{s\} = 0$). Since the exact evaluated mathematical constraint is strictly $Re\{s\} > 0$ (not inclusive), the pure imaginary bounding line is completely excluded, evaluating the system to explicitly represent a **marginally unstable** (or structurally marginally stable oscillatory) architecture.

## Answer 31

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

## Answer 32

Assuming zero initial conditions ($y(0^-) = \dot{y}(0^-) = x(0^-) = 0$), map the equation to the $s$-domain:
$(s^2 + 7s + 12)Y(s) = (5s + 1)X(s)$.
The transfer function is defined explicitly as $H(s) = \frac{Y(s)}{X(s)}$.
$H(s) = \frac{5s + 1}{s^2 + 7s + 12}$.
Zeros evaluate where the numerator $P(s) = 5s + 1 = 0 \implies z_1 = -1/5 = -0.2$.
Poles evaluate where the denominator $Q(s) = s^2 + 7s + 12 = (s+3)(s+4) = 0 \implies p_1 = -3, p_2 = -4$.

## Answer 33

Invoke the Laplace transform utilizing the time-integration property $\mathcal{L}\{\int v d\tau\} = V(s)/s$ and setting the initial condition $v(0^-) = 0$ for transfer function extraction:
$sV(s) + 6V(s) + \frac{8}{s}V(s) = X(s)$.
Factor $V(s)$:
$V(s)\left[ s + 6 + \frac{8}{s} \right] = X(s)$.
Multiply terms strictly by $s/s$ to rationalize the bracket:
$V(s)\left[ \frac{s^2 + 6s + 8}{s} \right] = X(s)$.
Isolating the transfer function ratio:
$H(s) = \frac{V(s)}{X(s)} = \frac{s}{s^2 + 6s + 8}$.

## Answer 34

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

## Answer 35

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

## Answer 36

The transfer function $H(s)$ equals the Laplace transform of the impulse response $h(t)$.
Using the frequency-shifting property mapping $t \cdot u(t) \leftrightarrow \frac{1}{s^2}$:
$H(s) = \mathcal{L}\{4te^{-2t}u(t)\} = \frac{4}{(s+2)^2}$.
The characteristic equation dictates roots at $s = -2$ (a repeated pole). Because the real part of all localized poles is strictly negative ($Re\{s\} < 0$), the LTI system is definitively classified as BIBO stable.

## Answer 37

First, calculate $Y(s) = H(s)X(s)$. Given $x(t) = u(t) \implies X(s) = 1/s$.
$Y(s) = \frac{s - 2}{s(s^2 + 4s + 3)} = \frac{s-2}{s(s+1)(s+3)}$.
Initial Value Theorem:
$y(0^+) = \lim_{s \to \infty} sY(s) = \lim_{s \to \infty} s \frac{s - 2}{s(s^2 + 4s + 3)} = \lim_{s \to \infty} \frac{s - 2}{s^2 + 4s + 3}$.
Because the denominator polynomial degree strictly exceeds the numerator degree, the limit bounds to $0$. Thus, $y(0^+) = 0$.
Final Value Theorem requires all poles of $sY(s)$ to be in the open left-half plane.
$sY(s) = \frac{s-2}{(s+1)(s+3)}$. The poles are $s = -1$ and $s = -3$. Both are strictly stable (LHP). The conditions are met.
$y(\infty) = \lim_{s \to 0} sY(s) = \lim_{s \to 0} \frac{s - 2}{(s+1)(s+3)} = \frac{-2}{(1)(3)} = -\frac{2}{3}$.

## Answer 38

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

## Answer 39

The characteristic equation equates the denominator polynomial to zero:
$Q(s) = s^2 - s - 6 = 0$.
Factoring the polynomial yields $(s - 3)(s + 2) = 0$.
The roots (poles) are $p_1 = 3$ and $p_2 = -2$.
Because the causal system possesses a right-half plane pole at $s = 3$ ($Re\{s\} > 0$), the entire system is strictly classified as physically UNSTABLE.
The physical consequence maps directly to the inverse Laplace operation: the root $p_1 = 3$ spawns a natural characteristic mode $e^{3t}$ in the time domain, which dictates an unbounded, exponentially growing trajectory driving the output to infinity.

## Answer 40

Series cascade interconnection dictates that the equivalent transfer function is the strict mathematical product of the parallel blocks:
$H_{eq\_series}(s) = H_1(s) \cdot H_1(s) = \left(\frac{1}{s+2}\right) \left(\frac{1}{s+2}\right) = \frac{1}{(s+2)^2}$.
Parallel interconnection dictates that the equivalent transfer function evaluates as the strict algebraic sum of the routing blocks:
$H_{eq\_parallel}(s) = H_1(s) + H_1(s) = \frac{1}{s+2} + \frac{1}{s+2} = \frac{2}{s+2}$.

