// The painted surround moves once. The portrait and all links are already in place.
const mural = document.querySelector('.mural');
if (mural && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  mural.dataset.painted = '';
}
