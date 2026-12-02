/* Abdallah Helal — personal site. Small, dependency-free interactions. */
(function () {
  "use strict";
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Soft spotlight that follows the pointer inside link cards.
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".cell-link");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  }
})();

// Top bar floats into a pill once the page scrolls.
(function () {
  var bar = document.getElementById("topbar");
  if (!bar) return;
  var ticking = false;
  function update() { bar.classList.toggle("is-pinned", (window.scrollY || 0) > 40); ticking = false; }
  update();
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
})();

// Numbers count up the first time they scroll into view.
// The HTML keeps the real values, so search engines and no-JS visitors see them.
(function () {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var els = Array.prototype.slice.call(document.querySelectorAll(
    ".stat-big, .cat-row .n, .mini-stats b, .metric__n, .tool-price b"
  ));
  var items = [];
  els.forEach(function (el) {
    // Count-up only when the element is plain text (no nested markup to lose).
    var target = el.children.length === 1 && el.children[0].classList.contains("ltr") ? el.children[0] : el;
    if (target.children.length) return;
    var text = target.textContent;
    var m = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m) return;
    var raw = m[2], value = parseFloat(raw.replace(/,/g, ""));
    if (!isFinite(value) || value === 0) return;
    var decimals = (raw.split(".")[1] || "").length;
    var commas = raw.indexOf(",") !== -1;
    items.push({ el: target, pre: m[1], suf: m[3], value: value, decimals: decimals, commas: commas, final: text });
  });
  function fmt(it, v) {
    var s = v.toFixed(it.decimals);
    if (it.commas) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return it.pre + s + it.suf;
  }
  function run(it) {
    var start = null, dur = 1400;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      it.el.textContent = p < 1 ? fmt(it, it.value * e) : it.final;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      var it = en.target.__count;
      if (it) run(it);
    });
  }, { threshold: 0.4 });
  items.forEach(function (it) {
    it.el.__count = it;
    it.el.textContent = fmt(it, 0);
    io.observe(it.el);
  });
})();
