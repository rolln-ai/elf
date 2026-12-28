// Hide a dated event once it has passed. Without JavaScript it simply stays visible.
for (const el of document.querySelectorAll('[data-until]')) {
  if (Date.now() >= Date.parse(el.dataset.until)) el.hidden = true;
}
