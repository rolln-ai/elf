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

// Donate panel: amount ladder, monthly toggle, tax-credit line, button label.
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
  let amount = Number(panel.dataset.default || 100);
  const fmt = (n: number) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  const freq = () => (panel.querySelector<HTMLInputElement>('input[name="frequency"]:checked')?.value === 'monthly' ? 'monthly' : 'once');

  const render = () => {
    btns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.amount) === amount && !(other && other.value))));
    const monthly = freq() === 'monthly';
    if (go && goLabel) {
      goLabel.textContent = amount > 0 ? `Donate ${fmt(amount)}${monthly ? ' monthly' : ''}` : 'Donate';
      go.href = monthly ? urls.monthly : urls.once;
    }
    if (freqNote) freqNote.hidden = !monthly;
    const every = panel.querySelector<HTMLElement>('[data-every]');
    if (every) every.textContent = amount > 0 ? `${fmt(amount)} every month until you cancel.` : 'Every month until you cancel.';
    if (tax) {
      tax.textContent = amount >= min ? `${fmt(Math.round(amount * pct) / 100)} back on ${fmt(amount)}${monthly ? ' each month' : ''}, if your gift qualifies.` : `Gifts of ${fmt(min)} or more usually qualify.`;
    }
  };
  btns.forEach((b) =>
    b.addEventListener('click', () => {
      amount = Number(b.dataset.amount);
      if (other) other.value = '';
      render();
    }),
  );
  other?.addEventListener('input', () => {
    const v = Number(other.value.replace(/[^0-9.]/g, ''));
    amount = Number.isFinite(v) && v > 0 ? v : 0;
    render();
  });
  panel.querySelectorAll('input[name="frequency"]').forEach((r) => r.addEventListener('change', render));
  render();
}
