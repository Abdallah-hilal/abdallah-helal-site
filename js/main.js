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
