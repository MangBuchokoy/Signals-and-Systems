# Chapter 1 Assessment Questions

*Source: Foundations of Signals, Systems, and Convolution*

---

## Question 1

Determine if the discrete-time sequence $x[n] = 3\cos(5\pi n/6) + 2\sin(3\pi n/8)$ is periodic. If it is periodic, calculate the fundamental period $N$.

## Question 2

Determine whether the continuous-time signal $x(t) = 4e^{-2t}u(t)$ is an energy signal or a power signal. Calculate its total energy and average power.

## Question 3

A continuous-time signal is defined mathematically as $x(t) = 1 + t^2 \sin(3t) + t^3 \cos(5t)$. Extract and write the closed-form mathematical expressions for the even and odd components, $x_e(t)$ and $x_o(t)$, of this signal.

## Question 4

Given a rectangular signal $x(t) = rect(t/2)$ which exists from $t = -1$ to $t = 1$ with amplitude 1. Mathematically describe and sketch the support interval for the transformed signal $y(t) = x(3 - 2t)$.

## Question 5

Prove whether the signal $x(t) = 5\sin(2\pi t) + 10\cos(4\pi t)$ is a power signal. Calculate the exact average normalized power of this signal.

## Question 6

For the discrete-time sequence $x[n] = (0.5)^n u[n]$, analytically determine if it is an energy signal or power signal by computing its energy $E$.

## Question 7

Describe the theoretical four-step operational sequence necessary to evaluate the convolution integral $y(t) = x(t) * h(t)$ using the auxiliary variable $\tau$.

## Question 8

Let $f(t)$ be the product of an even signal $g(t)$ and an odd signal $h(t)$. Prove using fundamental symmetry definitions whether $f(t)$ is even or odd.

## Question 9

A digital communication system discretizes a sensor's analog voltage output into 256 distinct levels using an analog-to-digital converter. How many binary bits are required for each sample word, and why is the resulting data categorized as both discrete-time and discrete-amplitude?

## Question 10

Calculate the normalized average power $P$ for the unit step function $x(t) = u(t)$. Based on this result, definitively classify the unit step function as an energy or power signal.

## Question 11

Determine if the discrete-time system described by the relation $y[n] = x[n] + n x[n-1]$ satisfies the property of linearity. Show explicit mathematical proof using the additivity and homogeneity criteria.

## Question 12

Validate whether the continuous-time system characterized by $y(t) = \cos(3t) x(t)$ is time-invariant or time-varying. Explain the physical consequence.

## Question 13

Utilize the sifting property of the unit impulse function to analytically evaluate the integral: $\int_{-\infty}^{\infty} (t^3 + 5t^2) \delta(t - 2) dt$.

## Question 14

An analog signal $x(t)$ defined as a rectangular pulse ranging from $t = 2$ to $t = 5$ is convolved with a triangular pulse $h(t)$ stretching from $t = -1$ to $t = 3$. Identify the absolute minimum and maximum time limits where the resulting convolution $y(t) = x(t) * h(t)$ evaluates to non-zero.

## Question 15

Prove the fundamental relationship establishing that the unit step response $s(t)$ of an LTI system equals the running integral of its impulse response $h(t)$.

## Question 16

Examine the continuous-time system mapped by the impulse response $h(t) = e^{2t}u(-t)$. Evaluate the absolute integrability criterion to definitively classify whether this LTI system is BIBO stable or unstable.

## Question 17

A discrete-time signal sequence $x[n]$ possesses a finite duration of $M = 15$ samples. It is applied to an FIR filter characterized by an impulse response $h[n]$ consisting of exactly $N = 7$ samples. Mathematically dictate the total exact number of samples defining the output sequence $y[n]$.

## Question 18

LTI System 1, governed by $h_1(t) = \delta(t - 3)$, is cascaded in series with LTI System 2, governed by $h_2(t) = e^{-t}u(t)$. Find the overall equivalent impulse response of the combined system $h_{eq}(t)$ using convolution properties.

## Question 19

A discrete-time system executes the relationship $y[n] = \sum_{k=n}^{n+3} x[k]$. Critically analyze this equation and classify the system based on causality and memory.

## Question 20

Determine whether the system described by the non-linear algebraic map $y(t) = |x(t)|$ is invertible. Provide explicit mathematical logic to justify the claim.

