// Nur Quran — Fasa 1: Al-Quran 30 juzuk, tajwid berwarna, terjemahan Melayu, tulisan besar, penanda.
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩", arNum = n => String(n).replace(/\d/g, d => AR_DIGITS[d]);

// ---------- simpanan (localStorage, selamat jika tiada) ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem("nq." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("nq." + k, JSON.stringify(v)); } catch {} },
};
const DEF = { ar: 38, tr: 20, ui: 1, tajwid: true, terj: true, gelap: null, kontras: false, ulang: 1, laju: 1, ikut: true, bism: true };
const cfg = Object.assign({}, DEF, store.get("cfg", {}));
let marks = store.get("tanda", []);           // [{s, a, t}]
let last = store.get("akhir", null);          // {s, a, j?}

// ---------- data ----------
let IDX = null;
const cache = new Map();
const loadIndex = async () => IDX ??= await (await fetch("data/index.json")).json();
const loadSurah = async n => {
  if (!cache.has(n)) cache.set(n, fetch("data/s/" + String(n).padStart(3, "0") + ".json").then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }));
  return cache.get(n);
};
const surah = n => IDX.surahs[n - 1];

// ---------- tajwid: "[q[د]" -> <span class=q>د</span>, dengan ZWJ supaya huruf kekal bersambung ----------
const HARAKAT = /[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/;
const RIGHT_ONLY = "اأإآٱٲٳٵدذرزوؤةۄۅۆۇۈۉۊۋۏ";   // huruf yang tidak bersambung ke kiri
const NON_JOIN = "ءۥۦ ";
const baseEnd = s => { for (let i = s.length - 1; i >= 0; i--) if (!HARAKAT.test(s[i])) return s[i]; return ""; };
const baseStart = s => { for (const c of s) if (!HARAKAT.test(c) || c === "\u0640") return c; return ""; };
const isAr = c => c >= "\u0620" && c <= "\u06FF";
const joinsLeft = c => c === "\u0640" || (isAr(c) && !RIGHT_ONLY.includes(c) && !NON_JOIN.includes(c));
const joinsRight = c => c === "\u0640" || (isAr(c) && !NON_JOIN.includes(c) && !HARAKAT.test(c));
function tajwid(src, colour) {
  // parse ke senarai segmen {text, cls}
  const segs = [], stack = [];
  let buf = "";
  const flush = () => { if (buf) segs.push({ text: buf, cls: stack.at(-1) || "" }); buf = ""; };
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === "[" && /[a-z]/.test(src[i + 1] || "") && src[i + 2] === "[") { flush(); stack.push(src[i + 1]); i += 2; }
    else if (c === "]" && stack.length) { flush(); stack.pop(); }
    else buf += c;
  }
  flush();
  if (!colour) return esc(segs.map(s => s.text).join(""));
  // ZWJ di sempadan segmen bila dua huruf patut bersambung
  for (let k = 0; k < segs.length - 1; k++) {
    const a = segs[k], b = segs[k + 1];
    if (a.cls === b.cls) continue;
    const e = baseEnd(a.text), s = baseStart(b.text);
    if (a.text.at(-1) !== " " && joinsLeft(e) && joinsRight(s)) { a.text += "\u200D"; b.text = "\u200D" + b.text; }
  }
  return segs.map(s => s.cls ? `<span class="${s.cls}">${esc(s.text)}</span>` : esc(s.text)).join("");
}
const plain = src => tajwid(src, false).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const LEGEND = [
  ["n", "--t-mad2", "Mad 2 harakat", "Mad Asli (Mad Tabi'i): panjangkan 2 harakat."],
  ["p", "--t-mad", "Mad 4–6 harakat", "Mad Far'i: Mad Wajib Muttasil dan Mad Jaiz Munfasil (4–5 harakat), Mad Lazim (6 harakat), Mad 'Aridh Lissukun (2, 4 atau 6 harakat)."],
  ["q", "--t-qal", "Qalqalah", "Huruf ق ط ب ج د yang bersukun atau diwaqafkan: bunyinya dipantulkan."],
  ["g", "--t-ghn", "Dengung", "Dengung 2 harakat: Ghunnah (نّ مّ), Ikhfa' Haqiqi, Iqlab, Idgham Maal Ghunnah, Ikhfa' Syafawi dan Idgham Mithlain (Syafawi)."],
  ["u", "--t-idg", "Idgham tanpa dengung", "Huruf dimasukkan ke huruf seterusnya tanpa dengung: Idgham Bila Ghunnah (ل ر), Idgham Mutajanisain dan Mutaqaribain."],
  ["h", "--t-sil", "Tidak dibaca", "Huruf yang tidak dibunyikan: Hamzah Wasal di tengah bacaan, Alif Lam Syamsiah dan huruf yang senyap."],
];

// ---------- tetapan ----------
function applyCfg() {
  const r = document.documentElement.style;
  r.setProperty("--ar", cfg.ar + "px"); r.setProperty("--tr", cfg.tr + "px"); r.setProperty("--s", cfg.ui);
  const dark = cfg.gelap ?? matchMedia("(prefers-color-scheme: dark)").matches;
  document.body.classList.toggle("dark", dark);
  document.body.classList.toggle("contrast", cfg.kontras);
  document.body.classList.toggle("noterj", !cfg.terj);
  document.querySelectorAll(".ar.tjx").forEach(el => el.classList.toggle("tj", cfg.tajwid));
  document.querySelector('meta[name=theme-color]').content = dark ? "#0c1210" : "#0e6b4a";
  $("vAr").textContent = cfg.ar + "px"; $("vTr").textContent = cfg.tr + "px"; $("vUi").textContent = Math.round(cfg.ui * 100) + "%";
  $("sAr").value = cfg.ar; $("sTr").value = cfg.tr; $("sUi").value = cfg.ui;
  $("oTajwid").classList.toggle("on", cfg.tajwid); $("oTerj").classList.toggle("on", cfg.terj);
  $("oGelap").classList.toggle("on", dark); $("oKontras").classList.toggle("on", cfg.kontras);
  $("oIkut").classList.toggle("on", cfg.ikut); $("oBism").classList.toggle("on", cfg.bism);
  document.querySelectorAll("#sUlang button").forEach(b => b.classList.toggle("on", +b.dataset.v === cfg.ulang));
  document.querySelectorAll("#sLaju button").forEach(b => b.classList.toggle("on", +b.dataset.v === cfg.laju));
  $("pUlang").textContent = "🔁 " + (cfg.ulang ? cfg.ulang + "x" : "∞"); $("pUlang").classList.toggle("on", cfg.ulang !== 1);
  $("pLaju").textContent = cfg.laju + "x"; $("pLaju").classList.toggle("on", cfg.laju !== 1);
}
const saveCfg = () => { store.set("cfg", cfg); applyCfg(); };
for (const [id, key, num] of [["sAr", "ar", 1], ["sTr", "tr", 1], ["sUi", "ui", 1]]) $(id).addEventListener("input", e => { cfg[key] = +e.target.value; saveCfg(); });
for (const [id, key] of [["oTajwid", "tajwid"], ["oTerj", "terj"], ["oKontras", "kontras"]]) $(id).addEventListener("click", () => { cfg[key] = !cfg[key]; saveCfg(); });
for (const [id, key] of [["oIkut", "ikut"], ["oBism", "bism"]]) $(id).addEventListener("click", () => { cfg[key] = !cfg[key]; saveCfg(); });
for (const [id, key] of [["sUlang", "ulang"], ["sLaju", "laju"]]) $(id).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; cfg[key] = +b.dataset.v; saveCfg(); player.rate(); });
$("oGelap").addEventListener("click", () => { cfg.gelap = !document.body.classList.contains("dark"); saveCfg(); });

// ---------- toast & sheet ----------
let toastT;
const toast = msg => { const t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 2200); };
const openSheet = html => { $("sheet").innerHTML = html; $("sheet").hidden = $("sheetBg").hidden = false; $("sheet").querySelector("button")?.focus(); };
const closeSheet = () => { $("sheet").hidden = $("sheetBg").hidden = true; };
$("sheetBg").addEventListener("click", closeSheet);
$("sheet").addEventListener("click", e => { if (e.target.closest("[data-close]")) closeSheet(); });
addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

// ---------- tarikh ----------
const HARI = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
const BULAN = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
const HIJRI = ["Muharram", "Safar", "Rabiulawal", "Rabiulakhir", "Jamadilawal", "Jamadilakhir", "Rejab", "Syaaban", "Ramadan", "Syawal", "Zulkaedah", "Zulhijjah"];
function tarikh() {
  const d = new Date();
  $("tarikh").textContent = HARI[d.getDay()] + ", " + d.getDate() + " " + BULAN[d.getMonth()];
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(d).map(x => [x.type, x.value]));
    $("hijri").textContent = parseInt(p.day) + " " + HIJRI[parseInt(p.month) - 1] + " " + parseInt(p.year) + "H";
  } catch { $("hijri").textContent = ""; }
}

// ---------- UTAMA ----------
async function renderHome() {
  tarikh();
  await loadIndex();
  const sb = $("sambung");
  if (last) { const s = surah(last.s); sb.href = last.j ? `#j-${last.j}-${last.s}-${last.a}` : `#s-${last.s}-${last.a}`; sb.textContent = `▶ Sambung bacaan · ${s.ms} ayat ${last.a}`; }
  else { sb.href = "#s-1"; sb.textContent = "📖 Mula membaca · Al-Fatihah"; }
  const start = new Date(new Date().getFullYear(), 0, 0), doy = Math.floor((Date.now() - start) / 864e5);
  const [sn, an, tema, renung] = HARIAN[doy % HARIAN.length];
  const ay = (await loadSurah(sn))[an - 1];
  $("harian").innerHTML = `<div class="lbl">✨ Ayat hari ini · ${esc(tema)}</div>
    <div class="ar tjx ${cfg.tajwid ? "tj" : ""}">${tajwid(ay[0], true)}</div>
    <div class="tr">${esc(ay[1])}</div>
    <div class="ref muted"><a href="#s-${sn}-${an}">${esc(surah(sn).ms)} ${sn}:${an} ›</a></div>
    <p>${esc(renung)}</p>`;
  $("pilihan").innerHTML = [1, 18, 36, 55, 56, 67, 112].map(n => `<a href="#s-${n}">${esc(surah(n).ms)}</a>`).join("");
}

// ---------- SENARAI ----------
let qView = "surah";
$("qSeg").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; qView = b.dataset.v; renderList(); });
$("cari").addEventListener("input", () => renderList());
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
async function renderList() {
  await loadIndex();
  document.querySelectorAll("#qSeg button").forEach(b => b.classList.toggle("on", b.dataset.v === qView));
  $("cari").hidden = qView !== "surah";
  const out = $("senarai");
  if (qView === "surah") {
    const q = $("cari").value.trim(), m = q.match(/^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/);
    if (m && surah(+m[1]) && +m[2] >= 1 && +m[2] <= surah(+m[1]).c) {
      out.innerHTML = `<a href="#s-${+m[1]}-${+m[2]}"><span class="no">${+m[1]}</span><span class="nm">Pergi ke ${esc(surah(+m[1]).ms)} ayat ${+m[2]}</span></a>`;
      return;
    }
    const nq = norm(q);
    const rows = IDX.surahs.filter(s => !nq || String(s.n) === q || norm(s.ms).includes(nq) || norm(s.ms).replace(/^(al|an|ar|as|asy|at|az|ad)/, "").startsWith(nq));
    out.innerHTML = rows.map(s => `<a href="#s-${s.n}" class="${last && last.s === s.n && !last.j ? "last" : ""}"><span class="no">${s.n}</span>
      <span class="nm">${esc(s.ms)}<small>${s.c} ayat · ${s.t} · Juz ${s.j}${last && last.s === s.n && !last.j ? " · terakhir dibaca" : ""}</small></span><span class="ar">${esc(s.ar)}</span></a>`).join("")
      || `<div class="empty muted">Tiada surah dijumpai.</div>`;
  } else if (qView === "juz") {
    out.innerHTML = IDX.juz.map(([s, a], i) => `<a href="#j-${i + 1}" class="${last && last.j === i + 1 ? "last" : ""}"><span class="no">${i + 1}</span>
      <span class="nm">Juz ${i + 1}<small>Bermula ${esc(surah(s).ms)} ayat ${a}${last && last.j === i + 1 ? " · terakhir dibaca" : ""}</small></span></a>`).join("");
  } else {
    if (!marks.length) { out.innerHTML = `<div class="empty muted">🔖 Belum ada penanda.<br>Tekan 🔖 pada mana-mana ayat untuk simpan di sini.</div>`; return; }
    const rows = await Promise.all([...marks].sort((x, y) => y.t - x.t).map(async m => ({ m, ay: (await loadSurah(m.s))[m.a - 1] })));
    out.innerHTML = rows.map(({ m, ay }) => `<a href="#s-${m.s}-${m.a}"><span class="no">🔖</span>
      <span class="nm">${esc(surah(m.s).ms)} ${m.s}:${m.a}<small>${esc(ay[1].slice(0, 90))}${ay[1].length > 90 ? "…" : ""}</small></span></a>`).join("");
  }
}

// ---------- BACA ----------
let observer = null, current = null;   // {mode: "s"|"j", n}
const isMarked = (s, a) => marks.some(m => m.s === s && m.a === a);
function ayahHtml(sn, an, ay, juzMode) {
  const sajdah = IDX.sajdah.some(([s, a]) => s === sn && a === an);
  return `<article class="ayah" id="a-${sn}-${an}" data-s="${sn}" data-a="${an}">
    <div class="ar tjx ${cfg.tajwid ? "tj" : ""}">${tajwid(ay[0], true)} <span class="num">${arNum(an)}</span></div>
    ${sajdah ? `<span class="sajdah">۩ Ayat sajdah</span>` : ""}
    <div class="tr">${esc(ay[1])}</div>
    <div class="tools"><button data-act="dengar" aria-label="Dengar ayat ${an}">▶</button><span class="ref">${juzMode ? esc(surah(sn).ms) + " " : ""}${sn}:${an}</span>
      <button data-act="salin" aria-label="Salin ayat ${an}">📋 Salin</button>
      <button data-act="tanda" class="${isMarked(sn, an) ? "on" : ""}" aria-label="Penanda ayat ${an}" aria-pressed="${isMarked(sn, an)}">🔖</button></div>
  </article>`;
}
function headHtml(sn) {
  const s = surah(sn);
  return `<div class="surah-head"><div class="ar">${esc(s.ar)}</div><b>${esc(s.ms)}</b> · <span class="muted">${s.c} ayat · ${s.t}</span></div>` +
    (sn !== 1 && sn !== 9 ? `<div class="ar bism tjx ${cfg.tajwid ? "tj" : ""}">${tajwid(IDX.bismillah, true)}</div>` : "");
}
async function renderReader(mode, n, goS, goA) {
  await loadIndex();
  const box = $("ayat");
  const same = current && current.mode === mode && current.n === n;
  if (!same) {
    player.stop();
    current = { mode, n };
    box.innerHTML = `<div class="loading">Memuatkan…</div>`;
    $("bPager").innerHTML = "";
    let html = "", title, sub;
    try {
      if (mode === "s") {
        const s = surah(n), ayat = await loadSurah(n);
        title = s.ms; sub = `Surah ${n} · ${s.c} ayat · Juz ${s.j}`;
        html = headHtml(n) + ayat.map((ay, i) => ayahHtml(n, i + 1, ay, false)).join("");
        $("bPager").innerHTML = (n > 1 ? `<a class="btn ghost" href="#s-${n - 1}">‹ ${esc(surah(n - 1).ms)}</a>` : "") + (n < 114 ? `<a class="btn" href="#s-${n + 1}">${esc(surah(n + 1).ms)} ›</a>` : "");
      } else {
        const [s0, a0] = IDX.juz[n - 1], [s1, a1] = n < 30 ? IDX.juz[n] : [115, 1];
        title = "Juz " + n; sub = `${surah(s0).ms} ${s0}:${a0} – ${n < 30 ? (a1 > 1 ? surah(s1).ms + " " + s1 + ":" + (a1 - 1) : surah(s1 - 1).ms) : "An-Nas"}`;
        for (let sn = s0; sn <= Math.min(s1, 114); sn++) {
          const ayat = await loadSurah(sn), from = sn === s0 ? a0 : 1, to = sn === s1 ? a1 - 1 : ayat.length;
          if (to < from) continue;
          if (from === 1) html += headHtml(sn);
          for (let a = from; a <= to; a++) html += ayahHtml(sn, a, ayat[a - 1], true);
        }
        $("bPager").innerHTML = (n > 1 ? `<a class="btn ghost" href="#j-${n - 1}">‹ Juz ${n - 1}</a>` : "") + (n < 30 ? `<a class="btn" href="#j-${n + 1}">Juz ${n + 1} ›</a>` : "");
      }
    } catch (e) {
      box.innerHTML = `<div class="loading">Tidak dapat memuatkan ayat. Semak sambungan internet, kemudian cuba lagi.</div>`;
      current = null; return;
    }
    $("bTajuk").textContent = title; $("bSub").textContent = sub;
    box.innerHTML = html;
    watchReading();
  }
  const target = goS && goA ? $(`a-${goS}-${goA}`) : null;
  if (target) { target.scrollIntoView({ block: "start" }); target.classList.remove("flash"); void target.offsetWidth; target.classList.add("flash"); }
  else if (!same) $("bScr").scrollTop = 0;
}
// Simpan ayat teratas yang kelihatan sebagai "terakhir dibaca"
function watchReading() {
  observer?.disconnect();
  let t;
  observer = new IntersectionObserver(() => {
    clearTimeout(t);
    t = setTimeout(() => {
      const top = $("bScr").getBoundingClientRect().top;
      const el = [...document.querySelectorAll("#ayat .ayah")].find(x => x.getBoundingClientRect().bottom > top + 40);
      if (!el || !current) return;
      last = { s: +el.dataset.s, a: +el.dataset.a, ...(current.mode === "j" ? { j: current.n } : {}) };
      store.set("akhir", last);
    }, 400);
  }, { root: $("bScr"), threshold: [0, 1] });
  document.querySelectorAll("#ayat .ayah").forEach(el => observer.observe(el));
}
$("ayat").addEventListener("click", async e => {
  const b = e.target.closest("button[data-act]"); if (!b) return;
  const el = b.closest(".ayah"), s = +el.dataset.s, a = +el.dataset.a;
  if (b.dataset.act === "dengar") { player.tapAyah(s, a); return; }
  if (b.dataset.act === "tanda") {
    const on = !isMarked(s, a);
    marks = on ? [...marks, { s, a, t: Date.now() }] : marks.filter(m => !(m.s === s && m.a === a));
    store.set("tanda", marks);
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    toast(on ? "🔖 Penanda disimpan" : "Penanda dibuang");
  } else {
    const ay = (await loadSurah(s))[a - 1];
    const text = `${plain(ay[0])}\n\n${ay[1]}\n\n(${surah(s).ms} ${s}:${a})`;
    try { await navigator.clipboard.writeText(text); toast("📋 Ayat disalin"); } catch { toast("Tidak dapat menyalin"); }
  }
});
$("legend").innerHTML = LEGEND.map(([k, v, name]) => `<button data-k="${k}"><span class="dot" style="background:var(${v})"></span>${name}</button>`).join("");
$("legend").addEventListener("click", e => {
  if (!e.target.closest("button")) return;
  openSheet(`<h3>🎨 Warna tajwid</h3>` + LEGEND.map(([k, v, name, desc]) => `<div class="row"><span class="dot" style="background:var(${v});margin-top:.45em"></span><div><b>${name}</b><br><span class="muted">${desc}</span></div></div>`).join("") +
    `<p class="muted small">Warna ialah panduan. Belajar tajwid bersama guru untuk sebutan yang tepat.</p><button class="btn" data-close>Faham</button>`);
});
$("bSaiz").addEventListener("click", () => openSheet(`<h3>🔠 Saiz tulisan</h3>
  <div class="set"><label>Arab</label><div class="pager"><button class="btn ghost" data-z="ar,-4">A−</button><button class="btn" data-z="ar,4">A+</button></div>
  <label>Terjemahan</label><div class="pager"><button class="btn ghost" data-z="tr,-2">A−</button><button class="btn" data-z="tr,2">A+</button></div></div>
  <button class="btn ghost" data-close>Tutup</button>`));
$("sheet").addEventListener("click", e => {
  const z = e.target.closest("[data-z]"); if (!z) return;
  const [k, d] = z.dataset.z.split(","), lim = k === "ar" ? [28, 72] : [16, 34];
  cfg[k] = Math.max(lim[0], Math.min(lim[1], cfg[k] + +d)); saveCfg(); toast((k === "ar" ? "Arab " : "Terjemahan ") + cfg[k] + "px");
});

// ---------- AUDIO: Mishary Alafasy, satu fail setiap ayat ----------
const pad3 = n => String(n).padStart(3, "0");
const AUDIO_SRC = [
  (s, a) => `https://everyayah.com/data/Alafasy_128kbps/${pad3(s)}${pad3(a)}.mp3`,
  (s, a) => `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${IDX.surahs.slice(0, s - 1).reduce((t, x) => t + x.c, 0) + a}.mp3`,
];
const player = (() => {
  const au = new Audio();
  au.preload = "auto";
  let list = [], i = -1, rep = 0, bism = false, srcTry = 0, active = false;
  const cur = () => list[i];
  const elOf = ([s, a]) => $(`a-${s}-${a}`);
  const setBtn = () => { const playing = active && !au.paused; $("pPlay").textContent = playing ? "⏸" : "▶"; $("pPlay").setAttribute("aria-label", playing ? "Jeda" : "Main");
    document.querySelectorAll(".ayah .tools button[data-act=dengar]").forEach(b => (b.textContent = "▶"));
    if (active && cur()) { const b = elOf(cur())?.querySelector("button[data-act=dengar]"); if (b) b.textContent = playing ? "⏸" : "▶"; } };
  const info = txt => ($("pInfo").textContent = txt);
  const label = () => { const [s, a] = cur(); return `${surah(s).ms} ${s}:${a}` + (bism ? " · Bismillah" : cfg.ulang !== 1 ? ` · ulang ${rep + 1}/${cfg.ulang || "∞"}` : ""); };
  function load(s, a) {
    srcTry = 0;
    au.src = AUDIO_SRC[0](s, a); au.playbackRate = cfg.laju;
    au.play().catch(() => {});
  }
  function begin(withBism = true) {
    const [s, a] = cur();
    bism = withBism && cfg.bism && a === 1 && s !== 1 && s !== 9;
    document.querySelectorAll(".ayah.playing").forEach(x => x.classList.remove("playing"));
    const el = elOf(cur());
    if (el) { el.classList.add("playing"); if (cfg.ikut) el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    last = { s, a, ...(current?.mode === "j" ? { j: current.n } : {}) }; store.set("akhir", last);
    bism ? load(1, 1) : load(s, a);
    info(label()); meta();
  }
  function meta() {
    if (!("mediaSession" in navigator) || !cur()) return;
    const [s, a] = cur();
    try { navigator.mediaSession.metadata = new MediaMetadata({ title: `${surah(s).ms} ${s}:${a}`, artist: "Mishary Alafasy", album: "Nur Quran", artwork: [{ src: "icon-512.png", sizes: "512x512", type: "image/png" }] }); } catch {}
  }
  function startFrom(s, a) {
    list = [...document.querySelectorAll("#ayat .ayah")].map(el => [+el.dataset.s, +el.dataset.a]);
    i = list.findIndex(([x, y]) => x === s && y === a); if (i < 0) return;
    rep = 0; active = true; begin(true);
  }
  function step(d) {
    if (!active) return;
    const j = i + d; if (j < 0 || j >= list.length) return;
    i = j; rep = 0; begin(true);
  }
  function topVisible() {
    const top = $("bScr").getBoundingClientRect().top;
    const el = [...document.querySelectorAll("#ayat .ayah")].find(x => x.getBoundingClientRect().bottom > top + 40);
    return el ? [+el.dataset.s, +el.dataset.a] : null;
  }
  au.addEventListener("ended", () => {
    if (!active) return;
    if (bism) { bism = false; const [s, a] = cur(); load(s, a); info(label()); return; }
    rep++;
    if (cfg.ulang === 0 || rep < cfg.ulang) { au.currentTime = 0; au.play().catch(() => {}); info(label()); return; }
    if (i + 1 >= list.length) { stop(); info("Selesai ✓"); toast("✓ Selesai dibaca"); return; }
    i++; rep = 0; begin(true);
  });
  au.addEventListener("error", () => {
    if (!active || !au.src) return;
    const [s, a] = bism ? [1, 1] : cur();
    if (++srcTry < AUDIO_SRC.length) { au.src = AUDIO_SRC[srcTry](s, a); au.playbackRate = cfg.laju; au.play().catch(() => {}); return; }
    stop(); info("Audio tidak dapat dimainkan"); toast("Audio tidak dapat dimainkan. Semak sambungan internet.");
  });
  au.addEventListener("waiting", () => active && ($("pPlay").textContent = "⏳"));
  au.addEventListener("playing", () => { au.playbackRate = cfg.laju; setBtn(); });
  au.addEventListener("pause", setBtn);
  au.addEventListener("play", setBtn);
  function stop() {
    active = false; au.pause(); au.removeAttribute("src"); au.load();
    document.querySelectorAll(".ayah.playing").forEach(x => x.classList.remove("playing"));
    setBtn(); info("Tekan ▶ untuk dengar");
  }
  function toggle() {
    if (active) { au.paused ? au.play().catch(() => {}) : au.pause(); return; }
    const p = topVisible(); if (p) startFrom(...p);
  }
  if ("mediaSession" in navigator) {
    const ms = navigator.mediaSession;
    try { ms.setActionHandler("play", () => au.play()); ms.setActionHandler("pause", () => au.pause());
      ms.setActionHandler("previoustrack", () => step(-1)); ms.setActionHandler("nexttrack", () => step(1)); } catch {}
  }
  return {
    stop,
    rate() { au.playbackRate = cfg.laju; if (active && cur()) info(label()); },
    tapAyah(s, a) { const c = cur(); if (active && c && c[0] === s && c[1] === a) toggle(); else startFrom(s, a); },
    toggle, step,
  };
})();
$("pPlay").addEventListener("click", () => player.toggle());
$("pPrev").addEventListener("click", () => player.step(-1));
$("pNext").addEventListener("click", () => player.step(1));
$("pUlang").addEventListener("click", () => { const L = [1, 2, 3, 5, 0]; cfg.ulang = L[(L.indexOf(cfg.ulang) + 1) % L.length]; saveCfg(); player.rate(); toast("Ulang setiap ayat: " + (cfg.ulang || "tanpa henti") + (cfg.ulang ? "x" : "")); });
$("pLaju").addEventListener("click", () => { const L = [0.75, 1, 1.25]; cfg.laju = L[(L.indexOf(cfg.laju) + 1) % L.length]; saveCfg(); player.rate(); toast("Kelajuan " + cfg.laju + "x"); });

// ---------- navigasi ----------
const TAB = { utama: "utama", quran: "quran", baca: "quran", solat: "solat", tahajud: "tahajud", kiblat: "kiblat", tetapan: null };
let prevHash = "#utama";
$("tBack").addEventListener("click", () => { location.hash = prevHash && prevHash !== "#tetapan" ? prevHash : "#utama"; });
function show(page) {
  if (page !== "baca") player.stop();
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("on", p.id === page));
  document.querySelectorAll("#bar a").forEach(a => a.classList.toggle("act", a.dataset.t === TAB[page]));
  document.body.classList.toggle("reading", page === "baca");
}
async function route() {
  closeSheet(); $("toast").hidden = true;
  const h = location.hash.slice(1) || "utama";
  let m;
  if ((m = h.match(/^s-(\d+)(?:-(\d+))?$/)) && +m[1] >= 1 && +m[1] <= 114) { show("baca"); await renderReader("s", +m[1], +m[1], m[2] ? +m[2] : null); }
  else if ((m = h.match(/^j-(\d+)(?:-(\d+)-(\d+))?$/)) && +m[1] >= 1 && +m[1] <= 30) { show("baca"); await renderReader("j", +m[1], m[2] ? +m[2] : null, m[3] ? +m[3] : null); }
  else if (["utama", "quran", "solat", "tahajud", "kiblat", "tetapan"].includes(h)) {
    show(h);
    if (h === "utama") renderHome();
    if (h === "quran") renderList();
    if (h === "tetapan") { const IK = IDX ?? await loadIndex(); $("pvAr").innerHTML = tajwid((await loadSurah(112))[0][0], true); $("pvAr").className = "ar tjx" + (cfg.tajwid ? " tj" : ""); $("sumber").textContent = "Sumber: " + IK.sumber; }
  } else { location.replace("#utama"); return; }
}
addEventListener("hashchange", e => { prevHash = new URL(e.oldURL).hash || "#utama"; route(); });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyCfg);

applyCfg();
route();
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
