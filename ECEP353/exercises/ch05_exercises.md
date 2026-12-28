# Chapter 5 Assessment Questions

*Source: Fourier Analysis, Frequency Response, and Filter Design*

---

## Question 1

Formally define the orthogonality property for continuous-time complex exponential basis functions. Execute a rigorous mathematical proof demonstrating that $\phi_m(t) = e^{jm\omega_0 t}$ and $\phi_n(t) = e^{jn\omega_0 t}$ are orthogonal over the interval $[0, T_0]$.

## Question 2

An LTI system is driven by the periodic continuous-time signal $x(t) = \cos(\omega_0 t) + \sin(2\omega_0 t)$. Analytically derive the complex exponential Continuous-Time Fourier Series (CTFS) coefficients $D_k$ for this signal.

## Question 3

A periodic rectangular pulse train $x(t)$ with period $T_0$, amplitude $A$, and width $\tau$ is centered at the origin, yielding CTFS coefficients $D_n = \frac{A\tau}{T_0} sinc(\frac{n\omega_0 \tau}{2})$. If the entire pulse train is rigidly delayed by $t_0 = T_0/4$, calculate the explicit closed-form expression for the new Fourier coefficients $D'_n$.

## Question 4

Provide a comprehensive technical discussion on the Gibbs phenomenon. What is the precise numerical threshold of the overshoot percentage? Does increasing the number of truncated harmonic terms $N$ in the approximation sequence reduce the maximum amplitude of this overshoot?

## Question 5

State the three strict Dirichlet conditions that a continuous-time periodic signal must satisfy to guarantee the convergence of its infinite Fourier series representation.

## Question 6

Formulate the mathematical rationale explaining why the Continuous-Time Fourier Series mandates an infinite number of harmonic coefficients ($k$ from $-\infty$ to $\infty$), whereas the Discrete-Time Fourier Series (DTFS) for a periodic sequence of length $N$ requires exclusively exactly $N$ distinct coefficients.

## Question 7

Determine the fundamental period $N$ and analytically calculate the complete set of DTFS coefficients $X_k$ for the discrete-time sequence $x[n] = \sin\left(\frac{2\pi n}{5}\right)$ within the fundamental bounds $0 \le k \le N-1$.

## Question 8

Define Parseval's theorem for continuous-time periodic signals. Utilize this theorem to evaluate the total average power $P_{avg}$ of a periodic signal defined exclusively by the non-zero Fourier coefficients $D_0 = 4$, $D_1 = 3j$, $D_{-1} = -3j$, $D_2 = 2$, and $D_{-2} = 2$.

## Question 9

Analyze the structural impact of waveform symmetries on CTFS coefficients. Specifically, declare the required mathematical properties of the coefficients $a_k$, $b_k$, and $D_k$ if the time-domain signal exhibits strict odd symmetry.

## Question 10

Contrast the periodicity properties of the time-domain signals and their respective frequency-domain representations for both continuous-time and discrete-time architectures. Specifically, evaluate if $D_k$ (CTFS) and $X_k$ (DTFS) are periodic in the frequency index $k$.

## Question 11

Define the explicit analytical integral required to calculate the Continuous-Time Fourier Transform (CTFT) of an aperiodic signal $x(t)$. Explain the mathematical function of the complex exponential basis $e^{-j\omega t}$ within this integral.

## Question 12

Contrast the spectral boundaries of the CTFT and the DTFT. Why is the DTFT spectrum inherently constrained to be periodic with a period of $2\pi$, while the CTFT spectrum of an aperiodic signal is generally aperiodic?

## Question 13

State the synthesis equation (Inverse DTFT) for recovering a discrete-time sequence $x[n]$ from its continuous spectrum $X(\Omega)$. Defend the utilization of finite integration bounds such as $[-\pi, \pi]$ rather than $[-\infty, \infty]$.

## Question 14

An analog signal $x(t)$ with a bounded frequency spectrum $X(\omega)$ is subjected to a rigid temporal delay of $t_0 = 5$ seconds. Detail the precise geometric effects this delay will impose upon the magnitude spectrum $|X(\omega)|$ and the phase spectrum $\angle X(\omega)$.

## Question 15

A rectangular pulse $x(t)$ of duration $T$ possesses a frequency spectrum defined by a standard sinc function. Apply the time-scaling property to logically deduce the structural alteration of the frequency spectrum if the duration of the time-domain pulse is abruptly compressed to $T/4$.

## Question 16

Formulate the frequency-domain relationship governing the output $Y(\omega)$ of an LTI system stimulated by an input $X(\omega)$, assuming the system possesses an impulse response $h(t)$. What time-domain operation does this simple algebraic relationship replace?

## Question 17

State Parseval's theorem for continuous-time energy signals. What specific physical metric does the squared magnitude spectrum $|X(\omega)|^2$ quantify as a consequence of this theorem?

## Question 18

A discrete-time signal $x[n]$ is defined as strictly real-valued. Articulate the Hermitian symmetry properties this condition physically enforces upon the magnitude spectrum $|X(\Omega)|$ and the phase spectrum $\angle X(\Omega)$ with respect to positive and negative frequencies.

## Question 19

A discrete-time aperiodic sequence $x[n]$ is processed utilizing the DTFT. Does the resultant spectrum $X(\Omega)$ exist exclusively at discrete harmonic frequencies, or does it occupy a continuous frequency variable? Provide a theoretical justification.

## Question 20

Detail the three strict Dirichlet conditions that a continuous-time signal $x(t)$ must successfully satisfy to absolutely guarantee the mathematical convergence of its Continuous-Time Fourier Transform integral.

## Question 21

State the absolute analytical definition of the magnitude response $|H(j\omega)|$ and the phase response $\angle H(j\omega)$ of a continuous-time LTI system with transfer function $H(s)$. Explain their independent physical effects on a steady-state sinusoidal input.

## Question 22

Formulate the asymptotic magnitude characteristics of a Bode plot evaluated for a simple first-order highpass filter. At what precise decibel level does the exact magnitude response intersect the corner frequency $\omega_0$?

## Question 23

Elaborate strictly on the geometric constraints mapping an ideal lowpass filter. Why does the phase response of such an ideal construct demand absolute linearity defined by $-\omega t_d$?

## Question 24

Provide mathematical proof detailing why an ideal frequency-selective bandpass filter cannot be physically synthesized utilizing real-world electronic components. State the specific analytical frequency-domain criterion it directly violates.

## Question 25

Compare and contrast the structural passband characteristics of a Type I Chebyshev filter versus a Type II Chebyshev filter. Which architecture maintains strict monotonic behavior in the passband?

## Question 26

An LTI filter contains system poles defined closely along the imaginary axis at $s = -0.05 \pm j100$, paired with an explicit zero locked at the origin $s = 0$. Identify the explicit frequency-selective classification of this filter and detail the influence of the unassigned zero.

## Question 27

A system designer is tasked with synthesizing a generic filter capable of aggressive transition band attenuation utilizing the absolute minimum number of passive components. Which standard polynomial approximation should be selected, and what specific degradation in signal quality must be tolerated?

## Question 28

In the context of discrete-time analysis, justify the fundamental cause for the $2\pi$ periodic repetition uniquely observed within the spectral magnitude array of the DTFT filter response $H(e^{j\Omega})$.

## Question 29

Analyze the pole-zero interaction formulating a structural Notch (Bandstop) filter. Describe the precise requirement governing the geometric placement of the system zeros.

## Question 30

Calculate the theoretical low-frequency and high-frequency gain asymptotes (in dB) of a generic second-order Butterworth lowpass filter. What is the fundamental slope parameter mapping the attenuation decay?

