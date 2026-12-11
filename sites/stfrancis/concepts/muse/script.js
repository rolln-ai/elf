// Fill in today's Day Center closing time from the published weekly hours.
// Hours: Mon, Tue, Thu, Fri 7am-3pm; Wed 7am-1pm; Sat, Sun 7am-2pm.
(function () {
  var el = document.getElementById('today-hours');
  if (!el) return;
  var closeByDay = ['2pm', '3pm', '3pm', '1pm', '3pm', '3pm', '2pm']; // Sun..Sat
  var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var now = new Date();
  el.textContent = 'Today is ' + names[now.getDay()] + ', and the Day Center is open 7am to ' + closeByDay[now.getDay()] + '.';
})();
