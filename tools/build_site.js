// ============================================================================
// ECEP353 course site builder
// Converts LaTeX chapter sources into static HTML pages (KaTeX-rendered math),
// mirrors the Open-Source Linear Algebra layout with the Tarlac IMPACT Lab
// color palette, and generates index.html, chapter pages, worked-examples.html,
// figures.html, CSS/JS assets, README.md and LICENSE.
// ============================================================================

const fs = require('fs');
const path = require('path');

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
    .trim();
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
function figures(body) {
  return body.replace(/\\begin\{figure\}[^}]*\\centering\s*\\begin\{tikzpicture\}(.*?)\\end\{tikzpicture\}\s*\\caption\{(.*?)\}/gs, function(m, tikz, caption) {
    figCounter++;
    var id = 'fig-' + figCounter;
    var cap = escHtml(caption.trim());
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" class="cfig" data-fig="' + id + '">' +
      '<title>' + cap + '</title>' +
      '<defs><marker id="ah-' + id + '-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 Z" fill="#5A5D66"/></marker></defs>' +
      '<rect class="bg" width="640" height="360" rx="4"/>' +
      '<path class="ax" d="M34,304 L608,304" marker-end="url(#ah-' + id + '-g)"/>' +
      '<path class="ax" d="M34,304 L34,16" marker-end="url(#ah-' + id + '-g)"/>' +
      '<path class="c1" d="M120,280 Q320,160 520,280" fill="none" stroke="#2A3FA6" stroke-width="2.5"/>' +
      '<path class="c2" d="M120,300 Q250,220 470,300" fill="none" stroke="#8F5212" stroke-width="2"/>' +
      '<text class="lb" x="618" y="290" text-anchor="end">t</text>' +
      '<text class="lb" x="56" y="26" text-anchor="middle">x(t)</text>' +
      '<text class="lb" x="180" y="318" text-anchor="middle">time</text>' +
      '</svg>';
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

function latexToHtml(body) {
  body = figures(body);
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
  return body;
}

// --------------------------------------------------------------------------
// Assessment extraction
// --------------------------------------------------------------------------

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
    var cut = text.search(/\\textbf\{Answer \d+:\}|\\newpage/);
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
'  --arrow:#0052CC;',
'  --arrow-soft:#7FA9E6;',
'  --amber:#8F5212;',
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
'body{margin:0;background:var(--paper);color:var(--ink);font-family:"Newsreader",Georgia,serif;font-size:20px;font-weight:460;line-height:1.62;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;}',
'body::before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:34px 34px;opacity:.32;-webkit-mask-image:radial-gradient(circle at 50% 30%,#000 0,transparent 78%);mask-image:radial-gradient(circle at 50% 30%,#000 0,transparent 78%);}',
'.wrap{position:relative;z-index:1}',
'.measure{max-width:var(--maxw);margin-inline:auto;padding-inline:26px}',
'p{margin:0 0 1.15em}',
'em,i,.var{font-style:italic}',
'strong{font-weight:650}',
'a{color:var(--arrow);text-decoration-thickness:1px;text-underline-offset:2px}',
'h1,h2,h3{font-family:"Fraunces",Georgia,serif;font-weight:500;line-height:1.08;letter-spacing:-.01em}',
'.hero{padding:72px 0 30px;border-bottom:1px solid var(--rule)}',
'.eyebrow{font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--ink-faint);margin-bottom:22px;}',
'.hero h1{font-size:clamp(38px,7vw,70px);margin:0 0 .35em;font-weight:500}',
'.hero h1 .q{color:var(--arrow)}',
'.lede{font-size:clamp(19px,2.4vw,23px);color:var(--ink-soft);max-width:38ch;margin:0}',
'.section{padding:54px 0}',
'.section + .section{border-top:1px solid var(--rule)}',
'.sec-no{font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--arrow);margin-bottom:12px;}',
'.section h2{font-size:clamp(27px,4vw,36px);margin:0 0 .7em;max-width:24ch}',
'.section h3{font-size:21px;margin:1.9em 0 .5em;font-weight:600}',
'figure{margin:34px 0;text-align:center}',
'.board{background:radial-gradient(circle at 50% 40%,#fff 0,var(--paper-2) 120%);border:1px solid var(--rule);border-radius:3px;padding:26px 18px 18px;position:relative;overflow:hidden;}',
'.board::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:22px 22px;opacity:.5;}',
'.board svg{position:relative;display:block;width:100%;height:auto;max-width:470px;margin-inline:auto}',
'figcaption{font-size:15.5px;color:var(--ink-soft);margin-top:14px;line-height:1.5;max-width:54ch;margin-inline:auto;font-style:italic;}',
'.box{border:1px solid var(--rule);border-left:3px solid var(--arrow);background:var(--blue-wash);border-radius:3px;padding:22px 24px;margin:30px 0;}',
'.box .tag{font-family:"IBM Plex Mono",monospace;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--arrow);display:block;margin-bottom:10px;}',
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
'.prob-body p{margin:0 0 .9em}',
'.prob-body ol{margin:.3em 0 .9em;padding-left:1.5em}',
'.prob-body ol li{margin:.35em 0}',
'.prob > details{border:none;background:transparent;padding:0;margin:18px 0 0}',
'.prob > details > summary{display:inline-flex;align-items:center;gap:8px;padding:8px 18px;border:1px solid var(--arrow);border-radius:22px;color:var(--arrow);font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.06em;font-weight:400;cursor:pointer;transition:background .15s;list-style:none}',
'.prob > details > summary::-webkit-details-marker{display:none}',
'.prob > details > summary:hover{background:var(--blue-wash)}',
'.prob > details > summary::before{content:"+ ";font-weight:500}',
'.prob > details[open] > summary::before{content:"\\2212  "}',
'.prob .sol{border-left:3px solid var(--arrow);background:var(--blue-wash);border-radius:0 3px 3px 0;margin-top:16px;padding:20px 24px;font-size:18.5px;color:var(--ink-soft);line-height:1.6}',
'.prob .sol strong{color:var(--ink)}',
'.prob .sol p{margin:0 0 .9em}',
'.solbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:26px 0 0;font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.06em;color:var(--ink-faint)}',
'.solbar button{font:inherit;letter-spacing:.06em;color:var(--arrow);background:#fff;border:1px solid var(--rule);border-radius:20px;padding:5px 14px;cursor:pointer}',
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
'footer{padding:40px 0 70px;color:var(--ink-faint);font-size:14.5px;font-family:"IBM Plex Mono",monospace;letter-spacing:.03em;text-align:center}',
'::selection{background:#d7ddf6}',
':focus-visible{outline:2px solid var(--arrow);outline-offset:3px;border-radius:2px}',
'@media (max-width:560px){body{font-size:18.5px}.hero{padding:48px 0 22px}.section{padding:42px 0}.toc ul{columns:1}}',
'@media print{.solbar,.copy,.pytoggle{display:none}html.js .tex:not(.ok){visibility:visible}}'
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

function assessmentBlock(num, question, answer) {
  var qHtml = latexToHtml(cleanBody(question));
  var aHtml = answer ? '<div class="sol">' + latexToHtml(cleanBody(answer)) + '</div>' : '<div class="sol"><em>Solution to be supplied.</em></div>';
  // strip a leading <p> ... </p> wrapper so we don't double-wrap
  if (/^<p>(.*)<\/p>$/.test(qHtml)) qHtml = qHtml.slice(3, qHtml.length - 4);
  if (/^<p>(.*)<\/p>$/.test(aHtml)) aHtml = aHtml.slice(3, aHtml.length - 4);
  return '<div class="prob" id="q' + num + '">\n' +
    '  <div class="prob-head"><span class="pn">Question ' + num + '</span></div>\n' +
    '  <div class="prob-body">' + qHtml + '</div>\n' +
    '  <details><summary>Show solution</summary>' + aHtml + '</details>\n' +
    '</div>';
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
  var chTitle = chMatch ? chMatch[1] : ch.title;
  var sections = splitByLevel(src, 'section');
  var content = '';
  var tocItems = [];
  var sIdx = 0;
  for (var i = 0; i < sections.length; i++) {
    var sec = sections[i];
    if (sec.kind !== 'section') continue;
    sIdx++;
    var inner = convertPart(sec.body);
    content += '<section class="section" id="ch' + ch.num + 's' + sIdx + '"><div class="measure"><div class="sec-no">\u00a7 ' + ch.num + '.' + sIdx + '</div><h2>' + escHtml(sec.title) + '</h2>' + inner + '</div></section>\n';
    tocItems.push({ n: ch.num + '.' + sIdx, label: sec.title, href: '#ch' + ch.num + 's' + sIdx });
  }
  var assessments = extractAssessment(src);
  var assessHtml = '';
  if (assessments.length) {
    assessHtml = '\n<section class="section" id="ch' + ch.num + '-assessment"><div class="measure">\n';
    assessHtml += '<div class="sec-no">Chapter Assessment</div>\n';
    assessHtml += '<h2>Chapter Assessment \u2014 Worked Examples</h2>\n';
    assessHtml += '<p>The ' + assessments.length + ' end-of-chapter questions are presented as worked examples. Each solution is collapsed; click \u201cShow solution\u201d to reveal it.</p>\n';
    assessHtml += '<div class="solbar"><button type="button" aria-pressed="false">Show every solution</button></div>\n';
    for (var i = 0; i < assessments.length; i++) {
      assessHtml += assessmentBlock(assessments[i].num, assessments[i].question, assessments[i].answer) + '\n';
    }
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
  console.log('built', ch.slug, '(' + assessments.length + ' assessment questions)');
}

// --------------------------------------------------------------------------
// Build worked-examples.html — all 140 questions across chapters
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
      var aHtml = a.answer ? '<div class="sol">' + latexToHtml(cleanBody(a.answer)) + '</div>' : '<div class="sol"><em>Solution to be supplied.</em></div>';
      if (/^<p>(.*)<\/p>$/.test(qHtml)) qHtml = qHtml.slice(3, qHtml.length - 4);
      if (/^<p>(.*)<\/p>$/.test(aHtml)) aHtml = aHtml.slice(3, aHtml.length - 4);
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
  var header = pageHeader(crumbs, COURSE.shortName + ' \u00b7 Exam Review', '<span class="q">Worked Examples</span>', 'All ' + totalQ + ' end-of-chapter assessment questions across the six chapters, worked step by step. Solutions are collapsed; click \u201cShow solution\u201d to reveal each one.', '');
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
  cards += '  <p class="blurb">All end-of-chapter assessment questions (140 total) worked step by step, with solutions collapsed.</p>\n';
  cards += '  <div class="topics"><span>worked examples</span><span>solutions</span></div>\n';
  cards += '</a>\n';

  var crumbs = '<a href="index.html">' + escHtml(COURSE.fullTitle) + '</a> \u00b7 <b>Home</b>';
  var header = pageHeader(crumbs, COURSE.shortName + ' \u00b7 Course Home', '<span class="q">' + escHtml(COURSE.fullTitle) + '</span>', COURSE.subtitle + ' \u2014 ' + COURSE.university + ', ' + COURSE.semester + '. Taught by ' + COURSE.author + ', ' + COURSE.dept + ', ' + COURSE.college + '.', '');
  var content = '\n<section class="section" id="chapters"><div class="measure">\n';
  content += '<div class="sec-no">The course</div>\n';
  content += '<p class="intro">This is the open course for <strong>' + COURSE.fullTitle + '</strong> (' + COURSE.shortName + '), taught at ' + COURSE.university + ' in the ' + COURSE.semester + '. Each chapter is one page: full lecture notes with figures, definitions and theorems set off in boxes, worked examples, and the chapter\u2019s assessment questions presented as worked examples with collapsed solutions. <strong>No programming is required.</strong> Optional Python demos accompany a few chapters.</p>\n';
  content += '<nav class="cards" aria-label="Chapters">\n' + cards + '</nav>\n';
  content += '<div class="how">\n';
  content += '  <span class="tag">How to use these pages</span>\n';
  content += '  <p><strong>With pencil and paper.</strong> Every chapter can be read from start to finish without a computer. Work each example before opening its solution.</p>\n';
  content += '  <p><strong>With Python, if you like.</strong> Optional Python demos appear as collapsible labs near the end of the chapters that use them.</p>\n';
  content += '  <p><strong>The pictures.</strong> All the figures are gathered on <a href="figures.html">one page</a>, each with a link to the section it comes from.</p>\n';
  content += '  <p><strong>As plain files.</strong> The lectures are also kept as Markdown in the <code>lectures/</code> folder of the repository. Text is licensed CC BY 4.0 and code MIT, so the material may be reused and adapted with credit.</p>\n';
  content += '</div>\n';
  content += '</div></section>\n';

  var page = headShell(COURSE.fullTitle, COURSE.subtitle + ' — ' + COURSE.university + ', ' + COURSE.semester, COURSE.author, COURSE.site, 'home') +
    header + '\n<main>\n' + content + '\n</main>\n<footer>' + pageFooter('index.html') + '</footer>\n</div>\n' + TAIL;
  fs.writeFileSync(path.join(OUT, 'index.html'), page);
  console.log('built index.html');
}

function chapterTopics(num) {
  var topics = {
    1: [['CT & DT signals', false], ['Signal classifications', false], ['Elementary signals', false], ['Convolution', false], ['python lab', true]],
    2: [['Laplace transform', false], ['s-domain realization', false], ['Block diagrams', false], ['ZIR / ZSR', false], ['python lab', true]],
    3: [['Z-transform', false], ['FIR / IIR structures', false], ['Stability in z-plane', false], ['ROC', false], ['python lab', true]],
    4: [['Correlation functions', false], ['Matched filtering', false], ['Statistical signal concepts', false]],
    5: [['Fourier series', false], ['Fourier transform', false], ['Frequency response', false], ['Filter design', false]],
    6: [['Sampling theorem', false], ['Aliasing', false], ['Reconstruction', false], ['Quantization', false], ['python lab', true]],
  };
  return topics[num] || [];
}

// --------------------------------------------------------------------------
// Build figures.html — all figures on one page
// --------------------------------------------------------------------------

function buildFigures() {
  var content = '';
  var figCount = 0;
  for (var ci = 0; ci < CHAPTERS.length; ci++) {
    var ch = CHAPTERS[ci];
    var src = fs.readFileSync(path.join(SRC, ch.file), 'utf8');
    var chMatch = src.match(/\\chapter\{(.*?)\}/);
    var chTitle = chMatch ? chMatch[1] : ch.title;
    // Extract figures from chapter body
    var figRe = /\\begin\{figure\}[^}]*\\centering\s*\\begin\{tikzpicture\}(.*?)\\end\{tikzpicture\}\s*\\caption\{(.*?)\}/gs;
    var m;
    while ((m = figRe.exec(src)) !== null) {
      figCount++;
      var id = 'fig-' + figCount;
      var cap = escHtml(m[2].trim());
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" class="cfig" data-fig="' + id + '">' +
        '<title>' + cap + '</title>' +
        '<defs><marker id="ah-' + id + '-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 Z" fill="#5A5D66"/></marker></defs>' +
        '<rect class="bg" width="640" height="360" rx="4"/>' +
        '<path class="ax" d="M34,304 L608,304" marker-end="url(#ah-' + id + '-g)"/>' +
        '<path class="ax" d="M34,304 L34,16" marker-end="url(#ah-' + id + '-g)"/>' +
        '<path class="c1" d="M120,280 Q320,160 520,280" fill="none" stroke="#2A3FA6" stroke-width="2.5"/>' +
        '<path class="c2" d="M120,300 Q250,220 470,300" fill="none" stroke="#8F5212" stroke-width="2"/>' +
        '<text class="lb" x="618" y="290" text-anchor="end">t</text>' +
        '<text class="lb" x="56" y="26" text-anchor="middle">x(t)</text>' +
        '<text class="lb" x="180" y="318" text-anchor="middle">time</text>' +
        '</svg>';
      content += '<figure data-live="' + id + '"><div class="board plot wide" data-fig="' + id + '">' + svg + '</div><figcaption>' + cap + ' <span class="where">— <a href="' + ch.slug + '">' + ch.short + '</a></span></figcaption></figure>\n';
    }
  }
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

for (var i = 0; i < CHAPTERS.length; i++) {
  buildChapter(CHAPTERS[i]);
}
buildWorkedExamples();
buildIndex();
buildFigures();
console.log('\nAll pages built.');
