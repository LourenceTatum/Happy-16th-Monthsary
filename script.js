/* =====================================================
   EDIT YOUR DETAILS HERE — everything on the site
   (names, story, photos, letter, surprise)
   comes from this CONFIG object.
   ===================================================== */
const CONFIG = {
  yourName: "Renrennn",
  herName: "Baneyneyy",

  heroSubtitle: "Another month of loving you, and every one feels softer than the last.",

  // Timeline: add, remove or edit entries freely
  story: [
    { date: "The first hello",   title: "Roblox",              text: "Hinintay mo pa talaga ako sa roblox nun kasi afk ako WHAHAHAHAH." },
    { date: "The first date",    title: "Our first date",      text: "First meet up sa SM malapit sa mcdoo (sobrang kabado pa HAHAHAH)" },
    { date: "A favorite memory", title: "A moment I treasure", text: "Every Moment baneyneyyy, lahatt lahatt ng mgaa bondingg natinn iss treasure para sakin." },
    { date: "Today",             title: "Still choosing you",  text: "Every day, Every week, Every month, Every year, I choose you in my life." }
  ],

  // Gallery: put your pictures in the "images" folder and list them here.
  // Leave src empty ("") to show a soft placeholder.
  photos: [
    { src: "images/photo1.jpg", caption: "Our first photo" },
    { src: "images/photo2.jpg", caption: "First Mirror Shot" },
    { src: "images/photo3.jpg", caption: "Favorite smile" },
    { src: "images/photo4.jpg", caption: "Adventure time" }
  ],

  // The letter. Use \n for new lines.
  letter:
"Happy 16th monthsary baneyneyyy,\n\n. Happy monthsary baneyneyyy, im so very veryy thankful dahill andito pa tayo magkasama, kahit na mamdaming challenges sa relationship natin pero mas pinili parin natin maging tayo sa isat isa, kahit na minsan ay hindi tayo magka intindihan baneyneyy, okaya minsan ay lagi din akong makulit. pero hindi mo padin akong sinubukang iwan, napaka thankfukl ko talaga baneyneyy kasi ikaw yung nakilala ko, oo madaming beses kona nasabi na im very thankful kasi ikaw ang nakilala ko. kasi baneyneyy hinding hindi ako mag sasawang mag papasalamat kasi ikaw yung nakilala ko walang makakatumbas na regalo sa buhay ko yung pag dating mo sa buhay ko.\n\n Iloveyou so much baneyneyy, even if were in up and down, mananatili parin akong si renrenn mo baneyneyy hinding hindi na mag babago yun, and sure na sure na ako sayo baneyneyyy, and sana baneyneyyy hanggang sa pag tanda natin tayo at tayo padin baneyneyyy, hinding hindi ako mag dadalawang isip na piliin kita. Hindi man tayo lagi magkasama baneyneyy, pero promisee ko na hinding hindi ako mawalala sayo kahit na anong mangyare, lagi lang ako na andito para sumuporta sayo lagi and maging renrenn mo palagi. Alam ko din baneyneyyy na hindi ako perfect boyfriend sayo, may nagagawa din akong kasalanan sayo pero baneyneyy thankful ako kasi hindi mo padin ako iniiwan, kaya baneyneyy lagi kongg ssubukan maging better boyfriend sayo.\n\n yun lang baneyneyy ko, iloveyouuu so much, happy 16th monthsaryyy ulitt baneyneyy, mahal na mahal kita <3.\n\nForever yours,\n" ,

  surprise: "Iloveyouuuuuuuuuuuuuuuuuuuuuuuuuu soooooo muchhhh baneyneyyyyyyy, sayoo akoo palagii baneyneyyy"
};

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const colors = ["#F8F6EF", "#A8BFA3", "#C6B77A", "#FFFFFF"];

/* ---------- Fill in text from CONFIG ---------- */
$("heroSub").textContent = CONFIG.heroSubtitle;
$("footNames").textContent = `${CONFIG.yourName} & ${CONFIG.herName}`;
$("surpriseText").textContent = CONFIG.surprise;

/* ---------- 1. Hero: falling petals ---------- */
function dropPetal() {
  const p = document.createElement("span");
  const size = 10 + Math.random() * 16;
  p.className = "petal";
  p.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size * 1.4}px;background:${colors[Math.floor(Math.random() * colors.length)]};` +
    `--dx:${Math.random() * 160 - 80}px;--rot:${Math.random() * 720}deg;animation-duration:${8 + Math.random() * 8}s`;
  $("petals").appendChild(p);
  setTimeout(() => p.remove(), 16000);
}
if (!reduceMotion) { for (let i = 0; i < 8; i++) setTimeout(dropPetal, i * 400); setInterval(dropPetal, 900); }

/* ---------- 2. Timeline ---------- */
CONFIG.story.forEach(e => {
  const d = document.createElement("div");
  d.className = "event";
  d.innerHTML = `<div class="card"><time></time><h3></h3><p></p></div>`;
  d.querySelector("time").textContent = e.date;
  d.querySelector("h3").textContent = e.title;
  d.querySelector("p").textContent = e.text;
  $("timeline").appendChild(d);
});
const seen = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) { i.target.classList.add("show"); seen.unobserve(i.target); }
}), { threshold: .2 });
document.querySelectorAll(".event").forEach(el => seen.observe(el));

/* ---------- 3. Gallery + lightbox ---------- */
// Soft placeholder shown if a photo is missing
const placeholder = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><rect width='400' height='500' fill='#A8BFA3'/><circle cx='200' cy='230' r='70' fill='#F8F6EF' opacity='.6'/><text x='200' y='400' font-family='Georgia' font-style='italic' font-size='22' fill='#234B35' text-anchor='middle'>Add your photo</text></svg>`);

CONFIG.photos.forEach(ph => {
  const fig = document.createElement("div");
  fig.className = "photo"; fig.tabIndex = 0; fig.setAttribute("role", "button");
  const img = new Image();
  img.alt = ph.caption; img.loading = "lazy";
  img.onerror = () => { img.onerror = null; img.src = placeholder; };
  img.src = ph.src || placeholder;
  const cap = document.createElement("div");
  cap.className = "cap"; cap.textContent = ph.caption;
  fig.append(img, cap);
  const open = () => { $("lbImg").src = img.src; $("lbImg").alt = ph.caption; $("lbCap").textContent = ph.caption; $("lightbox").hidden = false; };
  fig.addEventListener("click", open);
  fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  $("gallery-grid").appendChild(fig);
});
const closeLb = () => $("lightbox").hidden = true;
$("closeLb").addEventListener("click", closeLb);
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox")) closeLb(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

/* ---------- 4. Letter: typing animation ---------- */
let typingTimer = null, letterStarted = false;
function typeLetter() {
  clearTimeout(typingTimer);
  const box = $("letterText");
  let i = 0;
  box.textContent = ""; $("replay").hidden = true;
  if (reduceMotion) { box.textContent = CONFIG.letter + CONFIG.yourName; $("replay").hidden = false; return; }
  box.classList.add("typing");
  const full = CONFIG.letter + CONFIG.yourName;
  (function step() {
    box.textContent = full.slice(0, ++i);
    if (i < full.length) typingTimer = setTimeout(step, 32);
    else { box.classList.remove("typing"); $("replay").hidden = false; }
  })();
}
// Start typing when the letter scrolls into view (only once)
new IntersectionObserver((items, obs) => {
  if (items[0].isIntersecting && !letterStarted) { letterStarted = true; typeLetter(); obs.disconnect(); }
}, { threshold: .5 }).observe($("letterText"));

$("openLetter").addEventListener("click", () => {
  $("letter").scrollIntoView({ behavior: "smooth" });   // hero button scrolls to the letter
});
$("replay").addEventListener("click", typeLetter);

/* ---------- 5. Surprise ---------- */
function floatUp() {
  const el = document.createElement("span");
  el.className = "float";
  el.textContent = Math.random() < .5 ? "\u2665" : "\u273F";   // heart or flower
  el.style.cssText = `left:${Math.random() * 100}%;font-size:${16 + Math.random() * 22}px;color:${["#C6B77A", "#F8F6EF", "#A8BFA3", "#3F7654"][Math.floor(Math.random() * 4)]};` +
    `--dx:${Math.random() * 120 - 60}px;--rot:${Math.random() * 60 - 30}deg`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}
$("surpriseBtn").addEventListener("click", () => {
  const r = $("reveal");
  r.classList.add("open"); r.setAttribute("aria-hidden", "false");
  r.scrollIntoView({ behavior: "smooth", block: "center" });
  if (!reduceMotion) for (let i = 0; i < 26; i++) setTimeout(floatUp, i * 110);
});
