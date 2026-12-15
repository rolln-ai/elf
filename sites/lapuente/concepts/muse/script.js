// Hide dated events once they have passed, so staff never have to
// take them down by hand.
(function () {
  var today = new Date();
  document.querySelectorAll("[data-hide-after]").forEach(function (el) {
    var cutoff = new Date(el.getAttribute("data-hide-after") + "T00:00:00");
    if (!isNaN(cutoff) && today >= cutoff) {
      el.hidden = true;
    }
  });
})();
