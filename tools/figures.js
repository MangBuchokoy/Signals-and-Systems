// ============================================================================
// ECEP353 — figure library
// One bespoke inline SVG per figure (35 total, in chapter order).
// Each entry is a function(id) returning the INNER content of an
// <svg viewBox="0 0 640 360">; build_site.js wraps it with the background
// rect, the shared arrow marker and the <title>. Styling lives in
// assets/course.css (.cfig .ax, .c1..., .blk, .roc ...).
// ============================================================================
"use strict";

/* ---------- tiny helpers ---------- */
function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function T(x, y, t, anchor, cls) {
  return '<text class="' + (cls || 'lb') + '" x="' + x + '" y="' + y + '"' +
    (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + escXml(t) + '</text>';
}
function P(cls, d) { return '<path class="' + cls + '" d="' + d + '"/>'; }
function AX(id, x1, y1, x2, y2) {
  return '<path class="ax" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" marker-end="url(#ah-' + id + ')"/>';
}
function W(id, d) { return '<path class="wire" d="' + d + '" marker-end="url(#ah-' + id + ')"/>'; }
function PR(x, y, w, h) { return '<rect class="blk" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4"/>'; }
function X(x, y) { return '<path class="pole" d="M' + (x - 5) + ',' + (y - 5) + ' L' + (x + 5) + ',' + (y + 5) + ' M' + (x - 5) + ',' + (y + 5) + ' L' + (x + 5) + ',' + (y - 5) + '"/>'; }
function O(x, y) { return '<circle class="zero" cx="' + x + '" cy="' + y + '" r="4.6"/>'; }
function DOT(x, y) { return '<circle class="dot" cx="' + x + '" cy="' + y + '" r="3.4"/>'; }
function CIRC(x, y, r, cls, fill) {
  return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="' + r + '"' + (fill ? ' fill="' + fill + '"' : '') + '/>';
}
function BOX(x, y, w, h, label) {
  return '<rect class="blk" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>' +
    '<text class="lb" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle">' + label + '</text>';
}
function GAIN(x, y, label) {
  return '<path class="gain" d="M' + x + ',' + (y - 15) + ' L' + (x + 30) + ',' + y + ' L' + x + ',' + (y + 15) + ' Z"/>' +
    '<text class="sm" x="' + (x + 10) + '" y="' + (y + 5) + '">' + label + '</text>';
}
function SUM(x, y, label, r) {
  return '<circle class="blk" cx="' + x + '" cy="' + y + '" r="' + (r || 14) + '"/>' +
    '<text class="sm" x="' + x + '" y="' + (y + 5) + '" text-anchor="middle">' + (label || '\u03a3') + '</text>';
}
function ST(x, y1, y2) { return '<path class="stem" d="M' + x + ',' + y1 + ' L' + x + ',' + y2 + '"/>' + DOT(x, y2); }

/* ---------- the 35 figures ---------- */
var FIGS = {

  // 1 — CT vs DT -----------------------------------------------------------
  1: function (id) {
    var s = '';
    s += PR(56, 26, 528, 132);
    s += AX(id, 84, 138, 566, 138);
    s += AX(id, 84, 138, 84, 44);
    s += P('c1 dr', 'M104,116 C126,74 148,74 170,116 C192,158 214,158 236,116 C258,74 280,74 302,116 C324,158 346,158 368,116 C390,74 412,74 434,116 C456,158 478,158 500,116 C522,74 544,74 566,116');
    s += T(566, 62, 'x(t) \u2014 defined for every t', 'end', 'sm');
    s += PR(56, 190, 528, 138);
    s += AX(id, 84, 306, 566, 306);
    s += AX(id, 84, 306, 84, 208);
    var ys = [306, 289, 278, 274, 278, 289, 306, 323, 334, 338, 334, 323];
    for (var k = 0; k < 12; k++) {
      var xx = 104 + k * 38;
      s += P('stem', 'M' + xx + ',306 L' + xx + ',' + ys[k]) + DOT(xx, ys[k]);
    }
    s += T(566, 232, 'x[n] = x(nT) \u2014 defined only at samples', 'end', 'sm');
    return s;
  },

  // 2 — even and odd symmetry ----------------------------------------------
  2: function (id) {
    var s = '';
    s += PR(52, 56, 256, 244);
    s += AX(id, 84, 262, 292, 262);
    s += AX(id, 84, 262, 84, 76);
    s += P('c1 dr', 'M96,262 C130,262 140,110 188,110 C236,110 246,262 280,262');
    s += P('ax dash', 'M188,96 L188,274');
    s += T(188, 336, 'even:  x\u2091(\u2212t) = x\u2091(t)', 'middle', 'sm');
    s += PR(332, 56, 256, 244);
    s += AX(id, 364, 262, 572, 262);
    s += AX(id, 364, 262, 364, 76);
    s += P('c2 dr', 'M376,250 C430,250 440,196 468,186 C496,176 506,122 560,122');
    s += DOT(468, 186);
    s += P('ax dash', 'M468,96 L468,274');
    s += T(460, 336, 'odd:  x\u2092(\u2212t) = \u2212x\u2092(t)', 'middle', 'sm');
    return s;
  },

  // 3 — operations on the independent variable ------------------------------
  3: function (id) {
    var s = '';
    s += PR(36, 66, 170, 200);
    s += AX(id, 56, 232, 196, 232); s += AX(id, 56, 232, 56, 92);
    s += P('c1 dr', 'M64,232 Q126,110 188,232');
    s += T(121, 296, 'x(t)', 'middle', 'sm');
    s += PR(230, 66, 170, 200);
    s += AX(id, 250, 232, 390, 232); s += AX(id, 250, 232, 250, 92);
    s += P('c1 dash', 'M262,232 Q320,96 380,232');
    s += P('c1 dr', 'M262,232 Q320,150 380,232');
    s += T(315, 296, 'x(2t): compressed', 'middle', 'sm');
    s += PR(424, 66, 170, 200);
    s += AX(id, 444, 232, 584, 232); s += AX(id, 444, 232, 444, 92);
    s += P('c1 dash', 'M448,232 Q494,110 540,232');
    s += P('c1 dr', 'M482,232 Q530,110 578,232');
    s += T(509, 296, 'x(t\u22122): delayed', 'middle', 'sm');
    return s;
  },

  // 4 — graphical convolution, step by step ---------------------------------
  4: function (id) {
    var s = '';
    // 1 · fold
    s += PR(30, 26, 280, 140);
    s += AX(id, 48, 150, 296, 150); s += AX(id, 48, 150, 48, 42);
    s += P('c1 dr', 'M60,150 Q104,80 148,150');
    s += P('c2 dash', 'M160,150 Q204,80 248,150');
    s += T(46, 58, '1 \u00b7 FOLD', 'start', 'sm');
    s += T(240, 100, 'h(\u2212\u03c4)', 'start', 'sm');
    // 2 · shift
    s += PR(330, 26, 280, 140);
    s += AX(id, 348, 150, 596, 150); s += AX(id, 348, 150, 348, 42);
    s += P('c2 dash', 'M480,150 Q524,80 568,150');
    s += P('c2 dr', 'M360,150 Q404,80 448,150');
    s += W(id, 'M472,120 L456,120');
    s += T(346, 58, '2 \u00b7 SHIFT by t', 'start', 'sm');
    // 3 · multiply
    s += PR(30, 192, 280, 140);
    s += AX(id, 48, 316, 296, 316); s += AX(id, 48, 316, 48, 208);
    s += P('fillb', 'M110,316 L110,262 L150,262 L150,316 Z');
    s += P('c1', 'M60,316 L60,262 L150,262 L150,316');
    s += P('c2 dr', 'M110,316 C130,270 160,250 200,244');
    s += T(46, 224, '3 \u00b7 MULTIPLY', 'start', 'sm');
    // 4 · integrate
    s += PR(330, 192, 280, 140);
    s += AX(id, 348, 316, 596, 316); s += AX(id, 348, 316, 348, 208);
    s += P('fillb', 'M400,316 L400,250 L480,250 L480,316 Z');
    s += W(id, 'M440,246 L440,232');
    s += DOT(440, 228);
    s += T(452, 232, 'area = y(t)', 'start', 'sm');
    s += T(346, 224, '4 \u00b7 INTEGRATE', 'start', 'sm');
    return s;
  },

  // 5 — elementary step and impulse in both domains --------------------------
  5: function (id) {
    var s = '';
    // u(t)
    s += PR(28, 70, 134, 190);
    s += AX(id, 48, 232, 150, 232); s += AX(id, 48, 232, 48, 96);
    s += P('c1 dr', 'M48,232 L100,232 L100,110 L150,110');
    s += T(95, 296, 'u(t)', 'middle', 'sm');
    // δ(t)
    s += PR(178, 70, 134, 190);
    s += AX(id, 198, 232, 300, 232); s += AX(id, 198, 232, 198, 96);
    s += P('c4 dr', 'M240,232 L240,116');
    s += T(250, 128, '1', 'start', 'sm');
    s += T(265, 296, '\u03b4(t)', 'middle', 'sm');
    // u[n]
    s += PR(328, 70, 134, 190);
    s += AX(id, 348, 232, 450, 232); s += AX(id, 348, 232, 348, 96);
    s += ST(372, 232, 140); s += ST(398, 232, 140); s += ST(424, 232, 140);
    s += T(415, 296, 'u[n]', 'middle', 'sm');
    // δ[n]
    s += PR(478, 70, 134, 190);
    s += AX(id, 498, 232, 600, 232); s += AX(id, 498, 232, 498, 96);
    s += ST(540, 232, 120);
    s += T(550, 132, '1', 'start', 'sm');
    s += T(545, 296, '\u03b4[n]', 'middle', 'sm');
    return s;
  },

  // 6 — validating linearity and time-invariance -----------------------------
  6: function (id) {
    var s = '';
    s += T(56, 86, 'x\u2081(t)', 'start', 'sm');
    s += T(56, 166, 'x\u2082(t)', 'start', 'sm');
    s += W(id, 'M96,80 H136');
    s += W(id, 'M96,160 H136');
    s += SUM(150, 120, '+', 14);
    s += W(id, 'M164,120 H210');
    s += BOX(210, 100, 90, 40, 'H{\u00b7}');
    s += W(id, 'M300,120 H360');
    s += T(368, 124, 'y(t) = y\u2081(t) + y\u2082(t)', 'start', 'sm');
    s += T(320, 180, 'additivity + homogeneity \u21d2 superposition holds', 'middle', 'sm');
    s += T(56, 274, 'x(t\u2212T)', 'start', 'sm');
    s += W(id, 'M110,270 H210');
    s += BOX(210, 250, 90, 40, 'H{\u00b7}');
    s += W(id, 'M300,270 H360');
    s += T(368, 274, 'y(t\u2212T)', 'start', 'sm');
    s += T(320, 330, 'a delayed input must produce the identical delayed output', 'middle', 'sm');
    return s;
  },

  // 7 — interconnections with impulse responses ------------------------------
  7: function (id) {
    var s = '';
    s += T(56, 84, 'x(t)', 'start', 'sm');
    s += W(id, 'M92,80 H146');
    s += BOX(150, 60, 90, 40, 'h\u2081(t)');
    s += W(id, 'M240,80 H296');
    s += BOX(300, 60, 90, 40, 'h\u2082(t)');
    s += W(id, 'M390,80 H452');
    s += T(460, 84, 'y(t)', 'start', 'sm');
    s += T(320, 130, 'cascade:  h(t) = h\u2081(t) \u2217 h\u2082(t)', 'middle', 'sm');
    s += T(56, 234, 'x(t)', 'start', 'sm');
    s += W(id, 'M92,230 H130');
    s += DOT(130, 230);
    s += W(id, 'M130,230 V190 H176');
    s += BOX(180, 170, 90, 40, 'h\u2081(t)');
    s += W(id, 'M270,190 H410 V214');
    s += W(id, 'M130,234 V270 H176');
    s += BOX(180, 250, 90, 40, 'h\u2082(t)');
    s += W(id, 'M270,270 H410 V246');
    s += SUM(410, 230, '+', 14);
    s += W(id, 'M424,230 H472');
    s += T(480, 234, 'y(t)', 'start', 'sm');
    s += T(320, 330, 'parallel:  h(t) = h\u2081(t) + h\u2082(t)', 'middle', 'sm');
    return s;
  },

  // 8 — flip-and-slide convolution -------------------------------------------
  8: function (id) {
    var s = '';
    s += AX(id, 40, 310, 610, 310);
    s += AX(id, 40, 310, 40, 40);
    s += T(600, 332, '\u03c4', 'end');
    s += P('c1 dr', 'M90,310 L90,150 L270,150 L270,310');
    s += T(180, 140, 'x(\u03c4)', 'middle', 'sm');
    s += P('c2 dash', 'M330,310 C370,220 420,180 480,170');
    s += T(420, 158, 'h(\u03c4)', 'middle', 'sm');
    s += P('c2 dr', 'M150,170 C200,180 240,230 280,310');
    s += T(196, 160, 'h(t\u2212\u03c4)', 'middle', 'sm');
    s += P('filla', 'M150,180 C195,195 235,255 270,310 L150,310 Z');
    s += W(id, 'M330,90 L206,90');
    s += T(268, 80, 'slide t', 'middle', 'sm');
    s += T(158, 348, 'shaded area = y(t)', 'start', 'sm');
    return s;
  },

  // 9 — CT block-diagram elements --------------------------------------------
  9: function (id) {
    var s = '';
    s += W(id, 'M40,140 H80');
    s += SUM(100, 140, '\u03a3', 16);
    s += T(100, 196, 'adder', 'middle', 'sm');
    s += W(id, 'M120,140 H176');
    s += GAIN(180, 140, 'K');
    s += T(195, 196, 'gain', 'middle', 'sm');
    s += W(id, 'M214,140 H292');
    s += BOX(296, 120, 80, 40, '1/s');
    s += T(336, 196, 'integrator', 'middle', 'sm');
    s += W(id, 'M376,140 H466');
    s += DOT(470, 140);
    s += W(id, 'M474,140 H560');
    s += W(id, 'M470,144 V200');
    s += T(470, 236, 'pickoff node', 'middle', 'sm');
    s += T(320, 300, 'every CT system diagram is built from these four elements', 'middle', 'sm');
    return s;
  },

  // 10 / 20 — Direct Form I ---------------------------------------------------
  10: function (id) { return DFI(id, '1/s', 'x(t)', 'y(t)'); },

  // 11 / 21 — Direct Form II --------------------------------------------------
  11: function (id) { return DFII(id, '1/s', 'x(t)', 'y(t)', 'v(t)'); },

  // 12 — negative feedback loop ------------------------------------------------
  12: function (id) {
    var s = '';
    s += T(70, 174, 'r(t)', 'start', 'sm');
    s += W(id, 'M100,170 H202');
    s += SUM(220, 170, '\u03a3', 16);
    s += T(204, 148, '+', 'start', 'sm');
    s += T(198, 200, '\u2212', 'start', 'sm');
    s += W(id, 'M236,170 H296');
    s += T(266, 160, 'e(t)', 'middle', 'sm');
    s += BOX(300, 150, 110, 40, 'G(s)');
    s += W(id, 'M410,170 H500');
    s += T(508, 174, 'y(t)', 'start', 'sm');
    s += DOT(460, 170);
    s += W(id, 'M460,174 V280 H414');
    s += BOX(300, 260, 110, 40, 'H(s)');
    s += W(id, 'M296,280 H220 V190');
    s += T(320, 336, 'closed loop:  Y(s)/R(s) = G(s) / [1 + G(s)H(s)]', 'middle', 'sm');
    return s;
  },

  // 13 — s-plane ROC classifications -------------------------------------------
  13: function (id) {
    var s = '';
    var cx = [121, 320, 519];
    // right-sided
    s += PR(36, 50, 170, 250);
    s += P('roc', 'M149,95 L186,95 L186,255 L149,255 Z');
    s += AX(id, 51, 175, 191, 175); s += AX(id, 121, 265, 121, 85);
    s += X(145, 140);
    s += T(121, 326, 'right-sided', 'middle', 'sm');
    // left-sided
    s += PR(235, 50, 170, 250);
    s += P('roc', 'M251,95 L288,95 L288,255 L251,255 Z');
    s += AX(id, 250, 175, 390, 175); s += AX(id, 320, 265, 320, 85);
    s += X(292, 210);
    s += T(320, 326, 'left-sided', 'middle', 'sm');
    // two-sided
    s += PR(434, 50, 170, 250);
    s += P('roc', 'M484,95 L556,95 L556,255 L484,255 Z');
    s += AX(id, 449, 175, 589, 175); s += AX(id, 519, 265, 519, 85);
    s += X(480, 140); s += X(560, 210);
    s += T(519, 326, 'two-sided (strip)', 'middle', 'sm');
    s += T(320, 344, 'ROC always bounded by poles \u00b7 \u00d7 = pole', 'middle', 'sm');
    return s;
  },

  // 14 — causal stability on the s-plane ----------------------------------------
  14: function (id) {
    var s = '';
    s += P('roc', 'M70,60 L320,60 L320,300 L70,300 Z');
    s += AX(id, 60, 180, 600, 180);
    s += AX(id, 320, 330, 320, 40);
    s += X(200, 120); s += X(200, 240); s += X(440, 120);
    s += T(208, 114, 'decaying \u2713', 'start', 'sm');
    s += T(208, 234, 'decaying \u2713', 'start', 'sm');
    s += T(448, 114, 'growing \u2717', 'start', 'sm');
    s += T(190, 52, 'LHP: stable, causal', 'middle', 'sm');
    s += T(460, 52, 'RHP: unstable', 'middle', 'sm');
    s += T(332, 54, 'j\u03c9', 'start', 'sm');
    s += T(590, 196, '\u03c3', 'end', 'sm');
    return s;
  },

  // 15 — ZIR + ZSR decomposition -------------------------------------------------
  15: function (id) {
    var s = '';
    s += AX(id, 60, 300, 600, 300);
    s += AX(id, 60, 300, 60, 50);
    s += P('c2 dash', 'M90,80 C220,120 380,230 580,280');
    s += P('c3 dash', 'M90,290 C260,284 420,170 580,120');
    s += P('c1 dr', 'M90,64 C240,120 420,160 580,116');
    s += T(588, 276, 'y_zi(t)', 'end', 'sm');
    s += T(588, 106, 'y_zs(t)', 'end', 'sm');
    s += T(286, 92, 'y(t) = y_zi(t) + y_zs(t)', 'start', 'sm');
    return s;
  },

  // 16 — Laplace mapping paradigm -------------------------------------------------
  16: function (id) {
    var s = '';
    s += BOX(56, 100, 220, 170, '');
    s += T(166, 138, 'TIME DOMAIN', 'middle', 'sm');
    s += T(166, 174, 'd/dt \u00b7 \u222b \u00b7 x \u2217 h', 'middle');
    s += T(166, 208, '(calculus)', 'middle', 'sm');
    s += BOX(364, 100, 220, 170, '');
    s += T(474, 138, 's-DOMAIN', 'middle', 'sm');
    s += T(474, 174, 's \u00b7 1/s \u00b7 X(s)H(s)', 'middle');
    s += T(474, 208, '(algebra)', 'middle', 'sm');
    s += W(id, 'M292,172 L348,172');
    s += T(320, 160, 'L{ }', 'middle', 'sm');
    s += W(id, 'M348,206 L292,206');
    s += T(320, 226, 'L\u207b\u00b9{ }', 'middle', 'sm');
    s += T(320, 320, 'differentiation \u2192 multiplication by s', 'middle', 'sm');
    return s;
  },

  // 17 — s-plane poles and zeros ----------------------------------------------------
  17: function (id) {
    var s = '';
    s += AX(id, 70, 300, 600, 300);
    s += AX(id, 320, 330, 320, 40);
    s += T(592, 322, '\u03c3', 'end', 'sm');
    s += T(332, 54, 'j\u03c9', 'start', 'sm');
    s += X(200, 120); s += X(160, 180); s += X(200, 240);
    s += T(196, 104, 'LHP poles \u2192 decaying modes', 'end', 'sm');
    s += O(320, 120); s += O(320, 240);
    s += T(332, 116, 'zeros \u2192 suppressed (notched)', 'start', 'sm');
    s += T(332, 244, 'frequencies', 'start', 'sm');
    s += DOT(320, 300);
    s += T(330, 296, 'origin', 'start', 'sm');
    return s;
  },

  // 18 — algebraic feedback loop ------------------------------------------------------
  18: function (id) {
    var s = '';
    s += T(56, 174, 'r(t)', 'start', 'sm');
    s += W(id, 'M88,170 H184');
    s += SUM(200, 170, '\u03a3', 16);
    s += T(186, 148, '+', 'start', 'sm');
    s += T(180, 200, '\u2212', 'start', 'sm');
    s += W(id, 'M216,170 H238');
    s += GAIN(242, 170, 'K');
    s += W(id, 'M276,170 H312');
    s += BOX(316, 150, 104, 40, 'G(s)');
    s += W(id, 'M420,170 H500');
    s += T(508, 174, 'y(t)', 'start', 'sm');
    s += DOT(460, 170);
    s += W(id, 'M460,174 V280 H424');
    s += BOX(316, 260, 104, 40, 'H(s)');
    s += W(id, 'M312,280 H200 V190');
    s += T(320, 340, 'with gain K:  T(s) = K\u00b7G(s) / [1 + K\u00b7G(s)H(s)]', 'middle', 'sm');
    return s;
  },

  // 19 — z-plane ROC, stable causal -----------------------------------------------------
  19: function (id) {
    var s = '';
    s += P('roc', 'M60,50 L580,50 L580,310 L60,310 Z');
    s += CIRC(320, 180, 110, 'uc', '#FBFCFE');
    s += AX(id, 70, 180, 570, 180);
    s += AX(id, 320, 330, 320, 40);
    s += T(562, 198, 'Re z', 'end', 'sm');
    s += T(330, 54, 'Im z', 'start', 'sm');
    s += X(350, 160);
    s += T(358, 156, 'p,  |p| < 1', 'start', 'sm');
    s += O(280, 215);
    s += T(268, 236, 'zero', 'middle', 'sm');
    s += T(470, 88, 'ROC (shaded)', 'middle', 'sm');
    s += T(320, 344, 'causal: ROC outside the outermost pole \u00b7 inside circle \u21d2 stable', 'middle', 'sm');
    return s;
  },

  // 20 — DT Direct Form I -----------------------------------------------------------------
  20: function (id) { return DFI(id, 'z\u207b\u00b9', 'x[n]', 'y[n]'); },

  // 21 — DT Direct Form II ------------------------------------------------------------------
  21: function (id) { return DFII(id, 'z\u207b\u00b9', 'x[n]', 'y[n]', 'v[n]'); },

  // 22 — feedforward vs recursive -------------------------------------------------------------
  22: function (id) {
    var s = '';
    s += PR(40, 60, 260, 230);
    s += T(60, 90, 'Non-recursive (FIR)', 'start', 'sm');
    s += T(58, 120, 'x[n]', 'start', 'sm');
    s += W(id, 'M88,116 H106');
    s += DOT(110, 116);
    s += BOX(120, 96, 56, 40, 'z\u207b\u00b9');
    s += W(id, 'M176,116 H192');
    s += DOT(196, 116);
    s += BOX(206, 96, 56, 40, 'z\u207b\u00b9');
    s += W(id, 'M262,116 H280');
    s += SUM(170, 240, '\u03a3', 14);
    s += W(id, 'M110,120 V240 H152');
    s += T(116, 180, 'b\u2080', 'start', 'sm');
    s += W(id, 'M196,120 V240 H152');
    s += T(202, 180, 'b\u2081', 'start', 'sm');
    s += W(id, 'M280,120 V240 H188');
    s += T(286, 180, 'b\u2082', 'start', 'sm');
    s += W(id, 'M184,240 H250');
    s += T(258, 244, 'y[n]', 'start', 'sm');
    s += T(170, 322, 'output depends on inputs only', 'middle', 'sm');
    s += PR(340, 60, 260, 230);
    s += T(360, 90, 'Recursive (IIR)', 'start', 'sm');
    s += T(358, 170, 'x[n]', 'start', 'sm');
    s += W(id, 'M384,166 H402');
    s += SUM(420, 166, '\u03a3', 14);
    s += W(id, 'M434,166 H472');
    s += T(480, 170, 'y[n]', 'start', 'sm');
    s += DOT(460, 166);
    s += W(id, 'M460,170 V230 H500');
    s += BOX(420, 230, 80, 36, 'z\u207b\u00b9');
    s += W(id, 'M416,248 H380 V170 H402');
    s += T(372, 214, 'a\u2081', 'end', 'sm');
    s += T(470, 322, 'output feeds back \u2192 recursion', 'middle', 'sm');
    return s;
  },

  // 23 — z-plane stability boundary -------------------------------------------------------------
  23: function (id) {
    var s = '';
    s += CIRC(320, 180, 110, 'roc');
    s += AX(id, 70, 180, 570, 180);
    s += AX(id, 320, 330, 320, 40);
    s += CIRC(320, 180, 110, 'uc');
    s += X(290, 150); s += T(282, 144, 'p\u2081', 'end', 'sm');
    s += X(350, 215); s += T(358, 222, 'p\u2082', 'start', 'sm');
    s += X(300, 230); s += T(292, 240, 'p\u2083', 'end', 'sm');
    s += X(480, 100); s += T(488, 96, 'p\u2084: growing \u2717', 'start', 'sm');
    s += T(320, 344, 'inside the unit circle: decaying (stable) \u00b7 outside: growing (unstable)', 'middle', 'sm');
    return s;
  },

  // 24 — z-plane ROC classifications ---------------------------------------------------------------
  24: function (id) {
    var s = '';
    // causal: ROC outside
    s += PR(36, 50, 170, 250);
    s += P('roc', 'M51,75 L191,75 L191,275 L51,275 Z');
    s += CIRC(121, 175, 60, 'uc', '#FBFCFE');
    s += AX(id, 51, 175, 191, 175); s += AX(id, 121, 265, 121, 85);
    s += X(140, 160);
    s += T(121, 326, 'causal (outside)', 'middle', 'sm');
    // anti-causal: ROC inside
    s += PR(235, 50, 170, 250);
    s += CIRC(320, 175, 60, 'roc');
    s += AX(id, 250, 175, 390, 175); s += AX(id, 320, 265, 320, 85);
    s += CIRC(320, 175, 60, 'uc');
    s += X(352, 148);
    s += T(320, 326, 'anti-causal (inside)', 'middle', 'sm');
    // two-sided: annulus
    s += PR(434, 50, 170, 250);
    s += CIRC(519, 175, 95, 'roc');
    s += CIRC(519, 175, 45, 'uc', '#FBFCFE');
    s += AX(id, 449, 175, 589, 175); s += AX(id, 519, 265, 519, 85);
    s += CIRC(519, 175, 95, 'uc');
    s += X(519, 130); s += X(519, 270);
    s += T(519, 326, 'two-sided (annulus)', 'middle', 'sm');
    s += T(320, 344, 'the ROC can never contain a pole', 'middle', 'sm');
    return s;
  },

  // 25 — inverse z-transform contour ------------------------------------------------------------------
  25: function (id) {
    var s = '';
    s += AX(id, 70, 180, 570, 180);
    s += AX(id, 320, 330, 320, 40);
    s += P('c1 dr', 'M440,180 A120,120 0 1,1 320,60 A120,120 0 1,1 440,180');
    s += X(350, 160);
    s += T(358, 156, 'p inside C', 'start', 'sm');
    s += T(320, 44, 'C:  |z| = r  (counter-clockwise)', 'middle', 'sm');
    s += T(320, 344, 'x[n] = (1/2\u03c0j) \u222e_C X(z) z\u207f\u207b\u00b9 dz  \u2192  sum of residues', 'middle', 'sm');
    return s;
  },

  // 26 — vectorial |H(e^jw)| ---------------------------------------------------------------------------
  26: function (id) {
    var s = '';
    s += AX(id, 70, 180, 570, 180);
    s += AX(id, 320, 330, 320, 40);
    s += CIRC(320, 180, 110, 'uc');
    s += O(255, 130); s += T(246, 124, 'zero', 'end', 'sm');
    s += X(390, 235); s += T(400, 246, 'pole', 'start', 'sm');
    s += DOT(398, 102);
    s += T(406, 94, 'e^(j\u03c9)', 'start', 'sm');
    s += P('c3 dash', 'M255,130 L398,102');
    s += T(316, 106, 'v\u2080', 'middle', 'sm');
    s += P('c4 dash', 'M390,235 L398,102');
    s += T(402, 172, 'v_p', 'start', 'sm');
    s += T(320, 344, '|H(e^(j\u03c9))| \u221d v\u2080 / v_p   (zero distance \u00f7 pole distance)', 'middle', 'sm');
    return s;
  },

  // 27 — convolution/multiplication duality ----------------------------------------------------------------
  27: function (id) {
    var s = '';
    s += BOX(60, 70, 220, 80, '');
    s += T(170, 100, 'TIME', 'middle', 'sm');
    s += T(170, 130, 'y(t) = x(t) \u2217 h(t)', 'middle');
    s += BOX(360, 70, 220, 80, '');
    s += T(470, 100, 'FREQUENCY', 'middle', 'sm');
    s += T(470, 130, 'Y(\u03c9) = X(\u03c9)\u00b7H(\u03c9)', 'middle');
    s += BOX(60, 210, 220, 80, '');
    s += T(170, 240, 'TIME', 'middle', 'sm');
    s += T(170, 270, 'y(t) = x(t)\u00b7p(t)', 'middle');
    s += BOX(360, 210, 220, 80, '');
    s += T(470, 240, 'FREQUENCY', 'middle', 'sm');
    s += T(470, 270, 'Y(\u03c9) = X(\u03c9) \u2217 P(\u03c9)', 'middle');
    s += W(id, 'M288,102 L352,102');
    s += W(id, 'M352,118 L288,118');
    s += W(id, 'M288,242 L352,242');
    s += W(id, 'M352,258 L288,258');
    s += T(320, 330, 'convolution in one domain \u21c4 multiplication in the other', 'middle', 'sm');
    return s;
  },

  // 28 — autocorrelation of a rectangle ------------------------------------------------------------------------
  28: function (id) {
    var s = '';
    s += AX(id, 60, 300, 600, 300);
    s += AX(id, 60, 300, 60, 70);
    s += T(588, 322, '\u03c4', 'end', 'sm');
    s += P('fillb', 'M60,300 L200,140 L340,300 Z');
    s += P('c1 dr', 'M60,300 L200,140 L340,300');
    s += P('c2 dash', 'M120,300 L120,150 L280,150 L280,300');
    s += P('ax dash', 'M200,140 L200,300');
    s += T(200, 128, 'R(0) = E', 'middle', 'sm');
    s += T(310, 152, 'R_x(\u03c4)', 'start', 'sm');
    s += T(288, 170, 'x(t \u00b1 \u03c4)', 'start', 'sm');
    s += T(320, 344, 'rectangular pulse \u2192 triangular autocorrelation, peak at \u03c4 = 0', 'middle', 'sm');
    return s;
  },

  // 29 — matched filtering ----------------------------------------------------------------------------------------
  29: function (id) {
    var s = '';
    s += PR(56, 40, 528, 120);
    s += T(72, 66, 'template: flip the target pulse, then slide', 'start', 'sm');
    s += AX(id, 76, 140, 560, 140);
    s += P('c2 dash', 'M96,140 L150,140 L170,90 L190,140 L240,140');
    s += P('c1 dr', 'M330,140 L430,140 L450,90 L470,140 L540,140');
    s += T(160, 78, 's(t)', 'middle', 'sm');
    s += T(452, 78, 'h(t) = s(T\u2212t)', 'middle', 'sm');
    s += PR(56, 190, 528, 140);
    s += T(72, 216, 'output: correlation peak at t = T', 'start', 'sm');
    s += AX(id, 76, 316, 560, 316);
    s += P('c3', 'M96,310 C140,304 180,312 220,308 C260,304 300,312 340,308');
    s += P('c1 dr', 'M400,316 L440,220 L480,316');
    s += P('ax dash', 'M440,220 L440,316');
    s += T(448, 232, 't = T', 'start', 'sm');
    return s;
  },

  // 30 — Bode asymptotes, first-order pole ---------------------------------------------------------------------------
  30: function (id) {
    var s = '';
    s += AX(id, 70, 290, 600, 290);
    s += AX(id, 70, 290, 70, 50);
    s += T(590, 312, '\u03c9 (log scale)', 'end', 'sm');
    s += T(80, 62, '|H| dB', 'start', 'sm');
    s += P('ax dash', 'M70,160 L600,160');
    s += T(590, 152, '0 dB', 'end', 'sm');
    s += P('c1 dr', 'M90,160 L330,160 L580,260');
    s += P('c2 dash', 'M90,160 L318,160 C332,168 338,176 346,186 C380,222 480,248 580,250');
    s += P('ax dash', 'M330,160 L330,290');
    s += DOT(330, 174);
    s += T(340, 190, '\u22123 dB', 'start', 'sm');
    s += T(330, 312, '\u03c9\u2080', 'middle', 'sm');
    s += T(452, 224, '\u221220 dB/decade', 'start', 'sm');
    return s;
  },

  // 31 — four ideal filters ---------------------------------------------------------------------------------------------
  31: function (id) {
    var s = '';
    var px = [30, 180, 330, 480];
    var names = ['Lowpass', 'Highpass', 'Bandpass', 'Bandstop'];
    for (var i = 0; i < 4; i++) {
      var x0 = px[i] + 18, x1 = px[i] + 116;
      s += PR(px[i], 60, 130, 200);
      s += AX(id, x0, 230, x1, 230);
      s += AX(id, x0, 230, x0, 100);
      if (i === 0) s += P('fillb', 'M' + x0 + ',110 L' + (x0 + 62) + ',110 L' + (x0 + 62) + ',230 L' + x0 + ',230 Z');
      if (i === 1) s += P('fillb', 'M' + (x0 + 42) + ',110 L' + x1 + ',110 L' + x1 + ',230 L' + (x0 + 42) + ',230 Z');
      if (i === 2) s += P('fillb', 'M' + (x0 + 30) + ',110 L' + (x0 + 68) + ',110 L' + (x0 + 68) + ',230 L' + (x0 + 30) + ',230 Z');
      if (i === 3) {
        s += P('fillb', 'M' + x0 + ',110 L' + (x0 + 38) + ',110 L' + (x0 + 38) + ',230 L' + x0 + ',230 Z');
        s += P('fillb', 'M' + (x0 + 60) + ',110 L' + x1 + ',110 L' + x1 + ',230 L' + (x0 + 60) + ',230 Z');
      }
      s += T(px[i] + 65, 290, names[i], 'middle', 'sm');
      s += T(x1 + 2, 244, '\u03c9', 'end', 'sm');
    }
    return s;
  },

  // 32 — pole/zero placement and frequency responses -------------------------------------------------------------------------
  32: function (id) {
    var s = '';
    s += PR(36, 60, 270, 240);
    s += AX(id, 100, 290, 100, 90);
    s += AX(id, 50, 230, 190, 230);
    s += X(115, 140); s += X(115, 200);
    s += T(123, 136, 'poles near j\u03c9 axis', 'start', 'sm');
    s += P('c1 dr', 'M210,265 Q252,110 295,265');
    s += T(252, 96, '|H| peaks', 'middle', 'sm');
    s += T(171, 322, 'resonant boost', 'middle', 'sm');
    s += PR(330, 60, 274, 240);
    s += AX(id, 410, 290, 410, 90);
    s += AX(id, 340, 230, 480, 230);
    s += O(410, 230);
    s += T(420, 222, 'zero at origin', 'start', 'sm');
    s += P('c2 dr', 'M510,272 C545,268 575,200 605,140');
    s += T(560, 120, '|H| rises', 'middle', 'sm');
    s += T(467, 322, 'null at \u03c9 = 0', 'middle', 'sm');
    return s;
  },

  // 33 — sampling in the frequency domain -----------------------------------------------------------------------------------------
  33: function (id) {
    var s = '';
    s += PR(56, 36, 528, 124);
    s += T(72, 60, 'baseband spectrum X(\u03c9)', 'start', 'sm');
    s += AX(id, 76, 150, 566, 150);
    s += P('spec', 'M180,150 L320,80 L460,150 Z');
    s += P('c1', 'M180,150 L320,80 L460,150');
    s += P('ax dash', 'M180,150 L180,164');
    s += P('ax dash', 'M460,150 L460,164');
    s += T(180, 180, '\u2212\u03c9_m', 'middle', 'sm');
    s += T(460, 180, '\u03c9_m', 'middle', 'sm');
    s += PR(56, 196, 528, 134);
    s += T(72, 220, 'sampled: replicas every \u03c9_s', 'start', 'sm');
    s += AX(id, 76, 316, 566, 316);
    s += P('spec', 'M70,316 L140,230 L210,316 Z');
    s += P('spec', 'M250,316 L320,230 L390,316 Z');
    s += P('spec', 'M430,316 L500,230 L570,316 Z');
    s += P('c1', 'M70,316 L140,230 L210,316');
    s += P('c1', 'M250,316 L320,230 L390,316');
    s += P('c1', 'M430,316 L500,230 L570,316');
    s += W(id, 'M214,240 L246,240');
    s += T(230, 232, 'guard band', 'middle', 'sm');
    s += T(320, 348, '\u03c9_s > 2\u03c9_m  \u21d2  no overlap', 'middle', 'sm');
    return s;
  },

  // 34 — aliasing ----------------------------------------------------------------------------------------------------------------------
  34: function (id) {
    var s = '';
    s += AX(id, 60, 316, 600, 316);
    s += P('spec', 'M90,316 L220,206 L350,316 Z');
    s += P('c1', 'M90,316 L220,206 L350,316');
    s += P('specr', 'M290,316 L420,206 L550,316 Z');
    s += P('c4', 'M290,316 L420,206 L550,316');
    s += P('fillr', 'M290,316 L320,285 L350,316 Z');
    s += T(200, 192, 'X(\u03c9)', 'middle', 'sm');
    s += T(430, 192, 'shifted replica', 'middle', 'sm');
    s += T(320, 344, '\u03c9_s < 2\u03c9_m  \u21d2  replicas overlap \u2014 aliasing corrupts the baseband', 'middle', 'sm');
    return s;
  },

  // 35 — zero-order hold ------------------------------------------------------------------------------------------------------------------
  35: function (id) {
    var s = '';
    s += AX(id, 60, 300, 600, 300);
    s += AX(id, 60, 300, 60, 70);
    var sx = [100, 180, 260, 340, 420, 500];
    var sy = [200, 235, 175, 120, 155, 195];
    for (var k = 0; k < 6; k++) {
      s += P('c2 dash', 'M' + sx[k] + ',300 L' + sx[k] + ',' + sy[k]);
      s += DOT(sx[k], sy[k]);
    }
    s += P('c1 dr', 'M100,200 L180,200 L180,235 L260,235 L260,175 L340,175 L340,120 L420,120 L420,155 L500,155 L500,195 L580,195');
    s += P('ax dash', 'M100,318 L100,336');
    s += P('ax dash', 'M180,318 L180,336');
    s += W(id, 'M104,330 L176,330');
    s += T(140, 350, 'T_s', 'middle', 'sm');
    s += T(452, 106, 'ZOH staircase output', 'start', 'sm');
    s += T(88, 192, 'samples', 'end', 'sm');
    return s;
  },
};

/* ---------- shared Direct Form diagrams (used by figs 10/20 and 11/21) ---------- */
function DFI(id, d, xin, yin) {
  var s = '';
  s += T(40, 94, xin, 'start', 'sm');
  s += W(id, 'M66,90 H126');
  s += DOT(130, 90);
  s += BOX(140, 70, 64, 40, d);
  s += W(id, 'M204,90 H236');
  s += DOT(240, 90);
  s += BOX(250, 70, 64, 40, d);
  s += W(id, 'M314,90 H336');
  s += DOT(340, 90);
  s += SUM(390, 240, '\u03a3', 16);
  s += P('wire', 'M130,94 V240 H370');
  s += T(136, 150, 'b\u2080', 'start', 'sm');
  s += P('wire', 'M240,94 V196 H302 V240');
  s += T(246, 150, 'b\u2081', 'start', 'sm');
  s += P('wire', 'M340,94 V160 H336 V240');
  s += T(346, 150, 'b\u2082', 'start', 'sm');
  s += W(id, 'M406,240 H474');
  s += T(482, 244, yin, 'start', 'sm');
  s += DOT(452, 240);
  s += P('wire', 'M452,244 V310 H418');
  s += BOX(350, 290, 64, 40, d);
  s += W(id, 'M346,310 H304');
  s += DOT(300, 310);
  s += BOX(210, 290, 64, 40, d);
  s += W(id, 'M206,310 H174');
  s += DOT(170, 310);
  s += P('wire', 'M300,306 V244');
  s += T(306, 284, '\u2212a\u2081', 'start', 'sm');
  s += P('wire', 'M170,306 V244');
  s += T(148, 284, '\u2212a\u2082', 'start', 'sm');
  s += T(320, 352, 'Direct Form I \u2014 four independent ' + d + ' memory blocks (2N)', 'middle', 'sm');
  return s;
}

function DFII(id, d, xin, yin, state) {
  var s = '';
  s += T(40, 194, xin, 'start', 'sm');
  s += W(id, 'M66,190 H92');
  s += SUM(110, 190, '\u03a3', 16);
  s += W(id, 'M126,190 H176');
  s += DOT(180, 190);
  s += T(180, 166, state, 'middle', 'sm');
  s += BOX(190, 168, 64, 44, d);
  s += W(id, 'M254,190 H296');
  s += DOT(300, 190);
  s += BOX(310, 168, 64, 44, d);
  s += W(id, 'M374,190 H420');
  s += SUM(450, 280, '\u03a3', 16);
  s += P('wire', 'M180,194 V280 H426');
  s += T(186, 244, 'b\u2080', 'start', 'sm');
  s += P('wire', 'M300,194 V280 H426');
  s += T(306, 244, 'b\u2081', 'start', 'sm');
  s += P('wire', 'M420,194 V280 H426');
  s += T(426, 244, 'b\u2082', 'start', 'sm');
  s += W(id, 'M466,280 H536');
  s += T(544, 284, yin, 'start', 'sm');
  s += P('wire', 'M300,186 V110 H128 V170');
  s += T(240, 104, '\u2212a\u2081', 'middle', 'sm');
  s += P('wire', 'M418,186 V130 H148 V170');
  s += T(240, 124, '\u2212a\u2082', 'middle', 'sm');
  s += T(320, 352, 'Direct Form II \u2014 the two ' + d + ' chains merge into one shared spine', 'middle', 'sm');
  return s;
}

module.exports = FIGS;
