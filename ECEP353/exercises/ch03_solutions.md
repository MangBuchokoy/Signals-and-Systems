# Chapter 3 Assessment Answers

*Source: Discrete-Time System Realization and the Z-Transform*

---

## Answer 1

The bilateral $z$-transform integrates from $n = -\infty$ to $\infty$, thereby capturing the entirety of an everlasting two-sided sequence. The unilateral $z$-transform artificially truncates the integration, starting strictly at $n = 0$ to $\infty$. The unilateral form is explicitly mandated for solving difference equations with initial conditions because its time-shifting property mathematically extracts elements occurring prior to the initial observation instant (e.g., $y[-1], y[-2]$) and injects them algebraically into the transformed expression as standalone driving constants. The bilateral transform simply wraps these shifts back into the infinite summation, rendering it blind to discrete initialization boundaries.

## Answer 2

A generic relaxed LCCDE takes the form $\sum_{k=0}^{N} a_k y[n-k] = \sum_{m=0}^{M} b_m x[n-m]$.
Applying the unilateral $z$-transform to both boundaries under strictly zero initial conditions ($y[-k]=0$, $x[-m]=0$) yields isolated multiplication via the shifting property:
$\sum_{k=0}^{N} a_k z^{-k} Y(z) = \sum_{m=0}^{M} b_m z^{-m} X(z)$.
Extracting the sequence transformations as common factors establishes:
$Y(z) \left( \sum_{k=0}^{N} a_k z^{-k} \right) = X(z) \left( \sum_{m=0}^{M} b_m z^{-m} \right)$.
Isolating the transfer function ratio completes the derivation:
$H(z) = \frac{Y(z)}{X(z)} = \frac{\sum_{m=0}^{M} b_m z^{-m}}{\sum_{k=0}^{N} a_k z^{-k}}$.

## Answer 3

A recursive difference equation contains feedback terms derived from past output variables ($a_k \neq 0$ for $k \ge 1$). Because energy recirculates through the system continuously, the impulse response never fully dies out, natively classifying the system as an Infinite Impulse Response (IIR) architecture. It must be computed in strict sequential chronological order.
A nonrecursive difference equation utilizes strictly feedforward terms derived entirely from present and past input variables ($a_k = 0$ for $k \ge 1$). Because no feedback exists, the internal memory perfectly clears once the input pulse passes through all delays, classifying the system as a Finite Impulse Response (FIR) architecture. These calculations can theoretically be executed arbitrarily out of order or concurrently in parallel.

## Answer 4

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

## Answer 5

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

## Answer 6

The equation $y[n] = 0.6y[n-1] - 0.08y[n-2] + x[n] + 2x[n-1]$ describes an LCCDE with $M=1$ (one past input) and $N=2$ (two past outputs).
In Direct Form I, the feedforward sequence creates delays exclusively for $x[n]$ and the feedback sequence creates delays exclusively for $y[n]$. 
The feedforward branch mandates $1$ delay block tracking $x[n-1]$. The feedback branch mandates $2$ delay blocks tracking $y[n-1]$ and $y[n-2]$.
Consequently, the complete Direct Form I schematic dictates the strict consumption of $1 + 2 = 3$ unit delay operators ($z^{-1}$) structured in fully independent parallel paths leading into cascaded summation junctions.

## Answer 7

Direct Form II canonically merges identical delayed signal chains. We insert the intermediate placeholder variable $v[n]$.
The feedback operations build the central spine memory structure isolated to the input:
$v[n] = x[n] + 0.6v[n-1] - 0.08v[n-2]$.
The feedforward operations extract from the finalized memory spine to render the terminal output:
$y[n] = v[n] + 2v[n-1]$.
The architecture requires a maximum depth of exactly $N=2$ delay operators along the $v[n]$ spine. Compared to Direct Form I (which required 3 delays), this optimization strictly saves 1 physical memory unit.

## Answer 8

Equate the transfer function to the $Z$-domain ratio of signal outputs to inputs:
$H(z) = \frac{Y(z)}{X(z)} = \frac{2 - z^{-2}}{1 + 0.64z^{-2}}$.
Cross-multiply to isolate dynamic components structurally:
$Y(z)[1 + 0.64z^{-2}] = X(z)[2 - z^{-2}]$.
$Y(z) + 0.64z^{-2}Y(z) = 2X(z) - z^{-2}X(z)$.
Operate the inverse $z$-transform mapping delay factors ($z^{-k} \leftrightarrow [n-k]$):
$y[n] + 0.64y[n-2] = 2x[n] - x[n-2]$.
Rearranging into explicit computing syntax resolves strictly to:
$y[n] = -0.64y[n-2] + 2x[n] - x[n-2]$.

## Answer 9

Poles explicitly correspond to the complex roots of the denominator characteristic equation $D(z) = 0$.
$z^2 - 1.5z + 0.5 = 0$.
Factoring the polynomial directly provides: $(z - 1)(z - 0.5) = 0$.
The system poles manifest cleanly at $p_1 = 1$ and $p_2 = 0.5$.
BIBO stability enforces that all valid poles must geometrically reside strictly within the absolute boundary of the unit circle ($|p| < 1$).
While $p_2 = 0.5$ is stable, the pole $p_1 = 1$ sits directly atop the perimeter of the unit circle, rendering the system strictly incapable of absolute decay. Therefore, the discrete system is classified definitively as unstable (specifically, marginally unstable or oscillatory).

## Answer 10

The transfer function identifies explicitly as $H(z) = 1 - z^{-1} + z^{-2} - z^{-3}$.
Writing this as a rational fractional polynomial yields $H(z) = \frac{z^3 - z^2 + z - 1}{z^3}$.
The denominator roots are strictly confined to the origin ($z^3 = 0 \implies p = 0$), dictating that absolutely no autoregressive feedback loops ($a_k$ parameters for $k \ge 1$) exist within the derived difference equation $y[n] = x[n] - x[n-1] + x[n-2] - x[n-3]$.
Because it lacks autoregressive dependencies entirely, the system is fundamentally nonrecursive. Correspondingly, its operational impulse response completely truncates after 4 samples ($h[n] = \{1, -1, 1, -1\}$) and will not persist infinitely.

## Answer 11

An FIR filter of length $M=4$ strictly utilizes only the present input and the three immediately preceding past inputs. The defining non-recursive difference equation is $y[n] = b_0 x[n] + b_1 x[n-1] + b_2 x[n-2] + b_3 x[n-3]$. By strict architectural definition, an FIR filter does not depend on any past output samples, meaning the feedback mechanism is completely severed. Therefore, the highest order feedback coefficient, and indeed all feedback coefficients $a_k$ for $k \ge 1$, evaluate identically to $0$.

## Answer 12

Recursive computation describes a dynamic processing algorithm wherein the evaluation of the current output variable $y[n]$ strictly necessitates the explicit numerical values of previously computed output variables $y[n-1], y[n-2]$, etc. Because an IIR filter defines an impulse response that extends infinitely across the time axis, direct feedforward calculation utilizing the convolution sum demands infinite arithmetic multipliers and infinite memory locations. Therefore, IIR filters bypass this mathematical impossibility by folding the infinite geometric progression into a compact, localized feedback loop, mandating a recursive computational structure that iteratively references its own recent outputs.

## Answer 13

The transfer function $H(z) = \frac{2 + z^{-1}}{1 - 0.25z^{-2}}$ features a characteristic denominator polynomial $Q(z) = 1 - 0.25z^{-2}$. Evaluating the roots of the denominator yields $z^2 = 0.25$, which isolates two distinct poles located away from the origin at $z = \pm 0.5$. Because the system possesses poles displaced from $z=0$, the inverse transform guarantees the presence of exponential modes extending infinitely in time. Therefore, the system is definitively classified as an Infinite Impulse Response (IIR) filter.

## Answer 14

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

## Answer 15

The strict condition for the BIBO stability of an arbitrary discrete-time LTI system requires its impulse response to be absolutely summable, mathematically formulated as $\sum_{k=-\infty}^{\infty} |h[k]| < \infty$. For any FIR filter, the impulse response sequence $h[n]$ exists solely for a finite integer bound $M$, truncating definitively to zero for all terms extending beyond. Because the evaluation fundamentally constitutes the finite sum of a finite number of bounded scalar coefficients, the resulting numerical total is strictly guaranteed to remain a bounded finite constant. Consequently, the stability inequality is permanently satisfied, rendering all FIR systems unconditionally BIBO stable.

## Answer 16

Poles explicitly correspond to the complex roots of the factored characteristic equation $Q(z) = 1 - 1.2z^{-1} + 0.35z^{-2} = 0$.
Multiplying uniformly by $z^2$ formats the positive polynomial $z^2 - 1.2z + 0.35 = 0$.
Factoring the polynomial directly provides: $(z - 0.7)(z - 0.5) = 0$.
The system poles manifest cleanly and distinctly at $p_1 = 0.7$ and $p_2 = 0.5$.
BIBO stability rigorously enforces the constraint that all valid poles governing a causal system must geometrically reside strictly within the absolute boundary of the unit circle ($|p_i| < 1$). Since $|0.7| < 1$ and $|0.5| < 1$, both poles are safely encapsulated within the interior stable region. The causal discrete system is definitively evaluated as BIBO stable.

## Answer 17

Execute the unilateral $z$-transform upon the governing differential relation $y[n] - 0.5y[n-1] = x[n]$.
Incorporating the strict time-shifting definition for a first-order lag:
$Y(z) - 0.5[z^{-1}Y(z) + y[-1]] = X(z)$.
The Zero-Input Response fundamentally mandates isolating the autonomous unforced behavior, assuming identically that external excitation $X(z) = 0$.
$Y(z)(1 - 0.5z^{-1}) - 0.5(4) = 0$.
$Y(z)(1 - 0.5z^{-1}) = 2$.
$Y_{zi}(z) = \frac{2}{1 - 0.5z^{-1}}$.

## Answer 18

By foundational definition, an anti-causal left-sided sequence extends toward $-\infty$ and truncates at a finite boundary prior to $+\infty$. For such a left-sided sequence, convergence mathematics forces the Region of Convergence (ROC) to project inward toward the origin, occupying the geometric space explicitly strictly to the *left* of the system's innermost limiting pole. Given the pole coordinates at $z = 2$, the resulting ROC manifests as the interior circular disk $|z| < 2$. Because the strict stability criterion exclusively dictates that the ROC must encapsulate the unit circle ($|z|=1$), and the disk extending radially to $2$ safely encloses $1$, the anti-causal system remains unconditionally BIBO stable, despite harboring a pole conventionally associated with causal instability.

## Answer 19

The Direct Form I structural topology segregates the feedforward zeros and feedback poles into isolated, independent sequential chains, fundamentally requiring a dedicated shift register for the input variables and a parallel dedicated shift register for the output variables. Thus, realizing an $N$-th order transfer function demands a maximum of up to $2N$ discrete memory delay units.
Conversely, the Direct Form II canonical architecture merges the redundant integration sequences into a singular, unified central delay spine. By evaluating an intermediate memory node, the requirement collapses, dictating an absolute minimum possible hardware allocation of exactly $N$ discrete memory delay units.

## Answer 20

False. IIR filters produce infinite sequences formed by recursive geometric power series. The mathematical sum of an infinite geometric progression converges strictly to a finite, bounded limiting value if and only if the absolute magnitude of its common ratio parameter is strictly less than unity (i.e., $|r| < 1$). In the context of difference equations, this fundamental ratio correlates identically to the radial distance of the transfer function's complex poles from the origin. Provided the scaling coefficients are explicitly engineered such that all system poles are rigorously confined to the interior of the unit circle ($|p_i| < 1$), the infinite impulse response will decay asymptotically to absolute zero, guaranteeing that the area bounded under the curve evaluates to a safe finite constant, thereby satisfying the criterion for unconditional BIBO stability.

## Answer 21

The total signal merges a causal right-sided envelope and an anti-causal left-sided envelope.
For the right-sided term: $\mathcal{Z}\{2(0.5)^n u[n]\} = \frac{2z}{z-0.5}$, bound by ROC: $|z| > 0.5$.
For the left-sided term: $\mathcal{Z}\{-3(2)^n u[-n-1]\} = \frac{3z}{z-2}$, bound by ROC: $|z| < 2$.
Applying strict linearity, the composite algebraic sum is:
$X(z) = \frac{2z}{z-0.5} + \frac{3z}{z-2}$.
The comprehensive system ROC is the explicit geometric intersection of the constituent ROCs. Hence, it forms an annular convergence ring defined perfectly as $0.5 < |z| < 2$.

## Answer 22

Start with the foundational base pair: $\mathcal{Z}\{a^n u[n]\} = \frac{z}{z-a}$.
Apply the differentiation property once to multiply the discrete sequence by $n$:
$\mathcal{Z}\{n a^n u[n]\} = -z \frac{d}{dz} \left( \frac{z}{z-a} \right) = \frac{az}{(z-a)^2}$.
Apply the differentiation property a sequential second time for the factor $n^2$:
$\mathcal{Z}\{n^2 a^n u[n]\} = -z \frac{d}{dz} \left( \frac{az}{(z-a)^2} \right)$.
Utilize the analytical quotient rule:
$-z \left[ \frac{(a)(z-a)^2 - (az)(2(z-a))}{(z-a)^4} \right] = -z \left[ \frac{a(z-a) - 2az}{(z-a)^3} \right] = -z \left[ \frac{-az - a^2}{(z-a)^3} \right]$.
The final closed-form identity executes as: $\mathcal{Z}\{n^2 a^n u[n]\} = \frac{az(z+a)}{(z-a)^3}$.

## Answer 23

Employ the unilateral Z-transform to both extents of the chronological difference equation under assumed relaxed (zero initial energy) constraints:
$Y(z) - 0.25z^{-2}Y(z) = X(z) + z^{-1}X(z)$.
Extract common dynamic variables to opposite sides of the mathematical equality:
$Y(z) [1 - 0.25z^{-2}] = X(z) [1 + z^{-1}]$.
Isolate the pure geometric transfer function ratio:
$H(z) = \frac{Y(z)}{X(z)} = \frac{1 + z^{-1}}{1 - 0.25z^{-2}} = \frac{z^2 + z}{z^2 - 0.25}$.

## Answer 24

Based on the defined transfer function $H(z) = \frac{z(z+1)}{z^2 - 0.25}$, we parse the characteristic polynomial roots.
Zeros ($H(z) = 0$): $z(z+1) = 0 \implies z_1 = 0$, $z_2 = -1$.
Poles ($denominator = 0$): $z^2 - 0.25 = 0 \implies z_{p1} = 0.5$, $z_{p2} = -0.5$.
A discrete causal system is defined as strictly BIBO stable if and only if every analytical pole rests deeply inside the geometrical unit circle. Since $|z_{p1}| = 0.5 < 1$ and $|z_{p2}| = 0.5 < 1$, both physical roots comply with the absolute bounding parameter constraint. Therefore, the architectural system is unconditionally stable.

## Answer 25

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

## Answer 26

The generalized Maclaurin power series expansion for the natural logarithm function evaluates universally to:
$\ln(1 + v) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n} v^n \quad for  |v| < 1$.
Map the given complex variable substitution $v = a z^{-1}$:
$X(z) = \ln(1 + a z^{-1}) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n} a^n z^{-n}$.
By fundamental Z-transform definition, $X(z) = \sum_{n=-\infty}^{\infty} x[n] z^{-n}$. Extracting strictly the coefficients mapped to $z^{-n}$ reveals the deterministic time-domain formulation:
$x[n] = \frac{(-1)^{n-1}}{n} a^n$ for $n \ge 1$, and identically $x[n] = 0$ for $n \le 0$.

## Answer 27

The Initial Value Theorem strictly mandates evaluating the terminal limit of the Z-domain block at infinity:
$x = \lim_{z \to \infty} X(z)$.
Substitute the explicit target expression:
$x = \lim_{z \to \infty} \frac{3z^2 + 2z}{z^3 + 5z^2 + z - 1}$.
Divide both numerator and denominator aggressively by the supreme order sequence element $z^3$:
$x = \lim_{z \to \infty} \frac{\frac{3}{z} + \frac{2}{z^2}}{1 + \frac{5}{z} + \frac{1}{z^2} - \frac{1}{z^3}}$.
As $z$ breaches toward $\infty$, all isolated fractional quotients crush to zero, yielding:
$x = \frac{0}{1} = 0$.

## Answer 28

The Final Value Theorem extracts the absolute limit $\lim_{n \to \infty} x[n] = \lim_{z \to 1} (z-1)X(z)$.
Before applying the theorem mathematically, verifying the strict boundary constraint is paramount: the complex poles of $(z-1)X(z)$ must reside explicitly within the strict boundaries of the open left-half unit circle mapping $|z| < 1$.
Evaluate $(z-1)X(z) = (z-1) \left[ \frac{z}{(z-1)(z-0.8)} \right] = \frac{z}{z-0.8}$.
The sole bounding pole exists at $z = 0.8$. Because $|0.8| < 1$, the bounding test is verified and steady-state limit application proceeds flawlessly.
$x[\infty] = \lim_{z \to 1} \frac{z}{z-0.8} = \frac{1}{1 - 0.8} = \frac{1}{0.2} = 5$.

## Answer 29

By definition of the Cauchy Inverse Integral Theorem:
$x[n] = \frac{1}{2\pi j} \oint_{\mathcal{C}} X(z) z^{n-1} dz = \sum Residues of  \{X(z)z^{n-1}\}$.
Substitute $X(z) = \frac{z}{z-a}$:
$x[n] = \sum Residues of  \left\{ \frac{z^n}{z-a} \right\}$.
For $n \ge 0$, the dynamic evaluation contains one singular unrepeated pole specifically trapped inside the converging boundary at $z = a$.
The corresponding residue equates analytically to:
$Residue = \lim_{z \to a} (z-a) \left[ \frac{z^n}{z-a} \right] = \lim_{z \to a} z^n = a^n$.
Thus, for the causal mapping envelope, $x[n] = a^n$ for strictly $n \ge 0$. Since contour constraints reject bounds for $n<0$, the total absolute inversion maps definitively to $x[n] = a^n u[n]$.

## Answer 30

The paired coordinates strictly denote a digital Notch Filter architecture designed at the angular center frequency $\omega_0 = \pi/4$.
Because the explicit zeros $z = e^{\pm j \pi/4}$ physically touch the precise perimeter of the unit circle boundary, the filter's output will violently plunge to absolute zero transmission (infinite attenuation) explicitly at frequency $\omega = \pi/4$. 
Meanwhile, placing companion physical poles immediately proximal behind those zeros at $0.9 e^{\pm j \pi/4}$ ensures rapid geometric gain recovery. Vector magnitude ratio calculations prove the attenuation trench remains extremely sharp and narrow. Throughout the remaining vast expanse of the normalized spectrum ($0$ to $\pi$, distinct from $\pi/4$), the vector lengths roughly neutralize each other, locking the geometric frequency magnitude response consistently near unity (a roughly flat transmission plateau).

