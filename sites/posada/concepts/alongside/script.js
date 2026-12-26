// Menu on phones and tablets.
const masthead = document.getElementById('masthead');
const menu = masthead.querySelector('.menu-btn');
const setOpen = (open) => {
  menu.setAttribute('aria-expanded', String(open));
  masthead.toggleAttribute('data-open', open);
};
menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
masthead.querySelector('.sitenav').addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && masthead.hasAttribute('data-open')) { setOpen(false); menu.focus(); }
});

// A button that leads to the message form fills in what the message is about.
const form = document.getElementById('message');
for (const link of document.querySelectorAll('[data-topic]')) {
  link.addEventListener('click', () => {
    form.elements.topic.value = link.dataset.topic;
    setTimeout(() => form.elements.name.focus({ preventScroll: true }));
  });
}

// Preview only: the form checks its fields but never sends anything.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const note = form.querySelector('.note');
  note.classList.add('sent');
  note.innerHTML = 'Preview site: nothing was sent. To reach Posada, call <a class="tel" href="tel:7195458776">719-545-8776</a>.';
});
