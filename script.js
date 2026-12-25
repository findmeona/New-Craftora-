"use strict";

/* ============ EDIT THESE ============ */
const CONFIG = {
  whatsapp: "919999999999", // country code + number, digits only (e.g. 919876543210)
  instagram: "https://www.instagram.com/carftora/", // change to your real profile link
  currency: "\u20B9",
  brand: "Carftora"
};

/* PHOTO FOLDERS (replace files any time, keep the names):
   images/hero/hero-wedding.jpg   (hero, used in style.css, about 1920x1080)
   images/products/<id>.jpg       (e.g. rw-01.jpg, lowercase, about 800x1000)
   images/gallery/<slug>.jpg      (royal-heritage, enchanted-garden, modern-elegance, palace-romance, pastel-dreams, cinematic-love-story)
   images/why/<slug>.jpg          (personalised, storytelling, mobile-friendly, easy-sharing, attention-to-detail)
   Missing photos show a plain branded placeholder, so nothing looks broken.
   VIDEOS: any photo above can have a video. Upload the same name with .mp4 (hero-wedding.mp4, rw-01.mp4,
   royal-heritage.mp4, personalised.mp4). It plays automatically. MP4 H.264, under 10 MB each. */

const CATEGORIES = [
  { id: "royal-wedding", label: "Royal Wedding", title: "Royal wedding invitations", blurb: "Palace-inspired designs with gold detailing, made for grand celebrations." },
  { id: "wedding-videos", label: "Wedding Videos", title: "Cinematic wedding videos", blurb: "Motion invitations with music, names and venue details, made for WhatsApp and Instagram." },
  { id: "wedding-pdf", label: "PDF Cards", title: "Elegant wedding PDF cards", blurb: "Multi-page PDF invitations that open cleanly on any phone." },
  { id: "engagement", label: "Engagement", title: "Engagement invitations", blurb: "Announce the ring ceremony with designs as memorable as the day." },
  { id: "birthday", label: "Birthday", title: "Birthday invitations", blurb: "Milestone and first birthdays, styled with warmth and polish." },
  { id: "baby-shower", label: "Baby Shower", title: "Baby shower invitations", blurb: "Soft, joyful designs to welcome the little one." },
  { id: "save-the-date", label: "Save the Date", title: "Save the date", blurb: "A graceful first note so your guests keep your date free." },
  { id: "greeting-cards", label: "Greetings", title: "Digital greeting cards", blurb: "Festival, anniversary and thank-you cards to share in seconds." }
];

/* kind: Image, PDF or Video. price is the starting price. Photo = images/products/<id lowercase>.jpg */
const PRODUCTS = [
  { id: "RW-01", cat: "royal-wedding", tone: 1, title: "Palace Courtyard", kind: "Image", format: "Single card for WhatsApp", price: 499, desc: "Gold arches and deep burgundy, inspired by palace courtyards." },
  { id: "RW-02", cat: "royal-wedding", tone: 2, title: "Maharani Heritage", kind: "PDF", format: "4-page PDF", price: 499, desc: "Classic Indian motifs with pages for events, venue and family names." },
  { id: "WV-01", cat: "wedding-videos", tone: 3, title: "Gates of Love", kind: "Video", format: "30 to 45 sec, MP4", price: 999, desc: "Palace gates open to reveal your names, date and venue with music." },
  { id: "WV-02", cat: "wedding-videos", tone: 1, title: "Our Love Story", kind: "Video", format: "30 to 45 sec, MP4", price: 999, desc: "Your couple photographs set to music with elegant title cards." },
  { id: "WP-01", cat: "wedding-pdf", tone: 4, title: "Ivory Monogram", kind: "PDF", format: "4-page PDF", price: 499, desc: "Your monogram on ivory, with pages for events, venue and a map link." },
  { id: "WP-02", cat: "wedding-pdf", tone: 2, title: "Floral Blessings", kind: "PDF", format: "5-page PDF", price: 499, desc: "Hand-arranged florals framing a clear ceremony programme." },
  { id: "EN-01", cat: "engagement", tone: 3, title: "Ring Ceremony", kind: "Image", format: "Single card for WhatsApp", price: 499, desc: "A refined card announcing your ring ceremony with all the details." },
  { id: "EN-02", cat: "engagement", tone: 4, title: "Blush and Gold Betrothal", kind: "PDF", format: "2-page PDF", price: 499, desc: "Two pages with your photograph, date, venue and dress code." },
  { id: "BD-01", cat: "birthday", tone: 2, title: "Golden Milestone", kind: "Image", format: "Single card for WhatsApp", price: 149, desc: "A celebratory design for milestone birthdays." },
  { id: "BD-02", cat: "birthday", tone: 4, title: "First Birthday Blush", kind: "Image", format: "Single card for WhatsApp", price: 149, desc: "Gentle blush tones with your little one's photograph." },
  { id: "BS-01", cat: "baby-shower", tone: 4, title: "Little Blossom", kind: "Image", format: "Single card for WhatsApp", price: 149, desc: "Delicate blossoms and soft pastels for a gentle welcome." },
  { id: "BS-02", cat: "baby-shower", tone: 2, title: "Golden Star", kind: "Image", format: "Single card for WhatsApp", price: 149, desc: "A twinkling gold-star theme for a boy, a girl or a surprise." },
  { id: "SD-01", cat: "save-the-date", tone: 3, title: "Mark the Calendar", kind: "Video", format: "10 to 15 sec, MP4", price: 999, desc: "A short animated calendar page that lands on your wedding date." },
  { id: "SD-02", cat: "save-the-date", tone: 1, title: "Photo Save the Date", kind: "Image", format: "Single card for WhatsApp", price: 149, desc: "One refined card built around your favourite couple photograph." },
  { id: "GC-01", cat: "greeting-cards", tone: 4, title: "Festive Wishes", kind: "Image", format: "Single card for WhatsApp", price: 149, desc: "Festival greetings with your family name and message." },
  { id: "GC-02", cat: "greeting-cards", tone: 2, title: "Anniversary Card", kind: "Image", format: "Single card for WhatsApp", price: 149, desc: "A warm anniversary card with your photograph and words." }
];

/* GALLERY: add your own by copying a line. Photo = images/gallery/<slug>.jpg
   Video: just upload images/gallery/<slug>.mp4 (same name as the photo). No code change needed.
   Keep videos under 10 MB. */
const GALLERY = [
  { slug: "royal-heritage", title: "Royal Heritage", text: "Palace arches, gold and deep burgundy." },
  { slug: "enchanted-garden", title: "Enchanted Garden", text: "Lush florals and soft evening light." },
  { slug: "modern-elegance", title: "Modern Elegance", text: "Clean lines and quiet luxury." },
  { slug: "palace-romance", title: "Palace Romance", text: "Grand venues and timeless portraits." },
  { slug: "pastel-dreams", title: "Pastel Dreams", text: "Soft blush, sage and champagne." },
  { slug: "cinematic-love-story", title: "Cinematic Love Story", text: "Film-style motion for your story." }
];

const WHY = [
  { slug: "personalised", title: "Personalised designs", text: "Your names, colours and wording, never a swapped template." },
  { slug: "storytelling", title: "Elegant visual storytelling", text: "Layouts that unfold your celebration page by page." },
  { slug: "mobile-friendly", title: "Mobile-friendly invitations", text: "Made to look right on every phone screen." },
  { slug: "easy-sharing", title: "Easy sharing", text: "One file that forwards to every guest on WhatsApp." },
  { slug: "attention-to-detail", title: "Attention to detail", text: "Spelling, spacing and dates checked before you see them." }
];

const PLANS = [
  { name: "Basic", price: 149, note: "A single designed card", items: ["Image invitation with your names, date and venue", "Delivered as an image for WhatsApp", "One round of text changes"] },
  { name: "Premium", price: 499, note: "Our most chosen", hot: true, items: ["Multi-page PDF or detailed image invitation", "Venue map link included", "Two rounds of changes"] },
  { name: "Luxury", price: 999, note: "A short cinematic video", items: ["Video invitation with music of your choice", "Your photographs included", "Three rounds of changes"] }
];

const QUOTES = [
  { text: "The video made every guest stop scrolling. It felt like a film trailer for our wedding.", who: "Sample couple, Jaipur" },
  { text: "Changes were handled quickly and politely, and the PDF looked stunning on every phone.", who: "Sample bride, Mumbai" },
  { text: "Our baby shower invite set the tone for the whole day. Simple to order, lovely result.", who: "Sample parents, Bengaluru" }
];
/* ============ END EDIT ============ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const digits = () => CONFIG.whatsapp.replace(/\D/g, "");
const wa = text => "https://wa.me/" + digits() + "?text=" + encodeURIComponent(text);
const money = n => CONFIG.currency + n.toLocaleString("en-IN");
const img = (p, alt) => '<img src="' + p + '" alt="' + alt + '" loading="lazy" decoding="async" onerror="this.remove()">';
const media = (base, alt) => img(base + ".jpg", alt) + '<video data-v src="' + base + '.mp4" poster="' + base + '.jpg" muted loop playsinline preload="none"></video>';
const pbase = p => "images/products/" + p.id.toLowerCase();
const enquiry = p => "Hi " + CONFIG.brand + ", I'd like to customize \"" + p.title + "\" (" + p.id + ", " + p.kind + ", from " + money(p.price) + ").";

function card(p) {
  return '<article class="card rv' + (p.kind === "Video" ? " video" : "") + '">' +
    '<div class="media t' + p.tone + '" data-id="' + p.id + '" role="button" tabindex="0" aria-label="View design ' + p.title + '">' + media(pbase(p), p.title + " invitation preview") + "</div>" +
    '<div class="body"><span class="fmt">' + p.kind + ", " + p.format + "</span><h3>" + p.title + "</h3><p>" + p.desc + '</p><p class="price">From ' + money(p.price) + "</p>" +
    '<div class="row"><button class="btn ghost" type="button" data-id="' + p.id + '">View Design</button>' +
    '<a class="btn" target="_blank" rel="noopener" href="' + wa(enquiry(p)) + '">WhatsApp</a></div></div></article>';
}

function render() {
  $("#pills").innerHTML = CATEGORIES.map(c => '<a href="#' + c.id + '">' + c.label + "</a>").join("");
  $("#sections").innerHTML = CATEGORIES.map((c, i) =>
    '<section class="cat' + (i % 2 ? " alt" : "") + '" id="' + c.id + '"><div class="wrap"><h2>' + c.title + '</h2><p class="lead">' + c.blurb + '</p><div class="grid">' +
    PRODUCTS.filter(p => p.cat === c.id).map(card).join("") + "</div></div></section>").join("");
  $("#galleryGrid").innerHTML = GALLERY.map((g, i) =>
    '<a class="g rv t' + (i % 4 + 1) + '" target="_blank" rel="noopener" href="' + wa("Hi " + CONFIG.brand + ", I love the " + g.title + " concept. Can you design something like it for me?") + '">' +
    media("images/gallery/" + g.slug, g.title + " invitation concept") + "<span><b>" + g.title + "</b>" + g.text + "</span></a>").join("");
  $("#whyGrid").innerHTML = WHY.map((w, i) =>
    '<article class="w rv t' + (i % 4 + 1) + '">' + media("images/why/" + w.slug, w.title) + "<div><h3>" + w.title + "</h3><p>" + w.text + "</p></div></article>").join("");
  $("#igGrid").innerHTML = GALLERY.slice(0, 6).map((g, i) =>
    '<a class="ig t' + (i % 4 + 1) + '" target="_blank" rel="noopener" href="' + CONFIG.instagram + '" aria-label="Open Carftora on Instagram">' + img("images/gallery/" + g.slug + ".jpg", g.title) + "</a>").join("");
  $("#plans").innerHTML = PLANS.map(p =>
    '<div class="plan rv' + (p.hot ? " hot" : "") + '"><h3>' + p.name + "</h3><p>" + p.note + '</p><p class="price">Starting at ' + money(p.price) + "</p><ul>" +
    p.items.map(i => "<li>" + i + "</li>").join("") + '</ul><a class="btn" target="_blank" rel="noopener" href="' +
    wa("Hi " + CONFIG.brand + ", I'd like to know more about the " + p.name + " package.") + '">Enquire about ' + p.name + "</a></div>").join("");
  $("#quotes").innerHTML = QUOTES.map(q => '<blockquote class="quote rv"><p>&ldquo;' + q.text + "&rdquo;</p><footer>" + q.who + "<em>Demo</em></footer></blockquote>").join("");
  $("#typeSel").innerHTML = CATEGORIES.map(c => "<option>" + c.title + "</option>").join("") + "<option>Custom design</option>";
  $("#footLinks").innerHTML = CATEGORIES.map(c => '<a href="#' + c.id + '">' + c.label + "</a>").join("");
  $$("[data-wa]").forEach(a => { a.href = wa("Hi " + CONFIG.brand + ", I'd like to enquire about a digital invitation."); });
  $("#igBtn").href = CONFIG.instagram;
  $("#igFoot").href = CONFIG.instagram;
  $("#waNum").textContent = "+" + digits();
  $("#yr").textContent = new Date().getFullYear();
}

const dlg = $("#modal");
function openPreview(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  $("#mTitle").textContent = p.title;
  $("#mFmt").textContent = p.kind + " invitation, " + p.format;
  $("#mDesc").textContent = p.desc;
  $("#mPrice").textContent = "Starting at " + money(p.price);
  $("#mMedia").className = "mmedia t" + p.tone;
  $("#mMedia").innerHTML = media(pbase(p), p.title + " invitation preview");
  $("#mWa").href = wa(enquiry(p));
  $$("#mMedia video").forEach(wire);
  if (dlg.showModal) dlg.showModal(); else window.open($("#mWa").href, "_blank");
}

function bind() {
  const nav = $(".nav"), burger = $(".burger"), menu = $("#menu");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  const onScroll = () => {
    nav.classList.toggle("solid", window.scrollY > 40);
    if (!still && window.scrollY < window.innerHeight) document.documentElement.style.setProperty("--py", (window.scrollY * 0.18) + "px");
  };
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  document.addEventListener("click", e => { const t = e.target.closest("[data-id]"); if (t) openPreview(t.dataset.id); });
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".media[data-id]")) { e.preventDefault(); openPreview(e.target.dataset.id); }
  });
  $("#mClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => { $("#mMedia").innerHTML = ""; });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  $("#enq").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const lines = ["Hi " + CONFIG.brand + ",", "Name: " + f.get("name"), "Invitation type: " + f.get("type")];
    if (f.get("date")) lines.push("Event date: " + f.get("date"));
    if (f.get("msg")) lines.push("Details: " + f.get("msg"));
    const url = wa(lines.join("\n"));
    if (!window.open(url, "_blank", "noopener")) window.location.href = url;
  });

  $$("h2,.lead,.waLine,.form").forEach(el => el.classList.add("rv"));
  const rv = $$(".rv");
  rv.forEach(el => el.style.setProperty("--d", (Array.from(el.parentNode.children).indexOf(el) % 4) * 0.1 + "s"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); setTimeout(() => en.target.style.removeProperty("--d"), 1600); } }), { threshold: .12 });
    rv.forEach(el => io.observe(el));
    const pills = $$("#pills a");
    const so = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) pills.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    $$("#sections .cat").forEach(s => so.observe(s));
  } else {
    rv.forEach(el => el.classList.add("in"));
  }
}

function dust() {
  const cv = $("#dust"), cx = cv.getContext("2d");
  if (!cx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { cv.remove(); return; }
  let w, h, ps = [];
  const size = () => {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    ps = Array.from({ length: w < 700 ? 22 : 42 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .6, v: Math.random() * .35 + .12, a: Math.random() * 6.28 }));
  };
  size(); window.addEventListener("resize", size);
  (function tick() {
    cx.clearRect(0, 0, w, h);
    if (!document.hidden) ps.forEach(p => {
      p.y -= p.v; p.a += .02; p.x += Math.sin(p.a) * .3;
      if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.28);
      cx.fillStyle = "rgba(197,164,109," + (.35 + .35 * Math.sin(p.a * 2)) + ")"; cx.fill();
    });
    requestAnimationFrame(tick);
  })();
}

let vo = null;
function wire(v) {
  v.muted = true;
  v.addEventListener("playing", () => v.parentNode.classList.add("vid"));
  v.addEventListener("error", () => {
    if (location.search.indexOf("debug") < 0) { v.remove(); return; }
    const src = v.getAttribute("src");
    const note = m => v.parentNode.insertAdjacentHTML("beforeend", '<em class="dbg">' + m + "</em>");
    fetch(src, { method: "HEAD" })
      .then(r => note(r.ok ? "Video file found (" + src + ") but this browser cannot play it. Convert it to MP4 H.264 with AAC audio." : "Video file not found (" + r.status + "): " + src))
      .catch(() => note("Could not check " + src));
  });
  if (vo) vo.observe(v);
}

function videos() {
  if (!("IntersectionObserver" in window)) return;
  vo = new IntersectionObserver(es => es.forEach(en => { en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause(); }), { threshold: .4 });
  $$("video[data-v]").forEach(wire);
}

/* Opening intro: the doors and logo are pure CSS. This adds the sparkles, the skip button and the clean-up.
   If anything goes wrong the intro is removed and the homepage shows normally. */
(function intro() {
  const root = document.documentElement, el = $("#intro");
  if (!el) return;
  if (!root.classList.contains("intro-on")) { el.remove(); return; }
  const t0 = performance.now(), timers = [];
  let done = false, raf = 0, onResize = null;
  const onKey = e => { if (e.key === "Escape") skip(); };
  const finish = () => {
    if (done) return; done = true;
    cancelAnimationFrame(raf); timers.forEach(clearTimeout);
    if (onResize) window.removeEventListener("resize", onResize);
    document.removeEventListener("keydown", onKey);
    root.classList.remove("intro-on", "intro-open", "intro-skip");
    el.remove();
  };
  const skip = () => {
    if (done || performance.now() - t0 > 4000) return;
    timers.forEach(clearTimeout); timers.length = 0;
    root.classList.add("intro-open", "intro-skip");
    timers.push(setTimeout(finish, 550));
  };
  try {
    const btn = $("#introSkip");
    btn.addEventListener("click", skip);
    document.addEventListener("keydown", onKey);
    btn.focus({ preventScroll: true });
    timers.push(setTimeout(() => root.classList.add("intro-open"), 2300));
    timers.push(setTimeout(finish, 4700));

    const cv = $("#introSparks"), cx = cv.getContext("2d");
    if (cx) {
      let w = 0, h = 0, ps = [], acc = 0, last = t0;
      const size = () => { w = cv.width = window.innerWidth; h = cv.height = window.innerHeight; };
      onResize = size; size(); window.addEventListener("resize", size);
      const spawn = e => {
        const burst = e > 1.8;
        ps.push({
          x: burst ? w / 2 + (Math.random() - .5) * 8 : w / 2 + (Math.random() - .5) * Math.min(w, 420),
          y: burst ? Math.random() * h : h / 2 + (Math.random() - .5) * Math.min(h, 320),
          vx: burst ? (Math.random() < .5 ? -1 : 1) * (25 + Math.random() * 110) : (Math.random() - .5) * 14,
          vy: -6 - Math.random() * 26, r: .8 + Math.random() * 1.8, age: 0, life: 1.4 + Math.random() * 1.5, ph: Math.random() * 6
        });
      };
      const tick = now => {
        if (done) return;
        const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
        const e = (now - t0) / 1000;
        acc += (e < 1.8 ? 7 : e < 3.7 ? 55 : 0) * dt;
        while (acc >= 1) { acc--; if (ps.length < 90) spawn(e); }
        cx.clearRect(0, 0, w, h);
        ps = ps.filter(p => (p.age += dt) < p.life);
        ps.forEach(p => {
          p.x += p.vx * dt; p.y += p.vy * dt;
          const a = Math.sin(p.age / p.life * Math.PI) * (.6 + .4 * Math.sin(p.age * 9 + p.ph));
          cx.globalAlpha = Math.max(0, a) * .25; cx.fillStyle = "#EBCB86";
          cx.beginPath(); cx.arc(p.x, p.y, p.r * 3.2, 0, 6.283); cx.fill();
          cx.globalAlpha = Math.max(0, a); cx.fillStyle = "#F6E2A0";
          cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
        });
        cx.globalAlpha = 1;
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
  } catch (err) { finish(); }
})();

render();
bind();
dust();
videos();
