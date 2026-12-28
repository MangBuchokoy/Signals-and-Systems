# Chapter 4 Assessment Answers

*Source: Statistical Signal Concepts: Advanced Convolution and Correlation*

---

## Answer 1

By the frequency-convolution modulation theorem, multiplying signals in time dictates convolution of their respective spectra in frequency, scaled by $\frac{1}{2\pi}$.
$Y(\omega) = \frac{1}{2\pi} \left[ X(\omega) * \mathcal{F}\{\cos(\omega_c t)\} \right]$.
The Fourier transform of the carrier evaluates strictly to impulses: $\mathcal{F}\{\cos(\omega_c t)\} = \pi \left[ \delta(\omega - \omega_c) + \delta(\omega + \omega_c) \right]$.
Applying the convolution integral with impulses strictly executes frequency shifting:
$Y(\omega) = \frac{1}{2\pi} \left[ X(\omega) * \left( \pi \delta(\omega - \omega_c) + \pi \delta(\omega + \omega_c) \right) \right] = \frac{1}{2} \left[ X(\omega - \omega_c) + X(\omega + \omega_c) \right]$.
This confirms the classic double-sideband amplitude modulation spectral mapping.

## Answer 2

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

## Answer 3

The matched filter requires synthesizing an impulse response that geometrically mirrors the anticipated target pattern chronologically and delays it strictly by the selected observation instant $T$.
The defining relation is $h(t) = \eta(T - t)$.
Substitute the target signal geometry $\eta(t) = e^{-3t}u(t)$ and the delay $T = 2$:
$h(t) = e^{-3(2 - t)}u(2 - t) = e^{-6 + 3t} u(-(t - 2))$.
The bounding operation $u(-(t-2))$ physically dictates the matched filter possesses an anti-causal left-sided support structure completely truncating at $t=2$.

## Answer 4

For a periodic power signal, the autocorrelation calculates utilizing the time-averaged integral across a single infinite limit constraint, or explicitly over one fundamental period $T_0 = 2\pi/\omega_0$:
$r_{xx}(\tau) = \frac{1}{T_0} \int_{0}^{T_0} \left( A \sin(\omega_0 t) \right) \left( A \sin(\omega_0(t - \tau)) \right) dt$.
Extract the constant $A^2$ and employ the trigonometric identity $\sin(\alpha)\sin(\beta) = \frac{1}{2}[\cos(\alpha - \beta) - \cos(\alpha + \beta)]$:
$r_{xx}(\tau) = \frac{A^2}{2T_0} \int_{0}^{T_0} \left[ \cos(\omega_0 \tau) - \cos(2\omega_0 t - \omega_0 \tau) \right] dt$.
The second term integrates a pure double-frequency sinusoid over a full integer period, which universally evaluates to strictly zero enclosed area.
$r_{xx}(\tau) = \frac{A^2}{2T_0} \left[ t \cos(\omega_0 \tau) \right]_{0}^{T_0} = \frac{A^2}{2T_0} [T_0 \cos(\omega_0 \tau)] = \frac{A^2}{2} \cos(\omega_0 \tau)$.
The autocorrelation of a sine wave evaluates uniquely to a cosine wave peaking at zero lag.

## Answer 5

The Wiener-Khinchin theorem forces PSD evaluation strictly via the continuous-time Fourier transform mapping of the autocorrelation sequence:
$S_{XX}(\omega) = \int_{-\infty}^{\infty} R_{XX}(\tau) e^{-j\omega \tau} d\tau = \int_{-\infty}^{\infty} e^{-\alpha|\tau|} e^{-j\omega \tau} d\tau$.
Separate the absolute value bounds physically into anti-causal and causal integration intervals:
$S_{XX}(\omega) = \int_{-\infty}^{0} e^{\alpha \tau} e^{-j\omega \tau} d\tau + \int_{0}^{\infty} e^{-\alpha \tau} e^{-j\omega \tau} d\tau$.
$S_{XX}(\omega) = \left[ \frac{e^{(\alpha - j\omega)\tau}}{\alpha - j\omega} \right]_{-\infty}^{0} + \left[ \frac{e^{-(\alpha + j\omega)\tau}}{-(\alpha + j\omega)} \right]_{0}^{\infty}$.
Because $\alpha > 0$, boundary limits traversing toward infinity crush cleanly to zero:
$S_{XX}(\omega) = \left( \frac{1}{\alpha - j\omega} - 0 \right) + \left( 0 - \frac{1}{-(\alpha + j\omega)} \right) = \frac{1}{\alpha - j\omega} + \frac{1}{\alpha + j\omega}$.
Unifying fractions yields: $S_{XX}(\omega) = \frac{(\alpha + j\omega) + (\alpha - j\omega)}{(\alpha - j\omega)(\alpha + j\omega)} = \frac{2\alpha}{\alpha^2 + \omega^2}$.

## Answer 6

Discrete cross-correlation evaluates the sliding summation product $r_{vp}[m] = \sum_{n} v[n]p[n-m]$. 
Observing the sequences, the target pattern $p = \{1, 1, 1, -1\}$ is scaled by an attenuation of $0.5$ and injected directly into $v[n]$ starting explicitly at position index $n = 4$. 
Aligning the arrays physically to test overlap limits:
At lag $m=4$, the shifted vector $p[n-4]$ maps exactly onto indices 4, 5, 6, 7. 
$r_{vp} = (0.5)(1) + (0.5)(1) + (0.5)(1) + (-0.5)(-1) = 0.5 + 0.5 + 0.5 + 0.5 = 2.0$.
Since the sequence $p[n]$ holds total unscaled energy $\sum |p|^2 = 4$, evaluating the overlap precisely at $m=4$ delivers the theoretical maximum bounded correlation peak $2.0$ ($0.5 \times 4$). Thus, the target radar distance maps unambiguously to exactly $m=4$ sample units.

## Answer 7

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

## Answer 8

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

## Answer 9

Cross-correlation isolates the sliding boundary integral $r_{xy}(\tau) = \int x(t)y(t-\tau)dt$.
Both given pulses are identical rectangular shapes of fundamental width $T = 2$, but $y(t)$ is statically delayed by $3$ seconds relative to the origin coordinate system framing $x(t)$.
The autocorrelation of the base unshifted rectangular pulse $x(t) = rect(t/2)$ forms a triangular pulse apexing perfectly at origin $\tau = 0$, defined fundamentally as $r_{xx}(\tau) = 2 \Delta(\tau/2)$ where $2$ evaluates maximum overlap area.
Because cross-correlation explicitly integrates delayed signal boundaries linearly without flipping shapes, $r_{xy}(\tau) = r_{xx}(\tau - t_d)$. 
Substituting the known constant displacement $t_d = 3$ translates the evaluation to:
$r_{xy}(\tau) = 2 \Delta\left(\frac{\tau - 3}{2}\right)$.
The result evaluates as a perfectly symmetric triangular geometric pulse holding base width 4, peak amplitude 2, localized distinctly centered at exactly $\tau = 3$.

## Answer 10

By fundamental mathematical definition, the convolution integral flips and slides one bounded function against another:
$y(t) = x(t) * x(t) = \int x(\lambda) x(t - \lambda) d\lambda$.
Similarly, the unscaled auto-correlation formula dictates sliding a function purely without evaluating geometric reversal:
$r_{xx}(\tau) = \int x(\lambda) x(\lambda - \tau) d\lambda$.
In convolution, if the designated signal intrinsically possesses strict even symmetry, the time-reversal action becomes mathematically meaningless because folding an even signal completely preserves its geometric boundaries: $x(-\lambda) = x(\lambda)$. 
Substituting $x(t - \lambda) = x(-(t - \lambda)) = x(\lambda - t)$ directly inside the convolution framework forces the expression to identically match:
$y(t) = \int x(\lambda) x(\lambda - t) d\lambda$.
By direct variable substitution mapping continuous evaluation, $y(t) = r_{xx}(t)$. This explicitly proves that convolving any strictly even bounded signal with itself generates an exact identical structural output identically matching its own autocorrelation trace.

