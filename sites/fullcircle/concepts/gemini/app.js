/* Full Circle of Lake County: "The Circle on Seventh"
   Vanilla JS interactions (no dependencies, respects prefers-reduced-motion) */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Mobile menu drawer */
  const menuBtn = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open navigation menu");
    };

    const openDrawer = () => {
      drawer.hidden = false;
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.setAttribute("aria-label", "Close navigation menu");
    };

    menuBtn.addEventListener("click", () => {
      if (drawer.hidden) {
        openDrawer();
      } else {
        closeDrawer();
      }
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        closeDrawer();
        menuBtn.focus();
      }
    });
  }

  /* 2. Interactive "Around the Circle" painted medallion dial */
  const dialBoard = document.querySelector(".dial-board");
  const pointer = document.getElementById("dial-pointer");
  const centerLogo = document.querySelector(".dial-center-logo");
  const tabs = Array.from(document.querySelectorAll('.medallion-btn[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('.stage-panel[role="tabpanel"]'));

  if (dialBoard && tabs.length && panels.length) {
    const activateTab = (tab, moveFocus = false) => {
      const stage = tab.dataset.stage;
      const angle = Number(tab.dataset.angle || 0);

      dialBoard.dataset.active = stage;

      tabs.forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
        btn.tabIndex = isCurrent ? 0 : -1;
      });

      panels.forEach((panel) => {
        panel.hidden = panel.id !== `panel-${stage}`;
      });

      if (pointer) {
        pointer.style.transform = `rotate(${angle}deg)`;
      }

      if (centerLogo && !prefersReducedMotion) {
        centerLogo.style.transform = `rotate(${angle / 2}deg)`;
      }

      if (moveFocus) {
        tab.focus();
      }
    };

    tabs.forEach((tab, index) => {
      tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;

      tab.addEventListener("click", () => activateTab(tab, false));

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  /* 3. Gentle scroll reveal (skipped when reduced motion is preferred) */
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-enabled");
    const reveals = Array.from(document.querySelectorAll(".reveal"));

    const revealVisibleNow = () => {
      const vh = window.innerHeight || 900;
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 80) {
          el.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
    revealVisibleNow();
    window.addEventListener("scroll", revealVisibleNow, { passive: true });
  }

  /* 4. Subtle scroll-tied turn of the circular brand emblem */
  const brandMark = document.querySelector(".brand-mark");
  if (brandMark && !prefersReducedMotion) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const turn = (window.scrollY * 0.04) % 360;
            brandMark.style.transform = `rotate(${turn.toFixed(1)}deg)`;
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }
})();
