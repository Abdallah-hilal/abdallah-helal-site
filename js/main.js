/* Abdallah Helal — personal site. Small, dependency-light interactions.
   Honors prefers-reduced-motion throughout. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Icons — Lucide, rounded minimal stroke (matches this brand's feel).
  if (window.lucide) {
    window.lucide.createIcons({ attrs: { "stroke-width": 1.9 } });
  }

  // 2. Current year in the footer.
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2b. TopBar collapses into a pill, and a thin bar tracks scroll progress.
  var topbar = document.getElementById("topbar");
  var progress = document.getElementById("scrollProgress");
  var ticking = false;
  function updateScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (topbar) {
      if (y > 40) topbar.classList.add("is-pinned");
      else topbar.classList.remove("is-pinned");
    }
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? y / h : 0;
      progress.style.transform = "scaleX(" + Math.min(Math.max(p, 0), 1) + ")";
    }
    ticking = false;
  }
  if (topbar || progress) {
    updateScroll();
    window.addEventListener("scroll", function () {
      if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; }
    }, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
  }

  // 3. Mobile nav toggle.
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 4. Scroll reveal — entrance on first view.
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 }
    );
    reveals.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) { el.classList.add("in"); return; }
      io.observe(el);
    });
  }
})();
