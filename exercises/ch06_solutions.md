# Chapter 6 Assessment Answers

*Source: Sampling, Reconstruction, and Practical Applications of Digital Signal Processing*

---

## Answer 1

Ideal impulse-train sampling models the continuous-time signal $x(t)$ being multiplied by an infinite train of Dirac delta impulses, $p(t) = \sum_{n=-\infty}^{\infty} \delta(t - nT_s)$. 
Because the multiplication of two signals in the time domain is mathematically identical to the convolution of their respective Fourier transforms in the frequency domain, the baseband spectrum $X(\omega)$ is convolved with $P(\omega)$ (which is itself an impulse train in the frequency domain). Convolving any spectrum with an impulse train simply copies and shifts the original spectrum to the location of every impulse. This explicitly results in the periodic replication of the original baseband spectrum $X(\omega)$ at infinite integer multiples of the sampling frequency ($0, \pm\omega_s, \pm 2\omega_s \dots$).

## Answer 2

The Nyquist-Shannon sampling criterion rigorously states that to prevent destructive spectral overlap (aliasing) and permit flawless signal reconstruction, the sampling frequency $f_s$ must be strictly greater than twice the maximum frequency component $B$ present in the continuous-time signal ($f_s > 2B$). 
For an audio signal with a maximum bounded frequency of $B = 15$ kHz, the absolute minimum required sampling frequency is $f_s > 2 \times 15$ kHz. Therefore, the sampling rate must strictly exceed $30$ kHz.

## Answer 3

The folding frequency (or Nyquist frequency) acts as the spectral mirror and is defined precisely as $f_s/2$. Given a sampling rate of $f_s = 40$ kHz, the folding frequency evaluates to $20$ kHz.
Because the $30$ kHz component strictly exceeds the $20$ kHz folding boundary, it will experience aliasing. The aliased frequency manifests at $|f_{sampled} - f_s|$. Evaluating $|30 kHz - 40 kHz| = |-10 kHz| = 10 kHz$.
Thus, the $30$ kHz high-frequency component will destructively impersonate a $10$ kHz baseband component in the reconstructed digital signal.

## Answer 4

Real-world analog signals are never perfectly band-limited; they inherently harbor high-frequency noise and transient spikes that extend indefinitely across the spectrum. If these unrestricted high frequencies are allowed to enter the sampler, they will irrevocably alias into the operational baseband, permanently corrupting the integrity of the digital data. 
To prevent this, an analog low-pass anti-aliasing filter must be physically situated strictly before the Analog-to-Digital Converter (ADC). Its ideal cutoff frequency must be positioned precisely at or below the folding frequency ($f_c \le f_s/2$) to ruthlessly eliminate any spectral energy that could fold back during the sampling operation.

## Answer 5

The Whittaker-Shannon formula interpolates the discrete samples using the strictly band-limited sinc function: $sinc(t/T_s) = \frac{\sin(\pi t / T_s)}{\pi t / T_s}$. 
Physical realization of this ideal sinc interpolator is strictly impossible in real-world hardware because the mathematical sinc function extends infinitely along the time axis from $t = -\infty$ to $t = \infty$. This requires the reconstruction filter to perfectly know the amplitude values of future samples that have not yet occurred (rendering the system violently non-causal), as well as forcing the system to maintain an infinite memory array to process every past sample simultaneously.

## Answer 6

A Zero-Order Hold (ZOH) circuit captures a discrete input amplitude sample and mechanically clamps (holds) that voltage absolutely constant for the entire duration of the sampling interval $T_s$, outputting a physical staircase approximation of the original continuous wave.
In the frequency domain, the ZOH operation imparts a sinc-shaped spectral envelope upon the reconstructed signal. This sinc envelope induces a noticeable magnitude attenuation (droop) upon the highest frequencies within the desired baseband. Simultaneously, its slowly decaying side-lobes fail to entirely extinguish the periodic high-frequency replicas introduced by the sampling process, necessitating subsequent analog filtering.

## Answer 7

Sampling isolates a continuous-time signal strictly at discrete temporal instants, mapping continuous time to a discrete integer sequence. Conversely, quantization isolates the continuous amplitude of the signal, forcibly rounding its continuous voltage or current value to the nearest permissible discrete digital value.
Digital hardware represents data via binary words consisting of $b$ bits. Because each bit can assume exactly two binary states (0 or 1), the total combinations scale exponentially. The fundamental relationship dictates that the total number of discrete amplitude levels $L$ structurally assigned to the ADC evaluates exactly to $L = 2^b$.

## Answer 8

For a standard 16-bit analog-to-digital converter, the total number of discrete quantization levels evaluates to $L = 2^{16} = 65,536$ unique amplitude states.
The rule of thumb states that each additional bit of quantization resolution improves the Signal-to-Quantization-Noise Ratio (SQNR) by approximately 6 dB. Therefore, the theoretical maximum SQNR for a 16-bit system evaluates to $16  bits \times 6  dB/bit \approx 96$ dB.

## Answer 9

If a baseband audio signal is reconstructed strictly at its native sampling rate (e.g., 44.1 kHz), the first high-frequency replica is located hazardously close to the upper edge of the audio baseband (at 20 kHz). Filtering this replica out requires an exceptionally steep, complex, and highly phase-distorting analog "brick-wall" filter.
By digitally oversampling the signal (e.g., artificially increasing the digital sampling rate to $352.8$ kHz by zero-padding and digital low-pass filtering) prior to feeding it into the physical ZOH DAC, the distance between the audio baseband and the first physical high-frequency replica is expanded massively. This vast, empty frequency guard band allows the engineer to deploy an extremely simple, cheap, and phase-linear first-order analog RC filter to gently smooth the final output waveform without interfering with the 20 kHz audio spectrum.

## Answer 10

Software-Defined Radios (SDR) push the analog-to-digital conversion boundary directly to the RF antenna, minimizing the use of bulky, inflexible analog hardware mixers and discrete filters. 
Bandpass undersampling (subsampling) purposely violates the standard baseband Nyquist criterion by sampling an ultra-high-frequency radio signal at a rate $f_s$ that is much slower than twice its maximum frequency, but strictly greater than twice its narrow informational bandwidth. By carefully selecting $f_s$, the engineer purposefully forces the targeted high-frequency RF band to alias flawlessly and directly down to the digital baseband without overlapping itself. This elegantly replaces complex analog down-conversion hardware with a highly efficient mathematical sampling operation, allowing the DSP core to process the telecommunications data instantly.

