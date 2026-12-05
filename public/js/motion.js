/* Animations du site : apparitions au défilement, compteurs, en-tête.
   Script autonome (sans dépendance) utilisé par le site Next.js et par l'aperçu statique. */
(function () {
  var doc = document.documentElement;
  window.__jdMotion = true;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function countUp(el) {
    if (el.__counted) return;
    el.__counted = true;
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target) || reduce) { el.textContent = String(target); return; }
    var from = target >= 1000 ? target - 30 : 0;
    var start = null, dur = 1400;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(from + (target - from) * e));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = String(from);
    requestAnimationFrame(step);
  }

  var io = "IntersectionObserver" in window && !reduce
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          if (el.hasAttribute("data-count")) countUp(el); else el.classList.add("in");
          io.unobserve(el);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;

  function scan(root) {
    var els = (root || document).querySelectorAll("[data-reveal]:not(.in):not([data-watched]), [data-count]:not([data-watched])");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.setAttribute("data-watched", "");
      if (io) io.observe(el);
      else if (el.hasAttribute("data-count")) countUp(el);
      else el.classList.add("in");
    }
  }

  function header() {
    var h = document.querySelector("header");
    if (h) h.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  function init() {
    scan();
    header();
    window.addEventListener("scroll", header, { passive: true });
    // Navigation côté client (Next.js) : nouveaux éléments à observer.
    if ("MutationObserver" in window) {
      new MutationObserver(function () { scan(); }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  doc.classList.add("motion-ready");
})();
