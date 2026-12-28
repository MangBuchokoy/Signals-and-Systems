# Chapter 2 Assessment Questions

*Source: Continuous-Time System Realization and the Laplace Transform*

---

## Question 1

Write the rigorous mathematical definition for the unilateral Laplace transform of a continuous-time signal $x(t)$. Explain why the lower limit is strictly denoted as $0^{-}$ rather than $0$.

## Question 2

Given the input $x(t) = t e^{-2t} u(t)$, evaluate its Laplace transform $X(s)$ utilizing the specific property of time-domain multiplication by $t$. Specify the Region of Convergence.

## Question 3

A continuous-time LTI system is internally governed by the differential equation $\frac{d^3y(t)}{dt^3} + 4\frac{d^2y(t)}{dt^2} + 5\frac{dy(t)}{dt} + 2y(t) = 3\frac{dx(t)}{dt} + x(t)$. Assuming the system is initially relaxed, systematically derive the transfer function $H(s)$.

## Question 4

Calculate the exact locations of the poles for the transfer function obtained in Question 3. Based on these complex pole locations, deduce whether the LTI system is bounded-input bounded-output (BIBO) stable.

## Question 5

Prove the fundamental relationship that defines how an ideal continuous-time integrator modifies a signal in the complex frequency domain. Write the corresponding $s$-domain block operator.

## Question 6

An LTI subsystem with transfer function $H_1(s) = \frac{2}{s+3}$ is cascaded in series with $H_2(s) = \frac{s}{s+1}$. This entire cascaded pair is then placed in parallel with a third subsystem $H_3(s) = \frac{1}{s+3}$. Derive the simplified equivalent transfer function $H_{eq}(s)$ from input to output.

## Question 7

A massive automated control plant features a forward path consisting of a gain controller $K$ and a plant $G(s) = \frac{1}{s(s+2)}$. The system employs a negative feedback sensor loop characterized by $H(s) = s+1$. Derive the closed-loop transfer function $H_{closed}(s)$.

## Question 8

Construct the differential equation that corresponds perfectly to a system featuring the transfer function $H(s) = \frac{5s^2 - s + 4}{s^3 + 2s^2 + 7s + 1}$.

## Question 9

Determine the explicit number of integrator blocks required to realize the system in Question 8 utilizing a Direct Form I topological structure versus a Direct Form II topological structure.

## Question 10

For the system modeled by $\ddot{y}(t) + 6\dot{y}(t) + 8y(t) = \dot{x}(t) + 5x(t)$, analytically establish the intermediate signal equation $W(s)$ and the output equation $Y(s)$ required to construct the canonical Direct Form II block diagram.

## Question 11

Articulate the conceptual difference between analyzing an LTI system's total response via the Zero-Input/Zero-State framework versus the Natural/Forced Response framework. Why do both methods ultimately yield the identical mathematical total?

## Question 12

Determine the distinct roots of the characteristic polynomial for a system modeled by the differential equation $(D^2 + 7D + 12)y(t) = (D+2)x(t)$. Write the generalized algebraic form of its zero-input response.

## Question 13

Calculate the exact mathematical expression for the zero-input response of the LTI system $(D^2 + 6D + 9)y(t) = 0$ subjected to the initial conditions $y(0) = 2$ and $\dot{y}(0) = -4$.

## Question 14

Provide the generalized equation that relates the linear differential operators $P(D)$ and $Q(D)$ to the continuous-time unit impulse response $h(t)$ of the system. Define the precise boundary constraints required to compute the intermediate function $y_n(t)$.

## Question 15

An LTIC system possesses an impulse response $h(t) = e^{-4t}u(t)$. Using the convolution integral, evaluate the rigorous zero-state response when the system is excited by the input signal $x(t) = e^{-2t}u(t)$.

## Question 16

Explain the strictly physical rationale behind the requirement that the order of the numerator polynomial $M$ must not exceed the order of the denominator polynomial $N$ ($M \le N$) in a standard differential equation model.

## Question 17

A system's total evaluated time-domain response to an input $x(t) = e^{-6t}$ is $y(t) = 3e^{-2t} - 5te^{-2t} + 8e^{-6t}$. Explicitly identify and isolate the analytical Natural Response component and the Forced Response component.

## Question 18

Determine the characteristic modes of a system defined by $(D^2 + 2D + 10)y(t) = 5x(t)$. Write the generalized real-valued form of the zero-input response utilizing trigonometric functions.

## Question 19

Determine the explicit zero-state response of an ideal continuous-time integrator $h(t) = u(t)$ subjected to a rectangular pulse input $x(t) = u(t) - u(t-2)$. Sketch the resulting mathematical bounds.

## Question 20

A dynamic system is defined by $Dy(t) + 5y(t) = x(t)$. Compute the total response for $t \ge 0$ given an external excitation $x(t) = 10u(t)$ and an internal initial state $y(0) = 4$.

## Question 21

Determine the bilateral Laplace transform and specify the precise Region of Convergence (ROC) for the time-domain signal $x(t) = 3e^{-2t}u(t) - 4e^{5t}u(-t)$.

## Question 22

An LTI system exhibits a causal impulse response $h(t) = e^{2t}u(t)$. Determine the system transfer function $H(s)$ and its ROC. From this information, analyze and declare whether the system is BIBO stable.

## Question 23

A signal $x(t)$ has the unilateral Laplace transform $X(s) = \frac{s+3}{(s+1)(s+2)}$. Utilize the Initial Value Theorem and Final Value Theorem to analytically deduce $x(0^+)$ and $x(\infty)$. Ensure that the conditions for applying the Final Value Theorem are strictly met.

## Question 24

Provide mathematical proof mapping the derivative operator in the time domain, $\frac{dx(t)}{dt}$, to the unilateral Laplace transform operator $[sX(s) - x(0^-)]$.

## Question 25

Use the s-domain differentiation property (multiplication by $t$) to establish the unilateral Laplace transform of $x(t) = t^2 e^{-3t} u(t)$.

## Question 26

An input sequence $x(t) = u(t)$ excites a relaxed continuous-time causal LTI system defined by the differential equation $\ddot{y}(t) + 5\dot{y}(t) + 6y(t) = 2x(t)$. Apply unilateral Laplace transforms to algebraically determine the total output response $Y(s)$.

## Question 27

Using partial fraction expansion, derive the continuous-time signal $y(t)$ by executing the inverse unilateral Laplace transform on the result obtained in Question 26.

## Question 28

An anti-causal left-sided signal $x(t)$ possesses a rational Laplace transform with poles situated at $s = -1$ and $s = 4$. Geometrically describe the absolute ROC for $X(s)$.

## Question 29

A two-sided signal is given as $x(t) = e^{-a|t|}$ where $a > 0$. Compute the analytical bilateral Laplace transform and dictate the specific vertical boundaries of its ROC strip.

## Question 30

A continuous-time LTI system possesses the rational transfer function $H(s) = \frac{s - 2}{s^2 + 4}$. Identify all pole and zero coordinates. Determine the distinct ROC if the system is known definitively to be causal, and deduce the system's structural stability.

## Question 31

Transform the general third-order linear differential equation $\frac{d^3y}{dt^3} + 4\frac{d^2y}{dt^2} + 5\frac{dy}{dt} + 2y = \frac{dx}{dt} + 3x$ into an algebraic $s$-domain equation, explicitly incorporating the generic initial conditions $y(0^-)$, $\dot{y}(0^-)$, and $\ddot{y}(0^-)$ assuming $x(0^-) = 0$.

## Question 32

Given the input-output differential equation $\ddot{y}(t) + 7\dot{y}(t) + 12y(t) = 5\dot{x}(t) + x(t)$, systematically derive the algebraic continuous-time transfer function $H(s)$. Identify the exact coordinates of all system poles and zeros.

## Question 33

A circuit containing energy storage elements is modeled by the integro-differential equation $\frac{dv(t)}{dt} + 6v(t) + 8\int_{0^-}^{t} v(\tau)d\tau = x(t)$. Determine the transfer function $H(s) = V(s)/X(s)$ under relaxed initial conditions.

## Question 34

An LTI system is defined by $\ddot{y}(t) + 3\dot{y}(t) + 2y(t) = x(t)$. The system possesses initial conditions $y(0^-) = 2$ and $\dot{y}(0^-) = 1$. If the input is $x(t) = e^{-3t}u(t)$, determine the explicit algebraic $s$-domain equation for the zero-input response $Y_{zi}(s)$ and the zero-state response $Y_{zs}(s)$.

## Question 35

Compute the complete time-domain response $y(t)$ for the system defined in Question 4 by applying partial fraction expansion and inverse Laplace transforms to both $Y_{zi}(s)$ and $Y_{zs}(s)$.

## Question 36

Determine the transfer function $H(s)$ for an LTI system if its bounded unit-impulse response is definitively measured as $h(t) = 4te^{-2t}u(t)$. Is the system BIBO stable?

## Question 37

An LTI system possesses the transfer function $H(s) = \frac{s - 2}{s^2 + 4s + 3}$. A unit step input $x(t) = u(t)$ is applied. Employ the Initial Value Theorem and the Final Value Theorem strictly in the $s$-domain to determine $y(0^+)$ and $y(\infty)$. Verify that the conditions for the Final Value Theorem are met.

## Question 38

Find the inverse Laplace transform of the complex output response $Y(s) = \frac{2s + 1}{s^2 + 2s + 5}$ utilizing the method of completing the square.

## Question 39

A causal system exhibits a transfer function $H(s) = \frac{s+1}{s^2 - s - 6}$. Mathematically deduce the roots of the characteristic equation and explicitly define the stability of the continuous-time system. Provide the physical reason for this classification based on the corresponding time-domain modes.

## Question 40

Two identical subsystems with transfer function $H_1(s) = \frac{1}{s+2}$ are interconnected. First, calculate the overall equivalent transfer function if they are connected in series cascade. Second, calculate the overall equivalent transfer function if they are connected in parallel.

