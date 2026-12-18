// Lamps On: two small jobs, no dependencies.
(() => {
  // 1. Every round lowercase "o" in a [data-lamps] heading gets a globe lamp behind it.
  //    The heading keeps its plain text as its accessible name, and each word is kept
  //    whole so a line never breaks inside a word.
  document.querySelectorAll('[data-lamps]').forEach((el) => {
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    const holder = document.createElement('span');
    holder.setAttribute('aria-hidden', 'true');
    let count = 0;
    text.split(' ').forEach((word, index) => {
      if (index) holder.append(' ');
      if (!word.includes('o')) { holder.append(word); return; }
      const whole = document.createElement('span');
      whole.className = 'word';
      word.split(/(o)/).forEach((part) => {
        if (part === 'o') {
          const lamp = document.createElement('span');
          lamp.className = 'lamp';
          lamp.style.setProperty('--i', count++);
          lamp.append(document.createElement('i'), 'o');
          whole.append(lamp);
        } else if (part) {
          whole.append(part);
        }
      });
      holder.append(whole);
    });
    el.setAttribute('aria-label', text);
    el.replaceChildren(holder);
  });

  // 2. Dated notes hide themselves once their day has passed (data-until="YYYY-MM-DD", local time).
  const now = new Date();
  document.querySelectorAll('[data-until]').forEach((el) => {
    const [y, m, d] = el.dataset.until.split('-').map(Number);
    if (now > new Date(y, m - 1, d, 23, 59, 59)) el.hidden = true;
  });
})();
