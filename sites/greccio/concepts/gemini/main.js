/* Accessible mobile navigation drawer toggle */
const toggle = document.querySelector(".mobile-menu-toggle");
const drawer = document.getElementById("mobile-drawer");

if (toggle && drawer) {
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    drawer.hidden = isOpen;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      toggle.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
      toggle.focus();
    }
  });
}
