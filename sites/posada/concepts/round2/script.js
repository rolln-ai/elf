// Preview only: the forms check their fields but never send anything.
for (const form of document.querySelectorAll('form[data-demo]')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const note = form.querySelector('.note');
    note.classList.add('sent');
    note.innerHTML = 'Preview site: nothing was sent. To reach Posada, call <a href="tel:7195458776">719-545-8776</a>.';
  });
}

// Choosing a need on the left starts the message beside it.
const help = document.getElementById('help-form');
for (const link of document.querySelectorAll('[data-need]')) {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    help.elements.message.value = `${link.dataset.need}. `;
    const box = help.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) help.scrollIntoView();
    help.elements.name.focus({ preventScroll: true });
  });
}

// Keep each action panel in view. A panel taller than the window scrolls to its end first, then pins.
const panels = document.querySelectorAll('.stick');
const pin = () => panels.forEach((p) => p.style.setProperty('--pin', `${Math.min(0, innerHeight - p.offsetHeight)}px`));
new ResizeObserver(pin).observe(document.body);
addEventListener('resize', pin);
pin();
