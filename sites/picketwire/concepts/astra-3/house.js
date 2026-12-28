const select = selector => document.querySelector(selector);
const rooms = {
  lobby: ["shows", "A woman in a teal gown throws her arms wide among guests at a ball."],
  stage: ["join", "Four people rehearse with scripts facing the red seats."],
  seats: ["give", "Red seats, timber trusses, and the stage seen from the balcony."],
  front: ["visit", "The steps, arched entrance, and brick front on San Juan Avenue."],
  pit: ["join", "Two people smiling at the keyboard under the net in the orchestra pit.",
    "Picketwire needs orchestra musicians and rehearsal pianists."],
  booth: ["join", "Three dancers in blue and pink stage light.",
    "Picketwire needs lighting and sound technicians."],
  costumes: ["join", "A group in pirate and passenger costumes on white steps.",
    "The half-block long costume house needs costume coordinators, tailors, and sewers."],
  barn: ["join", "Painted flats and a ladder on the stage.",
    "The Big Red Barn holds flats, furniture, and props. Picketwire needs set designers, carpenters, and painters."],
};
const home = select("#home");
const inside = select(".inside");
const scene = select(".scene");
const back = select(".back");
// Keep the four ordinary section headings in the unenhanced document.
for (const heading of document.querySelectorAll("section h2")) {
  const title = document.createElement("h1");
  title.tabIndex = -1;
  title.textContent = heading.textContent;
  heading.replaceWith(title);
}
for (const sub of document.querySelectorAll(".subhead")) {
  const heading = document.createElement("h2");
  heading.className = "subhead";
  heading.textContent = sub.textContent;
  sub.replaceWith(heading);
}
const homeTitle = document.title;
let returnTo;
function show(initial = false) {
  const hash = location.hash.slice(1);
  const requested = history.state?.room;
  const room = rooms[requested]?.[0] === hash ? requested :
    Object.keys(rooms).find(name => rooms[name][0] === hash);
  home.hidden = !!room;
  inside.hidden = !room;
  document.querySelectorAll("header nav a").forEach(a => {
    if (a.hash === (room ? location.hash : "#home")) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  document.querySelectorAll("section").forEach(section => section.hidden = section.id !== hash);
  if (room) {
    const [,alt,context] = rooms[room];
    const link = select("." + room);
    scene.hidden = false;
    const art = scene.querySelector("svg");
    art.setAttribute("viewBox", room === "booth" ? "0 0 300 285" :
      link.querySelector("svg").getAttribute("viewBox"));
    art.setAttribute("aria-label",link.querySelector("span").textContent);
    art.firstElementChild.setAttribute("href","#" + room + "Art");
    scene.querySelector("img").src = "assets/" + room + ".webp";
    scene.querySelector("img").alt = alt;
    select(".context").hidden = !context;
    select(".context").textContent = context || "";
    select(".hops").hidden = false;
    document.querySelectorAll(".hops a").forEach(a => {
      if (a.dataset.room === room) a.setAttribute("aria-current","true");
      else a.removeAttribute("aria-current");
    });
    document.body.dataset.lit = room;
    const heading = select("section:not([hidden]) h1");
    document.title = heading.textContent + " | Picketwire Players";
    heading.focus({preventScroll:true});
  } else {
    document.title = homeTitle;
    delete document.body.dataset.lit;
    if (!initial && returnTo) {
      returnTo.focus({preventScroll:true});
      if (!returnTo.closest("header")) {
        returnTo.scrollIntoView({block:"center"});
        return;
      }
    }
  }
  window.scrollTo(0,0);
}
document.addEventListener("click", event => {
  const a = event.target.closest('a[href^="#"]');
  if (!a || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
  event.preventDefault();
  if (!home.hidden && a.hash !== "#home") returnTo = a;
  if (a.hash === "#home" && a !== back) returnTo = select("nav a");
  const source = a.matches(".room") && a.getBoundingClientRect();
  if (a.hash !== location.hash || a.dataset.room && a.dataset.room !== document.body.dataset.lit) history.pushState({room:a.dataset.room}, "", a.hash);
  show();
  if (source && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const art = scene.querySelector("svg");
    const dest = art.getBoundingClientRect();
    const dx = Math.max(-130,Math.min(130,source.x + source.width/2 - dest.x - dest.width/2));
    const dy = Math.max(-96,Math.min(96,source.y + source.height/2 - dest.y - dest.height/2));
    const scale = Math.min(.94,source.width/dest.width);
    art.animate([
      {transform:"translate("+dx+"px,"+dy+"px) scale("+scale+")",filter:"brightness(.94)"},
      {transform:"none",filter:"brightness(1.12)"}
    ],{duration:380,easing:"cubic-bezier(.2,.75,.2,1)"});
  }
});
history.scrollRestoration = "manual";
addEventListener("popstate", () => show());

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !inside.hidden) back.click();
});
function updateDraft() {
  const chosen = [...document.querySelectorAll(".jobs :checked")].map(item => item.value);
  const list = new Intl.ListFormat("en-US").format(chosen);
  select("#picks").textContent = list ? "Your draft asks about " + list + "." : "";
  const message = "Hello Picketwire Players,\n\nI'd like to volunteer." +
    (list ? " Could you tell me more about openings for " + list + "?" : " How can I help?") + "\n\nThank you!";
  select("#email").href = "mailto:info@picketwireplayers.org?subject=Volunteering&body=" + encodeURIComponent(message);
}
select(".jobs").addEventListener("change", updateDraft);
select("#give fieldset").addEventListener("change", e => {
  const level = e.target;
  select(".amount").textContent = "For " + level.value + ", enter " +
    level.nextElementSibling.textContent + " on Picketwire’s donation page.";
});
document.body.classList.add("ready");
updateDraft();
show(true);
