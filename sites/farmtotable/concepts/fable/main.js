// The page is complete without this file. It only gives browsers without CSS scroll-driven
// animations the same move once: each photo's frame pulls back as it comes into view.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var hasTimeline = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hasTimeline || calm) return;
  var figures = document.querySelectorAll('.held--pull');
  if (!('IntersectionObserver' in window)) {
    figures.forEach(function (f) { f.classList.add('is-in'); });
    return;
  }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); }
    });
  }, { threshold: 0.45 });
  figures.forEach(function (f) { seen.observe(f); });
})();
