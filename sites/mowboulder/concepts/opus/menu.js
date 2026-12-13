// This week's dishes, from the December 2026 home-delivered menu (mowboulder.org, Menus).
// Shows the current weekday's week (or next week on a weekend) and marks today.
// Outside December 2026 the static week in the HTML stays as it is.
(function () {
  var menu = {
    1: "Italian Sausage w/ Peppers & Onions", 2: "Piri Piri Chicken", 3: "Blackened Tilapia", 4: "Spaghetti with Meat Sauce",
    7: "Madras Lentils with Rice", 8: "Chicken Piccata", 9: "Salmon with Dill", 10: "Beef & Macaroni", 11: "3 Bean Chili with Cornbread",
    14: "Marry Me Chicken", 15: "Lite Topped Cod", 16: "Hamburger Gravy with Biscuit", 17: "Vegetarian Taco Casserole", 18: "Pork Ragu",
    21: "Lemon Pepper Tilapia", 22: "Beef Stroganoff", 23: "Eggplant Parmesan", 24: "Italian Sausage Lasagna", 25: "No Home Delivery, Christmas",
    28: "Beef Pepper Steak", 29: "Vegetable Barley Stew", 30: "Ham Dinner", 31: "Roast Chicken w/ Cornbread Dressing"
  };
  var days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  var list = document.querySelector("[data-menu]");
  var label = document.querySelector("[data-menu-week]");
  if (!list || !label) return;

  var now = new Date();
  var param = new URLSearchParams(location.search).get("date"); // e.g. ?date=2026-12-16 for review
  if (param && /^\d{4}-\d{2}-\d{2}$/.test(param)) {
    var p = param.split("-");
    now = new Date(+p[0], +p[1] - 1, +p[2]);
  }
  var dow = now.getDay(); // 0 Sun .. 6 Sat
  var monday = new Date(now);
  monday.setDate(now.getDate() - ((dow + 6) % 7) + (dow === 0 || dow === 6 ? 7 : 0));

  var items = [];
  for (var i = 0; i < 5; i++) {
    var d = new Date(monday);
    d.setDate(monday.getDate() + i);
    if (d.getFullYear() !== 2026 || d.getMonth() !== 11 || !menu[d.getDate()]) continue;
    items.push({ day: days[i], date: d.getDate(), dish: menu[d.getDate()], today: d.toDateString() === now.toDateString() });
  }
  if (items.length < 3) return; // keep the static week

  list.textContent = "";
  items.forEach(function (it) {
    var li = document.createElement("li");
    if (it.today) { li.className = "is-today"; li.setAttribute("aria-current", "date"); }
    var day = document.createElement("span");
    day.className = "day";
    day.append(it.day + " ");
    var b = document.createElement("b");
    b.textContent = it.date;
    day.append(b);
    if (it.today) {
      var tag = document.createElement("span");
      tag.className = "today-tag";
      tag.textContent = "Today";
      day.append(tag);
    }
    var dish = document.createElement("span");
    dish.className = "dish";
    dish.textContent = it.dish;
    li.append(day, " ", dish);
    list.append(li);
  });
  label.textContent = "Week of December " + items[0].date;
})();
