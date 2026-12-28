// ECEP353 — LaTeX to Markdown converter for source files
// Produces GitHub-flavoured Markdown for lectures/ and exercises/
const fs = require('fs');
const path = require('path');

const SRC = path.resolve('C:\\Users\\Rommel Gadia\\Downloads\\SignalsGit\\ECEP353 (1)');
const LECTURES_OUT = path.resolve('C:\\Users\\Rommel Gadia\\Downloads\\SignalsGit\\ECEP353\\lectures');
const EXERCISES_OUT = path.resolve('C:\\Users\\Rommel Gadia\\Downloads\\SignalsGit\\ECEP353\\exercises');

function esc(s) { return s; }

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
  var D = '$$$$'; // literal $$ in JS replace
  body = body.replace(/\\\[\s*(.*?)\s*\\\]/gs, '\n' + D + '\n$1\n' + D + '\n');
  body = body.replace(/\\begin\{equation\}(?:\*?)\s*(.*?)\\end\{equation\}(?:\*?)\s*/gs, '\n' + D + '\n$1\n' + D + '\n');
  body = body.replace(/\\begin\{align\}(?:\*?)\s*(.*?)\\end\{align\}(?:\*?)\s*/gs, '\n' + D + '\n$1\n' + D + '\n');
  return body;
}

function lists(body) {
  body = body.replace(/\\begin\{itemize\}\s*/gi, '').replace(/\\end\{itemize\}\s*/gi, '');
  body = body.replace(/\\begin\{enumerate\}\s*/gi, '').replace(/\\end\{enumerate\}\s*/gi, '');
  body = body.replace(/\\item\s*/g, '- ');
  return body;
}

function textStyle(body) {
  body = body.replace(/\\textbf\{(.*?)\}/gs, '**$1**');
  body = body.replace(/\\textit\{(.*?)\}/gs, '*$1*');
  body = body.replace(/\\underline\{(.*?)\}/gs, '<u>$1</u>');
  body = body.replace(/\\text\{(.*?)\}/gs, '$1');
  body = body.replace(/\\emph\{(.*?)\}/gs, '*$1*');
  return body;
}

function refs(body) {
  body = body.replace(/\\ref\{(.*?)\}/g, '$1');
  body = body.replace(/\\label\{(.*?)\}/g, '');
  body = body.replace(/\\url\{(.*?)\}/g, '[$1]($1)');
  body = body.replace(/\\href\{(.*?)\}\{(.*?)\}/g, '[$2]($1)');
  return body;
}

function headings(body) {
  body = body.replace(/\\chapter\{(.*?)\}/g, '# $1');
  body = body.replace(/\\section\{(.*?)\}/g, '## $1');
  body = body.replace(/\\subsection\{(.*?)\}/g, '### $1');
  return body;
}

function tikzToMD(body) {
  // Replace entire figure environment including trailing \end{figure}
  return body.replace(/\\begin\{figure\}[^}]*\\centering\s*\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}\s*\\caption\{(.*?)\}\s*\\end\{figure\}/gs, function(m, caption) {
    return '\n> **Figure:** ' + caption.trim() + '\n> *(diagram from the source LaTeX)*\n';
  });
}

function latexToMd(body) {
  body = tikzToMD(body);
  body = displayMath(body);
  body = lists(body);
  body = headings(body);
  body = textStyle(body);
  body = refs(body);
  // inline math $...$ stays as-is (GFM compatible)
  body = body.replace(/\n{3,}/g, '\n\n');
  return body.trim();
}

const CHAPTERS = [
  { file:'chapter1.tex', num:1 },
  { file:'chapter2.tex', num:2 },
  { file:'chapter3.tex', num:3 },
  { file:'chapter4.tex', num:4 },
  { file:'chapter5.tex', num:5 },
  { file:'chapter6.tex', num:6 },
];

function extractAssessment(body) {
  var questions = {};
  var answers = {};
  var qParts = body.split(/\\textbf\{Question (\d+):\}/);
  for (var i = 1; i < qParts.length; i += 2) {
    var num = parseInt(qParts[i], 10);
    var text = (qParts[i + 1] || '').trim();
    var cut = text.search(/\\textbf\{Question \d+:\}|\\section\*\{Assessment Answers\}/);
    if (cut >= 0) text = text.slice(0, cut).trim();
    questions[num] = text;
  }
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

function buildLecture(ch) {
  var src = fs.readFileSync(path.join(SRC, ch.file), 'utf8');
  var body = cleanBody(src);
  var md = latexToMd(body);
  var out = '*ECEP353 — Signal, Spectra, and Signal Processing*\n';
  out += '*Tarlac State University, College of Engineering*\n';
  out += '*1st Semester, Academic Year 2025–2026*\n\n';
  out += '---\n\n' + md + '\n';
  fs.writeFileSync(path.join(LECTURES_OUT, 'ch' + ('0' + ch.num).slice(-2) + '.md'), out);
  console.log('wrote lectures/ch' + ('0' + ch.num).slice(-2) + '.md');
}

function buildExercises(ch) {
  var src = fs.readFileSync(path.join(SRC, ch.file), 'utf8');
  var chMatch = src.match(/\\chapter\{(.*?)\}/);
  var chTitle = chMatch ? chMatch[1] : 'Chapter ' + ch.num;
  var assessments = extractAssessment(src);
  if (!assessments.length) return;
  // exercises file
  var exOut = '# Chapter ' + ch.num + ' Assessment Questions\n\n';
  exOut += '*Source: ' + chTitle + '*\n\n---\n\n';
  for (var i = 0; i < assessments.length; i++) {
    var a = assessments[i];
    exOut += '## Question ' + a.num + '\n\n';
    exOut += latexToMd(cleanBody(a.question)) + '\n\n';
  }
  fs.writeFileSync(path.join(EXERCISES_OUT, 'ch' + ('0' + ch.num).slice(-2) + '_exercises.md'), exOut);
  console.log('wrote exercises/ch' + ('0' + ch.num).slice(-2) + '_exercises.md (' + assessments.length + ' questions)');
  // solutions file
  var solOut = '# Chapter ' + ch.num + ' Assessment Answers\n\n';
  solOut += '*Source: ' + chTitle + '*\n\n---\n\n';
  for (var i = 0; i < assessments.length; i++) {
    var a = assessments[i];
    solOut += '## Answer ' + a.num + '\n\n';
    solOut += (a.answer ? latexToMd(cleanBody(a.answer)) : '*Solution to be supplied.*') + '\n\n';
  }
  fs.writeFileSync(path.join(EXERCISES_OUT, 'ch' + ('0' + ch.num).slice(-2) + '_solutions.md'), solOut);
  console.log('wrote exercises/ch' + ('0' + ch.num).slice(-2) + '_solutions.md (' + assessments.length + ' answers)');
}

function buildWorkedExamplesMD() {
  var out = '# Worked Examples — All Chapters\n\n';
  out += '*End-of-chapter assessment questions converted to worked examples (solutions collapsed in HTML)*\n\n';
  out += '*ECEP353 — Signal, Spectra, and Signal Processing*\n';
  out += '*Tarlac State University, College of Engineering*\n';
  out += '*1st Semester, Academic Year 2025–2026*\n\n---\n\n';
  var totalQ = 0;
  for (var ci = 0; ci < CHAPTERS.length; ci++) {
    var ch = CHAPTERS[ci];
    var src = fs.readFileSync(path.join(SRC, ch.file), 'utf8');
    var chMatch = src.match(/\\chapter\{(.*?)\}/);
    var chTitle = chMatch ? chMatch[1] : 'Chapter ' + ch.num;
    var assessments = extractAssessment(src);
    if (!assessments.length) continue;
    out += '## Chapter ' + ch.num + ': ' + chTitle + '\n\n';
    out += assessments.length + ' worked examples.\n\n---\n\n';
    for (var ai = 0; ai < assessments.length; ai++) {
      var a = assessments[ai];
      out += '### Q' + ch.num + '.' + a.num + '\n\n';
      out += latexToMd(cleanBody(a.question)) + '\n\n';
      out += '**Solution:**\n\n';
      out += (a.answer ? latexToMd(cleanBody(a.answer)) : '*Solution to be supplied.*') + '\n\n---\n\n';
      totalQ++;
    }
  }
  var woDir = path.resolve('C:\\Users\\Rommel Gadia\\Downloads\\SignalsGit\\ECEP353\\worked_examples');
  if (!fs.existsSync(woDir)) fs.mkdirSync(woDir, { recursive: true });
  fs.writeFileSync(path.join(woDir, 'worked_examples.md'), out);
  console.log('wrote worked_examples/worked_examples.md (' + totalQ + ' questions)');
}

for (var i = 0; i < CHAPTERS.length; i++) {
  buildLecture(CHAPTERS[i]);
  buildExercises(CHAPTERS[i]);
}
buildWorkedExamplesMD();
console.log('\nAll markdown sources written.');
