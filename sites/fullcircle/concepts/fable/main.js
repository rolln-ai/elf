/* Marks on the Door Frame: draw each pencil mark as its age comes into view. */
(function () {
  var root = document.documentElement;
  var stages = Array.prototype.slice.call(document.querySelectorAll('main [data-stage]'));
  var railItems = {};
  Array.prototype.forEach.call(document.querySelectorAll('.frame__stage'), function (li) {
    railItems[li.getAttribute('data-stage')] = li;
  });

  if (!('IntersectionObserver' in window)) {
    root.classList.remove('js');
    return;
  }

  // 1. A section's pencil line, and its marks on the door frame, are drawn once and stay drawn.
  var drawn = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var key = entry.target.getAttribute('data-stage');
      entry.target.classList.add('is-drawn');
      // Everything younger is drawn too, so jumping straight to an age never leaves gaps below it.
      var reached = false;
      for (var i = stages.length - 1; i >= 0; i--) {
        var k = stages[i].getAttribute('data-stage');
        if (k === key) reached = true;
        if (reached && railItems[k]) railItems[k].classList.add('is-drawn');
      }
      drawn.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -30% 0px', threshold: 0 });
  stages.forEach(function (s) { drawn.observe(s); });

  // 2. The age you are reading is marked as current on the frame.
  var current = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var li = railItems[entry.target.getAttribute('data-stage')];
      if (!li) return;
      li.classList.toggle('is-current', entry.isIntersecting);
      var link = li.querySelector('a');
      if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  stages.forEach(function (s) { current.observe(s); });

  // 3. Photos stand up to full height, the small steps climb, and the circle closes, once each.
  var once = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      once.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
  Array.prototype.forEach.call(document.querySelectorAll('.grow, .steps, .circle'), function (el) {
    once.observe(el);
  });
})();
