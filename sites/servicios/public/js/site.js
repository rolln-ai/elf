// Menu, header height, quick exit, and the print motion switch. Everything works without it.
document.documentElement.classList.add('print-ready');

const menu = document.querySelector('header details');
if (menu) {
  document.addEventListener('click', (e) => { if (!e.target.closest('header details')) menu.open = false; });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('focusin', (e) => { if (!menu.contains(e.target)) menu.open = false; });
}

// Keep anchor targets and keyboard focus below the sticky header, even with enlarged text.
const header = document.querySelector('header');
if (header && 'ResizeObserver' in window) {
  // With big text or a short screen, a header over 16% of the window scrolls away instead.
  const fit = () => {
    document.documentElement.style.setProperty('--measured-head', header.offsetHeight + 'px');
    document.documentElement.classList.toggle('tall-head', header.offsetHeight > innerHeight * 0.16);
  };
  new ResizeObserver(fit).observe(header);
  addEventListener('resize', fit);
}

// Quick exit: leave right away and replace this page in history, so Back skips it.
// Earlier pages stay in history, and no-referrer keeps Google from seeing where the visitor was.
for (const a of document.querySelectorAll('a[data-exit]')) {
  a.addEventListener('click', (e) => { e.preventDefault(); window.location.replace(a.href); });
}
