// Small progressive enhancements. Quick exit lives in quick-exit.inline.js
// (inline in <head>, hashed in the CSP) so it works before this file loads.

// Menu drawer: close button, and a single Escape closes it (two Escapes still
// trigger Quick exit, which listens first, in the capture phase).
const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
if (menu) {
  menu.querySelector('[data-menu-close]')?.addEventListener('click', () => {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) menu.open = false;
  });
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) menu.open = false;
  });
}

// Help pages: a choice and "All options" replace the current history entry, so
// the tab holds one entry for the help side and Back does not walk back
// through help pages (it leaves the site, or returns to where the reader was
// before). Modified clicks and JavaScript-off browsers follow the plain link.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-replace]');
  if (!a || a.origin !== location.origin) return;
  e.preventDefault();
  location.replace(a.href);
});

// Donate panel: amount ladder, monthly toggle, tax-credit line, button label.
// The amount is not passed to DonorPerfect (no documented URL parameter), so
// the button says "Continue to give $X" and the form there confirms it.
const panel = document.querySelector<HTMLElement>('[data-donate]');
if (panel) {
  const btns = [...panel.querySelectorAll<HTMLButtonElement>('[data-amount]')];
  const other = panel.querySelector<HTMLInputElement>('#other-amount');
  const go = panel.querySelector<HTMLAnchorElement>('[data-go]');
  const goLabel = panel.querySelector<HTMLElement>('[data-go-label]');
  const tax = panel.querySelector<HTMLElement>('[data-tax]');
  const freqNote = panel.querySelector<HTMLElement>('[data-freq-note]');
  const pct = Number(panel.dataset.pct || 25);
  const min = Number(panel.dataset.min || 100);
  const urls = { once: panel.dataset.once!, monthly: panel.dataset.monthly! };
  let ladderAmount = Number(panel.dataset.default || 100);
  let otherAmount = 0;
  const amount = () => (otherAmount > 0 ? otherAmount : ladderAmount);
  const fmt = (n: number) => '$' + (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const freq = () => (panel.querySelector<HTMLInputElement>('input[name="frequency"]:checked')?.value === 'monthly' ? 'monthly' : 'once');

  const render = () => {
    const a = amount();
    const monthly = freq() === 'monthly';
    btns.forEach((b) => b.setAttribute('aria-pressed', String(otherAmount === 0 && Number(b.dataset.amount) === ladderAmount)));
    if (go && goLabel) {
      goLabel.textContent = `Continue to give ${fmt(a)}${monthly ? ' a month' : ''}`;
      go.href = monthly ? urls.monthly : urls.once;
    }
    if (freqNote) freqNote.hidden = !monthly;
    const every = panel.querySelector<HTMLElement>('[data-every]');
    if (every) every.textContent = `${fmt(a)} every month until you cancel.`;
    if (tax) {
      // Only SafeHouse's own worked case: a one-time ladder gift of $100 or more.
      tax.textContent =
        !monthly && otherAmount === 0 && a >= min
          ? `${fmt(Math.round(a * pct) / 100)} back on ${fmt(a)}, if your gift qualifies.`
          : `Most monetary donations of ${fmt(min)} or more qualify.`;
    }
  };
  btns.forEach((b) =>
    b.addEventListener('click', () => {
      ladderAmount = Number(b.dataset.amount);
      otherAmount = 0;
      if (other) other.value = '';
      render();
    }),
  );
  other?.addEventListener('input', () => {
    const v = Number(other.value.replace(/[^0-9.]/g, ''));
    otherAmount = Number.isFinite(v) && v > 0 ? Math.round(v * 100) / 100 : 0;
    render();
  });
  panel.querySelectorAll('input[name="frequency"]').forEach((r) => r.addEventListener('change', render));
  render();
}
