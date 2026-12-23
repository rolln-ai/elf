/* Progressive focus handling for in-page section jumps.
   All visual motion lives in CSS scroll-driven animations. */
document.addEventListener("DOMContentLoaded", () => {
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  for (const link of internalLinks) {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    });
  }
});
