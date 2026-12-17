(() => {
  const list = document.getElementById("events-list");
  const emptyNote = document.getElementById("events-empty");
  if (!list) return;

  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  let visibleCount = 0;
  for (const item of list.querySelectorAll("[data-expires]")) {
    const expires = item.getAttribute("data-expires");
    if (expires && expires < todayIso) {
      item.hidden = true;
    } else {
      visibleCount += 1;
    }
  }

  if (visibleCount === 0) {
    list.hidden = true;
    if (emptyNote) emptyNote.hidden = false;
  }
})();
