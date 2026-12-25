// Counts the dots in each leader so the scroll-driven animation can bring them out one whole dot at a time.
// CSS draws the dots with `background-repeat: round`, which fits round(width / pitch) dots; this mirrors that sum
// and hands the count to `steps(var(--dots))`. Without this script the leaders still draw, in 16 steps.
(() => {
  const PITCH_EM = 0.5; // matches `background-size: 0.5em 100%` on .leader
  // F6: a leader already on screen when the page opens is drawn in full, so no row sits half-drawn
  // until the visitor scrolls. Only rows below the first screen dot out as they arrive.
  document.querySelectorAll('.leader--draw').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.remove('leader--draw');
  });
  const leaders = document.querySelectorAll('.leader--draw');
  if (!leaders.length || !('ResizeObserver' in window)) return;

  const count = (el) => {
    const pitch = parseFloat(getComputedStyle(el).fontSize) * PITCH_EM;
    const width = el.getBoundingClientRect().width;
    if (!pitch || !width) return;
    el.style.setProperty('--dots', String(Math.max(1, Math.round(width / pitch))));
  };

  const observer = new ResizeObserver((entries) => entries.forEach((entry) => count(entry.target)));
  leaders.forEach((el) => { count(el); observer.observe(el); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => leaders.forEach(count));
})();
