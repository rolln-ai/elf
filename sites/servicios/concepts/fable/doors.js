// Fallback for the door motion. Browsers with CSS scroll timelines need none of this:
// the stylesheet opens each door as it scrolls into view. Everywhere else, each door
// opens once when it comes into view, and stays open. With reduced motion, or without
// this script, every door is simply open.
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var native = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  if (reduce || native || !('IntersectionObserver' in window)) return;

  var doors = document.querySelectorAll('.door');
  if (!doors.length) return;
  root.classList.add('doors-js');

  var watch = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-open');
        watch.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  doors.forEach(function (door) { watch.observe(door); });
})();
