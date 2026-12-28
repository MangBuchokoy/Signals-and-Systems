# Chapter 5 Assessment Answers

*Source: Fourier Analysis, Frequency Response, and Filter Design*

---

## Answer 1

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

## Answer 2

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

## Answer 3

The time-shifting property of the CTFS dictates that a delay of $t_0$ in the time domain corresponds explicitly to multiplying the original spectral coefficients $D_n$ by a complex exponential phase shifter $e^{-jn\omega_0 t_0}$.
The new coefficients $D'_n$ are mathematically defined as:
$D'_n = D_n e^{-jn\omega_0 t_0}$.
Given $D_n = \frac{A\tau}{T_0} sinc\left(\frac{n\omega_0 \tau}{2}\right)$ and the defined delay parameter $t_0 = T_0/4$, we substitute the fundamental relationship $\omega_0 T_0 = 2\pi$:
$e^{-jn\omega_0 (T_0/4)} = e^{-jn(2\pi)/4} = e^{-jn\pi/2}$.
Therefore, the closed-form expression for the delayed spectrum is:
$D'_n = \frac{A\tau}{T_0} sinc\left(\frac{n\omega_0 \tau}{2}\right) e^{-jn\pi/2}$.
The magnitude spectrum remains rigorously identical, while a linear phase vector of $-n\pi/2$ radians is algebraically superimposed.

## Answer 4

The Gibbs phenomenon describes the oscillatory ringing that manifests when a discontinuous periodic signal is mathematically approximated utilizing a truncated, finite set of Fourier harmonic components. Due to the non-uniform convergence of the series at abrupt jump boundaries, the approximation consistently overshoots the true geometric value of the signal. 
The absolute numerical threshold of this overshoot converges mathematically to approximately 9\% of the magnitude of the respective jump discontinuity.
Critically, arbitrarily increasing the number of truncated harmonic terms $N$ toward infinity does NOT reduce the peak amplitude of this 9\% overshoot. Increasing $N$ solely forces the spatial frequency of the ringing to intensify, subsequently compressing the physical width of the ripple tightly against the vertical discontinuity axis, but the absolute magnitude of the overshoot remains perpetually locked at $\approx 9\%$.

## Answer 5

To absolutely guarantee the analytical convergence of an infinite Fourier series approximation to the physical signal $x(t)$, the signal must rigorously satisfy the three Dirichlet constraints over any single fundamental period $T_0$:
1. Absolute Integrability: The area under the absolute envelope of the signal must evaluate to a finite constant: $\int_{T_0} |x(t)| dt < \infty$.
2. Finite Extrema: The waveform must exhibit a strictly finite number of local maxima and minima within one period.
3. Finite Discontinuities: The waveform may only possess a finite number of jump discontinuities within one period, and the absolute geometric magnitude of every single discontinuity must be strictly bounded and finite.

## Answer 6

In the continuous-time domain, the harmonic basis functions $e^{jk\omega_0 t}$ evaluate to uniquely distinct complex exponential trajectories for every single integer value of $k$ from $-\infty$ to $\infty$. Consequently, characterizing a continuous signal demands infinite dimensions.
Conversely, discrete-time basis functions $e^{jk\Omega_0 n}$ are evaluated exclusively at integer time intervals $n$. If the fundamental period is bounded by an integer $N$ such that $\Omega_0 = 2\pi/N$, then evaluating the $(k+N)$-th harmonic yields $e^{j(k+N)\Omega_0 n} = e^{jk\Omega_0 n} \cdot e^{jN(2\pi/N)n} = e^{jk\Omega_0 n} \cdot e^{j2\pi n}$. Because $n$ is unconditionally an integer, $e^{j2\pi n}$ perpetually evaluates to exactly 1. Thus, $e^{j(k+N)\Omega_0 n} = e^{jk\Omega_0 n}$. The discrete harmonics are explicitly periodic. Expanding beyond $N$ contiguous indices merely regenerates exact duplicate basis vectors, artificially creating redundant information. Thus, the DTFS mandates strictly $N$ distinct coefficients.

## Answer 7

Extract the fundamental parameters from $x[n] = \sin\left(\frac{2\pi n}{5}\right)$.
The frequency is $\Omega_0 = 2\pi/5$. The fundamental period is definitively $N = 2\pi/\Omega_0 = 5$. The DTFS will formulate precisely 5 indices: $k \in \{0, 1, 2, 3, 4\}$.
Expand using Euler's identity:
$x[n] = \frac{1}{2j} e^{j\frac{2\pi}{5}n} - \frac{1}{2j} e^{-j\frac{2\pi}{5}n} = \frac{1}{2j} e^{j(1)\Omega_0 n} - \frac{1}{2j} e^{j(-1)\Omega_0 n}$.
Match against the synthesis vector $x[n] = \sum_{k=0}^{4} X_k e^{jk\Omega_0 n}$.
For $k=1$, the amplitude aligns directly: $X_1 = \frac{1}{2j} = -j/2$.
For $k=-1$, we employ the inherent DTFS periodicity identity $X_k = X_{k+N}$. Therefore, the coefficient aligns mathematically to $X_{-1} = X_{-1+5} = X_4$. Thus, $X_4 = -\frac{1}{2j} = j/2$.
All other harmonics are absent. The total array evaluates precisely to:
$X_0 = 0$, $X_1 = -j/2$, $X_2 = 0$, $X_3 = 0$, $X_4 = j/2$.

## Answer 8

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

## Answer 9

A continuous-time signal exhibits strict odd symmetry if its spatial geometry mirrors inversely across the origin: $x(t) = -x(-t)$. 
When expanding an odd signal into the trigonometric Fourier series $x(t) = a_0 + \sum [a_k \cos(k\omega_0 t) + b_k \sin(k\omega_0 t)]$, the product of the odd function $x(t)$ against the even basis function $\cos(k\omega_0 t)$ evaluates globally as an odd product. Integrating any strictly odd product across a symmetric period bounds unconditionally to zero. Consequently, all cosine amplitudes $a_k = 0$, and the DC offset $a_0 = 0$. The signal reconstructs entirely from sinusoidal basis elements $b_k$.
When mapping to the complex exponential framework via $D_k = \frac{1}{2}(a_k - jb_k)$, substituting the nullified $a_k$ forces $D_k = -j \frac{b_k}{2}$. Therefore, the complex coefficients $D_k$ for any odd symmetric signal are universally guaranteed to be strictly and purely imaginary parameters.

## Answer 10

For continuous-time systems: The original time-domain signal $x(t)$ is perpetually periodic with fundamental interval $T_0$. However, its corresponding spectral sequence evaluated via the CTFS generates complex coefficients $D_k$ that traverse an infinite, non-repeating algebraic trajectory from $-\infty$ to $\infty$. The sequence $D_k$ inherently possesses NO frequency-domain periodicity.
For discrete-time systems: The original discrete time sequence $x[n]$ is periodic bounding across $N$ physical samples. Crucially, due to fundamental alias phenomena within discrete exponential vectors, its corresponding frequency-domain representation evaluated via the DTFS formulates a coefficient array $X_k$ that is ALSO rigorously periodic with identical integer period $N$ (i.e., $X_{k+N} = X_k$). Both analytical domains display symmetric structural periodicity.

## Answer 11

The CTFT is mathematically calculated using the analysis integral: $X(\omega) = \int_{-\infty}^{\infty} x(t) e^{-j\omega t} dt$. The complex exponential basis function $e^{-j\omega t}$ serves to probe the signal $x(t)$ at every possible continuous angular frequency $\omega$. By integrating the product of the signal and this everlasting sinusoid from $-\infty$ to $\infty$, the transform rigorously extracts the degree of correlation (both amplitude mapping and phase alignment) between the signal and that specific frequency component.

## Answer 12

The CTFT maps a continuous-time aperiodic signal onto continuous frequency basis functions $e^{j\omega t}$, which represent unique, distinct oscillating trajectories for all values from $-\infty$ to $\infty$. Thus, the CTFT spectrum spans aperiodic infinity. Conversely, the DTFT maps a discrete sequence sampled at integer indices $n$ onto basis functions $e^{j\Omega n}$. Because $n$ is constrained strictly to integers, evaluating the frequency at $\Omega + 2\pi$ generates $e^{j(\Omega + 2\pi)n} = e^{j\Omega n} e^{j2\pi n}$. Since $e^{j2\pi n} = 1$ identically for all integers, the exponential bases themselves are explicitly periodic. This forces the resulting DTFT continuous spectrum to endlessly replicate itself identically every $2\pi$ radians.

## Answer 13

The IDTFT synthesis equation is: $x[n] = \frac{1}{2\pi} \int_{-\pi}^{\pi} X(\Omega) e^{j\Omega n} d\Omega$. Finite integration bounds (such as $[-\pi, \pi]$ spanning precisely $2\pi$) are mandated because the DTFT spectrum $X(\Omega)$ is infinitely periodic with a fundamental period of exactly $2\pi$. Integrating over an infinite boundary from $-\infty$ to $\infty$ would sum redundant periods infinitely, leading to gross divergence. A single period encapsulates the entirety of the unique spectral information.

## Answer 14

According to the time-shifting property of the Fourier Transform, translating a signal in time structurally multiplies its frequency spectrum by a complex exponential $e^{-j\omega t_0}$. Consequently, the magnitude spectrum remains completely rigid and invariant ($|X(\omega)e^{-j5\omega}| = |X(\omega)|$). However, the phase spectrum is fundamentally altered by the superposition of an additive linear phase shift proportional to the delay. The new phase evaluates geometrically to $\angle X(\omega) - 5\omega$ radians.

## Answer 15

The time-scaling property dictates that $x(at) \leftrightarrow \frac{1}{|a|} X(\frac{\omega}{a})$. Compressing the physical duration of the rectangular pulse from $T$ to $T/4$ equates to establishing a time-scaling factor of $a = 4$. Geometrically mapping this to the frequency domain requires dividing the spectral magnitude scalar by $4$ and replacing the variable $\omega$ with $\omega/4$. This effectively stretches (expands) the original sinc function bandwidth uniformly outward by a factor of 4, proving the inverse relationship bounding time and frequency localization.

## Answer 16

The frequency-domain relationship maps strictly as $Y(\omega) = X(\omega)H(\omega)$, where $H(\omega)$ represents the Continuous-Time Fourier Transform of the system's impulse response $h(t)$. This highly efficient, point-by-point algebraic scalar multiplication explicitly replaces the mathematically intensive operation of continuous linear convolution $y(t) = \int x(\tau)h(t-\tau)d\tau$ mandated within the chronological time domain.

## Answer 17

Parseval's theorem asserts that $\int_{-\infty}^{\infty} |x(t)|^2 dt = \frac{1}{2\pi} \int_{-\infty}^{\infty} |X(\omega)|^2 d\omega$. This validates the fundamental law of energy conservation spanning the two dimensional domains. Consequently, the squared magnitude spectrum $|X(\omega)|^2$ physically quantifies the Energy Spectral Density (ESD), explicitly denoting how the signal's total absolute energy is systematically distributed as a function of the frequency continuum.

## Answer 18

When the discrete time-sequence $x[n]$ is restricted to purely real values, the complex DTFT spectrum structurally enforces Hermitian conjugate symmetry, yielding $X(-\Omega) = X^*(\Omega)$. This rigorously demands that the magnitude spectrum must evaluate as a geometrically even function ($|X(-\Omega)| = |X(\Omega)|$) symmetric across the vertical origin axis. Simultaneously, it demands the phase spectrum evaluate as an odd function ($\angle X(-\Omega) = -\angle X(\Omega)$), achieving rotational anti-symmetry mapping through the origin.

## Answer 19

The resultant DTFT spectrum $X(\Omega)$ occupies a continuous frequency variable ranging fundamentally from $-\pi \le \Omega \le \pi$. A discrete harmonic spectrum (displaying isolated lines) is strictly generated only if the time-domain signal inherently exhibits infinite periodic replication (as modeled by Fourier Series). Because the specified sequence $x[n]$ is definitively aperiodic and of finite physical structure, projecting it into the frequency domain requires a continuous continuum of varying exponential frequencies to accurately synthesize its transient, unrepeated temporal envelope.

## Answer 20

To absolutely guarantee the analytical convergence of the infinite CTFT integration toward a bounded continuous function, $x(t)$ must rigidly satisfy the three Dirichlet conditions:
1. Absolute Integrability: The total area bounded under the absolute magnitude of the signal must strictly evaluate to a finite constant: $\int_{-\infty}^{\infty} |x(t)| dt < \infty$.
2. Finite Extrema: The geometric waveform must exhibit only a finite number of localized maxima and minima bounds within any specific finite temporal segment.
3. Finite Discontinuities: The waveform may only harbor a strictly finite amount of jump discontinuities over any bounded interval, and the absolute spatial leap of every distinct discontinuity must remain definitively finite.

## Answer 21

Evaluating the generalized transfer function $H(s)$ exclusively along the imaginary axis $s=j\omega$ yields the continuous frequency response $H(j\omega)$. 
The magnitude response $|H(j\omega)|$ acts as a frequency-dependent scalar gain parameter; it explicitly amplifies or attenuates the amplitude of a sinusoidal input based strictly upon its localized frequency.
The phase response $\angle H(j\omega)$ imparts a frequency-dependent angular shift parameter; it translates the relative timing sequence of the sinusoidal input wave strictly backward or forward against the absolute time axis. 
Combined, an input $A \cos(\omega t)$ maps flawlessly into the output $A|H(j\omega)| \cos(\omega t + \angle H(j\omega))$.

## Answer 22

A simple first-order highpass filter possesses a zero at the origin ($s=0$) and a pole at $\omega_0$. On a logarithmic Bode plot, the magnitude response is asymptotically approximated by two rigid lines.
The low-frequency asymptote ($\omega \ll \omega_0$) originates from minus infinity and travels dynamically upward at a positive continuous slope of exactly $+20$ dB per decade.
The high-frequency asymptote ($\omega \gg \omega_0$) is a perfectly horizontal, flat line traversing infinitely at 0 dB.
At the exact intersection mapped by the geometric corner frequency $\omega_0$, the accurate true magnitude response resides explicitly at $-3$ dB, residing precisely below the intersection junction of the two asymptotic boundary lines.

## Answer 23

An ideal lowpass filter requires the magnitude response $|H(j\omega)|$ to evaluate identically to 1 exclusively within the passband limits $(-\omega_c < \omega < \omega_c)$, and identically to 0 universally across the infinite stopband. 
The phase response demands strict mathematical linearity, defined as $\angle H(j\omega) = -\omega t_d$. This linearity enforces that the absolute group delay, computed structurally via the derivative $-\frac{d}{d\omega}\angle H(j\omega)$, evaluates smoothly to a constant temporal translation parameter $t_d$. A purely constant temporal delay perfectly guarantees that every localized frequency harmonic constituting the input signal maintains exact synchronized alignment, preserving the input waveform entirely without morphological phase distortion.

## Answer 24

Physical realization of an analog filter fundamentally mandates causality; the impulse response must not originate preceding the $t=0$ boundary limit.
Evaluating the inverse Fourier transform of an ideal geometric bandpass filter extracts a mapping structured by continuous sinc functions. Sinc functions hold infinitely extending bounds in both negative and positive time boundaries, establishing a purely noncausal impulse response.
Analytically, to synthesize a valid causal sequence, the geometric magnitude array must rigidly obey the Paley-Wiener absolute criterion: $\int_{-\infty}^{\infty} \frac{|\ln |H(j\omega)||}{1 + \omega^2} d\omega < \infty$.
Because an ideal bandpass filter completely extinguishes transmission across the stopbands, $|H(j\omega)|$ evaluates dynamically to exactly 0. The natural logarithm $\ln(0)$ explodes to negative infinity, explicitly forcing the mandatory integral bound to diverge, permanently rendering the target mathematically and physically unrealizable.

## Answer 25

The Type I Chebyshev architecture strictly confines its ripple oscillations exclusively within the passband, mapping a jagged magnitude profile up to the cutoff boundary, but structurally guarantees a flawlessly smooth, monotonic attenuation roll-off dropping sharply across the entire continuous stopband.
The Type II Chebyshev architecture conversely enforces a completely smooth, maximally flat monotonic passband profile mirroring Butterworth behavior, but structurally confines rapid, violent magnitude ripple fluctuations strictly throughout the infinite operational stopband limits.

## Answer 26

The topological configuration features a pair of complex conjugate poles stationed heavily underdamped and intensely near the imaginary $j\omega$-axis at $\pm j100$, paired with an explicit zero permanently stationed at the origin $s=0$. 
This configuration mandates a Bandpass Filter. 
The complex poles situated proximate to the $j\omega$-axis induce a massive resonant spike, selectively amplifying signals grouped closely around the exact center frequency $\omega_0 = 100$ rad/s.
The lone unassigned zero placed cleanly at the origin structurally maps the magnitude sequence to exactly 0 at $\omega = 0$, explicitly forcing total attenuation of DC signal parameters and isolating the low-frequency boundary decay.

## Answer 27

The designer must strictly deploy an Elliptic (Cauer) filter approximation. 
Elliptic filters utilize Jacobi elliptic relationships to strategically distribute violent mathematical magnitude ripples indiscriminately across both the passband and stopband domains. Releasing the monotonic constraint universally allows the mathematical polynomial structure to produce the absolute sharpest, steepest geometric transition band theoretically valid for any fixed finite polynomial order $N$. This extracts the sharpest edge using the minimal element component array count.
Consequently, the designer must tolerate tremendous nonlinear degradation across the operational phase response contour, potentially injecting catastrophic time-domain shape distortion onto multi-harmonic digital and analog transmission envelopes.

## Answer 28

The Discrete-Time Fourier Transform evaluates sequences strictly mapping sampled data boundaries residing exclusively at integer time indices $n$. 
The fundamental complex exponential basis function dictating frequency evaluation constructs as $e^{j\Omega n}$.
By sliding the evaluated frequency variable across a displacement of $2\pi$ parameter units, the equation forms $e^{j(\Omega + 2\pi)n} = e^{j\Omega n} \cdot e^{j2\pi n}$.
Because the sample vector $n$ maintains discrete integer limits forever, the modifying scalar exponent $e^{j2\pi n}$ rigorously evaluates identically to 1 universally. 
Thus, evaluating frequencies offset by $2\pi$ generates duplicate geometric values, explicitly forcing the resultant magnitude DTFT continuous spectrum to endlessly replicate itself identically every $2\pi$ radians.

## Answer 29

A Notch (Bandstop) filter is configured strategically to completely annihilate a unique, targeted frequency $\omega_0$. 
This physical rejection is constructed mathematically by positioning complex conjugate system zeros flawlessly atop the continuous imaginary $j\omega$-axis precisely at spatial locations $s = \pm j\omega_0$. 
When the input signal stimulation matches $\omega_0$, the transfer evaluation collapses to exactly 0 magnitude, triggering infinite decibel rejection. To guarantee standard constant gain universally throughout the remainder of the spectrum, corresponding complex conjugate system poles are deposited directly backward behind the established zeros deep into the left-half geometric stability plane.

## Answer 30

A generic second-order Butterworth lowpass filter possesses an explicit magnitude-squared transfer limit proportional to $\frac{1}{1 + (\omega/\omega_c)^4}$. 
For low frequencies ($\omega \ll \omega_c$), the normalized proportion term dissipates rapidly to zero, bounding the low-frequency logarithmic magnitude strictly along the 0 dB horizontal asymptote constraint.
For high frequencies ($\omega \gg \omega_c$), the exponent dominates heavily, structuring the boundary explicitly to approximate $-20 \log_{10}((\omega/\omega_c)^2)$. 
Because the filter dictates order $N=2$, the mapping establishes a definitive high-frequency slope decay parameter of strictly $-40$ dB per decade (equivalent to $-12$ dB per octave).

