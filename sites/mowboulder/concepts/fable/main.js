/* Meals on Wheels Boulder concept: two small jobs, no libraries.
   1. The phone and tablet menu button.
   2. Show the current week of the kitchen's own December 2026 menu and mark today.
      Without this script the page shows the week of December 14, as written in the HTML. */
(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* Dishes exactly as printed on "December 2026 Home Delivered Meals",
     from December 14 on, keyed by day of the month. */
  var MENU = {
    14: 'Marry Me Chicken',
    15: 'Lite Topped Cod',
    16: 'Hamburger Gravy with Biscuit',
    17: 'Vegetarian Taco Casserole',
    18: 'Pork Ragu',
    21: 'Lemon Pepper Tilapia',
    22: 'Beef Stroganoff',
    23: 'Eggplant Parmesan',
    24: 'Italian Sausage Lasagna',
    25: 'No Home Delivery, Christmas',
    28: 'Beef Pepper Steak',
    29: 'Vegetable Barley Stew',
    30: 'Ham Dinner',
    31: 'Roast Chicken w/ Cornbread Dressing'
  };

  var week = document.querySelector('[data-week]');
  var heading = document.querySelector('[data-week-heading]');
  if (!week || !heading || !window.Intl) return;

  var parts;
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Denver', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short'
    }).formatToParts(new Date());
  } catch (err) { return; }

  var now = {};
  parts.forEach(function (p) { now[p.type] = p.value; });
  var weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(now.weekday) + 1;
  var day = Number(now.day);
  if (Number(now.year) !== 2026 || Number(now.month) !== 12 || !weekday) return;

  var weekend = weekday > 5;
  var monday = day - (weekday - 1) + (weekend ? 7 : 0);
  if (!MENU[monday]) return;

  heading.textContent = weekend ? 'Next week’s menu' : 'This week’s menu';
  Array.prototype.forEach.call(week.children, function (li, i) {
    var date = monday + i;
    var dish = MENU[date];
    li.querySelector('[data-date]').textContent = date <= 31 ? 'Dec ' + date : '';
    li.querySelector('[data-dish]').textContent = dish || 'See this month’s menu';
    if (!weekend && i === weekday - 1) {
      li.classList.add('is-today');
      li.querySelector('.today-flag').hidden = false;
    }
  });
})();
