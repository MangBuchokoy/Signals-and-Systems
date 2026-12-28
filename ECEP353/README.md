# Signals and Systems — Signal, Spectra, and Signal Processing

**Author:** Engr. Rommel G. Gadia  
**Repository:** `PLACEHOLDER/Signals-and-Systems`  
**License:** CC BY 4.0 (text/curriculum) | MIT License (Python code)

A course module for undergraduate Electronics Engineering students, taught at the
College of Engineering, Tarlac State University (Tarlac City, Philippines), 1st
Semester of Academic Year 2025–2026.

The module progresses from the fundamental properties of continuous-time signals
to the frequency-domain architectures of discrete-time systems:

1. Foundations of Signals, Systems, and Convolution
2. Continuous-Time System Realization and the Laplace Transform
3. Discrete-Time System Realization and the Z-Transform
4. Statistical Signal Concepts: Advanced Convolution and Correlation
5. Fourier Analysis, Frequency Response, and Filter Design
6. Sampling, Reconstruction, and Practical Applications of DSP

It is published in two forms that are kept in step:

- **As a web site**, one page per chapter, in the same design family as the
  [Tarlac IMPACT Lab](https://github.com/PLACEHOLDER/tarlac-impact-lab) site:
  the lectures, with boxed definitions and theorems, worked examples and
  figures; the chapter assessment questions converted to worked examples with
  collapsed solutions; and optional Python demos. Start at [`index.html`](index.html);
  once GitHub Pages is switched on (see below) the site is at
  <https://PLACEHOLDER.github.io/Signals-and-Systems/>.
- **As plain files**: the lectures, exercises and solutions as GitHub-flavoured
  Markdown (every formula renders on github.com).

**No programming is required.** Every chapter reads from start to finish without
code. Python is an optional track.

---

## Course Structure

| Chapter | Topic (web page) | Lecture Notes | Exercises & Solutions | Python Lab |
| :-: |---|---|---|---|
| **1** | [Foundations of Signals, Systems, and Convolution](ch01-foundations-signals-systems-convolution.html) | [`ch01`](lectures/ch01.md) | [`ch01`](exercises/ch01_exercises.md) / [`sol`](exercises/ch01_solutions.md) | Lab 1 |
| **2** | [Continuous-Time System Realization and the Laplace Transform](ch02-continuous-time-realization-laplace.html) | [`ch02`](lectures/ch02.md) | [`ch02`](exercises/ch02_exercises.md) / [`sol`](exercises/ch02_solutions.md) | Lab 2 |
| **3** | [Discrete-Time System Realization and the Z-Transform](ch03-discrete-time-realization-z-transform.html) | [`ch03`](lectures/ch03.md) | [`ch03`](exercises/ch03_exercises.md) / [`sol`](exercises/ch03_solutions.md) | Lab 3 |
| **4** | [Statistical Signal Concepts: Advanced Convolution and Correlation](ch04-statistical-signal-concepts.html) | [`ch04`](lectures/ch04.md) | [`ch04`](exercises/ch04_exercises.md) / [`sol`](exercises/ch04_solutions.md) | — |
| **5** | [Fourier Analysis, Frequency Response, and Filter Design](ch05-fourier-analysis-filter-design.html) | [`ch05`](lectures/ch05.md) | [`ch05`](exercises/ch05_exercises.md) / [`sol`](exercises/ch05_solutions.md) | — |
| **6** | [Sampling, Reconstruction, and Practical Applications of DSP](ch06-sampling-reconstruction-dsp.html) | [`ch06`](lectures/ch06.md) | [`ch06`](exercises/ch06_exercises.md) / [`sol`](exercises/ch06_solutions.md) | — |
| — | [Worked Exam Examples](worked-examples.html) | [`worked_examples`](worked_examples/worked_examples.md) | 140 problems, one set per chapter | — |

---

## Repository Layout

```
index.html                       the front page of the web site
chNN-<topic>.html                one page per chapter (generated; do not edit)
worked-examples.html             the exam-review page (generated)
figures.html                     every figure on one page (generated)
assets/course.css, course.js     the stylesheet and script shared by every page
assets/config.js                 site settings
assets/katex/                    KaTeX, which typesets the formulas on the pages
lectures/*.md                    the lectures
exercises/*.md                   problems and worked solutions
worked_examples/*.md             exam-style problems, worked step by step
labs/*.ipynb                     optional Python labs
tools/                           the scripts that build the site
.gitignore                       git ignore rules
.nojekyll                        skip Jekyll processing on GitHub Pages
LICENSE                          CC BY 4.0 (text) + MIT (code)
README.md                        this file
```

---

## Publishing with GitHub Pages

The site is plain static HTML at the repository root. In the repository settings
choose **Pages → Deploy from a branch → main / (root)** and the course will be
served at <https://PLACEHOLDER.github.io/Signals-and-Systems/>.

The `.nojekyll` file is included so GitHub Pages serves the HTML files directly
without Jekyll processing.

---

## Author & License

Course text and figures © 2025 Engr. Rommel G. Gadia, licensed
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
All code (everything in `tools/` and `assets/`, except the bundled KaTeX
library, which carries its own MIT notice) is released under the MIT License.
See [LICENSE](LICENSE) for both notices.

Prepared for the BSECE Program, Department of Electrical and Electronics
Engineering, College of Engineering, Tarlac State University.
Tarlac City, Philippines.
