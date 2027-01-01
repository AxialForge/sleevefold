// Everything on this site runs here. Nothing is loaded from or sent to anyone.
const $ = s => document.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));

// Made-up animals from simple shapes. No real card or character.
const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#141d38"/>`;
const ART = {
  Emberfox: ["#e2622a", "#ffdcb8", "80", `<path d="M22 34 30 8l14 16h12L70 8l8 26c4 26-10 46-28 46S18 60 22 34Z" fill="#fff3e2"/><path d="M50 80c-10-6-14-14-14-22h28c0 8-4 16-14 22Z" fill="#ffb347"/>${eye(38, 44)}${eye(62, 44)}<circle cx="50" cy="59" r="4" fill="#141d38"/>`],
  Fernback: ["#2f8a55", "#cdeed6", "70", `<ellipse cx="50" cy="60" rx="34" ry="22" fill="#e9ffe9"/><path d="M50 50C30 46 22 26 28 10c14 6 22 20 22 40ZM50 50c20-4 28-24 22-40-14 6-22 20-22 40Z" fill="#8fdc7a"/>${eye(36, 58)}${eye(64, 58)}`],
  Tidewhale: ["#2f78cc", "#cfe5ff", "120", `<path d="M10 52c0-20 18-30 38-30s34 14 34 30c6-2 8-10 8-16 6 12 2 30-14 32-8 8-20 10-32 10-22 0-34-10-34-26Z" fill="#eaf5ff"/><path d="M46 20c0-8-8-8-8-14M50 20c0-8 8-8 8-14" stroke="#eaf5ff" stroke-width="4" fill="none" stroke-linecap="round"/>${eye(28, 50)}`],
  Moonmoth: ["#6a49b8", "#e3d8fb", "60", `<path d="M50 40C30 6 4 14 8 36c2 14 22 20 42 14 20 6 40 0 42-14C96 14 70 6 50 40Z" fill="#f3eaff"/><path d="M50 50c-14 6-26 16-20 28 6 8 18-4 20-20 2 16 14 28 20 20 6-12-6-22-20-28Z" fill="#cbb1ff"/><rect x="46" y="30" width="8" height="44" rx="4" fill="#33245e"/>`],
  Rockling: ["#a5713c", "#f0dcc2", "90", `<path d="M20 74 14 48 30 22l26-6 26 16 6 28-14 16Z" fill="#fbeedd"/><path d="M30 22 40 46 14 48M56 16l-16 30 22 10 20-24" stroke="#caa06f" stroke-width="3" fill="none"/>${eye(38, 60)}${eye(60, 62)}`],
  Voltgoat: ["#d3a412", "#fff0b8", "80", `<path d="M30 34C10 30 8 10 20 6c0 12 10 14 18 18M70 34c20-4 22-24 10-28 0 12-10 14-18 18" fill="#8a6a00"/><path d="M28 34c0-12 44-12 44 0 0 22-8 46-22 46S28 56 28 34Z" fill="#fffbe6"/>${eye(40, 44)}${eye(60, 44)}<path d="m54 54-8 10h8l-6 10" stroke="#d3a412" stroke-width="4" fill="none"/>`],
  Frostowl: ["#4d93b8", "#dcf1fa", "70", `<path d="M20 20c10 6 14 6 30 6s20 0 30-6c4 30 2 60-30 62-32-2-34-32-30-62Z" fill="#f6fdff"/><circle cx="36" cy="44" r="12" fill="#bfe4f3"/><circle cx="64" cy="44" r="12" fill="#bfe4f3"/>${eye(36, 44)}${eye(64, 44)}<path d="m50 50 6 8h-12Z" fill="#e59a2c"/>`],
  Sandcrab: ["#c94f4f", "#ffdcd6", "50", `<ellipse cx="50" cy="56" rx="28" ry="18" fill="#fff1ee"/><path d="M22 48C4 44 4 24 16 20c0 8 4 10 10 10M78 48c18-4 18-24 6-28 0 8-4 10-10 10" stroke="#fff1ee" stroke-width="7" fill="none" stroke-linecap="round"/>${eye(40, 52)}${eye(60, 52)}`],
  Glowjelly: ["#c2478d", "#ffd9ec", "60", `<path d="M16 46a34 30 0 0 1 68 0c-8 6-60 6-68 0Z" fill="#fff0f8"/><path d="M28 50c-4 12 6 16 0 30M44 51c-4 12 6 18 0 30M60 51c-4 12 6 18 0 30M74 50c-4 10 6 16 0 28" stroke="#fff0f8" stroke-width="4" fill="none" stroke-linecap="round"/>${eye(40, 36)}${eye(60, 36)}`],
};
const NAMES = Object.keys(ART), number = n => String(NAMES.indexOf(n) * 9 + 4).padStart(3, "0") + "/090";
function card(name, extra = "") {
  const [a, b, hp, shape] = ART[name], el = document.createElement("div"); el.className = "card-pic " + extra; el.style.cssText = `--a:${a};--b:${b}`;
  el.innerHTML = `<div class="face"><div class="head"><span>${name}</span><span>${hp}</span></div><div class="art"><svg viewBox="0 0 100 88" aria-hidden="true">${shape}</svg>${extra ? '<span class="shine"></span>' : ""}</div><div class="rows"><i></i><i></i><i></i><i></i></div><div class="no">${number(name)}</div>${extra ? '<span class="shine"></span>' : ""}</div>`;
  return el;
}

// Scan the table into the page.
if ($("#play")) {
  const pockets = $("#pockets"), deck = $("#deck"), told = $("#told"), acts = $("#acts"), view = $("#view"); let at = 0;
  const say = h => told.innerHTML = h, button = (t, f, main) => { const b = document.createElement("button"); b.textContent = t; if (main) b.className = "main"; b.onclick = f; return b; };
  function lay() { deck.replaceChildren(...NAMES.slice(at, at + 3).reverse().map((n, i, l) => { const c = card(n), up = l.length - 1 - i; c.style.transform = `rotate(${[0, 4, -5][up]}deg)`; return c; })); }
  function start() { at = 0; pockets.replaceChildren(...NAMES.map((_, i) => { const p = document.createElement("div"); p.className = "pocket"; p.setAttribute("aria-label", `Pocket ${i + 1}, empty`); p.role = "img"; return p; })); lay(); say("<p>Try it: nine cards, nine empty pockets.</p>"); acts.replaceChildren(button("Scan the first card", scan, true)); }
  async function put(name) {
    const from = deck.lastElementChild, to = pockets.children[at], a = from.getBoundingClientRect(), c = card(name); to.append(c); to.setAttribute("aria-label", `Pocket ${at + 1}, ${name}`);
    const b = c.getBoundingClientRect(); from.style.visibility = "hidden"; to.style.overflow = "visible"; c.style.zIndex = 5;
    if (!calm) await c.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})`, transformOrigin: "0 0" }, { transform: "none", transformOrigin: "0 0" }], { duration: 480, easing: "cubic-bezier(.3,.9,.4,1)" }).finished;
    to.style.overflow = ""; c.style.zIndex = ""; at++; lay();
    if (at < 9) { acts.replaceChildren(button("Scan the next card", scan, true)); acts.firstChild.focus({ preventScroll: true }); }
    else { say("<p><b>The page is full.</b>Nine cards, each with its own pocket.</p>"); acts.replaceChildren(button("Take them out again", start, true)); acts.firstChild.focus({ preventScroll: true }); }
  }
  async function scan() {
    const name = NAMES[at]; acts.replaceChildren(); view.classList.add("on"); say("<p>Hold still</p>"); await wait(720); view.classList.remove("on");
    if (at === 4) {   // The app asks when it isn't sure. So does this page.
      say(`<p><b>Is this right?</b>72% sure. The number is hard to read.</p>`);
      acts.replaceChildren(button("Rockling, 040/090", () => { say(`<p><b>Rockling</b>Thanks. Into pocket 5.</p>`); acts.replaceChildren(); put(name); }), button("Rockling, 041/090", () => say(`<p><b>Look again</b>Compare the small number at the bottom of the card.</p>`))); acts.firstChild.focus({ preventScroll: true }); return;
    }
    say(`<p><b>${name}</b>${number(name)}, ${[98, 99, 97, 96, 0, 99, 95, 98, 97][at]}% sure</p>`); await wait(420); put(name);
  }
  start();
}

// Stack duplicates.
if ($("#tiles")) {
  const box = $("#tiles"), list = ["Emberfox", "Tidewhale", "Emberfox", "Moonmoth", "Emberfox", "Tidewhale", "Fernback", "Emberfox", "Tidewhale", "Emberfox", "Moonmoth", "Emberfox"], kinds = [...new Set(list)];
  const cards = list.map(n => box.appendChild(card(n))), badges = kinds.map(k => { const b = document.createElement("b"); b.textContent = "×" + list.filter(n => n === k).length; if (b.textContent !== "×1") box.append(b); return b; });
  const place = () => { const on = $("#stack").checked, seen = {}; cards.forEach((c, i) => { const k = kinds.indexOf(list[i]), n = seen[k] = (seen[k] ?? -1) + 1, col = on ? k : i % 4, row = on ? 1 : Math.floor(i / 4), lean = Math.min(n, 2); c.style.left = col * 25 + "%"; c.style.top = (on ? 100 : row * 123) + "px"; c.style.zIndex = on ? 20 - n : i; c.style.transform = on ? `rotate(${lean * 3}deg)` : "none"; }); badges.forEach((b, k) => { b.style.left = `calc(${k * 25}% + min(13%, 60px))`; b.style.top = "92px"; b.style.opacity = on ? 1 : 0; }); };
  $("#stack").onchange = place; place();
}

// Tilt a foil card.
if ($("#foil")) {
  const c = $("#foil"), made = card("Tidewhale", "x"); c.style.cssText = made.style.cssText; c.innerHTML = made.innerHTML; const range = $("#tilt");
  const tilt = v => { c.style.transform = `rotateY(${v * .26}deg) rotateX(${-Math.abs(v) * .04}deg)`; c.style.setProperty("--x", 50 + v * .5 + "%"); };
  range.oninput = () => tilt(+range.value); tilt(+range.value);
  c.onpointermove = e => { const r = c.parentElement.getBoundingClientRect(), v = Math.max(-100, Math.min(100, (e.clientX - r.left) / r.width * 200 - 100)); range.value = v; tilt(v); };
}
function choose(sel, f) { const l = all(sel); l.forEach(b => b.onclick = () => { l.forEach(x => x.setAttribute("aria-pressed", x === b)); f(b); }); l.forEach(b => b.hasAttribute("aria-pressed") || b.setAttribute("aria-pressed", false)); }
choose("button[data-foil]", b => $("#foil").dataset.foil = b.dataset.foil);

// Do I own it?
if ($("#checked")) {
  const own = { Emberfox: ["You have 2", "Binder “Favorites”, page 3, and one in the trade box."], Glowjelly: ["You don't have it", "Put it on your wishlist, or add it when it's yours."], Voltgoat: ["You have 1", "In the box “Doubles”, behind the divider for its set."] };
  const check = n => { $("#checked").replaceChildren(card(n)); const b = document.createElement("b"), p = document.createElement("p"); [b.textContent, p.textContent] = own[n]; $("#answer").classList.toggle("new", n === "Glowjelly"); $("#answer").replaceChildren(b, p); };
  choose("button[data-check]", b => check(b.dataset.check)); check("Emberfox");
}

// Make a share card.
if ($("#share")) {
  const own = $("#line-own"), write = () => $("#share-line").textContent = own.value; own.oninput = write; write(); $("#share-card").append(card("Moonmoth"));
  choose("button[data-look]", b => $("#share").dataset.look = b.dataset.look); choose("button[data-shape]", b => $("#share").dataset.shape = b.dataset.shape);
}

// Empty spots.
if ($("#line")) {
  const line = $("#line"), arrow = () => { const e = document.createElement("em"); e.textContent = "›"; e.ariaHidden = "true"; return e; }, leaf = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4C10 4 4 9 4 16c0 1 .2 2 .5 3 2-6 6-9 11-10-4 2-7 5-9 10 8 2 14-4 13.5-15Z" fill="#2f8a55"/></svg>';
  const draw = need => { const gap = document.createElement("div"); gap.className = "gap"; gap.innerHTML = need ? "Need" : leaf + "Ferncrown"; line.replaceChildren(card("Fernback"), arrow(), gap); };
  draw(false); choose("[data-need]", b => draw(b.dataset.need === "need"));
}

// A medal that turns.
if ($("#medal")) {
  const m = $("#medal"), steps = [["10", "#f3c79a", "#c17f47", "#7a4520"], ["100", "#fafbfd", "#b4bdca", "#5d6779"], ["500", "#ffefae", "#e2b13a", "#8a5e08"], ["2.5K", "#ffefae", "#e2b13a", "#8a5e08", "#3b78f0"]]; let turn = 0, spin = 0;
  const ring = (r, d) => Array.from({ length: 160 }, (_, i) => { const t = i / 160 * 2 * Math.PI, k = r * (1 - d * (1 - Math.cos(40 * t)) / 2); return (100 + k * Math.sin(t)).toFixed(1) + "," + (100 - k * Math.cos(t)).toFixed(1); }).join(" ");
  const draw = i => { const [n, l, c, d, face] = steps[i]; m.setAttribute("aria-label", `A medal for ${n === "2.5K" ? "2,500" : n} cards`); m.innerHTML = `<svg viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${l}"/><stop offset=".35" stop-color="${c}"/><stop offset=".55" stop-color="${l}"/><stop offset="1" stop-color="${d}"/></linearGradient><linearGradient id="h" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${face || c}"/><stop offset=".5" stop-color="${face ? "#7ea6ff" : l}"/><stop offset="1" stop-color="${face || c}"/></linearGradient></defs><polygon points="${ring(98, .035)}" fill="url(#g)"/><polygon points="${ring(79, .035)}" fill="url(#h)" stroke="${d}" stroke-width="2"/><g fill="${face ? "#fff" : d}"><rect x="85" y="44" width="22" height="31" rx="4"/><rect x="93" y="51" width="22" height="31" rx="4" stroke="${face || c}" stroke-width="3"/><text x="100" y="132" text-anchor="middle" font-family="ui-rounded,system-ui" font-weight="800" font-size="${n.length > 3 ? 42 : 52}">${n}</text></g></svg>`; };
  const show = () => m.style.transform = `rotateY(${turn + spin}deg)`; draw(1);
  choose("[data-medal]", b => { draw(+b.dataset.medal); spin += 360; show(); });
  m.onpointerdown = e => { const x = e.clientX; m.classList.add("held"); m.setPointerCapture(e.pointerId); m.onpointermove = v => { turn = Math.max(-70, Math.min(70, (v.clientX - x) * .5)); show(); }; m.onpointerup = m.onpointercancel = () => { m.onpointermove = null; m.classList.remove("held"); turn = 0; show(); }; };
}

// Find on the page.
if ($("#q")) {
  const parts = all(".part"), toc = $(".toc");
  $("#q").oninput = e => {
    const w = e.target.value.trim(), safe = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); let n = 0;
    parts.forEach(p => { all("mark", p).forEach(m => { const o = m.parentNode; m.replaceWith(m.textContent); o.normalize(); }); const hit = !w || words(p).toLowerCase().includes(w.toLowerCase()); p.hidden = !hit; if (w && hit) { n++; mark(p, new RegExp(safe, "gi")); } });
    toc.hidden = !!w; $("#hits").textContent = !w ? "" : n ? `Found in ${n} ${n === 1 ? "part" : "parts"}` : "Nothing found. Try a shorter word.";
  };
  function words(p) { return all("h2,h3,p,li,td,th,strong", p).filter(x => !x.closest("svg")).map(x => x.textContent).join(" "); }
  function mark(root, re) { const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, n => n.parentElement.closest("svg") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT), nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode); for (const t of nodes) { if (t.data.search(re) < 0) continue; const f = document.createDocumentFragment(); let from = 0; t.data.replace(re, (s, i) => { f.append(t.data.slice(from, i)); const k = document.createElement("mark"); k.textContent = s; f.append(k); from = i + s.length; }); f.append(t.data.slice(from)); t.replaceWith(f); } }
}

all("nav[aria-label=Pages] [aria-current]").forEach(t => { const n = t.parentElement; n.scrollLeft = t.offsetLeft - n.offsetLeft - n.clientWidth / 2 + t.offsetWidth / 2; });

// The how-tos. A scene is a drawing whose parts (data-p) move from step to step.
const W = 360, H = 250, at = (x, y, r = 0, s = 1) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
const part = (id, inner) => `<g data-p="${id}">${inner}</g>`;
function mini(name, w = 60) { const [a, b, , shape] = ART[name], h = w * 1.4; return `<g transform="translate(${-w / 2} ${-h / 2})"><rect width="${w}" height="${h}" rx="${w * .07}" fill="#ffd21f"/><rect x="${w * .05}" y="${w * .05}" width="${w * .9}" height="${h - w * .1}" rx="${w * .04}" fill="${b}"/><rect x="${w * .1}" y="${w * .2}" width="${w * .8}" height="${w * .6}" fill="${a}"/><svg x="${w * .18}" y="${w * .22}" width="${w * .64}" height="${w * .56}" viewBox="0 0 100 88">${shape}</svg><g fill="#141d38" opacity=".5"><rect x="${w * .1}" y="${w * .09}" width="${w * .45}" height="${w * .06}" rx="2"/><rect x="${w * .1}" y="${w * .92}" width="${w * .6}" height="${w * .05}" rx="2"/><rect x="${w * .1}" y="${w * 1.05}" width="${w * .75}" height="${w * .05}" rx="2"/><rect x="${w * .6}" y="${w * 1.22}" width="${w * .28}" height="${w * .06}" rx="2"/></g></g>`; }
const phone = (inner = "", w = 116, h = 212) => `<rect x="${-w / 2 - 5}" y="${-h / 2 - 5}" width="${w + 10}" height="${h + 10}" rx="22" fill="#15171c"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="17" fill="#f4f6fb"/>${inner}`;
const frame = (c, w = 84, h = 112) => { const x = w / 2, y = h / 2, l = 15; return `<path d="M${-x} ${-y + l}V${-y}H${-x + l}M${x - l} ${-y}H${x}V${-y + l}M${x} ${y - l}V${y}H${x - l}M${-x + l} ${y}H${-x}V${y - l}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`; };
const pill = (t, w, bg = "#15171c", fg = "#fff", size = 12) => `<rect x="${-w / 2}" y="-13" width="${w}" height="26" rx="13" fill="${bg}"/><text y="${size * .36}" text-anchor="middle" font-size="${size}" font-weight="650" fill="${fg}">${t}</text>`;
const finger = `<circle r="15" fill="#5b8cff" opacity=".22"/><circle r="15" fill="none" stroke="#fff" stroke-width="5"/><circle r="15" fill="none" stroke="#1e50e5" stroke-width="2.5"/>`;
const hand = `<path d="M-14 60V8c0-9 12-9 12 0v-20c0-9 12-9 12 0v22c0-8 11-8 11 1v6c0-7 10-7 10 2v24c0 12-6 17-6 17Z" fill="#f0b98d" stroke="#c98a5b" stroke-width="2"/>`;
const slot = (x, y, w = 28) => `<rect x="${x - w / 2}" y="${y - w * .7}" width="${w}" height="${w * 1.4}" rx="3" fill="#fff" stroke="#b9c2d6" stroke-width="1.500"/>`;
const grid9 = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => [(i % 3 - 1) * 34, (Math.floor(i / 3) - 1) * 48]);
const off = { opacity: 0 }, on = { opacity: 1 };
const SCENES = {
  scan: { svg: part("card", mini("Emberfox", 74)) + part("flash", `<rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>`) + part("cam", `<rect x="-66" y="-112" width="132" height="224" rx="24" fill="none" stroke="#15171c" stroke-width="9"/>`) + part("grey", frame("#8b95ab", 92, 122)) + part("green", frame("#1f9d57", 92, 122)) + part("name", pill("Emberfox, 98%", 118)),
    steps: [{ card: { t: at(75, 140, -14) }, cam: { t: at(275, 125) }, grey: { t: at(275, 118), ...on }, green: { t: at(275, 118), ...off }, flash: off, name: { t: at(180, 215), ...off } },
      { card: { t: at(180, 118) }, cam: { t: at(180, 125) }, grey: { t: at(180, 118), ...on }, green: { t: at(180, 118), ...off } }, { grey: off, green: on, flash: { opacity: 0, blink: 1 } }, { name: { t: at(180, 208), ...on } }] },
  glare: { svg: part("card", mini("Tidewhale", 110)) + part("spot", `<ellipse rx="30" ry="22" fill="#fff" opacity=".96"/><ellipse rx="42" ry="31" fill="#fff" opacity=".45"/>`) + part("lamp", `<path d="M-20 14 -10-14h20l10 28Z" fill="#d9692b"/><ellipse cy="14" rx="20" ry="5" fill="#ffe9a8"/><path d="M0-14V-40" stroke="#6e7889" stroke-width="5"/>`) + part("bad", pill("Glare on the number", 150, "#b92e41")) + part("good", pill("Clear. Photo taken", 140, "#1b7337")) + part("ring", frame("#1f9d57", 128, 172)),
    steps: [{ card: { t: at(180, 128) }, spot: { t: at(208, 186), ...on }, lamp: { t: at(215, 44) }, bad: { t: at(84, 24), ...on }, good: { t: at(84, 24), ...off }, ring: { t: at(180, 128), ...off } }, { spot: { t: at(262, 186), ...off }, lamp: { t: at(315, 60, 24) }, bad: off }, { good: on, ring: on }] },
  stand: { svg: `<rect y="196" width="${W}" height="54" fill="#c9b391"/>` + part("next", `<g transform="skewX(-28) scale(1 .42)">${mini("Fernback", 70)}</g>`) + part("card", `<g transform="skewX(-28) scale(1 .42)">${mini("Emberfox", 70)}</g>`) + `<path d="M262 206V52H170" fill="none" stroke="#6e7889" stroke-width="9" stroke-linejoin="round"/><rect x="232" y="202" width="62" height="9" rx="4" fill="#6e7889"/><rect x="118" y="44" width="104" height="13" rx="6" fill="#15171c"/>` + part("beam", `<path d="M170 58 128 200h92Z" fill="#5b8cff" opacity=".25"/>`) + part("hand", `<g transform="rotate(-62)">${hand}</g>`) + part("click", pill("Click", 62, "#1b7337")) + part("count", `<text font-size="15" font-weight="700" fill="#1e50e5" text-anchor="middle">1 scanned</text>`),
    steps: [{ card: { t: at(175, 212), ...on }, next: { t: at(-60, 212), ...on }, hand: { t: at(110, 206) }, beam: off, click: { t: at(60, 60), ...off }, count: { t: at(60, 104), ...off } }, { hand: { t: at(-70, 206) }, beam: on, click: on }, { hand: { t: at(110, 206) }, beam: off, click: off, count: on, card: { t: at(330, 226), ...off } }, { next: { t: at(175, 212) } }] },
  version: { svg: part("ask", phone(`<text y="-66" text-anchor="middle" font-size="12" font-weight="700" fill="#121316">Which version?</text><g transform="translate(0 -12)">${mini("Moonmoth", 48)}</g><g transform="translate(0 56)">${pill("Show me the differences", 142, "#1e50e5", "#fff", 11)}</g>`, 156)) + part("card", mini("Moonmoth", 104) + `<clipPath id="art"><rect x="-41.500" y="-52" width="83" height="62"/></clipPath><g clip-path="url(#art)">` + part("shine", `<path d="M-30-80h34L-20 80h-34Z" fill="#fff" opacity=".6"/><path d="M12-80h16L4 80h-16Z" fill="#ffe45f" opacity=".6"/>`) + "</g>") + part("a", `<g transform="translate(0 -12)">${mini("Moonmoth", 62)}</g><text y="52" text-anchor="middle" font-size="13" font-weight="650" fill="#1e50e5">Normal</text>`) + part("b", `<g transform="translate(0 -12)">${mini("Moonmoth", 62)}<path d="M-25-31h20l-14 37h-6ZM4-31h8L-2 6h-8Z" fill="#fff" opacity=".7"/></g><text y="52" text-anchor="middle" font-size="13" font-weight="650" fill="#1e50e5">Holo</text>`) + part("pick", `<rect x="-40" y="-64" width="80" height="126" rx="10" fill="none" stroke="#1f9d57" stroke-width="5"/>`) + part("tap", finger),
    steps: [{ ask: { t: at(180, 125), ...on }, card: { t: at(180, 125), ...off }, shine: { t: at(-80, 0) }, a: { t: at(110, 125), ...off }, b: { t: at(250, 125), ...off }, pick: { t: at(250, 125), ...off }, tap: { t: at(238, 190), ...on } }, { ask: off, tap: off, card: { t: at(180, 125, 8), ...on }, shine: { t: at(80, 0) } }, { card: { t: at(180, 125, 0, .6), ...off }, a: on, b: on, pick: on, tap: { t: at(270, 140), ...on } }] },
  copies: { svg: part("c4", mini("Voltgoat", 82)) + part("c3", mini("Voltgoat", 82)) + part("c2", mini("Voltgoat", 82)) + part("card", mini("Voltgoat", 82)) + part("ring", frame("#1f9d57", 100, 134)) + part("pad", `<rect x="-58" y="-84" width="116" height="168" rx="16" fill="#15171c"/><text y="-52" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">4</text>` + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<rect x="${(n - 1) % 3 * 34 - 49}" y="${Math.floor((n - 1) / 3) * 36 - 34}" width="30" height="30" rx="8" fill="${n === 4 ? "#1e50e5" : "#3a3f4a"}"/><text x="${(n - 1) % 3 * 34 - 34}" y="${Math.floor((n - 1) / 3) * 36 - 14}" text-anchor="middle" font-size="14" font-weight="600" fill="#fff">${n}</text>`).join("")) + part("badge", pill("×4", 46, "#15171c", "#fff", 15)) + part("tap", finger),
    steps: [{ card: { t: at(180, 125) }, c2: { t: at(180, 125) }, c3: { t: at(180, 125) }, c4: { t: at(180, 125) }, ring: { t: at(180, 125), ...on }, pad: { t: at(262, 135, 0, .8), ...off }, badge: { t: at(215, 66), ...off }, tap: { t: at(300, 230), ...off } }, { card: { t: at(105, 125) }, c2: { t: at(105, 125) }, c3: { t: at(105, 125) }, c4: { t: at(105, 125) }, ring: { t: at(105, 125), ...off }, pad: { t: at(250, 125), ...on }, tap: { t: at(218, 144), ...on } }, { pad: { t: at(262, 135, 0, .8), ...off }, tap: off, card: { t: at(180, 128) }, c2: { t: at(184, 128, 4) }, c3: { t: at(188, 128, 8) }, c4: { t: at(192, 129, 12) }, badge: on }] },
  page: { svg: part("real", `<rect x="-60" y="-80" width="120" height="160" rx="8" fill="#26345f"/>` + grid9.map(([x, y], i) => `<g transform="translate(${x} ${y})">${mini(NAMES[i], 29)}</g>`).join("") + part("glare", `<path d="M-60-20 20-80h34L-60 14Z" fill="#fff" opacity=".85"/>`)) + part("cam", `<rect x="-72" y="-98" width="144" height="196" rx="20" fill="none" stroke="#15171c" stroke-width="8"/>`) + part("app", phone(`<text y="-84" text-anchor="middle" font-size="11" font-weight="700" fill="#121316">Page 3</text>` + grid9.map(([x, y]) => slot(x, y + 2)).join("") + `<g data-p="fill">${grid9.map(([x, y], i) => `<g transform="translate(${x} ${y + 2})">${mini(NAMES[i], 28)}</g>`).join("")}</g><g data-p="btn" >${`<g transform="translate(0 88)">${pill("Scan this page", 92, "#1e50e5", "#fff", 10)}</g>`}</g>`)) + part("tap", finger),
    steps: [{ real: { t: at(85, 125) }, cam: { t: at(85, 125, 0, 1.15), ...off }, glare: { opacity: 1, t: at(0, 0) }, app: { t: at(262, 125) }, fill: off, btn: on, tap: { t: at(306, 214), ...on } }, { tap: off, cam: { t: at(85, 125), ...on } }, { cam: { t: at(92, 121, 7) }, glare: { opacity: 0, t: at(46, 40) } }, { cam: { t: at(85, 125, 0, 1.15), ...off }, fill: on, btn: off }] },
  putback: { svg: part("lib", phone(`<text y="-84" text-anchor="middle" font-size="11" font-weight="700" fill="#121316">Library</text>` + grid9.slice(0, 6).map(([x, y], i) => slot(x, y + 2) + (i === 4 ? "" : `<g transform="translate(${x} ${y + 2})">${mini(NAMES[i], 28)}</g>`)).join(""))) + part("bin", phone(`<text y="-84" text-anchor="middle" font-size="10" font-weight="700" fill="#121316">Recently Deleted</text><text y="50" text-anchor="middle" font-size="10" fill="#555b66">30 days left</text><g data-p="back" ><g transform="translate(0 80)">${pill("Put back", 74, "#1e50e5", "#fff", 10)}</g></g>`)) + part("card", mini("Rockling", 28)) + part("tap", finger),
    steps: [{ lib: { t: at(95, 125) }, bin: { t: at(265, 125), opacity: .35 }, back: off, card: { t: at(95, 127) }, tap: { t: at(104, 140), ...on } }, { bin: on, tap: off, card: { t: at(265, 114, 0, 2.1) } }, { back: on, tap: { t: at(300, 206), ...on }, card: { t: at(95, 127), late: 700 } }] },
  backup: { svg: part("old", phone(`<text y="-62" text-anchor="middle" font-size="10" font-weight="700" fill="#121316">Old phone</text>` + grid9.map(([x, y], i) => `<g transform="translate(${x * .72} ${y * .72 + 10})">${mini(NAMES[i], 20)}</g>`).join(""), 84, 160)) + part("cloud", `<path d="M-36 22h70c22 0 24-28 4-32 0-26-36-32-46-10-18-6-32 6-28 20-20 2-18 22 0 22Z" fill="#fff" stroke="#1e50e5" stroke-width="3"/>`) + part("new", phone(`<text y="-62" text-anchor="middle" font-size="10" font-weight="700" fill="#121316">New phone</text>` + grid9.map(([x, y]) => slot(x * .72, y * .72 + 10, 20)).join("") + `<g data-p="all">${grid9.map(([x, y], i) => `<g transform="translate(${x * .72} ${y * .72 + 10})">${mini(NAMES[i], 20)}</g>`).join("")}</g>`, 84, 160)) + part("file", `<path d="M-19-25h26l12 12v38h-38Z" fill="#ffd21f" stroke="#141d38" stroke-width="2.500"/><path d="M-10 0h20M-10 9h20" stroke="#141d38" stroke-width="3"/>`),
    steps: [{ old: { t: at(62, 125) }, cloud: { t: at(180, 90), opacity: .4 }, new: { t: at(298, 125), opacity: .35 }, all: off, file: { t: at(62, 135), ...on } }, { cloud: on, file: { t: at(180, 92) } }, { new: on, file: { t: at(298, 135) } }, { all: on, file: { t: at(298, 135, 0, .3), ...off } }] },
};
const playing = new Set();
all(".how").forEach(fig => {
  const scene = SCENES[fig.dataset.how], items = all("li", fig); if (!scene) return; let step = 0, timer, seen = false, held = calm;
  fig.classList.add("on"); $s(fig, ".stagebox").innerHTML = `<svg class="scene" viewBox="0 0 ${W} ${H}">${scene.svg}</svg>`.replaceAll('id="art"', `id="art-${fig.dataset.how}"`).replaceAll("url(#art)", `url(#art-${fig.dataset.how})`);
  const buttons = items.map((li, i) => { const b = document.createElement("button"), s = document.createElement("span"); b.type = "button"; s.append(...li.childNodes); b.append(s); li.append(b); b.onclick = () => { hold(true); go(i); }; return b; });
  const pause = document.createElement("button"); pause.type = "button"; pause.className = "pause"; pause.onclick = () => hold(!held); $s(fig, "figcaption").append(pause);
  const parts = {}; all("[data-p]", fig).forEach(p => (parts[p.dataset.p] = p));
  function go(i) {
    step = i; const state = {}; scene.steps.slice(0, i + 1).forEach((s, n) => Object.entries(s).forEach(([k, v]) => { const { blink, late, ...keep } = v; state[k] = { ...state[k], ...keep, ...(n === i ? { blink, late } : {}) }; }));
    for (const [k, v] of Object.entries(state)) { const p = parts[k]; p.style.transitionDelay = v.late ? v.late + "ms" : ""; if (v.t) p.style.transform = v.t; if (v.opacity !== undefined) p.style.opacity = v.opacity; if (v.blink && !calm) p.animate([{ opacity: .9 }, { opacity: 0 }], 500); }
    buttons.forEach((b, n) => n === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")); clearTimeout(timer); if (!held && seen) timer = setTimeout(() => go((step + 1) % items.length), i === items.length - 1 ? 3600 : 2600);
  }
  function hold(h) { held = h; pause.textContent = h ? "Play" : "Pause"; clearTimeout(timer); if (!h) go((step + 1) % items.length); }
  pause.textContent = held ? "Play" : "Pause"; go(0);
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; clearTimeout(timer); if (seen && !held) timer = setTimeout(() => go((step + 1) % items.length), 1600); }, { threshold: .4 }).observe(fig);
});
function $s(r, q) { return r.querySelector(q); }

// The contents list shows where you are.
if ($(".toc")) { const links = all(".toc a"); const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("here", a.hash === "#" + e.target.id)); }), { rootMargin: "-80px 0px -65% 0px" }); all(".part h2").forEach(h => io.observe(h)); }
