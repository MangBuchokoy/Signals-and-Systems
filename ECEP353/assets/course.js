// ECEP353 — shared script for every course page.
// 1. typesets the mathematics (KaTeX, from the TeX held in each .tex element)
// 2. draws each figure as it scrolls into view
// 3. "show every solution" toggle in exercise sections
// Nothing here is needed to read a page: without JavaScript the figures are
// static and the formulas appear as their TeX source.
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;

  /* ---------- 1  mathematics ---------- */
  function typeset(scope) {
    if (!window.katex) return false;
    scope.querySelectorAll(".tex:not(.ok)").forEach(function (el) {
      var tex = el.textContent, display = el.classList.contains("display");
      try {
        window.katex.render(tex, el, { displayMode: display, throwOnError: false, strict: "ignore" });
      } catch (e) {
        el.classList.add("bad");
      }
      el.classList.add("ok");
    });
    return true;
  }
  if (!typeset(doc)) root.classList.remove("js");

  function fit(scope) {
    scope.querySelectorAll(".eq").forEach(function (eq) {
      var k = eq.querySelector(".katex-display > .katex");
      if (!k) return;
      k.style.fontSize = "";
      var inner = k.querySelector(".katex-html");
      var need = inner ? inner.scrollWidth : 0, have = eq.clientWidth;
      if (have && need > have) k.style.fontSize = (1.03 * Math.max(0.76, (have - 2) / need)).toFixed(3) + "em";
    });
    scope.querySelectorAll("span.tex.ok").forEach(function (el) {
      el.classList.remove("wide");
      var block = el.closest("p, li, td, th, h2, h3, h4, figcaption, summary, div");
      if (block && block.clientWidth && el.getBoundingClientRect().width > block.clientWidth + 1) el.classList.add("wide");
    });
  }
  fit(doc);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { fit(doc); });
  var refit;
  window.addEventListener("resize", function () { clearTimeout(refit); refit = setTimeout(function () { fit(doc); }, 200); });
  doc.addEventListener("toggle", function (e) { if (e.target && e.target.open) fit(e.target); }, true);

  /* ---------- 2  figures draw themselves ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var boards = Array.prototype.slice.call(doc.querySelectorAll(".board.plot"));
  if (!reduce && "IntersectionObserver" in window) {
    boards.forEach(function (board) {
      board.querySelectorAll("svg.cfig .dr").forEach(function (path) {
        var len = 0;
        if (!path.classList.contains("dash") && !path.classList.contains("dot")) {
          try { len = path.getTotalLength(); } catch (e) { len = 0; }
        }
        if (len) path.style.setProperty("--len", Math.ceil(len) + 1);
        else path.classList.remove("dr");
      });
      board.classList.add("anim");
    });
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("draw"); seen.unobserve(entry.target); }
      });
    }, { threshold: 0.3 });
    boards.forEach(function (board) { seen.observe(board); });
  }

  /* ---------- 3  show or hide every solution in a section ---------- */
  doc.querySelectorAll(".solbar button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var scope = btn.closest("section") || doc;
      var all = Array.prototype.slice.call(scope.querySelectorAll(".prob > details"));
      var open = btn.getAttribute("aria-pressed") !== "true";
      all.forEach(function (d) { d.open = open; });
      btn.setAttribute("aria-pressed", open ? "true" : "false");
      btn.textContent = open ? "Hide every solution" : "Show every solution";
    });
  });
})();
