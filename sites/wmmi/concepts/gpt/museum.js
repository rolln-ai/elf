const menu = document.querySelector('#navigation');

function openWith(link, dialog) {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (menu.open) menu.close();
    dialog.showModal();
    dialog.scrollTop = 0;
  });
}

openWith(document.querySelector('.menu'), menu);
openWith(document.querySelector('.enlarge'), document.querySelector('#photo'));
for (const link of document.querySelectorAll('[data-visit]')) {
  openWith(link, document.querySelector('#visit'));
}
menu.querySelector('nav').addEventListener('click', event => {
  if (event.target.closest('a') && menu.open) menu.close();
});
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < left || event.clientX > right ||
        event.clientY < top || event.clientY > bottom)) dialog.close();
  });
}

// Keep a view on display beside the index. The photo stays in its own
// disclosure in source order for small screens and keyboard navigation.
const wide = matchMedia('(min-width: 1000px)');
for (const item of document.querySelectorAll('.collection details')) {
  const title = item.querySelector('summary');
  const viewer = item.querySelector('.viewer');
  const lens = document.createElement('div');
  const toggle = document.createElement('button');
  const range = document.createElement('input');
  lens.className = 'optic';
  lens.setAttribute('aria-hidden', 'true');
  lens.append(viewer.querySelector('img').cloneNode());
  range.type = 'range';
  range.min = 20;
  range.max = 80;
  range.value = 40;
  range.setAttribute('aria-label', 'Move lens across ' + title.textContent);
  toggle.className = 'round loupe';
  toggle.setAttribute('aria-label', 'Magnify ' + title.textContent);
  toggle.setAttribute('aria-pressed', 'true');
  toggle.innerHTML = '<svg aria-hidden="true"><use href="#magnifier"/></svg>';
  viewer.append(lens, range, toggle);
  toggle.onclick = () => {
    const wasOn = toggle.getAttribute('aria-pressed') === 'true';
    toggle.setAttribute('aria-pressed', String(!wasOn));
  };
  range.oninput = () => {
    lens.classList.add('manual');
    lens.style.setProperty('--sight', range.value + '%');
  };
  range.onfocus = () => {
    if (range.matches(':focus-visible')) {
      range.value = parseFloat(getComputedStyle(lens).getPropertyValue('--sight'));
      range.oninput();
    }
  };
  const updateState = () => title.setAttribute('aria-disabled', String(item.open && wide.matches));
  updateState();
  wide.addEventListener('change', updateState);
  title.onclick = event => {
    if (item.open && wide.matches) event.preventDefault();
  };
  item.addEventListener('toggle', () => {
    updateState();
    if (item.open && item.matches(':focus-within') && title.getBoundingClientRect().top < 0) {
      title.scrollIntoView({ block: 'start' });
    }
  });
}
wide.onchange = () => {
  if (wide.matches && !document.querySelector('.collection [open]')) {
    document.querySelector('.collection details').open = true;
  }
};
document.documentElement.classList.add('enhanced');
