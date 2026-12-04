// Loads EFAA's Blackbaud forms (the same loaders and form ids as www.efaa.org)
// only when a form is near the screen, so pages stay fast and nothing is sent
// to Blackbaud from a page that never shows a form.
//
//   donor forms         sky.blackbaudcdn.net/static/donor-form-loader/2/main.js
//   registration forms  sky.blackbaudcdn.net/static/reg-form-loader/5/main.js
//
// The donate ledger (public/js/ledger.js) calls window.efaaBlackbaud.mount()
// with the chosen form and amount (rgamt / onetimeamt, the parameters
// Blackbaud's loader accepts).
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
        } else if (window.BBEventRegistrationFormLoader && window.BBEventRegistrationFormLoader.newEventRegistrationForm) {
          // The registration loader only scans on window "load", which has
          // already fired when it is loaded on demand: run its scan directly.
          window.BBEventRegistrationFormLoader.newEventRegistrationForm(window);
        }
        box.dataset.bbState = 'ready';
        // A form that never appears (blocked, or Blackbaud down) shows the fallback link.
        setTimeout(function () {
          var f = target.querySelector('iframe');
          if (!f || f.offsetHeight < 40) {
            box.dataset.bbState = 'blocked';
            status(box, 'The secure form did not load here.');
          }
        }, 12000);
      })
      .catch(function () {
        box.dataset.bbState = 'blocked';
        status(box, 'The secure form could not load here.');
      });
  }

  // The donate page's ledger (public/js/ledger.js) mounts its form on demand.
  window.efaaBlackbaud = { mount: mount };

  var boxes = [].slice.call(document.querySelectorAll('.bb-form')).filter(function (b) { return !b.closest('[data-bb-slot]'); });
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
})();
