/* ===== Fitbit Air — interactions ===== */
(function () {
  "use strict";

  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Count-up animation ----
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = target; return; }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      // easeOutCubic
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ---- Reveal on scroll + trigger counters/battery ----
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.classList.add("is-visible");
      el.querySelectorAll("[data-count]").forEach(animateCount);
      if (el.hasAttribute("data-count")) animateCount(el);
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });

  // Standalone counters not inside a .reveal (e.g. device BPM)
  document.querySelectorAll("[data-count]").forEach(function (el) {
    if (!el.closest(".reveal")) {
      revealObserver.observe(el);
    }
  });

  // ---- Battery fill when in view ----
  var fill = document.querySelector(".battery__fill");
  if (fill) {
    var battObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          fill.classList.add("is-full");
          battObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    battObserver.observe(fill);
  }

  // ---- Color swatch picker ----
  var swatches = document.querySelectorAll(".swatch");
  var chosen = document.getElementById("chosenColor");
  swatches.forEach(function (sw) {
    sw.addEventListener("click", function () {
      swatches.forEach(function (s) { s.classList.remove("is-active"); });
      sw.classList.add("is-active");
      if (chosen) chosen.textContent = sw.getAttribute("data-name");
    });
  });

  // ---- Nav shadow on scroll ----
  var nav = document.getElementById("nav");
  if (nav) {
    window.addEventListener("scroll", function () {
      nav.style.boxShadow = window.scrollY > 10 ? "0 1px 12px rgba(0,0,0,0.06)" : "none";
    }, { passive: true });
  }
})();
