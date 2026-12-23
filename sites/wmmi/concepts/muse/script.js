// The page works without this. It only adds a rule under the sticky
// header once the visitor has scrolled away from the top.
const head = document.querySelector('.site-head');
const onScroll = () => {
  head.style.boxShadow = window.scrollY > 8 ? '0 2px 0 var(--cream)' : 'none';
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
