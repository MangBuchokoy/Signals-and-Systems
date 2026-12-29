// ============================================================================
// ECEP353 course site builder (v2)
// Converts LaTeX chapter sources into static HTML pages (KaTeX-rendered math),
// mirrors the Open-Source Linear Algebra layout with the Tarlac IMPACT Lab
// color palette, and generates index.html, chapter pages, worked-examples.html,
// figures.html, CSS/JS assets.
//
// v2 changes (readability + figures update):
//   * every figure gets bespoke inline SVG art (tools/figures.js) matched to
//     its caption — no more identical placeholder curves
//   * LaTeX figure blocks are consumed completely (no leaked \end{figure})
//   * the assessment region is stripped out of the last teaching section
//     (it used to leak there as raw text) and is re-rendered instead as
//     collapsible inline exercises placed inside the section that teaches the
//     topic each question tests; the end-of-chapter section is now a pointer
//   * inline "<strong>Example:</strong>" paragraphs are restyled into
//     structured worked-example boxes (statement / steps / result)
//   * two collapsible Python activities (Ch1 §1.2 and §1.8)
//   * CSS array synced with the refined on-disk stylesheet plus new component
//     styles, so a rebuild no longer regresses the index cards
// ============================================================================

const fs = require('fs');
const path = require('path');
const FIGS = require('./figures.js');

const SRC = path.resolve('C:\\Users\\Rommel Gadia\\Downloads\\SignalsGit\\ECEP353 (1)');
const OUT = path.resolve('C:\\Users\\Rommel Gadia\\Downloads\\SignalsGit\\ECEP353');

const COURSE = {
  shortName: 'ECEP353',
  fullTitle: 'Signal, Spectra, and Signal Processing',
  subtitle: 'A Module for Undergraduate Electronics Engineering Students',
  author: 'Engr. Rommel G. Gadia',
  dept: 'Department of Electrical and Electronics Engineering',
  college: 'College of Engineering',
  university: 'Tarlac State University',
  semester: '1st Semester, Academic Year 2025–2026',
  site: 'https://PLACEHOLDER.github.io/Signals-and-Systems/',
  repoUser: 'PLACEHOLDER',
  repo: 'Signals-and-Systems',
};

function gh(rel) { return 'https://github.com/' + COURSE.repoUser + '/' + COURSE.repo + '/blob/main/' + rel; }
function escHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

const CHAPTERS = [
  { file:'chapter1.tex', slug:'ch01-foundations-signals-systems-convolution.html', title:'Foundations of Signals, Systems, and Convolution', short:'Chapter 01', num:1 },
  { file:'chapter2.tex', slug:'ch02-continuous-time-realization-laplace.html', title:'Continuous-Time System Realization and the Laplace Transform', short:'Chapter 02', num:2 },
  { file:'chapter3.tex', slug:'ch03-discrete-time-realization-z-transform.html', title:'Discrete-Time System Realization and the Z-Transform', short:'Chapter 03', num:3 },
  { file:'chapter4.tex', slug:'ch04-statistical-signal-concepts.html', title:'Statistical Signal Concepts: Advanced Convolution and Correlation', short:'Chapter 04', num:4 },
  { file:'chapter5.tex', slug:'ch05-fourier-analysis-filter-design.html', title:'Fourier Analysis, Frequency Response, and Filter Design', short:'Chapter 05', num:5 },
  { file:'chapter6.tex', slug:'ch06-sampling-reconstruction-dsp.html', title:'Sampling, Reconstruction, and Practical Applications of DSP', short:'Chapter 06', num:6 },
];

// --------------------------------------------------------------------------
// Assessment placement map: QSEC[chapter][questionNumber] = section index (1-based)
// Each question is embedded as a collapsible exercise at the end of the
// section that teaches the topic it tests.
// --------------------------------------------------------------------------
const QSEC = {
  1: { 1:2, 2:2, 3:2, 4:3, 5:2, 6:2, 7:8, 8:2, 9:1, 10:2, 11:6, 12:6, 13:5, 14:8, 15:4, 16:6, 17:8, 18:7, 19:6, 20:6 },
  2: { 1:10, 2:13, 3:15, 4:12, 5:13, 6:4, 7:4, 8:15, 9:3, 10:3, 11:9, 12:7, 13:7, 14:8, 15:8, 16:15, 17:9, 18:7, 19:8, 20:9,
       21:11, 22:12, 23:13, 24:13, 25:13, 26:14, 27:14, 28:11, 29:11, 30:11, 31:14, 32:15, 33:14, 34:14, 35:14, 36:15, 37:13, 38:14, 39:12, 40:4 },
  3: { 1:9, 2:13, 3:6, 4:8, 5:3, 6:4, 7:4, 8:13, 9:7, 10:5, 11:5, 12:6, 13:5, 14:8, 15:7, 16:7, 17:8, 18:11, 19:4, 20:7,
       21:9, 22:10, 23:10, 24:7, 25:12, 26:12, 27:10, 28:10, 29:12, 30:13 },
  4: { 1:1, 2:2, 3:4, 4:2, 5:2, 6:4, 7:3, 8:3, 9:2, 10:3 },
  5: { 1:2, 2:3, 3:3, 4:3, 5:3, 6:3, 7:4, 8:3, 9:3, 10:4, 11:6, 12:7, 13:7, 14:8, 15:8, 16:9, 17:8, 18:7, 19:7, 20:6,
       21:9, 22:10, 23:11, 24:11, 25:12, 26:9, 27:12, 28:7, 29:9, 30:10 },
  6: { 1:1, 2:1, 3:2, 4:2, 5:3, 6:3, 7:4, 8:4, 9:5, 10:5 },
};

// --------------------------------------------------------------------------
// Python activities: LABS[chapter][sectionIndex] = list of lab objects
// --------------------------------------------------------------------------
function codeBlock(lines) { return '<pre class="code"><code>' + lines.join('\n') + '</code></pre>'; }

const LABS = {
  1: {
    2: [{
      title: 'Classify signals numerically (NumPy)',
      body:
        '<p>Type the script below into a Python file or Jupyter notebook and run it. ' +
        'It reproduces the two classification tests from this section: the rational-ratio periodicity test for discrete sinusoids, and the energy-versus-power test for a decaying sequence.</p>\n' +
        codeBlock([
          'from fractions import Fraction',
          'import numpy as np',
          '',
          'def dt_period(p, q):',
          '    """Fundamental period N of x[n] = cos((p/q)*pi*n).',
          '',
          '    A DT sinusoid is periodic iff Omega/(2*pi) is rational;',
          '    the period is the denominator of that reduced fraction."""',
          '    r = Fraction(p, q) / 2          # Omega / (2*pi), kept exact',
          '    return r.denominator            # smallest N with Omega*N = 2*pi*m',
          '',
          'print(dt_period(3, 8))    # 16  (the worked example above)',
          'print(dt_period(5, 6))    # 12',
          'print(dt_period(1, 4))    # 8',
          '',
          '# Energy vs power of x[n] = a**n u[n]  (a decaying energy signal)',
          'a = 0.5',
          'n = np.arange(0, 200)',
          'x = a ** n',
          'E = float(np.sum(np.abs(x) ** 2))',
          'print(f"E = {E:.6f}   theory: 1/(1-a^2) = {1/(1 - a*a):.6f}")',
          'print(f"P ~ {E/len(n):.8f}  -> energy signal, zero average power")',
        ]) +
        '\n<p class="py-note"><strong>What you should see:</strong> 16, 12 and 8; then ' +
        '<span class="nb">E = 1.333333</span> (matching 1/(1−0.25) = 4/3 from Question 6) and a vanishing average power. ' +
        'Change the ratios to irrational multiples (e.g. pass <span class="nb">p/q = 1/√2</span> by hand) and confirm the periodicity test can no longer be satisfied.</p>',
    }],
    8: [{
      title: 'Verify convolution numerically (NumPy)',
      body:
        '<p>This script is the discrete twin of the continuous example in this section: a unit step convolved with a decaying exponential. ' +
        'It also checks the width property — convolving a 4-sample rectangle with a 9-sample triangle must produce L₁ + L₂ − 1 = 12 samples.</p>\n' +
        codeBlock([
          'import numpy as np',
          '',
          '# Discrete twin of the Section 1.8 example:',
          '# x = unit step u[n], h = decaying exponential a**n u[n]',
          'a = 0.6',
          'n = np.arange(0, 12)',
          'x = np.ones(12)              # u[n]',
          'h = a ** n                   # h[n]',
          'y = np.convolve(x, h)        # linear convolution',
          '',
          'theory = (1 - a ** (n + 1)) / (1 - a)   # sum_{k=0}^{n} a**k',
          'print("n  :", n)',
          'print("y  :", np.round(y[:12], 4))',
          'print("max |y - theory| =", float(np.max(np.abs(y[:12] - theory))))',
          '',
          '# Rectangle * triangle: output length = L1 + L2 - 1',
          'rect = np.ones(4)',
          'tri  = np.array([0, 0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25, 0])',
          'z = np.convolve(rect, tri)',
          'print("rect * tri:", z, " length =", len(z))',
        ]) +
        '\n<p class="py-note"><strong>What you should see:</strong> y grows <span class="nb">[1.  1.6  1.96  2.176  ...]</span> toward ' +
        '<span class="nb">1/(1−a) = 2.5</span>, mirroring the continuous result <span class="nb">y(t) = (1 − e^(−at))/a</span> ' +
        'rising toward 1/a; the numerical error against the closed form is at machine precision, and the rectangle–triangle output is exactly 12 samples long.</p>',
    }],
  },
};

// --------------------------------------------------------------------------
// LaTeX -> HTML body conversion
// --------------------------------------------------------------------------

function cleanBody(body) {
  return body
    .replace(/\\newpage/g, '')
    .replace(/\\clearpage/g, '')
    .replace(/\\vspace\*?\{[^}]*\}/g, '')
    .replace(/\\hspace\{[^}]*\}/g, '')
    .replace(/\\noindent/g, '')
    .replace(/\\hangindent=[0-9.]+[a-z]*/g, '')
    .replace(/\\centering/g, '')
    .trim();
}

// Safety net AFTER the figure pass: anything the figure matcher did not
// consume (stray environments) must not leak into the HTML as raw LaTeX.
function stripLeftoverFigureBits(body) {
  return body
    .replace(/\\caption\{(?:[^{}]|\{[^{}]*\})*\}/g, '')
    .replace(/\\(begin|end)\{figure\}/g, '')
    .replace(/\\(begin|end)\{tikzpicture\}/g, '')
    .replace(/\\section\*\{[^}]*\}/g, '');
}

function displayMath(body) {
  body = body.replace(/\\\[\s*(.*?)\s*\\\]/gs, function(m, inner) {
    return '<div class="eq"><div class="tex display">' + inner.trim() + '</div></div>';
  });
  body = body.replace(/\\begin\{equation\}(?:\*?)\s*(.*?)\\end\{equation\}(?:\*?)\s*/gs, function(m, inner) {
    return '<div class="eq"><div class="tex display">' + inner.trim() + '</div></div>';
  });
  body = body.replace(/\\begin\{align\}(?:\*?)\s*(.*?)\\end\{align\}(?:\*?)\s*/gs, function(m, inner) {
    return '<div class="eq"><div class="tex display">' + inner.trim() + '</div></div>';
  });
  return body;
}

function inlineMath(body) {
  return body.replace(/\$([^$]+?)\$/g, '<span class="nb"><span class="tex">$1</span></span>');
}

function lists(body) {
  body = body.replace(/\\begin\{itemize\}\s*/gi, '<ul>').replace(/\\end\{itemize\}\s*/gi, '</ul>');
  body = body.replace(/\\begin\{enumerate\}\s*/gi, '<ol>').replace(/\\end\{enumerate\}\s*/gi, '</ol>');
  body = body.replace(/\\item\s*/g, '<li>');
  return body;
}

let figCounter = 0;

function genericFigBody(id) {
  return '<path class="c1" d="M120,280 Q320,160 520,280" fill="none" stroke="#2A3FA6" stroke-width="2.5"/>' +
    '<path class="c2" d="M120,300 Q250,220 470,300" fill="none" stroke="#8F5212" stroke-width="2"/>' +
    '<text class="lb" x="618" y="290" text-anchor="end">t</text>' +
    '<text class="lb" x="56" y="26" text-anchor="middle">x(t)</text>';
}

function figSvg(id, caption) {
  var fn = FIGS[figCounter];
  var inner = fn ? fn(id) : genericFigBody(id);
  if (!fn) console.log('  (warning: no bespoke art for ' + id + ')');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" class="cfig" data-fig="' + id + '">' +
    '<title>' + escHtml(caption) + '</title>' +
    '<defs><marker id="ah-' + id + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 Z" fill="#5A5D66"/></marker></defs>' +
    '<rect class="bg" width="640" height="360" rx="4"/>' +
    inner +
    '</svg>';
}

function figures(body) {
  // Consume the whole figure environment: begin{figure} ... caption{...} ... end{figure}
  return body.replace(/\\begin\{figure\}[\s\S]*?\\caption\{((?:[^{}]|\{[^{}]*\})*?)\}[\s\S]*?\\end\{figure\}/g, function(m, caption) {
    figCounter++;
    var id = 'fig-' + figCounter;
    var cap = escHtml(caption.trim());
    var svg = figSvg(id, caption.trim());
    return '<figure data-live="' + id + '"><div class="board plot wide" data-fig="' + id + '">' + svg + '</div><figcaption>' + cap + '</figcaption></figure>';
  });
}

function textStyle(body) {
  body = body.replace(/\\textbf\{(.*?)\}/gs, '<strong>$1</strong>');
  body = body.replace(/\\textit\{(.*?)\}/gs, '<em>$1</em>');
  body = body.replace(/\\underline\{(.*?)\}/gs, '<u>$1</u>');
  body = body.replace(/\\text\{(.*?)\}/gs, '$1');
  body = body.replace(/\\emph\{(.*?)\}/gs, '<em>$1</em>');
  body = body.replace(/\\begin\{small\}\s*/g, '<span style="font-size:0.9em;">').replace(/\\end\{small\}\s*/g, '</span>');
  return body;
}

function refs(body) {
  body = body.replace(/\\ref\{(.*?)\}/g, '<span class="ref">$1</span>');
  body = body.replace(/\\label\{(.*?)\}/g, '');
  body = body.replace(/\\url\{(.*?)\}/g, '<a href="$1">$1</a>');
  body = body.replace(/\\href\{(.*?)\}\{(.*?)\}/g, '<a href="$1">$2</a>');
  return body;
}

function headings(body) {
  body = body.replace(/\\chapter\{(.*?)\}/g, '<h1 class="chapter-title">$1</h1>');
  body = body.replace(/\\section\{(.*?)\}/g, '<h2 class="section-title">$1</h2>');
  body = body.replace(/\\subsection\{(.*?)\}/g, '<h3 class="subsection-title">$1</h3>');
  return body;
}

// Restyle inline "<strong>Example:</strong> ..." text into structured
// worked-example boxes: statement, step lines, and a highlighted result.
function buildExampleBox(headWord, inner) {
  var title = String(headWord).replace(/^Example[:\s]*/i, '').trim();
  var lines = String(inner).split(/<br>\s*/i).map(function (s) { return s.trim(); }).filter(Boolean);
  if (!lines.length) return null;
  var statement = lines.shift();
  var result = null;
  if (lines.length) {
    var lastText = lines[lines.length - 1].replace(/<[^>]+>/g, '');
    if (/^(Result|Resulting|Therefore|Hence|Thus|The )/i.test(lastText) ||
        /is (definitively |strictly )?(periodic|classified|an energy|a power)|fundamental period is|Total Average Power|The transformed signal/i.test(lastText)) {
      result = lines.pop();
    }
  }
  var html = '<div class="example">' +
    '<div class="ex-head"><span class="ex-tag">Worked example</span>' +
    (title ? '<span class="ex-title">' + title + '</span>' : '') + '</div>' +
    '<p class="ex-q">' + statement + '</p>';
  html += lines.map(function (l) { return '<p class="ex-step">' + l + '</p>'; }).join('');
  if (result) html += '<p class="ex-res">' + result + '</p>';
  return html + '</div>';
}

function restyleExamples(body) {
  // pass 1: examples that are proper <p> paragraphs
  body = body.replace(/<p><strong>(Example[^<]*)<\/strong>([\s\S]*?)<\/p>/g, function (m, h, inner) {
    return buildExampleBox(h, inner) || m;
  });
  // pass 2: orphan examples that follow a block element (unwrapped source chunk
  // that began with a display equation), i.e. no <p> wrapper exists
  body = body.replace(/<strong>(Example[^<]*)<\/strong>([\s\S]*?)(?=<p[ >]|<div[ >]|<h[1-6][ >]|<figure|<details|<ol>|<ul>|$)/g, function (m, h, inner) {
    return buildExampleBox(h, inner) || m;
  });
  return body;
}

function latexToHtml(body) {
  body = figures(body);
  body = stripLeftoverFigureBits(body);
  body = displayMath(body);
  body = lists(body);
  body = headings(body);
  body = textStyle(body);
  body = refs(body);
  body = inlineMath(body);
  // Split into paragraphs on blank lines, but keep block-level elements outside <p>
  var paras = body.split(/\n{2,}/);
  var out = [];
  for (var i = 0; i < paras.length; i++) {
    var p = paras[i].replace(/\n/g, '<br>').replace(/<br>\s*<br>/g, '<br>');
    if (p.trim() === '') continue;
    // If the paragraph is entirely a block-level element, don't wrap in <p>
    if (/^<(div|h[1-6]|ol|ul|figure|table|blockquote)/i.test(p.trim())) {
      out.push(p);
    } else {
      out.push('<p>' + p + '</p>');
    }
  }
  body = out.join('\n');
  body = body.replace(/<p><\/p>/g, '');
  body = restyleExamples(body);
  return body;
}

// --------------------------------------------------------------------------
// Assessment extraction
// --------------------------------------------------------------------------

// Remove the assessment region (questions + answers) from teaching content so
// it is not rendered twice; it is re-rendered as inline exercises instead.
function stripAssessment(body) {
  var cut = body.search(/\\section\*\{Chapter Assessment\}|\\textbf\{Question 1:\}/);
  if (cut >= 0) body = body.slice(0, cut);
  return body;
}

function extractAssessment(body) {
  var questions = {};
  var answers = {};
  // Split on Question headers to capture each question individually
  var qParts = body.split(/\\textbf\{Question (\d+):\}/);
  // qParts: [text_before_first, '1', text_of_1, '2', text_of_2, ...]
  for (var i = 1; i < qParts.length; i += 2) {
    var num = parseInt(qParts[i], 10);
    var text = (qParts[i + 1] || '').trim();
    // cut off at the next Question header or Assessment Answers section
    var cut = text.search(/\\textbf\{Question \d+:\}|\\section\*\{Assessment Answers\}/);
    if (cut >= 0) text = text.slice(0, cut).trim();
    questions[num] = text;
  }
  // Split on Answer headers to capture each answer individually
  var aParts = body.split(/\\textbf\{Answer (\d+):\}/);
  for (var i = 1; i < aParts.length; i += 2) {
    var num = parseInt(aParts[i], 10);
    var text = (aParts[i + 1] || '').trim();
    var cut = text.search(/\\textbf\{Answer \d+:\}|\\newpage|\\section\*\{/);
    if (cut >= 0) text = text.slice(0, cut).trim();
    answers[num] = text;
  }
  var out = [];
  var nums = Object.keys(questions).sort(function(a,b){return a-b;});
  for (var i = 0; i < nums.length; i++) {
    var num = parseInt(nums[i], 10);
    out.push({ num: num, question: questions[num] || '', answer: answers[num] || '' });
  }
  return out;
}

// Short human label for an exercise summary line, derived from the question.
function shortLabel(q) {
  var t = String(q)
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/\\[a-zA-Z]+(\[[^\]]*\])?\{[^{}]*\}/g, ' ')
    .replace(/[{}\\$~%^_]/g, ' ');
  t = t.replace(/\s+/g, ' ').trim();
  var words = t.split(' ');
  var label = words.slice(0, 7).join(' ');
  if (label.length > 58) label = label.slice(0, 55) + '\u2026';
  return label;
}

function answerHtml(answer) {
  return answer
    ? '<div class="sol">' + latexToHtml(cleanBody(answer)) + '</div>'
    : '<div class="sol"><em>Solution to be supplied.</em></div>';
}

function exerciseBlock(num, question, answer) {
  var qHtml = latexToHtml(cleanBody(question));
  // strip a leading <p> ... </p> wrapper so we don't double-wrap
  if (/^<p>([\s\S]*)<\/p>$/.test(qHtml)) qHtml = qHtml.slice(3, qHtml.length - 4);
  return '<details class="exercise" id="q' + num + '">\n' +
    '  <summary><span class="pn">Exercise ' + num + '</span><span class="ex-topic">' + escHtml(shortLabel(question)) + '</span></summary>\n' +
    '  <div class="prob-body">' + qHtml + '</div>\n' +
    '  ' + answerHtml(answer) + '\n' +
    '</details>';
}

function labHtml(lab) {
  return '<details class="pylab">\n' +
    '  <summary><span class="py-tag">Python activity</span><span class="py-title">' + escHtml(lab.title) + '</span></summary>\n' +
    '  <div class="py-body">\n' + lab.body + '\n  </div>\n' +
    '</details>';
}

// --------------------------------------------------------------------------
// HTML page shells
// --------------------------------------------------------------------------

function headShell(title, desc, author, site, bodyClass) {
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n' +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + escHtml(title) + '</title>\n' +
    '<meta name="description" content="' + escHtml(desc) + '">\n' +
    '<meta name="author" content="' + escHtml(author) + '">\n' +
    '<meta property="og:type" content="website">\n' +
    '<meta property="og:url" content="' + site + '">\n' +
    '<meta property="og:title" content="' + escHtml(title) + '">\n' +
    '<meta property="og:description" content="' + escHtml(desc) + '">\n' +
    '<meta property="og:image" content="' + site + 'assets/social-card.jpg">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="twitter:title" content="' + escHtml(title) + '">\n' +
    '<meta name="twitter:description" content="' + escHtml(desc) + '">\n' +
    '<meta name="twitter:image" content="' + site + 'assets/social-card.jpg">\n' +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">\n' +
    '<link rel="stylesheet" href="assets/katex/katex.min.css">\n' +
    '<link rel="stylesheet" href="assets/course.css">\n' +
    '<script>document.documentElement.className += " js";</script>\n' +
    '</head>\n' +
    '<body class="' + escHtml(bodyClass) + '">\n' +
    '<div class="wrap">\n';
}
var TAIL = '<script src="assets/katex/katex.min.js"></script>\n<script src="assets/config.js"></script>\n<script src="assets/course.js"></script>\n</body>\n</html>';

function pageHeader(crumbs, eyebrow, h1, lede, extra) {
  var s = '';
  s += '<nav class="topnav measure" aria-label="Course">\n';
  s += '  <a href="index.html">\u2190 All chapters</a>\n';
  s += '</nav>\n';
  s += '<header class="hero measure">\n';
  s += '  <div class="crumbs">' + crumbs + '</div>\n';
  s += '  <div class="eyebrow">' + eyebrow + '</div>\n';
  s += '  <h1>' + h1 + '</h1>\n';
  s += '  <p class="lede">' + lede + '</p>\n';
  if (extra) s += extra + '\n';
  s += '</header>\n';
  return s;
}

function pageFooter(pageFile) {
  var s = '';
  s += COURSE.fullTitle + ' \u00b7 ' + pageFile + '<br>';
  s += COURSE.author + ' \u00b7 text CC BY 4.0 \u00b7 code MIT \u00b7 <a href="https://github.com/' + COURSE.repoUser + '/' + COURSE.repo + '" style="color:inherit">source on GitHub</a>';
  return s;
}

var CSS = [
/* ECEP353 — Signal, Spectra, and Signal Processing
   Design system: Tarlac IMPACT Lab palette (midnight navy + cobalt) over the
   Open-Source Linear Algebra course layout. Paper / ink / drafting blue / amber.
*/
':root{',
'  --paper:#F3F6FA;',
'  --paper-2:#E9EFF5;',
'  --grid:#CFD8E3;',
'  --ink:#07172E;',
'  --ink-soft:#334155;',
'  --ink-faint:#64748B;',
'  --rule:#C7D2DE;',
'  --arrow:#0052CC;        /* drafting cobalt blue */',
'  --arrow-soft:#7FA9E6;',
'  --amber:#8F5212;        /* special notes, used sparingly */',
'  --amber-wash:#F6ECDC;',
'  --blue-wash:#EBEDF8;',
'  --code-bg:#0F172A;',
'  --code-fg:#E2E8F0;',
'  --code-dim:#94A3B8;',
'  --out-bg:#1E293B;',
'  --maxw:720px;',
'}',
'*{box-sizing:border-box}',
'html{-webkit-text-size-adjust:100%}',
'body{',
'  margin:0;background:var(--paper);color:var(--ink);',
'  font-family:"Newsreader",Georgia,serif;font-size:20px;font-weight:460;',
'  line-height:1.62;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;',
'}',
'body::before{',
'  content:"";position:fixed;inset:0;z-index:0;pointer-events:none;',
'  background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);',
'  background-size:34px 34px;opacity:.32;',
'  -webkit-mask-image:radial-gradient(circle at 50% 30%,#000 0,transparent 78%);',
'  mask-image:radial-gradient(circle at 50% 30%,#000 0,transparent 78%);',
'}',
'.wrap{position:relative;z-index:1}',
'.measure{max-width:var(--maxw);margin-inline:auto;padding-inline:26px}',
'p{margin:0 0 1.15em}',
'em,i,.var{font-style:italic}',
'strong{font-weight:650}',
'a{color:var(--arrow);text-decoration-thickness:1px;text-underline-offset:2px}',
'h1,h2,h3{font-family:"Fraunces",Georgia,serif;font-weight:500;line-height:1.08;letter-spacing:-.01em}',
'.hero{padding:72px 0 30px;border-bottom:1px solid var(--rule)}',
'.eyebrow{',
'  font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.22em;',
'  text-transform:uppercase;color:var(--ink-faint);margin-bottom:22px;',
'}',
'.hero h1{font-size:clamp(38px,7vw,70px);margin:0 0 .35em;font-weight:500}',
'.hero h1 .q{color:var(--arrow)}',
'.lede{font-size:clamp(19px,2.4vw,23px);color:var(--ink-soft);max-width:38ch;margin:0}',
'.section{padding:54px 0}',
'.section + .section{border-top:1px solid var(--rule)}',
'.sec-no{',
'  font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.2em;',
'  text-transform:uppercase;color:var(--arrow);margin-bottom:12px;',
'}',
'.section h2{font-size:clamp(27px,4vw,36px);margin:0 0 .7em;max-width:24ch}',
'.section h3{font-size:21px;margin:1.9em 0 .5em;font-weight:600}',
'figure{margin:34px 0;text-align:center}',
'.board{',
'  background:radial-gradient(circle at 50% 40%,#fff 0,var(--paper-2) 120%);',
'  border:1px solid var(--rule);border-radius:3px;padding:26px 18px 18px;',
'  position:relative;overflow:hidden;',
'}',
'.board::before{',
'  content:"";position:absolute;inset:0;pointer-events:none;',
'  background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);',
'  background-size:22px 22px;opacity:.5;',
'}',
'.board svg{position:relative;display:block;width:100%;height:auto;max-width:470px;margin-inline:auto}',
'figcaption{',
'  font-size:15.5px;color:var(--ink-soft);margin-top:14px;line-height:1.5;',
'  max-width:54ch;margin-inline:auto;font-style:italic;',
'}',
'.box{',
'  border:1px solid var(--rule);border-left:3px solid var(--arrow);',
'  background:var(--blue-wash);border-radius:3px;padding:22px 24px;margin:30px 0;',
'}',
'.box .tag{',
'  font-family:"IBM Plex Mono",monospace;font-size:11.5px;letter-spacing:.18em;',
'  text-transform:uppercase;color:var(--arrow);display:block;margin-bottom:10px;',
'}',
'.box.amber{border-left-color:var(--amber);background:var(--amber-wash)}',
'.box.amber .tag{color:var(--amber)}',
'.box p:last-child{margin-bottom:0}',
'.m{font-style:italic;white-space:nowrap}',
'.nb{white-space:nowrap}',
'.eq{text-align:center;margin:1.55em 0 1.7em;padding:5px 0 7px;white-space:normal;overflow-x:auto}',
'.eq .katex-display{margin:0}',
'.tex{font-family:"IBM Plex Mono",monospace;font-size:.8em;color:var(--ink-faint)}',
'.tex.ok{font-family:inherit;font-size:inherit;color:inherit}',
'.html.js .tex:not(.ok){visibility:hidden}',
'.prob{margin:44px 0;padding-top:32px;border-top:1px solid var(--rule)}',
'.prob:first-of-type{border-top:none;padding-top:0;margin-top:28px}',
'.prob-head{display:flex;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap}',
'.prob-head .pn{font-family:"IBM Plex Mono",monospace;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--arrow);font-weight:500}',
'.prob-head .tier{font-family:"IBM Plex Mono",monospace;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-faint);font-weight:500;border:1px solid var(--rule);border-radius:20px;padding:2px 10px}',
'.prob-body p{margin:0 0 .9em}',
'.prob-body ol{margin:.3em 0 .9em;padding-left:1.5em}',
'.prob-body ol li{margin:.35em 0}',
'.prob > details{border:none;background:transparent;padding:0;margin:18px 0 0}',
'.prob > details > summary{',
'  display:inline-flex;align-items:center;gap:8px;padding:8px 18px;',
'  border:1px solid var(--arrow);border-radius:22px;color:var(--arrow);',
'  font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.06em;font-weight:400;',
'  cursor:pointer;transition:background .15s;list-style:none;',
'}',
'.prob > details > summary::-webkit-details-marker{display:none}',
'.prob > details > summary:hover{background:var(--blue-wash)}',
'.prob > details > summary::before{content:"+ ";font-weight:500}',
'.prob > details[open] > summary::before{content:"\\2212  "}',
'.prob .sol{',
'  border-left:3px solid var(--arrow);background:var(--blue-wash);',
'  border-radius:0 3px 3px 0;margin-top:16px;padding:20px 24px;',
'  font-size:18.5px;color:var(--ink-soft);line-height:1.6;',
'}',
'.prob .sol strong{color:var(--ink)}',
'.prob .sol p{margin:0 0 .9em}',
'.solbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:26px 0 0;',
'  font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.06em;color:var(--ink-faint)}',
'.solbar button{',
'  font:inherit;letter-spacing:.06em;color:var(--arrow);background:#fff;',
'  border:1px solid var(--rule);border-radius:20px;padding:5px 14px;cursor:pointer;',
'}',
'.solbar button:hover{border-color:var(--arrow)}',
'.crumbs{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.04em;color:var(--ink-faint);margin-bottom:30px}',
'.crumbs b{color:var(--arrow);font-weight:500}',
'.crumbs a{color:inherit;text-decoration:none;border-bottom:1px dotted var(--ink-faint)}',
'.crumbs a:hover{color:var(--arrow);border-bottom-color:var(--arrow)}',
'.dl{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.03em;color:var(--ink-soft);margin:14px 0 0}',
'.dl a{color:var(--arrow)}',
'.toc{border:1px solid var(--rule);border-radius:4px;background:#fff;padding:20px 24px;margin-top:34px}',
'.toc .tag{font-family:"IBM Plex Mono",monospace;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-faint);display:block;margin-bottom:10px}',
'.toc ul{list-style:none;margin:0;padding:0;columns:2;column-gap:34px;font-size:17px}',
'.toc .n{display:inline-block;min-width:2.3em;font-family:"IBM Plex Mono",monospace;font-size:12.5px;color:var(--arrow)}',
'.toc li{margin:.22em 0;break-inside:avoid}',
'.toc a{color:var(--ink);text-decoration:none}',
'.toc a:hover{color:var(--arrow);text-decoration:underline}',
'footer{padding:40px 0 70px;color:var(--ink-faint);font-size:14.5px;',
'  font-family:"IBM Plex Mono",monospace;letter-spacing:.03em;text-align:center}',
'::selection{background:#d7ddf6}',
':focus-visible{outline:2px solid var(--arrow);outline-offset:3px;border-radius:2px}',
'@media (max-width:560px){',
'  body{font-size:18.5px}',
'  .hero{padding:48px 0 22px}',
'  .section{padding:42px 0}',
'  .toc ul{columns:1}',
'  .card{padding:22px 20px}',
'}',
'@media print{',
'  .solbar,.copy,.pytoggle{display:none}',
'  html.js .tex:not(.ok){visibility:visible}',
'}',
/* ---------- index page ---------- */
'.home .hero{padding:76px 0 44px}',
'.home .hero h1{font-size:clamp(40px,7.4vw,76px);margin:0 0 .3em}',
'.home .lede{max-width:44ch;margin:0 0 26px}',
'.cards{display:grid;gap:18px;margin-top:34px}',
'.card{display:block;text-decoration:none;color:inherit;border:1px solid var(--rule);border-radius:4px;background:#fff;',
'  padding:26px 28px;position:relative;transition:border-color .15s, transform .15s, box-shadow .15s}',
'.card:hover{border-color:var(--arrow);transform:translateY(-2px);box-shadow:0 6px 22px rgba(0,82,204,.09)}',
'.card:focus-visible{outline:2px solid var(--arrow);outline-offset:3px}',
'.card .no{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--arrow);display:block;margin-bottom:10px}',
'.card h2{font-size:clamp(23px,3.2vw,29px);margin:0 0 .35em;max-width:none}',
'.card .blurb{color:var(--ink-soft);font-size:17.5px;margin:0 0 14px;max-width:58ch}',
'.card .topics{display:flex;flex-wrap:wrap;gap:8px}',
'.card .topics span{font-family:"IBM Plex Mono",monospace;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-faint);border:1px solid var(--rule);border-radius:20px;padding:3px 10px}',
'.card .topics span.py{color:var(--amber);border-color:#E3C9A2}',
'.card .go{position:absolute;right:24px;top:26px;font-family:"IBM Plex Mono",monospace;font-size:13px;color:var(--arrow);opacity:0;transform:translateX(-6px);transition:.18s}',
'.card:hover .go{opacity:1;transform:none}',
'.card.review{background:var(--paper-2)}',
'.how{border:1px solid var(--rule);border-left:3px solid var(--arrow);background:var(--blue-wash);border-radius:3px;padding:22px 24px;margin-top:44px;font-size:18px;color:var(--ink-soft)}',
'.how .tag{font-family:"IBM Plex Mono",monospace;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--arrow);display:block;margin-bottom:10px}',
'.how strong{color:var(--ink);font-weight:650}',
'.how p:last-child{margin-bottom:0}',
/* ---------- inline SVG figures ---------- */
'.cfig .bg{fill:#FBFCFE;stroke:var(--rule)}',
'.cfig text{font-family:"IBM Plex Mono",monospace}',
'.cfig .lb{font-size:15px;fill:#334155}',
'.cfig .sm{font-size:12.5px;fill:#64748B}',
'.cfig .ax{stroke:#5A5D66;stroke-width:1.4;fill:none}',
'.cfig .wire{stroke:var(--arrow);stroke-width:1.8;fill:none}',
'.cfig .c1{stroke:#2A3FA6;stroke-width:2.6;fill:none}',
'.cfig .c2{stroke:#8F5212;stroke-width:2.2;fill:none}',
'.cfig .c3{stroke:#0E7C66;stroke-width:2.2;fill:none}',
'.cfig .c4{stroke:#B3352B;stroke-width:2.2;fill:none}',
'.cfig .stem{stroke:#2A3FA6;stroke-width:2.4;fill:none}',
'.cfig .dot{fill:#2A3FA6;stroke:none}',
'.cfig .fillb{fill:#2A3FA6;opacity:.12;stroke:none}',
'.cfig .filla{fill:#8F5212;opacity:.14;stroke:none}',
'.cfig .spec{fill:#2A3FA6;opacity:.16;stroke:none}',
'.cfig .specr{fill:#B3352B;opacity:.14;stroke:none}',
'.cfig .fillr{fill:#B3352B;opacity:.32;stroke:none}',
'.cfig .roc{fill:#2A3FA6;opacity:.09;stroke:none}',
'.cfig .blk{fill:#fff;stroke:#5A5D66;stroke-width:1.4}',
'.cfig .gain{fill:var(--blue-wash);stroke:#5A5D66;stroke-width:1.4}',
'.cfig .uc{fill:none;stroke:#334155;stroke-width:1.3;stroke-dasharray:5 4}',
'.cfig .dash{stroke-dasharray:6 5}',
'.cfig .pole{stroke:#B3352B;stroke-width:2.4;fill:none}',
'.cfig .zero{stroke:#0E7C66;stroke-width:2.2;fill:none}',
'html.js .cfig .dr{stroke-dasharray:var(--len,420);stroke-dashoffset:var(--len,420)}',
'html.js .board.draw .cfig .dr{animation:figdraw 1.2s ease-out forwards}',
'@keyframes figdraw{to{stroke-dashoffset:0}}',
/* ---------- worked-example boxes (inline examples) ---------- */
'.example{border:1px solid #E3C9A2;border-left:3px solid var(--amber);background:var(--amber-wash);border-radius:3px;padding:18px 22px 8px;margin:30px 0}',
'.example .ex-head{display:flex;align-items:baseline;gap:12px;margin-bottom:10px;flex-wrap:wrap}',
'.example .ex-tag{font-family:"IBM Plex Mono",monospace;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--amber)}',
'.example .ex-title{font-family:"Fraunces",Georgia,serif;font-weight:600;font-size:19px;color:var(--ink)}',
'.example .ex-q{font-size:19px;color:var(--ink)}',
'.example .ex-step{margin:0 0 .7em;padding-left:14px;border-left:2px solid #E3C9A2;font-size:18.5px;color:var(--ink-soft)}',
'.example .ex-res{margin:.9em 0 .6em;padding:12px 16px;background:#fff;border:1px solid #E3C9A2;border-radius:3px;font-size:18.5px;color:var(--ink)}',
'.example p:last-child{margin-bottom:.4em}',
/* ---------- inline assessment exercises ---------- */
'.exercise{border:1px solid var(--rule);border-radius:4px;background:#fff;margin:26px 0}',
'.exercise > summary{display:flex;align-items:center;gap:10px;padding:12px 16px;cursor:pointer;list-style:none;font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.06em}',
'.exercise > summary::-webkit-details-marker{display:none}',
'.exercise > summary:hover{background:var(--blue-wash)}',
'.exercise > summary::after{content:"+";margin-left:auto;color:var(--arrow);font-weight:500}',
'.exercise[open] > summary::after{content:"\\2212"}',
'.exercise .pn{color:var(--arrow);letter-spacing:.14em;text-transform:uppercase;font-size:12.5px;white-space:nowrap}',
'.exercise .ex-topic{color:var(--ink-faint);font-size:12px;letter-spacing:.03em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.exercise .prob-body{padding:2px 18px 6px;font-size:18.5px}',
'.exercise .sol{border-left:3px solid var(--arrow);background:var(--blue-wash);border-radius:0 3px 3px 0;margin:14px 18px 18px;padding:18px 22px;font-size:18px;color:var(--ink-soft);line-height:1.6}',
'.exercise .sol p{margin:0 0 .9em}',
'.exercise .sol strong{color:var(--ink)}',
/* ---------- python activities ---------- */
'.pylab{border:1px solid var(--rule);border-left:3px solid var(--arrow);background:#fff;border-radius:4px;margin:30px 0}',
'.pylab > summary{display:flex;align-items:center;gap:10px;padding:12px 16px;cursor:pointer;list-style:none;font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.06em}',
'.pylab > summary::-webkit-details-marker{display:none}',
'.pylab > summary:hover{background:var(--blue-wash)}',
'.pylab > summary::after{content:"+";margin-left:auto;color:var(--arrow);font-weight:500}',
'.pylab[open] > summary::after{content:"\\2212"}',
'.pylab .py-tag{color:var(--arrow);text-transform:uppercase;letter-spacing:.18em;font-size:11.5px;white-space:nowrap}',
'.pylab .py-title{color:var(--ink-soft);font-size:12px;letter-spacing:.03em}',
'.pylab .py-body{padding:2px 18px 18px;font-size:18px;color:var(--ink-soft)}',
'pre.code{background:var(--code-bg);color:var(--code-fg);font-family:"IBM Plex Mono",monospace;font-size:13.5px;line-height:1.55;padding:16px 18px;border-radius:4px;overflow-x:auto;margin:12px 0}',
'pre.code code{background:none;color:inherit;padding:0;font-size:inherit}',
'.py-note{font-size:16px;color:var(--ink-soft)}',
/* ---------- OBTL tables (home page) ---------- */
'.section h4{font-family:"Fraunces",Georgia,serif;font-size:19px;font-weight:600;margin:1.8em 0 .5em;color:var(--ink)}',
'.tblwrap{overflow-x:auto;margin:20px 0}',
'table.obtl{width:100%;border-collapse:collapse;font-size:16px;line-height:1.5;background:#fff}',
'.obtl th,.obtl td{border:1px solid var(--rule);padding:9px 12px;text-align:left;vertical-align:top}',
'.obtl th{background:var(--blue-wash);font-family:"IBM Plex Mono",monospace;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-soft);font-weight:500;white-space:nowrap}',
'.obtl .mid{width:34px;min-width:34px;text-align:center;font-family:"IBM Plex Mono",monospace;font-size:14px;color:var(--arrow)}',
'.obtl .smallcell{font-size:14.5px;color:var(--ink-soft)}',
'.obtl-note{font-size:15px;color:var(--ink-faint)}',
'@media (max-width:560px){.obtl{font-size:14px}.obtl th,.obtl td{padding:7px 9px}}'
].join('\n');

// --------------------------------------------------------------------------
// Build chapter pages
// --------------------------------------------------------------------------

function splitByLevel(body, levelName) {
  var parts = [];
  var re = new RegExp('\\\\' + levelName + '\\{([^}]*)\\}', 'g');
  var cursor = 0, m;
  while ((m = re.exec(body)) !== null) {
    if (m.index > cursor) parts.push({ kind: 'text', body: body.slice(cursor, m.index) });
    var end = body.length;
    var re2 = new RegExp('\\\\' + levelName + '\\{([^}]*)\\}', 'g');
    re2.lastIndex = re.lastIndex;
    var nm = re2.exec(body);
    if (nm) end = nm.index;
    parts.push({ kind: levelName, title: m[1], body: body.slice(m.index + m[0].length, end) });
    cursor = end;
    re.lastIndex = end;
  }
  if (cursor < body.length) parts.push({ kind: 'text', body: body.slice(cursor) });
  return parts;
}

function convertPart(body) {
  body = headings(body);
  body = stripAssessment(body);
  return latexToHtml(cleanBody(body));
}

function ledeFor(ch) {
  var ledes = {
    1: 'Continuous-time and discrete-time signals, signal classifications, elementary signals, and LTI system interaction through convolution.',
    2: 'The Laplace transform, s-domain system realization, block diagrams, and time-domain analysis of continuous-time LTI systems.',
    3: 'Discrete-time systems, the z-transform, FIR/IIR realization architectures, and stability in the z-plane.',
    4: 'Correlation functions, matched filtering, and statistical signal concepts for continuous and discrete signals.',
    5: 'Fourier series and transforms, frequency response, Bode plots, and analog/digital filter design.',
    6: 'The sampling theorem, aliasing, reconstruction, quantization, and practical DSP applications.',
  };
  return ledes[ch.num] || '';
}

function buildToc(items) {
  if (!items.length) return '';
  var lis = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    lis.push('<li><a href="' + it.href + '"><span class="n">' + escHtml(it.n) + '</span><span>' + escHtml(it.label) + '</span></a></li>');
  }
  return '<nav class="toc one" aria-label="In this chapter"><span class="tag">In this chapter</span><ul>' + lis.join('') + '</ul></nav>';
}

function buildChapter(ch) {
  var src = fs.readFileSync(path.join(SRC, ch.file), 'utf8');
  var chMatch = src.match(/\\chapter\{(.*?)\}/);
  var chTitle = chMatch ? ch1Fix(chMatch[1]) : ch.title;
  var sections = splitByLevel(src, 'section');
  var assessments = extractAssessment(src);
  var secMap = QSEC[ch.num] || {};
  var content = '';
  var tocItems = [];
  var sIdx = 0;
  for (var i = 0; i < sections.length; i++) {
    var sec = sections[i];
    if (sec.kind !== 'section') continue;
    sIdx++;
    var inner = convertPart(sec.body);
    var labs = (LABS[ch.num] || {})[sIdx] || [];
    for (var li = 0; li < labs.length; li++) inner += '\n' + labHtml(labs[li]);
    var exs = assessments.filter(function (a) { return secMap[a.num] === sIdx; });
    for (var ei = 0; ei < exs.length; ei++) inner += '\n' + exerciseBlock(exs[ei].num, exs[ei].question, exs[ei].answer);
    content += '<section class="section" id="ch' + ch.num + 's' + sIdx + '"><div class="measure"><div class="sec-no">\u00a7 ' + ch.num + '.' + sIdx + '</div><h2>' + escHtml(sec.title) + '</h2>' + inner + '</div></section>\n';
    tocItems.push({ n: ch.num + '.' + sIdx, label: sec.title, href: '#ch' + ch.num + 's' + sIdx });
  }
  var assessHtml = '';
  if (assessments.length) {
    assessHtml = '\n<section class="section" id="ch' + ch.num + '-assessment"><div class="measure">\n';
    assessHtml += '<div class="sec-no">Chapter Assessment</div>\n';
    assessHtml += '<h2>Chapter Assessment \u2014 Inline Exercises</h2>\n';
    assessHtml += '<p>All ' + assessments.length + ' assessment questions for this chapter are embedded as collapsible exercises inside the sections above, placed immediately after the topic each one tests; every exercise carries its worked solution. The same questions are collected on the <a href="worked-examples.html">Worked Examples</a> page for exam review.</p>\n';
    assessHtml += '</div></section>';
  }
  var full = content + assessHtml;
  var toc = buildToc(tocItems);
  var crumbs = '<a href="index.html">' + escHtml(COURSE.fullTitle) + '</a> \u00b7 <b>' + ch.short + '</b>';
  var header = pageHeader(crumbs, COURSE.shortName + ' \u00b7 ' + ch.short, '<span class="q">' + escHtml(chTitle) + '</span>', ledeFor(ch), toc);
  var desc = chTitle + '. ' + COURSE.subtitle + '. ' + COURSE.university + ', ' + COURSE.semester + '.';
  var title = chTitle + ' \u2014 ' + COURSE.fullTitle;
  var page = headShell(title, desc, COURSE.author, COURSE.site, '') +
    header + '\n<main>\n' + full + '\n</main>\n<footer>' + pageFooter(ch.slug) + '</footer>\n</div>\n' + TAIL;
  fs.writeFileSync(path.join(OUT, ch.slug), page);
  console.log('built', ch.slug, '(' + assessments.length + ' inline exercises,', figCounter + ' figures so far)');
}
function ch1Fix(t) { return t; }

// --------------------------------------------------------------------------
// Build worked-examples.html — all assessment questions across chapters
// --------------------------------------------------------------------------

function buildWorkedExamples() {
  var content = '';
  var totalQ = 0;
  for (var ci = 0; ci < CHAPTERS.length; ci++) {
    var ch = CHAPTERS[ci];
    var src = fs.readFileSync(path.join(SRC, ch.file), 'utf8');
    var chMatch = src.match(/\\chapter\{(.*?)\}/);
    var chTitle = chMatch ? chMatch[1] : ch.title;
    var assessments = extractAssessment(src);
    if (!assessments.length) continue;
    content += '<section class="section" id="we-ch' + ch.num + '"><div class="measure">\n';
    content += '<div class="sec-no">Chapter ' + ch.num + '</div>\n';
    content += '<h2>' + escHtml(chTitle) + '</h2>\n';
    content += '<p>' + assessments.length + ' worked examples, solutions collapsed.</p>\n';
    content += '<div class="solbar"><button type="button" aria-pressed="false">Show every solution in this chapter</button></div>\n';
    for (var ai = 0; ai < assessments.length; ai++) {
      var a = assessments[ai];
      var qHtml = latexToHtml(cleanBody(a.question));
      var aHtml = answerHtml(a.answer);
      if (/^<p>([\s\S]*)<\/p>$/.test(qHtml)) qHtml = qHtml.slice(3, qHtml.length - 4);
      content += '<div class="prob" id="we-q' + ch.num + '-' + a.num + '">\n';
      content += '  <div class="prob-head"><span class="pn">Q' + ch.num + '.' + a.num + '</span><a class="tier" href="' + ch.slug + '#q' + a.num + '">' + ch.short + '</a></div>\n';
      content += '  <div class="prob-body">' + qHtml + '</div>\n';
      content += '  <details><summary>Show solution</summary>' + aHtml + '</details>\n';
      content += '</div>\n';
      totalQ++;
    }
    content += '</div></section>\n';
  }
  var crumbs = '<a href="index.html">' + escHtml(COURSE.fullTitle) + '</a> \u00b7 <b>Worked Examples</b>';
  var header = pageHeader(crumbs, COURSE.shortName + ' \u00b7 Exam Review', '<span class="q">Worked Examples</span>', 'All ' + totalQ + ' end-of-chapter assessment questions across the six chapters, worked step by step. Each question also lives inside its chapter as an inline exercise, right after the topic it tests. Solutions are collapsed; click \u201cShow solution\u201d to reveal each one.', '');
  var desc = 'Worked examples for ' + COURSE.fullTitle + '. ' + totalQ + ' end-of-chapter questions with solutions. ' + COURSE.university + ', ' + COURSE.semester + '.';
  var title = 'Worked Examples \u2014 ' + COURSE.fullTitle;
  var page = headShell(title, desc, COURSE.author, COURSE.site, '') +
    header + '\n<main>\n' + content + '\n</main>\n<footer>' + pageFooter('worked-examples.html') + '</footer>\n</div>\n' + TAIL;
  fs.writeFileSync(path.join(OUT, 'worked-examples.html'), page);
  console.log('built worked-examples.html (' + totalQ + ' questions)');
}

// --------------------------------------------------------------------------
// Build index.html — course home with bento cards
// --------------------------------------------------------------------------

function buildIndex() {
  var cards = '';
  for (var i = 0; i < CHAPTERS.length; i++) {
    var ch = CHAPTERS[i];
    var topics = chapterTopics(ch.num);
    var topicHtml = '';
    for (var t = 0; t < topics.length; t++) {
      var py = topics[t][1] ? ' class="py"' : '';
      topicHtml += '<span' + py + '>' + escHtml(topics[t][0]) + '</span>';
    }
    cards += '<a class="card" href="' + ch.slug + '">\n';
    cards += '  <span class="no">' + ch.short + '</span>\n';
    cards += '  <span class="go">read \u2192</span>\n';
    cards += '  <h2>' + escHtml(ch.title) + '</h2>\n';
    cards += '  <p class="blurb">' + ledeFor(ch) + '</p>\n';
    cards += '  <div class="topics">' + topicHtml + '</div>\n';
    cards += '</a>\n';
  }
  cards += '<a class="card review" href="worked-examples.html">\n';
  cards += '  <span class="no">Exam review</span>\n';
  cards += '  <span class="go">read \u2192</span>\n';
  cards += '  <h2>Worked Exam Examples</h2>\n';
  cards += '  <p class="blurb">All end-of-chapter assessment questions (140 total) worked step by step, with solutions collapsed. Every question also appears inside its chapter, inline after the topic it tests.</p>\n';
  cards += '  <div class="topics"><span>worked examples</span><span>inline exercises</span><span>solutions</span></div>\n';
  cards += '</a>\n';

  var crumbs = '<a href="index.html">' + escHtml(COURSE.fullTitle) + '</a> \u00b7 <b>Home</b>';
  var header = pageHeader(crumbs, COURSE.shortName + ' \u00b7 Course Home', '<span class="q">' + escHtml(COURSE.fullTitle) + '</span>', COURSE.subtitle + ' \u2014 ' + COURSE.university + ', ' + COURSE.semester + '. Taught by ' + COURSE.author + ', ' + COURSE.dept + ', ' + COURSE.college + '.', '');
  var content = '\n<section class="section" id="chapters"><div class="measure">\n';
  content += '<div class="sec-no">The course</div>\n';
  content += '<p class="intro">This is the open course for <strong>' + COURSE.fullTitle + '</strong> (' + COURSE.shortName + '), taught at ' + COURSE.university + ' in the ' + COURSE.semester + '. Each chapter is one page: full lecture notes with figures, definitions and theorems set off in boxes, worked examples restated in clean step-by-step boxes, and every assessment question embedded inline as a collapsible exercise right after the topic it tests. <strong>No programming is required.</strong> Optional Python activities accompany some chapters as collapsible labs. The complete <a href="#obtl">OBTL plan</a> \u2014 outcomes, curriculum map, and the 18-week coverage \u2014 follows the chapter cards.</p>\n';
  content += '<nav class="cards" aria-label="Chapters">\n' + cards + '</nav>\n';
  content += '<div class="how">\n';
  content += '  <span class="tag">How to use these pages</span>\n';
  content += '  <p><strong>With pencil and paper.</strong> Every chapter can be read from start to finish without a computer. Work each inline exercise before opening its solution \u2014 each one appears immediately after the topic it practices.</p>\n';
  content += '  <p><strong>With Python, if you like.</strong> Optional Python activities appear as collapsible labs inside the chapters that use them, with ready-to-run NumPy code and expected output.</p>\n';
  content += '  <p><strong>The pictures.</strong> All the figures are gathered on <a href="figures.html">one page</a>, each with a link to the section it comes from.</p>\n';
  content += '  <p><strong>As plain files.</strong> The lectures are also kept as Markdown in the <code>lectures/</code> folder of the repository. Text is licensed CC BY 4.0 and code MIT, so the material may be reused and adapted with credit.</p>\n';
  content += '</div>\n';
  content += '</div></section>\n';
  content += obtlSection();

  var page = headShell(COURSE.fullTitle, COURSE.subtitle + ' — ' + COURSE.university + ', ' + COURSE.semester, COURSE.author, COURSE.site, 'home') +
    header + '\n<main>\n' + content + '\n</main>\n<footer>' + pageFooter('index.html') + '</footer>\n</div>\n' + TAIL;
  fs.writeFileSync(path.join(OUT, 'index.html'), page);
  console.log('built index.html');
}

function chapterTopics(num) {
  var topics = {
    1: [['CT & DT signals', false], ['Signal classifications', false], ['Elementary signals', false], ['Convolution', false], ['python labs \u00d7 2', true]],
    2: [['Laplace transform', false], ['s-domain realization', false], ['Block diagrams', false], ['ZIR / ZSR', false]],
    3: [['Z-transform', false], ['FIR / IIR structures', false], ['Stability in z-plane', false], ['ROC', false]],
    4: [['Correlation functions', false], ['Matched filtering', false], ['Statistical signal concepts', false]],
    5: [['Fourier series', false], ['Fourier transform', false], ['Frequency response', false], ['Filter design', false]],
    6: [['Sampling theorem', false], ['Aliasing', false], ['Reconstruction', false], ['Quantization', false]],
  };
  return topics[num] || [];
}

// --------------------------------------------------------------------------
// OBTL plan — rendered on the home page (index.html)
// --------------------------------------------------------------------------

function poMarks(label, marks) {
  var letters = 'abcdefghijklm';
  var s = '<tr><td>' + label + '</td>';
  for (var i = 0; i < letters.length; i++) {
    s += '<td class="mid">' + (marks[letters[i]] || '') + '</td>';
  }
  return s + '</tr>';
}

function obtlSection() {
  var TLA = 'Class discussion face-to-face and online classes using MS Teams/Zoom/other meeting platforms; reading assignment; asynchronous video lectures.';
  var ASSESS = 'Coursework; quiz.';
  function cov(week, co, rows) {
    var n = rows.length, s = '';
    for (var i = 0; i < n; i++) {
      s += '<tr>';
      if (i === 0) {
        s += '<td rowspan="' + n + '"><strong>' + week + '</strong></td>';
        s += '<td rowspan="' + n + '" class="mid">' + co + '</td>';
      }
      s += '<td>' + rows[i][0] + '</td><td>' + rows[i][1] + '</td>';
      if (i === 0) {
        s += '<td rowspan="' + n + '" class="smallcell">' + TLA + '</td>';
        s += '<td rowspan="' + n + '" class="smallcell">' + ASSESS + '</td>';
      }
      s += '</tr>';
    }
    return s;
  }

  var s = '';
  s += '\n<section class="section" id="obtl"><div class="measure">\n';
  s += '<div class="sec-no">Outcomes-Based Teaching and Learning</div>\n';
  s += '<h2>OBTL Plan \u2014 ECEP353</h2>\n';
  s += '<p class="intro">The official Outcomes-Based Teaching and Learning plan for this course: the university and program context, the course outcomes and their program-outcome mapping, the 18-week coverage, references, and course policies.</p>\n';

  // I. University information
  s += '<h3>I. University Information</h3>\n';
  s += '<div class="box"><span class="tag">Vision of the University</span><p>A globally competitive university recognized for excellence in sciences and emerging technologies.</p></div>\n';
  s += '<div class="box"><span class="tag">Mission of the University</span><p>TSU shall develop highly competitive and empowered human resources fostering responsive global education, future-proof research culture, inclusive and relevant extension programs, and sustainable production projects.</p></div>\n';
  s += '<div class="box amber"><span class="tag">Core Values</span><p><strong>T</strong> \u2014 Truth in words, action, and character<br><strong>S</strong> \u2014 Service with excellence and compassion<br><strong>U</strong> \u2014 Unity in diversity</p></div>\n';
  s += '<div class="box"><span class="tag">Strategic Directions \u2014 SOAR HIGHER</span><p>'
    + '<strong>S</strong> \u2014 Sustainable student support programs to improve access to quality education to become globally competitive.<br>'
    + '<strong>O</strong> \u2014 Outstanding international reputation and visibility through Academic and Research Exchanges.<br>'
    + '<strong>A</strong> \u2014 Assurance of quality and excellence through accreditation, assessment, and certification with global standards.<br>'
    + '<strong>R</strong> \u2014 Rigorous Development Programs for executives, faculty, staff, and students.<br>'
    + '<strong>H</strong> \u2014 Highly responsive and innovative Research Development and Extension programs.<br>'
    + '<strong>I</strong> \u2014 Investment on modern Infrastructures, facilities, and equipment to ensure inclusive and responsive delivery of services to clients and stakeholders.<br>'
    + '<strong>G</strong> \u2014 Good governance, management, and accountability characterized by Truth, Service, and Unity.<br>'
    + '<strong>H</strong> \u2014 Harness active partnerships and collaboration with the local and international community.<br>'
    + '<strong>E</strong> \u2014 Enhanced Production through Sustainable Income Generating Projects.<br>'
    + '<strong>R</strong> \u2014 Responsive, Innovative, and Industry-based Curricula and Instruction.</p></div>\n';

  // II. Program information
  s += '<h3>II. Program Information</h3>\n';
  s += '<div class="tblwrap"><table class="obtl">'
    + '<tr><th style="width:210px">Item</th><th>Detail</th></tr>'
    + '<tr><td>Name of Program</td><td>Bachelor of Science in Electronics Engineering</td></tr>'
    + '<tr><td>CMO Reference</td><td>CHED Memorandum Order No. 101, s. 2017</td></tr>'
    + '<tr><td>BOR Approval</td><td>Board Resolution No. 42, s. 2001</td></tr>'
    + '<tr><td>Date of Approval</td><td>August 21, 2001</td></tr>'
    + '</table></div>\n';
  s += '<h4>Program Educational Objectives</h4>\n';
  s += '<p>Three to five years after graduation, the Bachelor of Science in Electronics Engineering graduates:</p>\n';
  s += '<ol><li>Will be able to integrate the required technical knowledge of Electronics Engineering principles that will allow them to be immediately competitive in industry or in graduate work while providing the best opportunity for achieving their full potential;</li>'
    + '<li>Will be able to join established private or government agencies in the Philippines or abroad and gradually obtain leadership positions.</li></ol>\n';
  s += '<p>Both objectives support the University Mission.</p>\n';
  s += '<h4>Program Outcomes and their relationship to the Program Educational Objectives</h4>\n';
  s += '<div class="tblwrap"><table class="obtl">'
    + '<tr><th>Program Outcome</th><th class="mid">PEO a</th><th class="mid">PEO b</th></tr>'
    + poMarks('a. apply knowledge of mathematics and science to solve engineering problems', { a: '/' })
    + poMarks('b. design and conduct experiments, as well as to analyze and interpret data', { a: '/' })
    + poMarks('c. design a system, component, or process to meet desired needs within realistic constraints such as economic, environmental, social, political, ethical, health and safety, manufacturability, and sustainability, in accordance with standards', { a: '/', b: '/' })
    + poMarks('d. function on multidisciplinary teams', { a: '/' })
    + poMarks('e. identify, formulate, and solve engineering problems', { a: '/' })
    + poMarks('f. apply professional and ethical responsibility', { a: '/' })
    + poMarks('g. communicate effectively', { a: '/' })
    + poMarks('h. identify the impact of engineering solutions in a global, economic, environmental, and societal context', { a: '/' })
    + poMarks('i. recognize the need for, and an ability to engage in life-long learning', { a: '/' })
    + poMarks('j. apply knowledge of contemporary issues', { a: '/' })
    + poMarks('k. use techniques, skills, and modern engineering tools necessary for engineering practice', { a: '/' })
    + poMarks('l. apply knowledge in engineering and management principles as a member and leader in a team, to manage projects and in multidisciplinary environments', { b: '/' })
    + poMarks('m. understand at least one specialized field of Electronics Engineering practice', { a: '/', b: '/' })
    + '</table></div>\n';
  s += '<h4>Curriculum Map \u2014 Program Outcomes and Level of Emphasis</h4>\n';
  s += '<div class="tblwrap"><table class="obtl">'
    + '<tr><th>Course Code</th><th>Course Title</th><th class="mid">a</th><th class="mid">b</th><th class="mid">c</th><th class="mid">d</th><th class="mid">e</th><th class="mid">f</th><th class="mid">g</th><th class="mid">h</th><th class="mid">i</th><th class="mid">j</th><th class="mid">k</th><th class="mid">l</th><th class="mid">m</th></tr>'
    + poMarks('ECEP353 \u00b7 Signal, Spectra, and Signal Processing', { a: 'E', b: 'E', e: 'E', i: 'E' })
    + poMarks('ECEP351L \u00b7 Signal, Spectra, and Signal Processing Laboratory', { c: 'E', g: 'D', k: 'E', l: 'E' })
    + '</table></div>\n';
  s += '<p class="obtl-note">Legend: <strong>(I)</strong> Introductory \u2014 an introductory course to an outcome \u00b7 <strong>(E)</strong> Enabling \u2014 a course that strengthens the outcome \u00b7 <strong>(D)</strong> Demonstrative \u2014 a course demonstrating an outcome.</p>\n';

  // III. Course information
  s += '<h3>III. Course Information</h3>\n';
  s += '<div class="tblwrap"><table class="obtl">'
    + '<tr><th style="width:210px">Item</th><th>Detail</th></tr>'
    + '<tr><td>Course Code</td><td>ECEP353</td></tr>'
    + '<tr><td>Course Title</td><td>Signal, Spectra, and Signal Processing</td></tr>'
    + '<tr><td>Course Description</td><td>Fourier transform; z transform; convolution; FIR filters; IIR filters; random signal analysis; correlation functions; DFT; FFT; spectral analysis; applications of signal processing to speech, image, etc.</td></tr>'
    + '<tr><td>Pre-requisite</td><td>ECEP223, and ECEP221L</td></tr>'
    + '<tr><td>Co-requisite</td><td>ECEP351L</td></tr>'
    + '<tr><td>Credit Units</td><td>3 lecture units</td></tr>'
    + '<tr><td>No. of Hours/Week</td><td>3 hours per week</td></tr>'
    + '</table></div>\n';
  s += '<h4>Course Outcomes and their relationship to the Program Outcomes</h4>\n';
  s += '<div class="tblwrap"><table class="obtl">'
    + '<tr><th>Course Outcome</th><th class="mid">a</th><th class="mid">b</th><th class="mid">c</th><th class="mid">d</th><th class="mid">e</th><th class="mid">f</th><th class="mid">g</th><th class="mid">h</th><th class="mid">i</th><th class="mid">j</th><th class="mid">k</th><th class="mid">l</th><th class="mid">m</th></tr>'
    + poMarks('<strong>CO1</strong> \u2014 Conceptualize signals, spectra, and signal processing systems.', { b: 'E', k: 'E' })
    + poMarks('<strong>CO2</strong> \u2014 Analyze signals, spectra, and signal processing systems.', { a: 'E', e: 'E', i: 'E' })
    + poMarks('<strong>CO3</strong> \u2014 Design signals, spectra, and signal processing systems.', { b: 'E', k: 'E' })
    + '</table></div>\n';

  // IV. Course coverage
  s += '<h3>IV. Course Coverage</h3>\n';
  s += '<div class="tblwrap"><table class="obtl">'
    + '<tr><th style="width:74px">Week</th><th style="width:60px">CO</th><th style="width:44%">Topics</th><th style="width:30%">Learning Outcomes</th><th style="width:16%">Teaching and Learning Activities</th><th style="width:13%">Assessment</th></tr>';
  s += cov('1\u20135', 'CO1', [
    ['Orientation; discussion of course goals and expected outcomes; discussion of course policies, grading system', 'Understand course structure, outcomes, and expectations. Define basic signal and system concepts.'],
    ['Classification of Signals (Continuous-time vs Discrete-time, Periodic, Aperiodic, Energy, Power, Even, Odd)', 'Classify signals (CT/DT, periodic, aperiodic, energy/power, even/odd).'],
    ['Basic Signal Operations (time shifting, scaling, and reversal \u2014 addition, multiplication); Elementary Signals (unit step, impulse, ramp, exponential, sinusoidal)', 'Perform signal operations (shift, scale, reverse, addition, multiplication). Sketch and understand unit signals.'],
    ['Classification of Systems (Linear/Nonlinear, Time-Invariant/Variant, Causal/Non-Causal, Stable/Unstable); System Representation; Interconnection of systems; Properties of systems', 'Classify systems (linear/nonlinear, causal, stable, etc.). Represent systems with interconnections and block diagrams.'],
    ['LTI System Implementation and Reduction: Impulse Response of LTI Systems; Convolution: Integral (CT) and Sum (DT); Step Response; Properties of Convolution', 'Derive impulse and step response; perform convolution (CT and DT). Analyze convolution properties.'],
    ['<strong>Quiz No. 1</strong>', '\u2014'],
  ]);
  s += cov('6\u20138', 'CO2', [
    ['Block Diagram Representation of Systems; Reduction Techniques for System Realization', 'Use block diagrams and reduction techniques for LTI system realization.'],
    ['Differential Equation and Laplace Transform: Modeling Continuous-Time Systems with Differential Equations; Zero-Input and Zero-State Responses; Unit Impulse Response and System Behavior', 'Model CT systems using differential equations; understand zero-input/zero-state responses.'],
    ['Introduction to Laplace Transform; Properties and Region of Convergence (ROC); Solving Differential and Integro-Differential Equations; Transfer Function and System Analysis via Laplace Transform', 'Use Laplace transform to solve differential equations and analyze system behavior.'],
  ]);
  s += cov('9', 'CO2', [['<strong>Quiz No. 2</strong>', '\u2014']]);
  s += cov('10\u201314', 'CO2', [
    ['Difference Equation: Modeling Discrete-Time Systems using Difference Equations; FIR and IIR Filter Structures; Recursive vs Non-Recursive Systems', 'Model DT systems using difference equations. Differentiate FIR/IIR and recursive/non-recursive systems.'],
    ['Stability and Initial Conditions', 'Analyze stability and initial conditions in recursive systems. Identify filter structures.'],
    ['Z-Transform: Definition, Properties, and ROC; Inverse Z-Transform Techniques; System Representation in Z-domain; Pole-Zero Plots and System Behavior; Pole-Zero-Gain Filter Representation', 'Apply Z-transform, inverse Z, and ROC concepts. Analyze systems with poles, zeros, and gain. Interpret pole-zero plots and use Z-domain methods for filter and system design.'],
    ['Convolution and Correlation: Time and Frequency Domain Convolution; Cross-Correlation and Auto-Correlation; Properties and Signal Detection Applications', 'Analyze convolution in time/frequency domains; apply auto/cross-correlation for signal detection.'],
    ['<strong>Quiz No. 3</strong>', '\u2014'],
  ]);
  s += cov('15\u201317', 'CO3', [
    ['Fourier Analysis: Series and Transform \u2014 Fourier Series for CT and DT Periodic Signals; Fourier Transform for CT and DT Aperiodic Signals; Key Properties and Signal Representation; Applications in Signal and System Analysis', 'Represent periodic signals with Fourier series; interpret harmonic content and frequency domain behavior. Use Fourier transform to analyze aperiodic signals; apply properties in system analysis.'],
    ['System and Frequency Response: Frequency Response of LTI Systems; Bode Plots and Filter Characteristics; FIR/IIR Filtering; Design and Comparison (Ideal vs Realizable Filters); Low-pass, High-pass, Band-pass, Band-stop Filters', 'Evaluate system frequency response using Bode plots. Design FIR/IIR filters and compare ideal vs realizable filters.'],
    ['<strong>Quiz No. 4</strong>', '\u2014'],
  ]);
  s += cov('18', 'CO1\u2013CO3', [
    ['Final term student performance evaluation', '\u2014'],
  ]);
  s += '</table></div>\n';

  // V. References
  s += '<h3>V. References</h3>\n';
  s += '<ol><li>Oppenheim, A. &amp; Willsky, A. <em>Signals and Systems</em>, 2nd Edition, Prentice-Hall (1983).</li>'
    + '<li>Mandal, M. &amp; Asif, A. <em>Continuous and Discrete Time Signals and Systems</em>, 1st Edition (2007).</li>'
    + '<li>Reading Module for Signals, Spectra and Signal Processing.</li>'
    + '<li>On-line and electronic resources: university-subscribed databases (Perlego and AccessEngineering).</li></ol>\n';

  // Life-long learning
  s += '<h3>Life-Long Learning Opportunities</h3>\n';
  s += '<div class="box"><p>Students are encouraged to explore further developments in signals and systems and their broad applications in engineering and technology. Opportunities to learn independently or with the guidance of a professor in areas such as digital signal processing, control systems, communication technologies, biomedical signal analysis, and signal-based machine learning will strengthen students\u2019 analytical and design skills relevant to industry and research. Additional topics like system modeling, filter design, time-frequency analysis, and real-time signal processing can also be pursued through guided projects, self-paced online courses, or certification programs. Proficiency certifications and practical training modules offered by IEEE, MATLAB Academy, and platforms such as Coursera and edX may be introduced to students who wish to gain specialized skills or are preparing for roles in highly technical or research-based environments. These resources aim to maintain a strong connection between academic theory and real-world application, equipping students with advanced competencies needed in the evolving fields of electronics, data science, robotics, and artificial intelligence.</p></div>\n';

  // Course policies
  s += '<h3>Course Policies</h3>\n';
  s += '<p><em>(Policies may vary based on the Instructor\u2019s or Professor\u2019s mandate consistent with TSU policies.)</em></p>\n';
  s += '<ol>'
    + '<li>Classes are held in a face-to-face modality except for online classes scheduled by the Office of the Vice President for Academic Affairs.</li>'
    + '<li>Course requirements must be submitted following the scheduled due dates. Failure to submit assessment items on time will result in a reduced score for the respective assessment item.</li>'
    + '<li>Students who miss quizzes or term exams for valid reasons will be given an alternative version of the assessment. The content of these make-up exams may differ from the original.</li>'
    + '<li>All cases of academic dishonesty will be dealt with in accordance with university rules on cheating, as stated in the 2024 Student Manual, Chapter 7, C, Sec. 9.1.b and the TSU Code (Book IV, Chapter III, Article 217, Section 1, a).</li>'
    + '<li>University regulations regarding attendance and punctuality will be strictly enforced, as outlined in the 2024 Student Manual, Chapter 4, A, and the TSU Code (Book III, Chapter V, Article 153).</li>'
    + '<li>Students must resolve incomplete grades within one year of receiving them.</li>'
    + '</ol>\n';
  s += '</div></section>';
  return s;
}

// --------------------------------------------------------------------------
// Build figures.html — all figures on one page
// --------------------------------------------------------------------------

function buildFigures() {
  var content = '';
  for (var ci = 0; ci < CHAPTERS.length; ci++) {
    var ch = CHAPTERS[ci];
    var src = fs.readFileSync(path.join(SRC, ch.file), 'utf8');
    var figRe = /\\begin\{figure\}[\s\S]*?\\caption\{((?:[^{}]|\{[^{}]*\})*?)\}[\s\S]*?\\end\{figure\}/g;
    var m;
    while ((m = figRe.exec(src)) !== null) {
      figCounter++;
      var id = 'fig-' + figCounter;
      var cap = escHtml(m[1].trim());
      var svg = figSvg(id, m[1].trim());
      content += '<figure data-live="' + id + '"><div class="board plot wide" data-fig="' + id + '">' + svg + '</div><figcaption>' + cap + ' <span class="where">\u2014 <a href="' + ch.slug + '">' + ch.short + '</a></span></figcaption></figure>\n';
    }
  }
  var figCount = figCounter;
  var crumbs = '<a href="index.html">' + escHtml(COURSE.fullTitle) + '</a> \u00b7 <b>Figures</b>';
  var header = pageHeader(crumbs, COURSE.shortName + ' \u00b7 Figures', '<span class="q">Figures</span>', 'All ' + figCount + ' figures from the six chapters, gathered on one page.', '');
  var desc = 'Figures for ' + COURSE.fullTitle + '. ' + figCount + ' diagrams from chapters 1\u20136. ' + COURSE.university + ', ' + COURSE.semester + '.';
  var title = 'Figures \u2014 ' + COURSE.fullTitle;
  var page = headShell(title, desc, COURSE.author, COURSE.site, '') +
    header + '\n<main>\n' + content + '\n</main>\n<footer>' + pageFooter('figures.html') + '</footer>\n</div>\n' + TAIL;
  fs.writeFileSync(path.join(OUT, 'figures.html'), page);
  console.log('built figures.html (' + figCount + ' figures)');
}

// --------------------------------------------------------------------------
// Run all builders
// --------------------------------------------------------------------------

figCounter = 0;
for (var i = 0; i < CHAPTERS.length; i++) {
  buildChapter(CHAPTERS[i]);
}
console.log('total bespoke figures:', figCounter);
buildWorkedExamples();
buildIndex();
figCounter = 0;
buildFigures();
console.log('\nAll pages built.');
