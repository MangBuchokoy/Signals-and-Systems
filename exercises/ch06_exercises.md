# Chapter 6 Assessment Questions

*Source: Sampling, Reconstruction, and Practical Applications of Digital Signal Processing*

---

## Question 1

Define the mathematical model of ideal impulse-train sampling for a continuous-time signal $x(t)$. Explain how this mathematical multiplication in the time domain explicitly relates to the periodic replication of the signal's spectrum in the frequency domain.

## Question 2

State the strict Nyquist-Shannon sampling criterion. If an audio signal possesses a strictly defined maximum frequency of $15$ kHz, determine the absolute minimum sampling frequency required to completely evade spectral aliasing.

## Question 3

A continuous-time signal containing frequency components up to $30$ kHz is sampled uniformly at exactly $40$ kHz. Calculate the folding frequency. Identify exactly where the $30$ kHz component will manifest (alias) within the baseband of the reconstructed digital signal.

## Question 4

Provide a comprehensive technical explanation dictating the necessity of an analog anti-aliasing filter in a digital signal processing architecture. Where exactly is it situated in the signal flow, and what must its ideal cutoff frequency be?

## Question 5

The Whittaker-Shannon interpolation formula mathematically guarantees error-free signal recovery using an infinite summation of shifted continuous-time functions. Identify this specific interpolation function and explain why its physical realization is impossible in real-world real-time hardware.

## Question 6

Describe the physical operation of a Zero-Order Hold (ZOH) circuit within a digital-to-analog converter. Explain how the frequency response of the ZOH negatively impacts the amplitude spectrum of the baseband signal.

## Question 7

Differentiate between the phenomena of sampling and quantization. Detail how the number of bits $b$ assigned to an ADC fundamentally defines the total number of discrete amplitude levels $L$.

## Question 8

In digital audio applications, calculate the exact number of available quantization levels for a standard 16-bit analog-to-digital converter. Estimate the theoretical maximum Signal-to-Quantization-Noise Ratio (SQNR) using the 6-dB-per-bit rule of thumb.

## Question 9

Analyze the structural concept of oversampling in a digital-to-analog output chain (such as a CD player). How does oversampling the digital sequence before the ZOH drastically simplify the physical design of the required analog anti-imaging filter?

## Question 10

Discuss the role of digital signal processing within Software-Defined Radios (SDR). Explain the theoretical principle of bandpass undersampling (subsampling) and how it permits the purposeful use of aliasing to down-convert high-frequency radio signals directly to baseband.

