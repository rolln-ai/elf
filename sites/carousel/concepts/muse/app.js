"use strict";

/* ---------- Signature motion: paint sweeps through letters ---------- */
const FINALS = ["#B84A12", "#155E9E", "#1E7A46", "#D11F2F", "#5B55A0"];
function paintLetters(el, startAt) {
  const text = el.textContent;
  el.textContent = "";
  let i = startAt || 0;
  for (const ch of text) {
    if (ch === " ") { el.appendChild(document.createTextNode(" ")); continue; }
    const s = document.createElement("span");
    s.className = "ltr go";
    s.textContent = ch;
    s.style.setProperty("--i", i);
    s.style.setProperty("--f", FINALS[i % FINALS.length]);
    s.style.setProperty("--a", FINALS[(i + 2) % FINALS.length]);
    s.style.setProperty("--b", FINALS[(i + 3) % FINALS.length]);
    el.appendChild(s);
    i++;
  }
  return i;
}
let h1i = 0;
document.querySelectorAll("[data-paint]").forEach((el) => { h1i = paintLetters(el, h1i); });

function paintName(el, text) {
  el.textContent = text;
  // Restart the sweep each time a new animal is chosen or opened.
  paintLetters(el, 0);
}

/* ---------- Hours, in Denver time, exceptions first ---------- */
const EXCEPTIONS = {
  "2026-12-28": [11, 17], "2026-12-29": [11, 17], "2026-12-30": [11, 17], "2026-12-31": [11, 17],
  "2027-01-01": [10, 17], "2027-01-02": [10, 17], "2027-01-03": [10, 17]
};
const REGULAR = { 0: [10, 17], 1: [11, 17], 2: null, 3: null, 4: [11, 17], 5: [10, 17], 6: [10, 17] };
const DAYNAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function keyOf(y, m, d) { return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0"); }
function hoursFor(y, m, d, weekday) {
  const k = keyOf(y, m, d);
  if (Object.prototype.hasOwnProperty.call(EXCEPTIONS, k)) return EXCEPTIONS[k];
  return REGULAR[weekday];
}
function fmtHour(h) { return h === 12 ? "12pm" : h > 12 ? (h - 12) + "pm" : h + "am"; }
(function setHours() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver", year: "numeric", month: "numeric", day: "numeric",
    weekday: "short", hour: "numeric", minute: "numeric", hour12: false
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const y = +get("year"), m = +get("month"), d = +get("day");
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const mins = (+get("hour") % 24) * 60 + (+get("minute"));
  const today = hoursFor(y, m, d, weekday);
  const line = document.getElementById("todayLine");
  const big = document.getElementById("todayBig");
  let msg;
  if (today) {
    const range = fmtHour(today[0]) + " to " + fmtHour(today[1]);
    if (mins >= today[0] * 60 && mins < today[1] * 60) {
      msg = "Open now. Today, " + DAYNAMES[weekday] + ", " + range + " in Nederland. Last ride at 4:45pm, and rides are $3.";
    } else if (mins < today[0] * 60) {
      msg = "Open today, " + DAYNAMES[weekday] + ", " + range + ". Doors open at " + fmtHour(today[0]) + ", and rides are $3.";
    } else {
      msg = "Closed for today. Today's hours were " + range + ". Rides are $3 when we reopen.";
    }
  } else {
    let nextName = "";
    for (let add = 1; add <= 7; add++) {
      const dt = new Date(Date.UTC(y, m - 1, d + add, 12));
      const h = hoursFor(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), dt.getUTCDay());
      if (h) { nextName = DAYNAMES[dt.getUTCDay()] + ", " + fmtHour(h[0]) + " to " + fmtHour(h[1]); break; }
    }
    msg = "Closed today, " + DAYNAMES[weekday] + ". Next open: " + nextName + ". Rides are $3.";
    line.classList.add("closed");
  }
  line.textContent = msg;
  big.textContent = "Today: " + msg;
  if (keyOf(y, m, d) > "2027-01-03") document.getElementById("winterLine").hidden = true;
  const row = document.querySelector('.week tr[data-day="' + weekday + '"]');
  if (row) {
    row.classList.add("is-today");
    // A holiday exception wins over the regular week, so the table never contradicts the line above it.
    if (EXCEPTIONS[keyOf(y, m, d)]) row.querySelector("td").textContent = fmtHour(today[0]) + " to " + fmtHour(today[1]) + " (winter break)";
  }
})();

/* ---------- Animals: grid and dialog ---------- */
const ANIMALS = [
  { id: "pig", name: "Pig", ground: false, alt: "The carved pig, painted pink with a brown saddle, racing forward", line: "\"this particular pig seems to symbolize joyful flight, racing headlong for the fun of it. You should ride him sometime.\"" },
  { id: "alpaca", name: "Zparkler the Alpaca", ground: false, alt: "The carved alpaca, leaping with feet together and wearing ballet slippers", line: "\"When alarmed, they will jump straight up with their feet together, like this one. The ballet slippers seem natural to the pose.\"" },
  { id: "zebra", name: "Zebra", ground: false, alt: "The carved zebra with painted stripes, leaping", line: "\"Teaches us the beauty in individuality.\"" },
  { id: "rooster", name: "Rooster", ground: false, alt: "The carved rooster, orange, violet, and blue, wearing a pearl necklace", line: "\"I gave our rooster a complete pearl necklace to wear as he likes.\"" },
  { id: "peacock", name: "Peacock", ground: false, alt: "The carved peacock in blue and green, with its tail spread", line: "\"a symbol of such compassion and empathy\"" },
  { id: "giraffe", name: "Giraffe", ground: false, alt: "The carved giraffe, standing tall, with brown, blue, and red patches", line: "\"The heart of the giraffe is large.\"" },
  { id: "elephant", name: "Elephant", ground: false, alt: "The carved elephant with trunk raised", line: "\"The elephant is a symbol of the strength of the mind in Buddhism.\"" },
  { id: "gorilla", name: "Gorilla", ground: false, alt: "The carved gorilla, seated on a bench", line: "\"a symbol for the quiet power that prolongs a person's lifespan and encourages consideration for others\"" },
  { id: "moose", name: "Moose", ground: false, alt: "The carved moose with wide antlers", line: "\"no moose has ever won a beauty contest\"" },
  { id: "lion", name: "Lion", ground: false, alt: "The carved lion with a full mane", line: "\"he has long been seen as a symbol of power and grandeur\"" },
  { id: "dragon-boat", name: "Dragon Boat", ground: false, alt: "The carved dragon whose body forms a small boat with seats", line: "\"This one has formed part of himself into a sort of boat and appears willing to offer a ride to anyone who wants one.\"" },
  { id: "coyote", name: "Coyote", ground: false, alt: "The carved coyote, running with its head up", line: "\"The Coyote is a clown in the natural world\"" },
  { id: "panda", name: "Panda", ground: true, alt: "The carved panda, white with black ears and eye patches", line: "\"pandas are believed to be a symbol of peace and good fortune\"" },
  { id: "rabbit", name: "Rabbit", ground: false, alt: "The carved rabbit, the first animal Scott carved", line: "\"he uses his cunning to outwit his enemies\"" }
];
const grid = document.getElementById("animalGrid");
const dialog = document.getElementById("animalDialog");
const dlgImg = document.getElementById("dialogImg");
const dlgNameSr = document.getElementById("dialogNameSr");
const dlgNameVis = document.getElementById("dialogNameVis");
const dlgLine = document.getElementById("dialogLine");
let currentAnimal = 0;
let lastButton = null;
ANIMALS.forEach((a, idx) => {
  const li = document.createElement("li");
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-haspopup", "dialog");
  b.innerHTML = '<span class="thumb' + (a.ground ? " ground" : "") + '"><img src="assets/' + a.id + '.webp" alt="" loading="lazy"></span><span class="aname"></span>';
  b.querySelector(".aname").textContent = a.name;
  b.setAttribute("aria-label", "Open " + a.name);
  b.addEventListener("click", () => { lastButton = b; openAnimal(idx); });
  li.appendChild(b);
  grid.appendChild(li);
});
function openAnimal(idx) {
  currentAnimal = (idx + ANIMALS.length) % ANIMALS.length;
  const a = ANIMALS[currentAnimal];
  dlgImg.src = "assets/" + a.id + ".webp";
  dlgImg.alt = a.alt;
  dlgImg.classList.toggle("ground", a.ground);
  dlgNameSr.textContent = a.name;
  paintName(dlgNameVis, a.name);
  dlgLine.textContent = a.line;
  if (!dialog.open) dialog.showModal();
}
document.getElementById("dlgPrev").addEventListener("click", () => openAnimal(currentAnimal - 1));
document.getElementById("dlgNext").addEventListener("click", () => openAnimal(currentAnimal + 1));
document.getElementById("dlgClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => { if (lastButton) lastButton.focus(); });

/* ---------- Giraffe before and after ---------- */
const gBtn = document.getElementById("giraffeToggle");
const gImg = document.getElementById("giraffeImg");
const gCap = document.getElementById("giraffeCap");
const giraffePainted = new Image();
giraffePainted.src = "assets/giraffe-painted.webp";
gBtn.addEventListener("click", () => {
  const painted = gBtn.getAttribute("aria-pressed") !== "true";
  gBtn.setAttribute("aria-pressed", String(painted));
  gBtn.textContent = painted ? "Show it in bare wood" : "Show it painted";
  gImg.src = painted ? "assets/giraffe-painted.webp" : "assets/giraffe-bare.webp";
  gImg.alt = painted
    ? "The same carved giraffe neck, now painted with brown patches, in the workshop"
    : "The carved giraffe neck in bare pale wood, resting in the workshop";
  gCap.textContent = painted ? "The same giraffe neck, painted." : "The giraffe in bare wood, before paint.";
});

/* ---------- The paint table: flood fill bounded by the drawn lines ---------- */
const PAINTABLES = {
  pig: {
    label: "the Pig", draw: "assets/draw-pig.webp", painted: "assets/pig.webp",
    drawAlt: "Coloring page line drawing of the carved pig, unpainted",
    paintedAlt: "The real carved pig, painted pink with a brown saddle",
    parts: [
      { label: "Body, head, and front legs", x: 0.60, y: 0.55 },
      { label: "Saddle", x: 0.36, y: 0.37 },
      { label: "Saddle blanket", x: 0.27, y: 0.44 },
      { label: "Back legs", x: 0.18, y: 0.62 },
      { label: "Backdrop", x: 0.50, y: 0.08 }
    ]
  },
  alpaca: {
    label: "the Alpaca", draw: "assets/draw-alpaca.webp", painted: "assets/alpaca.webp",
    drawAlt: "Coloring page line drawing of the carved alpaca in ballet slippers, unpainted",
    paintedAlt: "The real carved alpaca, painted and wearing ballet slippers",
    parts: [
      { label: "Head", x: 0.76, y: 0.13 },
      { label: "Neck and front leg", x: 0.70, y: 0.35 },
      { label: "Back and back legs", x: 0.44, y: 0.60 },
      { label: "Saddle", x: 0.49, y: 0.43 },
      { label: "Ballet slippers", x: 0.545, y: 0.92 },
      { label: "Backdrop", x: 0.15, y: 0.15 }
    ]
  },
  zebra: {
    label: "the Zebra", draw: "assets/draw-zebra.webp", painted: "assets/zebra.webp",
    drawAlt: "Coloring page line drawing of the carved zebra with many stripes, unpainted",
    paintedAlt: "The real carved zebra, painted with black stripes",
    parts: [
      { label: "Head", x: 0.87, y: 0.34 },
      { label: "Mane", x: 0.63, y: 0.25 },
      { label: "A neck stripe", x: 0.70, y: 0.45 },
      { label: "A body stripe", x: 0.48, y: 0.53 },
      { label: "A hindquarter stripe", x: 0.28, y: 0.50 },
      { label: "A leg stripe", x: 0.45, y: 0.74 },
      { label: "Tail", x: 0.09, y: 0.34 },
      { label: "Backdrop", x: 0.50, y: 0.10 }
    ]
  }
};
const stage = document.getElementById("paintStage");
const fillCanvas = document.getElementById("fillCanvas");
const fctx = fillCanvas.getContext("2d", { willReadFrequently: true });
const lineArt = document.getElementById("lineArt");
const paintedImg = document.getElementById("paintedImg");
const paintStatus = document.getElementById("paintStatus");
const partsBox = document.getElementById("partButtons");
const showPaintedBtn = document.getElementById("showPainted");
let barrier = null, BW = 0, BH = 0;
let currentPaint = "#EE9CA7", currentPaintName = "Pig pink";
let currentPaintable = "pig";
let showingPainted = false;

function buildBarrier(img) {
  BW = img.naturalWidth; BH = img.naturalHeight;
  fillCanvas.width = BW; fillCanvas.height = BH;
  fctx.clearRect(0, 0, BW, BH);
  const c = document.createElement("canvas");
  c.width = BW; c.height = BH;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.fillStyle = "#fff"; x.fillRect(0, 0, BW, BH);
  x.globalCompositeOperation = "multiply";
  const offs = [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2], [2, 2], [-2, -2], [2, -2], [-2, 2], [3, 0], [-3, 0], [0, 3], [0, -3]];
  for (const [dx, dy] of offs) x.drawImage(img, dx, dy);
  const data = x.getImageData(0, 0, BW, BH).data;
  barrier = new Uint8Array(BW * BH);
  for (let i = 0; i < BW * BH; i++) {
    const lum = data[i * 4] * 0.3 + data[i * 4 + 1] * 0.59 + data[i * 4 + 2] * 0.11;
    barrier[i] = lum < 150 ? 1 : 0;
  }
}
function flood(sx, sy, hex) {
  if (!barrier || sx < 0 || sy < 0 || sx >= BW || sy >= BH) return false;
  if (barrier[sy * BW + sx]) return false;
  const visited = new Uint8Array(BW * BH);
  const queue = new Int32Array(BW * BH);
  let head = 0, tail = 0;
  queue[tail++] = sy * BW + sx;
  visited[sy * BW + sx] = 1;
  while (head < tail) {
    const p = queue[head++];
    const px = p % BW, py = (p / BW) | 0;
    if (px > 0 && !barrier[p - 1] && !visited[p - 1]) { visited[p - 1] = 1; queue[tail++] = p - 1; }
    if (px < BW - 1 && !barrier[p + 1] && !visited[p + 1]) { visited[p + 1] = 1; queue[tail++] = p + 1; }
    if (py > 0 && !barrier[p - BW] && !visited[p - BW]) { visited[p - BW] = 1; queue[tail++] = p - BW; }
    if (py < BH - 1 && !barrier[p + BW] && !visited[p + BW]) { visited[p + BW] = 1; queue[tail++] = p + BW; }
  }
  // Grow two pixels into the dark lines so paint reaches under the line work.
  let mask = visited;
  for (let pass = 0; pass < 2; pass++) {
    const grown = new Uint8Array(mask);
    for (let y = 1; y < BH - 1; y++) {
      for (let px = 1; px < BW - 1; px++) {
        const p = y * BW + px;
        if (!mask[p] && barrier[p] && (mask[p - 1] || mask[p + 1] || mask[p - BW] || mask[p + BW])) grown[p] = 1;
      }
    }
    mask = grown;
  }
  const imgData = fctx.getImageData(0, 0, BW, BH);
  const dd = imgData.data;
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  for (let i = 0; i < BW * BH; i++) {
    if (mask[i]) { dd[i * 4] = r; dd[i * 4 + 1] = g; dd[i * 4 + 2] = b; dd[i * 4 + 3] = 255; }
  }
  fctx.putImageData(imgData, 0, 0);
  return true;
}
function nearestOpen(sx, sy) {
  if (!barrier[sy * BW + sx]) return [sx, sy];
  for (let r = 2; r <= 64; r += 2) {
    for (let dy = -r; dy <= r; dy += 2) {
      for (let dx = -r; dx <= r; dx += 2) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = sx + dx, y = sy + dy;
        if (x >= 0 && y >= 0 && x < BW && y < BH && !barrier[y * BW + x]) return [x, y];
      }
    }
  }
  return null;
}
function paintAt(fx, fy, partLabel) {
  const seed = barrier ? nearestOpen(Math.round(fx * (BW - 1)), Math.round(fy * (BH - 1))) : null;
  const ok = seed ? flood(seed[0], seed[1], currentPaint) : false;
  const what = partLabel ? (partLabel.startsWith("A ") ? partLabel.toLowerCase() : "the " + partLabel.toLowerCase()) : "that part";
  paintStatus.textContent = ok
    ? "Painted " + what + " " + currentPaintName.toLowerCase() + "."
    : "That spot is a drawn line. Press inside a part instead.";
}
stage.addEventListener("click", (e) => {
  if (showingPainted) return;
  const rect = stage.getBoundingClientRect();
  paintAt((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height, null);
});
document.querySelectorAll(".pot").forEach((pot) => {
  pot.addEventListener("click", () => {
    document.querySelectorAll(".pot").forEach((p) => p.setAttribute("aria-pressed", "false"));
    pot.setAttribute("aria-pressed", "true");
    currentPaint = pot.dataset.color;
    currentPaintName = pot.textContent.trim();
    paintStatus.textContent = currentPaintName + " paint chosen. Now press part of the animal.";
  });
});
function buildParts(key) {
  partsBox.textContent = "";
  for (const part of PAINTABLES[key].parts) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = part.label;
    b.setAttribute("aria-label", "Paint the " + part.label.toLowerCase() + " with the chosen paint");
    b.addEventListener("click", () => { if (!showingPainted) paintAt(part.x, part.y, part.label); });
    partsBox.appendChild(b);
  }
}
function setPaintedShown(shown) {
  showingPainted = shown;
  showPaintedBtn.setAttribute("aria-pressed", String(shown));
  showPaintedBtn.textContent = shown ? "Back to my painting" : "Show me how Scott painted it";
  paintedImg.hidden = !shown;
  lineArt.hidden = shown;
  fillCanvas.hidden = shown;
  stage.classList.toggle("showing-painted", shown);
}
showPaintedBtn.addEventListener("click", () => setPaintedShown(!showingPainted));
document.getElementById("startOver").addEventListener("click", () => {
  fctx.clearRect(0, 0, BW, BH);
  if (showingPainted) setPaintedShown(false);
  paintStatus.textContent = "Started over. The drawing is unpainted again.";
});
function choosePaintable(key) {
  currentPaintable = key;
  const cfg = PAINTABLES[key];
  document.querySelectorAll("[data-animal]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.animal === key)));
  paintName(document.getElementById("paintName"), cfg.label);
  paintedImg.src = cfg.painted;
  paintedImg.alt = cfg.paintedAlt;
  lineArt.alt = cfg.drawAlt;
  setPaintedShown(false);
  const img = new Image();
  img.onload = () => { lineArt.src = cfg.draw; buildBarrier(img); buildParts(key); };
  img.src = cfg.draw;
}
document.querySelectorAll("[data-animal]").forEach((b) => b.addEventListener("click", () => choosePaintable(b.dataset.animal)));
choosePaintable("pig");
