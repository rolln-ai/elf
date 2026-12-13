const menu = document.querySelector("#menu");
const toggle = document.querySelector(".toggle");
const narrow = matchMedia("(max-width: 64rem)");

function setOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  menu.hidden = !open;
}
setOpen(false);
toggle.hidden = false;
toggle.addEventListener("click", () => setOpen(menu.hidden));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    setOpen(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target) && !menu.contains(event.target)) setOpen(false);
});
narrow.addEventListener("change", () => setOpen(false));
