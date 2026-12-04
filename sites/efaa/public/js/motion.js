// Motion (v2). Small, no library, and everything here is optional: the page
// reads the same without it.
//  1. Header: --util-live tracks the utility row so the main row sticks exactly
//     when that row has scrolled away; .is-stuck condenses the bar.
//  2. Reveals: the proof numbers, the service cards and the video and story
//     blocks ([data-reveal]) rise 10px and fade in once, if they are still
//     below the fold when the page loads. Nothing else fades.
//  3. Count-up: a [data-count] number is set to zero while it is still out
//     of view and counts to the published value as it is revealed, once. The
//     value in the HTML is the final one (no JavaScript, reduced motion).
//  4. Video: the poster link becomes the youtube-nocookie.com player on play.
//  5. The optional hero loop (off unless EFAA supplies footage).
// Under prefers-reduced-motion: no reveals, no count-up, no loop.
(function () {
  'use strict';
  var root = document.documentElement;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (sel, fn) { [].forEach.call(document.querySelectorAll(sel), fn); };

  // 1. Header
  var util = document.querySelector('.util');
  if (util) {
    var measure = function () { root.style.setProperty('--util-live', util.offsetHeight + 'px'); };
    measure();
    window.addEventListener('resize', measure);
    var stuck = false;
    var onScroll = function () {
      var now = window.scrollY > util.offsetHeight + 24;
      if (now !== stuck) { stuck = now; root.classList.toggle('is-stuck', now); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (!('IntersectionObserver' in window)) return;

  // 2. Reveals
  if (!still) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        seen.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    each('[data-reveal]', function (el) {
      // Anything already on screen stays as it is.
      if (el.getBoundingClientRect().top < window.innerHeight) { el.classList.add('is-in'); return; }
      seen.observe(el);
    });
    root.classList.add('reveal-on');
  }

  // 3. Count-up
  if (!still) {
    var count = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        count.unobserve(e.target);
        var el = e.target;
        var final = el.getAttribute('data-final');
        var m = final.match(/^(\D*)([\d,]+)(.*)$/);
        var to = parseInt(m[2].replace(/,/g, ''), 10);
        // Each number starts a little after the one before it, in step with its gold rule.
        var t0 = performance.now() + (parseInt(el.getAttribute('data-i'), 10) || 0) * 120;
        var dur = 1200;
        (function tick(t) {
          var p = Math.max(0, Math.min(1, (t - t0) / dur));
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = p < 1 ? m[1] + Math.round(to * eased).toLocaleString('en-US') + m[3] : final;
          if (p < 1) requestAnimationFrame(tick);
        })(performance.now());
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    each('[data-count]', function (el) {
      // Already on screen: leave the published number alone.
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      var final = el.textContent;
      var m = final.match(/^(\D*)([\d,]+)(.*)$/);
      if (!m) return;
      // Zero goes in now, while the number is out of view, so the final value never flashes first.
      el.setAttribute('data-final', final);
      el.setAttribute('data-i', [].indexOf.call(document.querySelectorAll('[data-count]'), el));
      el.setAttribute('aria-label', final);
      el.textContent = m[1] + '0' + m[3];
      count.observe(el);
    });
  }

  // 4. Video facade
  each('[data-video]', function (box) {
    var link = box.querySelector('a');
    if (!link) return;
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(box.getAttribute('data-video')) + '?autoplay=1&rel=0';
      frame.title = box.getAttribute('data-title') || 'Video';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      // YouTube refuses to play without a referrer; send the origin only.
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      box.textContent = '';
      box.appendChild(frame);
      frame.focus();
    });
  });

  // 5. Hero loop
  var loop = document.querySelector('video[data-loop]');
  var saver = navigator.connection && navigator.connection.saveData;
  if (loop && !still && !saver) {
    window.addEventListener('load', function () {
      each('video[data-loop] source', function (s) { s.src = s.getAttribute('data-src'); });
      loop.load();
      loop.addEventListener('playing', function () { loop.classList.add('is-playing'); });
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { var p = loop.play(); if (p && p.catch) p.catch(function () {}); } else loop.pause();
      }, { threshold: 0.25 }).observe(loop);
    });
  }
})();
