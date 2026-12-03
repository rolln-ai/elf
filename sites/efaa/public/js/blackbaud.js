// Loads EFAA's Blackbaud forms (the same loaders and form ids as www.efaa.org)
// only when a form is near the screen, so pages stay fast and nothing is sent
// to Blackbaud from a page that never shows a form.
//
//   donor forms         sky.blackbaudcdn.net/static/donor-form-loader/2/main.js
//   registration forms  sky.blackbaudcdn.net/static/reg-form-loader/5/main.js
//
// The donate page's Monthly / One time switch (data-bb-switch) swaps which
// form is mounted and pre-fills the chosen ladder amount (rgamt / onetimeamt,
// the parameters Blackbaud's loader accepts).
(function () {
  'use strict';
  var LOADERS = {
    donor: 'https://sky.blackbaudcdn.net/static/donor-form-loader/2/main.js',
    registration: 'https://sky.blackbaudcdn.net/static/reg-form-loader/5/main.js',
  };
  var loading = {};

  function load(kind) {
    if (!loading[kind]) {
      loading[kind] = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = LOADERS[kind];
        s.async = true;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return loading[kind];
  }

  function status(box, text) {
    var el = box.querySelector('[data-bb-status]');
    if (el && text) el.firstChild.nodeValue = text + ' ';
  }

  function mount(box) {
    var kind = box.dataset.bbKind;
    var target = box.querySelector('[data-bb-mount]');
    target.innerHTML = '';
    box.dataset.bbState = 'loading';
    if (kind === 'registration') {
      // The registration loader scans the page for this element when it runs.
      var div = document.createElement('div');
      div.setAttribute('data-blackbaud-registration-form', '');
      div.setAttribute('data-blackbaud-registration-form-envid', box.dataset.bbEnv);
      div.setAttribute('data-blackbaud-registration-form-id', box.dataset.bbId);
      div.setAttribute('data-blackbaud-registration-form-zone', 'usa');
      div.setAttribute('data-blackbaud-registration-form-header-height', '0');
      target.appendChild(div);
    }
    return load(kind)
      .then(function () {
        if (kind === 'donor') {
          var holder = document.createElement('div');
          holder.id = 'blackbaud-donation-form_' + box.dataset.bbId;
          target.appendChild(holder);
          var params = {};
          var amt = parseInt(box.dataset.bbAmount || '', 10);
          if (amt > 0) params[box.dataset.bbFrequency === 'monthly' ? 'rgamt' : 'onetimeamt'] = amt;
          window.BBDonorFormLoader.newBlackbaudDonationFormZoned(box.dataset.bbSvc || 'tcs', box.dataset.bbEnv, box.dataset.bbId, 'usa', params);
        }
        box.dataset.bbState = 'ready';
      })
      .catch(function () {
        box.dataset.bbState = 'blocked';
        status(box, 'The secure form could not load here.');
      });
  }

  var boxes = [].slice.call(document.querySelectorAll('.bb-form'));
  if (!boxes.length) return;

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            io.unobserve(e.target);
            mount(e.target);
          }
        });
      },
      { rootMargin: '600px 0px' }
    );
    boxes.forEach(function (b) { io.observe(b); });
  } else {
    boxes.forEach(mount);
  }

  // Donate page: frequency switch and impact ladder.
  var flow = document.querySelector('[data-donate-flow]');
  if (!flow) return;
  var box = flow.querySelector('.bb-form');
  var forms = JSON.parse(flow.getAttribute('data-forms'));
  function choose(freq, amount) {
    var f = forms[freq];
    flow.dataset.frequency = freq;
    [].forEach.call(flow.querySelectorAll('[data-freq]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-freq') === freq));
    });
    [].forEach.call(flow.querySelectorAll('[data-freq-text]'), function (el) {
      el.hidden = el.getAttribute('data-freq-text') !== freq;
    });
    if (amount !== undefined) box.dataset.bbAmount = amount;
    box.dataset.bbId = f.id;
    box.dataset.bbSvc = f.svc;
    box.dataset.bbFrequency = freq;
    if (box.dataset.bbState) mount(box);
  }
  [].forEach.call(flow.querySelectorAll('[data-freq]'), function (b) {
    b.addEventListener('click', function () { choose(b.getAttribute('data-freq')); });
  });
  function pick(b) {
    [].forEach.call(flow.querySelectorAll('[data-amount]'), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    choose(flow.dataset.frequency, b.getAttribute('data-amount'));
  }
  [].forEach.call(flow.querySelectorAll('[data-amount]'), function (b) {
    b.addEventListener('click', function () { pick(b); });
  });
  // /donate/?amount=100 (from the home page) and ?frequency=once
  var q = new URLSearchParams(location.search);
  if (q.get('frequency') === 'once') choose('once');
  var asked = flow.querySelector('[data-amount="' + String(parseInt(q.get('amount') || '', 10)) + '"]');
  if (asked) pick(asked);
})();
