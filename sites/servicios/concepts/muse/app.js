// Fallback for browsers without CSS scroll timelines: bring each portrait
// into focus once, as it arrives. With reduced motion, or without this
// script, every portrait simply rests in its final, sharp state.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasTimeline = window.CSS && CSS.supports("animation-timeline: view()");
  if (reduce || hasTimeline || !("IntersectionObserver" in window)) return;

  var faces = document.querySelectorAll(".face");
  if (!faces.length) return;

  document.documentElement.classList.add("js-focus");
  var watch = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-focus");
        watch.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  faces.forEach(function (face) { watch.observe(face); });
})();
