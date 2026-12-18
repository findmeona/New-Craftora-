"use strict";

/* ============ EDIT THESE ============ */
const CONFIG = {
  whatsapp: "919999999999", // country code + number, digits only (e.g. 919876543210)
  currency: "\u20B9",
  brand: "Carftora"
};

const CATEGORIES = [
  { id: "wedding-videos", label: "Wedding Videos", title: "Wedding invitation videos", blurb: "Cinematic motion invitations with music, names and venue details, made for WhatsApp and Instagram." },
  { id: "wedding-pdf", label: "Wedding PDF", title: "Wedding PDF invitations", blurb: "Elegant multi-page PDFs that open beautifully on any phone and print cleanly too." },
  { id: "birthday", label: "Birthday", title: "Birthday invitations", blurb: "Milestone birthdays and first birthdays, styled with warmth and polish." },
  { id: "engagement", label: "Engagement", title: "Engagement invitations", blurb: "Announce the ring ceremony with designs as memorable as the day." },
  { id: "baby-shower", label: "Baby Shower", title: "Baby shower invitations", blurb: "Soft, joyful designs to welcome the little one." },
  { id: "save-the-date", label: "Save the Date", title: "Save the date collection", blurb: "A graceful first note so your guests keep your date free." }
];

// Image paths are relative to your repo. If a file is missing, a branded placeholder shows instead.
const PRODUCTS = [
  { id: "WV-01", cat: "wedding-videos", tone: 1, title: "Royal Burgundy Reveal", format: "Video, 40 sec, MP4", price: 4999, img: "images/wv-01.jpg", desc: "A velvet curtain opens on your names, with gold script, music and a venue map." },
  { id: "WV-02", cat: "wedding-videos", tone: 2, title: "Champagne Evening", format: "Video, 35 sec, MP4", price: 4499, img: "images/wv-02.jpg", desc: "Soft champagne tones and slow floral motion over your couple photo." },
  { id: "WV-03", cat: "wedding-videos", tone: 3, title: "Palace Gates", format: "Video, 45 sec, MP4", price: 5499, img: "images/wv-03.jpg", desc: "Ornate gates swing open to reveal the full wedding schedule." },
  { id: "WP-01", cat: "wedding-pdf", tone: 4, title: "Ivory Monogram", format: "PDF, 4 pages", price: 1999, img: "images/wp-01.jpg", desc: "Your monogram on ivory paper, with pages for events, venue and RSVP." },
  { id: "WP-02", cat: "wedding-pdf", tone: 1, title: "Burgundy Floral", format: "PDF, 5 pages", price: 2299, img: "images/wp-02.jpg", desc: "Hand-drawn florals framing a clear, easy-to-read ceremony programme." },
  { id: "WP-03", cat: "wedding-pdf", tone: 2, title: "Gilded Arch", format: "PDF, 4 pages", price: 2199, img: "images/wp-03.jpg", desc: "A gold arch design with a tappable map link and WhatsApp RSVP." },
  { id: "BD-01", cat: "birthday", tone: 3, title: "Golden Milestone", format: "Video or PDF", price: 1299, img: "images/bd-01.jpg", desc: "A sparkling design for 30th, 50th and every birthday that deserves a toast." },
  { id: "BD-02", cat: "birthday", tone: 4, title: "First Birthday Blush", format: "Video or PDF", price: 1199, img: "images/bd-02.jpg", desc: "Gentle blush tones and a photo of your little one front and centre." },
  { id: "EN-01", cat: "engagement", tone: 1, title: "Ring Ceremony", format: "Video, 30 sec, MP4", price: 2999, img: "images/en-01.jpg", desc: "A glimmering ring reveal followed by your names and ceremony details." },
  { id: "EN-02", cat: "engagement", tone: 4, title: "Blush & Gold Betrothal", format: "PDF, 2 pages", price: 1499, img: "images/en-02.jpg", desc: "Elegant two-page PDF with a photo, date, venue and dress-code note." },
  { id: "BS-01", cat: "baby-shower", tone: 4, title: "Little Blossom", format: "Video or PDF", price: 1299, img: "images/bs-01.jpg", desc: "Delicate blossoms and soft pastels for a gentle welcome." },
  { id: "BS-02", cat: "baby-shower", tone: 2, title: "Golden Star", format: "Video or PDF", price: 1299, img: "images/bs-02.jpg", desc: "A twinkling gold-star theme that works for a boy, a girl or a surprise." },
  { id: "SD-01", cat: "save-the-date", tone: 3, title: "Mark the Calendar", format: "Video, 15 sec, MP4", price: 1799, img: "images/sd-01.jpg", desc: "A short animated calendar page that lands on your wedding date." },
  { id: "SD-02", cat: "save-the-date", tone: 1, title: "Photo Save the Date", format: "Image + PDF", price: 999, img: "images/sd-02.jpg", desc: "A single refined card built around your favourite couple photograph." }
];

const PLANS = [
  { name: "Essential", price: 999, note: "Simple, beautiful, fast", items: ["Save the date or single-page card", "1 round of changes", "Delivered as image and PDF"] },
  { name: "Signature", price: 2999, note: "Our most chosen", hot: true, items: ["PDF invitation or short video", "3 rounds of changes", "Your music, photos and map link", "Priority delivery"] },
  { name: "Bespoke", price: 5499, note: "Fully custom wedding video", items: ["Custom wedding video", "Unlimited design consultation", "Multiple languages", "Matching save the date included"] }
];

const QUOTES = [
  { text: "The video made every guest stop scrolling. It felt like a film trailer for our wedding.", who: "Sample couple, Jaipur" },
  { text: "Changes were handled quickly and politely, and the PDF looked stunning on every phone.", who: "Sample bride, Mumbai" },
  { text: "Our baby shower invite set the tone for the whole day. Simple to order, lovely result.", who: "Sample parents, Bengaluru" }
];
/* ============ END EDIT ============ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const wa = text => "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
const money = n => CONFIG.currency + n.toLocaleString("en-IN");
const img = (p, alt) => '<img src="' + p + '" alt="' + alt + '" loading="lazy" decoding="async" onerror="this.remove()">';

/* Product card */
function card(p) {
  const msg = "Hi " + CONFIG.brand + ", I'd like to enquire about \"" + p.title + "\" (" + p.id + ").";
  return '<article class="card rv' + (p.cat === "wedding-videos" ? " video" : "") + '">' +
    '<div class="media t' + p.tone + '" data-id="' + p.id + '" role="button" tabindex="0" aria-label="Preview ' + p.title + '">' + img(p.img, p.title + " invitation preview") + "</div>" +
    '<div class="body"><span class="fmt">' + p.format + "</span><h3>" + p.title + '</h3><p class="price">From ' + money(p.price) + "</p>" +
    '<div class="row"><button class="btn ghost" type="button" data-id="' + p.id + '">Preview</button>' +
    '<a class="btn" target="_blank" rel="noopener" href="' + wa(msg) + '">Enquire</a></div></div></article>';
}

/* Render page content from data */
function render() {
  $("#pills").innerHTML = CATEGORIES.map(c => '<a href="#' + c.id + '">' + c.label + "</a>").join("");
  $("#sections").innerHTML = CATEGORIES.map(c =>
    '<section class="cat" id="' + c.id + '"><div class="wrap"><h2>' + c.title + '</h2><p class="lead">' + c.blurb + '</p><div class="grid">' +
    PRODUCTS.filter(p => p.cat === c.id).map(card).join("") + "</div></div></section>").join("");
  $("#plans").innerHTML = PLANS.map(p =>
    '<div class="plan rv' + (p.hot ? " hot" : "") + '"><h3>' + p.name + "</h3><p>" + p.note + '</p><p class="price">From ' + money(p.price) + "</p><ul>" +
    p.items.map(i => "<li>" + i + "</li>").join("") + '</ul><a class="btn" target="_blank" rel="noopener" href="' +
    wa("Hi " + CONFIG.brand + ", I'd like to know more about the " + p.name + " plan.") + '">Enquire about ' + p.name + "</a></div>").join("");
  $("#quotes").innerHTML = QUOTES.map(q => '<blockquote class="quote rv"><p>&ldquo;' + q.text + "&rdquo;</p><footer>" + q.who + "<em>Demo</em></footer></blockquote>").join("");
  $("#typeSel").innerHTML = CATEGORIES.map(c => "<option>" + c.label + "</option>").join("") + "<option>Custom design</option>";
  $("#footLinks").innerHTML = CATEGORIES.map(c => '<a href="#' + c.id + '">' + c.label + "</a>").join("");
  $$("[data-wa]").forEach(a => { a.href = wa("Hi " + CONFIG.brand + ", I'd like to enquire about a digital invitation."); });
  $("#yr").textContent = new Date().getFullYear();
}

/* Preview dialog */
const dlg = $("#modal");
function openPreview(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  $("#mTitle").textContent = p.title;
  $("#mFmt").textContent = p.format;
  $("#mDesc").textContent = p.desc;
  $("#mPrice").textContent = "From " + money(p.price);
  $("#mMedia").className = "mmedia t" + p.tone;
  $("#mMedia").innerHTML = img(p.img, p.title + " invitation preview");
  $("#mWa").href = wa("Hi " + CONFIG.brand + ", I'd like to enquire about \"" + p.title + "\" (" + p.id + ").");
  if (dlg.showModal) dlg.showModal(); else window.open($("#mWa").href, "_blank");
}

function bind() {
  const nav = $(".nav"), burger = $(".burger"), menu = $("#menu");
  const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  const onScroll = () => nav.classList.toggle("solid", window.scrollY > 40);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-id]");
    if (t) openPreview(t.dataset.id);
  });
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".media[data-id]")) { e.preventDefault(); openPreview(e.target.dataset.id); }
  });
  $("#mClose").addEventListener("click", () => dlg.close());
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

  /* Reveal on scroll and active category pill */
  const rv = $$(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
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

render();
bind();
