/* St. Francis Center: Today's Day Center hours in Denver time.
 * Uses only the verified schedule from sfcdenver.org/need-help/.
 */
(() => {
  const target = document.querySelector("[data-today-hours]");
  if (!target) return;

  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Denver",
      weekday: "short",
      day: "numeric",
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === "weekday")?.value || "";
    const dayNum = Number(parts.find((p) => p.type === "day")?.value || 0);

    let hoursText = "Open daily at 7am";
    if (weekday === "Wed") {
      const isThirdWednesday = dayNum >= 15 && dayNum <= 21;
      hoursText = isThirdWednesday
        ? "Day Center today (3rd Wednesday): 7am to 12pm"
        : "Day Center today: 7am to 1pm";
    } else if (weekday === "Sat" || weekday === "Sun") {
      hoursText = "Day Center today: 7am to 2pm";
    } else if (weekday) {
      hoursText = "Day Center today: 7am to 3pm";
    }

    target.textContent = `${hoursText} · Drop-in, no ID required`;
  } catch {
    /* Static fallback text in HTML remains untouched */
  }
})();
