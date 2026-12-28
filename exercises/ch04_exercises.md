# Chapter 4 Assessment Questions

*Source: Statistical Signal Concepts: Advanced Convolution and Correlation*

---

## Question 1

Employ the frequency-convolution theorem to establish the rigorous continuous-time Fourier transform for the signal $y(t) = x(t) \cos(\omega_c t)$.

## Question 2

Define the statistical autocorrelation function $R_{XX}(\tau)$ for a Wide-Sense Stationary random process. Execute a mathematical proof demonstrating that $R_{XX}(\tau)$ exhibits absolute even symmetry.

## Question 3

A continuous energy signal $x(t) = e^{-3t}u(t)$ is passed into a matched filter. Analytically derive the impulse response $h(t)$ of the matched filter if the target evaluation period is fixed at $T = 2$ seconds.

## Question 4

Calculate the exact deterministic auto-correlation function $r_{xx}(\tau)$ for the infinite power signal $x(t) = A \sin(\omega_0 t)$.

## Question 5

Utilize the Wiener-Khinchin theorem to determine the Power Spectral Density (PSD) $S_{XX}(\omega)$ of a WSS random process possessing the autocorrelation function $R_{XX}(\tau) = e^{-\alpha|\tau|}$ where $\alpha > 0$.

## Question 6

A discrete-time radar pulse sequence is transmitted as $p[n] = \{1, 1, 1, -1\}$. The returned signal array reflects as $v[n] = \{0, 0, 0, 0, 0.5, 0.5, 0.5, -0.5\}$. Calculate the discrete cross-correlation $r_{vp}[m]$ and identify the integer lag parameter $m$ defining the target location.

## Question 7

Prove the fundamental bound $|r_{xy}(\tau)| \le \sqrt{r_{xx}(0)r_{yy}(0)}$ for two continuous energy signals utilizing the integration properties of squared magnitude combinations.

## Question 8

Construct the autocorrelation matrix $\mathbf{R}_x$ for a discrete random process vector size $M=3$, given $R_{XX} = 5$, $R_{XX} = 2$, and $R_{XX} = 0.5$. Verify its Toeplitz architecture explicitly.

## Question 9

Determine the continuous cross-correlation function $r_{xy}(\tau)$ between two identical rectangular pulses $x(t) = rect(t/2)$ and $y(t) = rect((t-3)/2)$.

## Question 10

Analyze the relationship between linear convolution and correlation. If a deterministic signal $x(t)$ possesses an even symmetry such that $x(t) = x(-t)$, prove that the convolution $x(t) * x(t)$ evaluates perfectly identical to its autocorrelation $r_{xx}(\tau)$.

