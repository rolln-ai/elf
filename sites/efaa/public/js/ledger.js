// The donate ledger (src/components/DonateLedger.astro).
//  - Monthly / One time shows that frequency's rows and keeps its
//    recommended amount chosen.
//  - The filled button always states the gift: "Give $50 monthly".
//  - On the home page the button goes to /donate/ with the choice.
//  - On /donate/ it opens EFAA's Blackbaud form right under the button with
//    the amount filled in (window.efaaBlackbaud, public/js/blackbaud.js).
//    /donate/?frequency=once&amount=100 pre-selects a choice, and with
//    &open=1 (the home hero card and the home donate band) the form opens
//    at once, so a donor is one press from Blackbaud.
//  - The home hero card (src/components/HeroGive.astro) is the short form of
//    the same choice: three amounts that follow the frequency, EFAA's impact
//    line under them, and the same stated button.
//  - A chosen amount is announced once through a polite live region.
(function () {
  'use strict';
  function say(form, text) {
    var live = form.querySelector('[data-give-live]');
    if (live) live.textContent = text;
  }
  function bump(button) {
    button.classList.remove('is-bump');
    void button.offsetWidth;
    button.classList.add('is-bump');
  }
  var money = function (n) { return '$' + n.toLocaleString('en-US'); };

  var card = document.querySelector('form[data-hero-give]');
  if (card) (function () {
    var ladder = JSON.parse(card.getAttribute('data-ladder'));
    var chips = [].slice.call(card.querySelectorAll('input[name="amount"]'));
    var go = card.querySelector('[data-give]');
    var does = card.querySelector('[data-does]');
    var f = function () { return card.querySelector('input[name="frequency"]:checked').value; };
    function paint(announce) {
      var rung = ladder[f()][chips.findIndex(function (c) { return c.checked; })] || ladder[f()][0];
      go.textContent = 'Give ' + money(rung.amount) + (f() === 'monthly' ? ' monthly' : ' once');
      does.firstElementChild.textContent = rung.strong;
      does.lastElementChild.textContent = rung.rest;
      if (announce) { bump(go); say(card, go.textContent + '. ' + rung.strong + ' ' + rung.rest); }
    }
    [].forEach.call(card.querySelectorAll('input[name="frequency"]'), function (r) {
      r.addEventListener('change', function () {
        ladder[f()].forEach(function (rung, i) {
          if (!chips[i]) return;
          chips[i].value = rung.amount;
          chips[i].checked = rung.rec;
          chips[i].parentNode.querySelector('[data-chip]').textContent = money(rung.amount);
        });
        paint(true);
      });
    });
    chips.forEach(function (c) { c.addEventListener('change', function () { paint(true); }); });
    paint(false);
    // One step to the real form: /donate/ opens EFAA's Blackbaud form at once with this choice.
    card.addEventListener('submit', function (e) {
      var c = chips.filter(function (x) { return x.checked; })[0] || chips[0];
      e.preventDefault();
      location.href = '/donate/?frequency=' + f() + '&amount=' + c.value + '&open=1#give';
    });
  })();

  var form = document.querySelector('form[data-ledger]');
  if (!form) return;
  var mode = form.getAttribute('data-ledger');
  var forms = JSON.parse(form.getAttribute('data-forms'));
  var button = form.querySelector('[data-give]');
  var other = form.querySelector('[data-other]');
  var q = function (sel) { return [].slice.call(form.querySelectorAll(sel)); };

  function freq() {
    var c = form.querySelector('input[name="frequency"]:checked');
    return c ? c.value : 'monthly';
  }
  function amount() {
    var o = parseInt(other.value, 10);
    if (o > 0) return o;
    var c = form.querySelector('input[name="' + (freq() === 'monthly' ? 'rgamt' : 'onetimeamt') + '"]:checked');
    return c ? parseInt(c.value, 10) : 0;
  }
  function label() {
    var a = amount();
    button.textContent = a > 0 ? 'Give $' + a.toLocaleString('en-US') + (freq() === 'monthly' ? ' monthly' : ' once') : 'Choose an amount';
    button.disabled = !(a > 0);
    if (ready && a > 0 && button.textContent !== said) { said = button.textContent; bump(button); say(form, said); }
  }
  var ready = false, said = '';
  function showFreq() {
    var f = freq();
    q('li[data-for]').forEach(function (li) { li.hidden = li.getAttribute('data-for') !== f; });
    q('[data-freq-text]').forEach(function (el) { el.hidden = el.getAttribute('data-freq-text') !== f; });
    var name = f === 'monthly' ? 'rgamt' : 'onetimeamt';
    var off = f === 'monthly' ? 'onetimeamt' : 'rgamt';
    q('input[name="' + off + '"]').forEach(function (r) { r.checked = false; });
    if (!form.querySelector('input[name="' + name + '"]:checked') && !(parseInt(other.value, 10) > 0)) {
      var rec = form.querySelector('li[data-for="' + f + '"] .rec');
      var pick = rec ? rec.closest('label').querySelector('input') : form.querySelector('input[name="' + name + '"]');
      if (pick) pick.checked = true;
    }
    label();
  }

  q('input[name="frequency"]').forEach(function (r) { r.addEventListener('change', showFreq); });
  q('input[name="rgamt"], input[name="onetimeamt"]').forEach(function (r) {
    r.addEventListener('change', function () { other.value = ''; label(); });
  });
  other.addEventListener('input', function () {
    if (parseInt(other.value, 10) > 0) q('input[name="rgamt"], input[name="onetimeamt"]').forEach(function (r) { r.checked = false; });
    label();
  });

  // /donate/?frequency=once&amount=100 (from the home page ledger)
  var params = new URLSearchParams(location.search);
  if (params.get('frequency') === 'once') form.querySelector('input[name="frequency"][value="once"]').checked = true;
  var asked = parseInt(params.get('amount') || params.get('rgamt') || params.get('onetimeamt') || '', 10);
  showFreq();
  if (asked > 0) {
    var match = form.querySelector('li[data-for="' + freq() + '"] input[value="' + asked + '"]');
    if (match) { match.checked = true; } else { other.value = asked; q('input[name="rgamt"], input[name="onetimeamt"]').forEach(function (r) { r.checked = false; }); }
    label();
  }

  ready = true;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = freq();
    var a = amount();
    if (!(a > 0)) { other.focus(); return; }
    if (mode !== 'form' || !window.efaaBlackbaud) {
      location.href = '/donate/?frequency=' + f + '&amount=' + a + '&open=1#give';
      return;
    }
    var slot = form.querySelector('[data-bb-slot]');
    var box = slot.querySelector('.bb-form');
    box.dataset.bbId = forms[f].id;
    box.dataset.bbSvc = forms[f].svc;
    box.dataset.bbAmount = a;
    box.dataset.bbFrequency = f;
    slot.hidden = false;
    window.efaaBlackbaud.mount(box);
    box.setAttribute('tabindex', '-1');
    box.focus({ preventScroll: true });
    box.scrollIntoView({ block: 'start' });
  });

  // Arriving from the home page with a gift already chosen (open=1): open the form now.
  if (mode === 'form' && params.get('open') === '1' && amount() > 0 && window.efaaBlackbaud) {
    form.dispatchEvent(new Event('submit', { cancelable: true }));
  }
})();
