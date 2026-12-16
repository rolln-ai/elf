// Hide the December 20, 2026 education program once that day has passed.
(function () {
  var events = document.getElementById("events");
  if (!events) return;
  var after = new Date(2026, 11, 21, 0, 0, 0);
  if (new Date() >= after) {
    events.hidden = true;
  }
})();
