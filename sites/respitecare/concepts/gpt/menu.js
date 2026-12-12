const menu = document.querySelector("header details");
const toggle = menu.querySelector("summary");

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    toggle.focus();
  }
});

for (const type of ["click", "focusin"]) {
  document.addEventListener(type, event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
}
