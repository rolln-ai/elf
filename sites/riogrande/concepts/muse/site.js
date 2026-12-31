// Fallback for the signature motion in browsers without CSS scroll
// timelines. The resting CSS state is the finished page, so with no
// JavaScript, or with reduced motion, every photo is already set in
// its frame and every stem is already standing.
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasScrollTimeline = window.CSS && CSS.supports("animation-timeline: view()");
  if (reduced || hasScrollTimeline || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("io-motion");
  var rows = document.querySelectorAll(".row");
  var watcher = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-set");
          watcher.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  rows.forEach(function (row) {
    watcher.observe(row);
  });
})();
