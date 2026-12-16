/* Minimal progressive behavior: mobile menu drawer and past-event hiding. */
(function () {
  const toggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-nav");

  if (toggle && drawer) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.textContent = open ? "Close" : "Menu";
      drawer.hidden = !open;
    };

    toggle.addEventListener("click", () => {
      setOpen(drawer.hidden);
    });

    drawer.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* Hide dated event notices after their local end date (YYYY-MM-DD). */
  const now = new Date();
  const todayKey =
    now.getFullYear() +
    "-" +
    String(now.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(now.getDate()).padStart(2, "0");

  document.querySelectorAll("[data-expires]").forEach((el) => {
    const expires = el.getAttribute("data-expires");
    if (expires && todayKey > expires) {
      el.hidden = true;
    }
  });
})();
