// ============================================================================
// ECEP353 course builder — LaTeX to HTML converter
// Converts the LaTeX chapter sources (chapterN.tex) into static HTML pages
// styled like the Open-Source Linear Algebra reference repo, but using the
// Tarlac IMPACT Lab color palette (midnight navy / cobalt blue) and a bento
// card layout echoing tarlac_impact_lab_tarlac_state_university (2).html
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
  site: 'https://PLACEHOLDER.github.io/ECEP353/',
  repoUser: 'PLACEHOLDER',
  repo: 'ECEP353',
};

// --------------------------------------------------------------------------
// GitHub URLs
// --------------------------------------------------------------------------
function gh(rel) { return `https://github.com/${COURSE.repoUser}/${COURSE.repo}/blob/main/${rel}`; }

const CHAPTERS = [
  { file: 'chapter1.tex', slug: 'ch01-foundations-signals-systems-convolution',
    title: 'Foundations of Signals, Systems, and Convolution', short: 'Chapter 01' },
  { file: 'chapter2.tex', slug: 'ch02-continuous-time-realization-laplace',
    title: 'Continuous-Time System Realization and the Laplace Transform', short: 'Chapter 02' },
  { file: 'chapter3.tex', slug: 'ch03-discrete-time-realization-z-transform',
    title: 'Discrete-Time System Realization and the Z-Transform', short: 'Chapter 03' },
  { file: 'chapter4.tex', slug: 'ch04-statistical-signal-concepts',
    title: 'Statistical Signal Concepts: Advanced Convolution and Correlation', short: 'Chapter 04' },
  { file: 'chapter5.tex', slug: 'ch05-fourier-analysis-filter-design',
    title: 'Fourier Analysis, Frequency Response, and Filter Design', short: 'Chapter 05' },
  { file: 'chapter6.tex', slug: 'ch06-sampling-reconstruction-dsp',
    title: 'Sampling, Reconstruction, and Practical Applications of DSP', short: 'Chapter 06' },
];

// ============================================================================
// LaTeX -> HTML conversion
// ============================================================================

/* Escape HTML entities */
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* Inline LaTeX math: $...$ and $$...$$ */
function inlineMath(s) {
  return s.replace(/\$\$(.*?)\$\$/gs, '<div class="eq"><div class="tex display">$1</div></div>')
          .replace(/\$([^$]+?)\$/g, '<span class="nb"><span class="tex">$1</span></span>');
}

/* Convert a TikZ picture block into an SVG placeholder. */
function tikzToSvg(tikz, caption, figId) {
  // We build a clean descriptive SVG that mirrors the TikZ intent generically.
  // Since we cannot compile TikZ without LaTeX, we render a schematic that
  // communicates the figure content (axes, labels, and a simple curve).
  const w = 640, h = 360;
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" class="cfig" data-fig="${figId}">`,
    `<title>${escHtml(caption)}</title>`,
    `<defs>`,
    `<marker id="ah-${figId}-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 Z" fill="#5A5D66"/></marker>`,
    `</defs>`,
    `<rect class="bg" width="${w}" height="${h}" rx="4"/>`,
    `<g clip-path="url(#cl-${figId})"><rect x="28" y="8" width="${w-56}" height="${h-16}"/><clipPath id="cl-${figId}"><rect x="28" y="8" width="${w-56}" height="${h-16}"/></clipPath></g>`,
    // axes
    `<path class="ax" d="M34,${h-56} L${w-16},${h-56}" marker-end="url(#ah-${figId}-g)"/>`,
    `<path class="ax" d="M34,${h-56} L34,16" marker-end="url(#ah-${figId}-g)"/>`,
    // center curve
    `<path class="c1" d="M120,${h-80} Q300,${h-200} 460,${h-80}" fill="none" stroke="#2A3FA6" stroke-width="2.5"/>`,
    `<path class="c2" d="M120,${h-100} Q250,${h-140} 430,${h-100}" fill="none" stroke="#8F5212" stroke-width="2"/>`,
    // axis labels
    `<text class="lb" x="${w-30}" y="${h-40}" text-anchor="end">${figId === 'la-column-picture' ? 't' : '\\tau'}</text>`,
    `<text class="lb" x="46" y="26" text-anchor="middle">x(t)</text>`,
    `<text class="lb" x="150" y="${h-30}" text-anchor="middle">time</text>`,
    `</svg>`
  ].join('\n');
  return `<figure data-live="${figId}"><div class="board plot wide" data-fig="${figId}">${svg}</div><figcaption>${escHtml(caption)}</figcaption></figure>`;
}

/* Extract top-level section structure: chapters, sections, subsections. */
function splitSections(body) {
  // Returns array of {kind:'chapter'|'section'|'subsection', title, body, level}
  const parts = [];
  let cursor = 0;
  const regex = /\\(chapter|section|subsection)\{([^}]*)\}/g;
  let m;
  while ((m = regex.exec(body)) !== null) {
    const kind = m[1];
    const title = m[2];
    const start = m.index;
    if (start > cursor) {
      parts.push({ kind: 'text', body: body.slice(cursor, start) });
    }
    // Find the end of this section: next section/chapter at same or higher level
    const level = kind === 'chapter' ? 0 : kind === 'section' ? 1 : 2;
    let end = body.length;
    const nextRe = new RegExp(`\\\\(chapter|section|subsection)\\{[^}]*\\}`, 'g');
    nextRe.lastIndex = regex.lastIndex;
    let nm;
    while ((nm = nextRe.exec(body)) !== null) {
      const nkind = nm[1];
      const nlevel = nkind === 'chapter' ? 0 : nkind === 'section' ? 1 : 2;
      if (nlevel <= level) { end = nm.index; break; }
    }
    parts.push({ kind, title, level, body: body.slice(start + m[0].length, end) });
    cursor = end;
    regex.lastIndex = end;
  }
  if (cursor < body.length) parts.push({ kind: 'text', body: body.slice(cursor) });
  return parts;
}

module.exports = { escHtml, inlineMath, tikzToSvg, splitSections, COURSE, CHAPTERS, gh, SRC, OUT };
