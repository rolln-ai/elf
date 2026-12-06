/* Lakewood Arts: the menu, date-based hiding, the full-color photo toggle,
   and the press. No dependencies. */
(function () {
  'use strict';
  var doc = document;

  /* ---- menu ---- */
  var menuBtn = doc.querySelector('[data-menu]');
  var nav = doc.getElementById('nav');
  if (menuBtn && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
    });
    doc.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
  }

  /* ---- hide anything whose end date has passed since the last build ---- */
  var now = Date.now();
  doc.querySelectorAll('[data-end]').forEach(function (el) {
    var t = Date.parse(el.getAttribute('data-end'));
    if (t && t < now) {
      var list = el.parentElement;
      el.remove();
      if (list && list.hasAttribute('data-list') && !list.children.length) {
        var empty = doc.querySelector('[data-empty-for="' + list.getAttribute('data-list') + '"]');
        if (empty) empty.hidden = false;
        list.hidden = true;
      }
    }
  });

  /* ---- two-ink photos: show the full-color original ---- */
  doc.querySelectorAll('[data-duo]').forEach(function (fig) {
    var color = fig.querySelector('.duo__color');
    var btn = fig.querySelector('.duo__toggle');
    if (!color || !btn) return;
    var load = function () {
      if (!color.getAttribute('srcset')) color.setAttribute('srcset', color.getAttribute('data-srcset'));
      color.setAttribute('src', color.getAttribute('data-srcset').split(' ')[0]);
    };
    fig.addEventListener('pointerenter', load, { once: true });
    btn.addEventListener('click', function () {
      load();
      var on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(on));
      fig.classList.toggle('is-color', on);
      btn.textContent = on ? 'Two-ink print' : 'Original';
    });
  });

  /* ---- the press ---- */
  var press = doc.querySelector('[data-press]');
  if (!press) return;
  var prints = JSON.parse(press.getAttribute('data-prints'));
  var sheet = press.querySelector('.press__sheet');
  var squeegee = press.querySelector('.press__squeegee');
  var pullBtn = press.querySelector('.press__pull');
  var edition = press.querySelector('[data-edition]');
  var cap = press.querySelector('[data-cap]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var INKS = ['sky', 'verm', 'sun', 'teal'];
  var index = 0, count = 1, busy = false, queued = null, drag = null;
  var current = sheet.querySelector('picture');

  // 912px plates from about 400 CSS pixels wide, or any 2x screen, so faces stay sharp.
  var size = function () { return sheet.clientWidth * (window.devicePixelRatio || 1) >= 380 ? 912 : 456; };
  var rand = function (min, max) { var v = min + Math.random() * (max - min); return Math.random() < 0.5 ? -v : v; };
  var pad = function (n) { return ('000' + n).slice(-4); };

  // One print: four ink plates, multiplied on paper. The teal key plate stays
  // put so faces hold their shape. The other inks land a few pixels off.
  function build(k) {
    var p = prints[k], el = doc.createElement('div'), imgs = [];
    el.className = 'press__print';
    var s = size();
    INKS.forEach(function (ink) {
      var img = new Image();
      img.alt = '';
      img.decoding = 'async';
      img.src = '/print/' + p.id + '-p-' + ink + '-' + s + '.webp';
      if (ink !== 'teal') img.style.transform = 'translate(' + rand(1, 3.5).toFixed(1) + 'px,' + rand(0.5, 3).toFixed(1) + 'px)';
      el.appendChild(img);
      imgs.push(img);
    });
    var ready = Promise.all(imgs.map(function (img) {
      return img.decode ? img.decode() : new Promise(function (res, rej) { img.onload = res; img.onerror = rej; });
    }));
    return { k: k, el: el, imgs: imgs, ready: ready };
  }
  function queue() {
    if (!queued && !reduce.matches) queued = build((index + 1) % prints.length);
    return queued;
  }

  // t runs 0 to 1 down the sheet. The old print is cut away just ahead of the
  // blade and each ink follows a little behind the last, so the photo is never blank.
  function setProgress(next, t) {
    var h = sheet.clientHeight;
    squeegee.style.transform = 'translateY(' + (t * h).toFixed(1) + 'px)';
    current.style.clipPath = 'inset(' + (Math.max(0, t * 1.12 - 0.12) * 100).toFixed(2) + '% 0 0 0)';
    next.imgs.forEach(function (img, j) {
      var v = Math.min(1, Math.max(0, t * 1.12 - j * 0.04));
      img.style.clipPath = 'inset(0 0 ' + ((1 - v) * 100).toFixed(2) + '% 0)';
    });
  }
  function label(k) {
    var p = prints[k];
    count += 1;
    index = k;
    edition.textContent = pad(count);
    sheet.setAttribute('role', 'img');
    sheet.setAttribute('aria-label', p.alt);
    cap.textContent = 'Print ' + count + '. ' + p.caption;
  }
  function settle(next) {
    current.remove();
    current = next.el;
    next.imgs.forEach(function (img) { img.style.clipPath = ''; });
    label(next.k);
    queued = null;
    // return stroke
    squeegee.style.transition = 'transform .35s ease';
    squeegee.style.transform = '';
    setTimeout(function () { squeegee.style.transition = ''; busy = false; pullBtn.removeAttribute('aria-busy'); queue(); }, 360);
  }
  function animate(next, from, to, ms, done) {
    var t0 = performance.now();
    (function frame(tn) {
      var u = Math.min(1, (tn - t0) / ms);
      var e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      setProgress(next, from + (to - from) * e);
      if (u < 1) requestAnimationFrame(frame); else done();
    })(t0);
  }
  // Reduced motion, or plates that failed to load: swap to the next registered print in one step.
  function swap() {
    var k = (index + 1) % prints.length, p = prints[k];
    var pic = doc.createElement('picture');
    var s = size();
    pic.innerHTML = '<source type="image/avif" srcset="/print/' + p.id + '-full-' + s + '.avif"><img alt="" src="/print/' + p.id + '-full-' + s + '.webp">';
    sheet.appendChild(pic);
    current.remove();
    current = pic;
    label(k);
    queued = null;
    busy = false;
    pullBtn.removeAttribute('aria-busy');
  }
  function start(cb) {
    if (busy) return;
    busy = true;
    pullBtn.setAttribute('aria-busy', 'true');
    var img = current.querySelector && current.querySelector('img[alt]:not([alt=""])');
    if (img) { sheet.setAttribute('role', 'img'); sheet.setAttribute('aria-label', img.alt); img.alt = ''; }
    if (reduce.matches) return swap();
    var next = queue();
    next.ready.then(function () {
      sheet.appendChild(next.el);
      setProgress(next, 0);
      cb(next);
    }).catch(swap);
  }
  function pull() {
    start(function (next) { animate(next, 0, 1, 1250, function () { settle(next); }); });
  }

  pullBtn.addEventListener('click', pull);
  squeegee.addEventListener('click', function () { if (!drag) pull(); });
  press.addEventListener('pointerenter', queue, { once: true });
  pullBtn.addEventListener('focus', queue, { once: true });

  // Mouse and pen can drag the blade. Touch taps instead, so a swipe always scrolls the page.
  squeegee.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch' || busy || reduce.matches || e.button !== 0) return;
    e.preventDefault();
    var id = e.pointerId;
    squeegee.setPointerCapture(id);
    squeegee.classList.add('is-drag');
    drag = { t: 0, next: null, moved: false };
    start(function (next) { if (drag) drag.next = next; else animate(next, 0, 1, 1250, function () { settle(next); }); });
    var top = sheet.getBoundingClientRect().top;
    var move = function (ev) {
      if (!drag) return;
      drag.moved = true;
      drag.t = Math.min(1, Math.max(0, (ev.clientY - top) / sheet.clientHeight));
      if (drag.next) setProgress(drag.next, drag.t);
    };
    var up = function () {
      squeegee.removeEventListener('pointermove', move);
      squeegee.removeEventListener('pointerup', up);
      squeegee.removeEventListener('pointercancel', up);
      squeegee.classList.remove('is-drag');
      var d = drag;
      // keep `drag` set through the click that follows pointerup
      setTimeout(function () { drag = null; }, 0);
      if (!d.next) { drag = null; return; }
      if (!d.moved) return animate(d.next, 0, 1, 1250, function () { settle(d.next); });
      if (d.t > 0.45) return animate(d.next, d.t, 1, 500 * (1 - d.t) + 120, function () { settle(d.next); });
      animate(d.next, d.t, 0, 300, function () {
        d.next.el.remove();
        current.style.clipPath = '';
        squeegee.style.transform = '';
        busy = false;
        pullBtn.removeAttribute('aria-busy');
      });
    };
    squeegee.addEventListener('pointermove', move);
    squeegee.addEventListener('pointerup', up);
    squeegee.addEventListener('pointercancel', up);
  });
})();
