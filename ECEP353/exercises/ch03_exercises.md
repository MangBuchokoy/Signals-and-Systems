# Chapter 3 Assessment Questions

*Source: Discrete-Time System Realization and the Z-Transform*

---

## Question 1

Articulate the mathematical difference between the bilateral and unilateral $z$-transforms. Why is the unilateral $z$-transform explicitly required for solving linear difference equations initialized with non-zero past states?

## Question 2

Given the general form of a linear constant-coefficient difference equation governing a relaxed discrete-time system, analytically derive the rational system transfer function $H(z)$ using the shifting property.

## Question 3

Distinguish the fundamental operational differences between recursive and nonrecursive difference equations. In your explanation, link the terms to Finite Impulse Response (FIR) and Infinite Impulse Response (IIR) system classifications.

## Question 4

Calculate the discrete-time zero-input response $y_{zi}[n]$ for a system characterized by the difference equation $y[n] - 0.81y[n-2] = 0$, given the initial boundary states $y[-1] = 1$ and $y[-2] = 0$.

## Question 5

A discrete-time LTI system possesses the $z$-domain transfer function $H(z) = \frac{z}{z-0.5}$. Derive the exact closed-form algebraic expression for the zero-state response $y_{zs}[n]$ if the system is excited by the discrete-time unit step input $x[n] = u[n]$.

## Question 6

Design and draw the complete Direct Form I block diagram realization for the LTID system governed by the difference equation: $y[n] = 0.6y[n-1] - 0.08y[n-2] + x[n] + 2x[n-1]$. Explicitly specify the total number of necessary unit delay operators ($z^{-1}$).

## Question 7

Transform the difference equation from Question 6 into the canonical Direct Form II architecture. Write the explicit algebraic equations governing the intermediate sequence variable $v[n]$ and the output variable $y[n]$. Explain how many memory units are saved.

## Question 8

An LTID system is described by the transfer function $H(z) = \frac{2 - z^{-2}}{1 + 0.64z^{-2}}$. Map this $z$-domain algebraic expression backwards into its equivalent time-domain linear constant-coefficient difference equation.

## Question 9

Determine the explicit location of all poles for the transfer function $H(z) = \frac{z^2 - 1}{z^2 - 1.5z + 0.5}$. Based on the geometric placement of these poles relative to the unit circle, definitively classify the BIBO stability of this causal system.

## Question 10

A digital filter relies on the transfer function $H(z) = 1 - z^{-1} + z^{-2} - z^{-3}$. Is this system recursive or nonrecursive? Will its impulse response persist infinitely or truncate?

## Question 11

Formulate the explicit defining difference equation for an FIR filter of length $M=4$. Identify the highest order feedback coefficient $a_k$ present in this formulation.

## Question 12

Define the fundamental property of recursive computation in discrete-time systems. Explain why IIR filters strictly mandate a recursive computational structure.

## Question 13

A discrete-time filter possesses the mathematical transfer function $H(z) = \frac{2 + z^{-1}}{1 - 0.25z^{-2}}$. Characterize this system strictly as FIR or IIR, and justify your classification based on the location of its poles.

## Question 14

Calculate the discrete-time Zero-Input Response $y_{zi}[n]$ for a recursive system defined by $y[n] - 0.81y[n-2] = x[n]$, given the precise initial boundary states $y[-1] = 1$ and $y[-2] = 0$.

## Question 15

Prove logically why any discrete-time LTI system possessing an exclusively finite impulse response (FIR) is unconditionally bounded-input bounded-output (BIBO) stable.

## Question 16

For the generalized IIR transfer function $H(z) = \frac{1 - 1.5z^{-1}}{1 - 1.2z^{-1} + 0.35z^{-2}}$, determine the absolute locations of all poles in the complex $z$-plane. Based on these locations, formally evaluate the stability of the causal system.

## Question 17

A digital control algorithm utilizes the relationship $y[n] = 0.5y[n-1] + x[n]$. If the initial state of the memory element is $y[-1] = 4$, utilize the unilateral $z$-transform to completely derive the Zero-Input Response $Y_{zi}(z)$.

## Question 18

An anti-causal discrete system possesses a characteristic pole at $z = 2$. Discuss how the magnitude of this pole interacts with the Region of Convergence (ROC) to permit BIBO stability, defying standard causal stability expectations.

## Question 19

Contrast the necessary number of discrete memory registers ($z^{-1}$ delay units) required to implement an $N$-th order IIR system utilizing a Direct Form I non-canonical structure versus a Direct Form II canonical architecture.

## Question 20

True or False: Because IIR filters contain infinite geometric series within their impulse responses, they are intrinsically incapable of achieving bounded-input bounded-output stability regardless of the specific scaling coefficients chosen. Provide a mathematical justification.

## Question 21

Determine the analytical Z-transform and define the strict geometric Region of Convergence (ROC) for the composite sequence $x[n] = 2(0.5)^n u[n] - 3(2)^n u[-n-1]$.

## Question 22

Validate the mathematical Z-domain differentiation property by finding the closed-form Z-transform of the discrete-time sequence $x[n] = n^2 a^n u[n]$.

## Question 23

A relaxed discrete-time LTI system governs its input-output relationship via the difference equation $y[n] - 0.25y[n-2] = x[n] + x[n-1]$. Using the time-shifting identity, extract the rational transfer function $H(z)$.

## Question 24

Map the poles and zeros of the transfer function $H(z)$ derived in Question 3 onto the complex $z$-plane. Based strictly on the physical pole coordinates, determine if this causal system represents a stable architecture.

## Question 25

Utilize the Partial Fraction Expansion (PFE) method to compute the inverse Z-transform $x[n]$ for $X(z) = \frac{z}{(z-1)(z-0.5)}$, adhering to the causal constraint $|z| > 1$.

## Question 26

For the discrete signal sequence possessing $X(z) = \ln(1 + a z^{-1})$ for $|z| > |a|$, derive the exact time-domain expression $x[n]$ utilizing power series expansion (Maclaurin series equivalence).

## Question 27

Execute the Initial Value Theorem to deduce the initial origin sample $x$ for a system characterized by the strictly proper transfer function $X(z) = \frac{3z^2 + 2z}{z^3 + 5z^2 + z - 1}$.

## Question 28

Evaluate the final steady-state condition $x[\infty]$ for a step-excited sequence manifesting $X(z) = \frac{z}{(z-1)(z-0.8)}$ using the Final Value Theorem, carefully verifying all theoretical constraints.

## Question 29

Determine the explicit Inverse Z-transform using the rigorous Cauchy Residue integration method for $X(z) = \frac{z}{z-a}$ under the causal region constraint $|z| > |a|$.

## Question 30

A digital filter designer places a complex conjugate pair of zeros strictly at $z = e^{\pm j \pi/4}$ and a complex conjugate pair of poles strictly at $z = 0.9 e^{\pm j \pi/4}$. Predict and describe the topological shape of the frequency response magnitude across the spectrum $0 \le \omega \le \pi$.

