// Menu on phones and tablets.
const masthead = document.getElementById('masthead');
const menu = masthead.querySelector('.menu-btn');
const nav = document.getElementById('site-nav');
const setOpen = (open) => {
  menu.setAttribute('aria-expanded', String(open));
  masthead.toggleAttribute('data-open', open);
};
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  setOpen(open);
  if (open) nav.querySelector('a').focus();
});
nav.addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && masthead.hasAttribute('data-open')) { setOpen(false); menu.focus(); }
});
masthead.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !masthead.contains(event.relatedTarget)) setOpen(false);
});

// A button that leads to the message form fills in what the message is about.
const form = document.getElementById('message');
if (form) {
  const choose = (id) => {
    const option = [...form.elements.topic.options].find((o) => o.value === id);
    if (option) form.elements.topic.value = option.value;
  };
  choose(new URLSearchParams(location.search).get('topic'));
  for (const link of document.querySelectorAll('[data-topic]')) {
    link.addEventListener('click', () => {
      choose(link.dataset.topic);
      setTimeout(() => form.elements.name.focus({ preventScroll: true }));
    });
  }

  // On the preview, the form checks its fields but never sends anything.
  if (form.hasAttribute('data-preview')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const note = form.querySelector('.note');
      note.classList.add('sent');
      note.innerHTML = 'Preview site: nothing was sent. To reach Posada, call <a class="tel" href="tel:7195458776">719-545-8776</a>.';
    });
  }
}
