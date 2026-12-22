// Waktu Solat — tarikh hari ini (Masihi + Hijri) dan 6 waktu solat ikut lokasi. Tekan untuk buka app Nur Quran.
const APP = "https://lukmanhakimmlh.github.io/videokewangan/nur-quran/mockup.html";
const NAMES = ["Subuh", "Syuruk", "Zohor", "Asar", "Maghrib", "Isyak"];
const HARI = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
const BULAN = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
const HIJRI = ["Muharram", "Safar", "Rabiulawal", "Rabiulakhir", "Jamadilawal", "Jamadilakhir", "Rejab", "Syaaban", "Ramadan", "Syawal", "Zulkaedah", "Zulhijjah"];

// from start.js, as they are
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };

// Prayer times: sun position (praytimes method), JAKIM angles: Subuh 20°, Isyak 18°, Asar shadow 1 (Syafie).
const R = Math.PI / 180, fix = (a, b) => ((a % b) + b) % b;
function prayerTimes(day, lat, lng) {
  const jd = day + 2440587.5 + 0.5 - lng / 360, D = jd - 2451545;
  const g = (357.529 + 0.98560028 * D) * R, q = 280.459 + 0.98564736 * D;
  const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, e = (23.439 - 0.00000036 * D) * R;
  const ra = fix(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / R / 15, 24), decl = Math.asin(Math.sin(e) * Math.sin(L));
  const eqt = fix(q / 15 - ra + 12, 24) - 12, noon = 12 - eqt - lng / 15, phi = lat * R;
  const T = alt => Math.acos(Math.max(-1, Math.min(1, (Math.sin(alt * R) - Math.sin(decl) * Math.sin(phi)) / (Math.cos(decl) * Math.cos(phi))))) / R / 15;
  const asr = Math.atan(1 / (1 + Math.tan(Math.abs(phi - decl)))) / R;
  const hours = [noon - T(-20), noon - T(-0.833), noon + 1 / 60, noon + T(asr), noon + T(-0.833) + 1 / 60, noon + T(-18)];
  return hours.map(h => Math.ceil((day * DAY + h * 3600000) / 60000) * 60000);   // round up to the minute
}

const clockOf = (ms, ctx) => {
  const p = {};
  for (const { type, value } of formatOf("en-US", { timeZone: ctx.timeZone, hour: "numeric", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(ms))) p[type] = value;
  const h = +p.hour % 24;
  return (ctx.units.hours === 12 ? (h % 12 || 12) : h) + ":" + p.minute;
};
const hijriOf = (ms, zone) => {
  try {
    const p = {};
    for (const { type, value } of formatOf("en-u-ca-islamic-umalqura", { timeZone: zone, day: "numeric", month: "numeric", year: "numeric" }).formatToParts(new Date(ms))) p[type] = value;
    return parseInt(p.day) + " " + HIJRI[parseInt(p.month) - 1] + " " + parseInt(p.year) + "H";
  } catch (e) { return ""; }
};

// Look: a mosque timetable board. Deep green board, cream letters, the next prayer on a gold plate.
const GROUND = { light: "#0F4D37", dark: "#0A2E22" }, INK = "#F6F0DE", GRAY = "#F6F0DEB8", MUTED = "#F6F0DE8F", GOLD = "#E8B84A", ON_GOLD = "#231A04";
const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: GOLD, color: INK, lineGap: 3, padding: 4, ...FULL };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const gray = (s, font = 15, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };

function dayInfo(ctx) {
  const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), p = partsOf(today);
  const info = { today, p, date: HARI[p.weekday] + ", " + p.n + " " + BULAN[p.month - 1], short: HARI[p.weekday] + ", " + p.n + " " + BULAN[p.month - 1].slice(0, 3), hijri: hijriOf(ctx.now, ctx.timeZone), has: s.lat != null };
  if (!info.has) return info;
  info.times = prayerTimes(today, s.lat, s.lng);
  const idx = [0, 2, 3, 4, 5].find(i => info.times[i] > ctx.now);
  if (idx == null) { info.nextName = "Subuh"; info.nextAt = prayerTimes(today + 1, s.lat, s.lng)[0]; info.nextIdx = -1; info.tomorrow = true; }
  else { info.nextName = NAMES[idx]; info.nextAt = info.times[idx]; info.nextIdx = idx; }
  return info;
}

const timer = (ctx, at, font, o = {}) => Text({ timerInterval: [ctx.now, at], countsDown: true, font, weight: "semibold", color: GOLD, monospacedDigit: true, lineLimit: 1, ...o });
const nextLabel = i => (i.tomorrow ? "Esok · " : "Seterusnya · ") + i.nextName;

// 1 row of the board: name left, time right. The next prayer sits on the gold plate.
function row(ctx, i, k, h, font) {
  const next = k === i.nextIdx, past = !next && i.times[k] <= ctx.now && !i.tomorrow, c = next ? ON_GOLD : past ? MUTED : INK;
  return HStack({ height: h, maxWidth: "infinity", padding: { horizontal: 12 }, margin: { horizontal: -4 }, background: next ? GOLD : "clear", cornerRadius: 10 },
    t(NAMES[k], font, next ? "bold" : "semibold", { color: c, ...LEFT }),
    Icon(next ? "bell" : "check", { font: 17, weight: "bold", color: c, hidden: !next && !past, label: next ? "Seterusnya" : "Sudah masuk", padding: { trailing: 8 } }),
    t(clockOf(i.times[k], ctx), font, next ? "bold" : "semibold", { color: c, monospacedDigit: true }));
}

// 1 slim row of the medium board, at 13.
function cell(ctx, i, k) {
  const next = k === i.nextIdx, past = !next && i.times[k] <= ctx.now && !i.tomorrow, c = next ? ON_GOLD : past ? MUTED : INK;
  return HStack({ spacing: 4, height: 20, maxWidth: "infinity", padding: { horizontal: 12 }, margin: { horizontal: -4 }, background: next ? GOLD : "clear", cornerRadius: 6 },
    t(NAMES[k], 13, next ? "bold" : "regular", { color: c, ...LEFT }), t(clockOf(i.times[k], ctx), 13, "bold", { color: c, monospacedDigit: true }));
}

// The day as 1 line from Subuh to Isyak: a dot at each time, filled once it has come. The fill stops at the last time that has come.
function dayBar(ctx, i, w) {
  const a = i.times[0], b = i.times[5], at = ms => 8 + Math.max(0, Math.min(1, (ms - a) / (b - a))) * (w - 16);
  const last = [...i.times].reverse().find(ms => ms <= ctx.now);
  return ZStack({ align: "topLeading", width: w, height: 40, frameAlign: "topLeading" },
    Capsule({ fill: { color: INK, opacity: 0.18 }, width: w, height: 6, offset: { x: 0, y: 7 } }),
    Capsule({ fill: GOLD, width: last ? at(last) : 6, height: 6, offset: { x: 0, y: 7 } }),
    i.times.map((ms, k) => Circle({ fill: ms <= ctx.now ? GOLD : GROUND, stroke: GOLD, lineWidth: 2, width: 14, height: 14, offset: { x: at(ms) - 7, y: 3 } })),
    t("Subuh", 13, "regular", { color: GRAY, offset: { x: 0, y: 22 } }),
    t("Isyak", 13, "regular", { color: GRAY, width: w, textAlign: "trailing", frameAlign: "trailing", offset: { x: 0, y: 22 } }));
}

// The way into the app: a gold button in small, a round book icon in the others.
const openApp = (label, o = {}) => Link(APP, HStack({ spacing: 6, height: 36, maxWidth: "infinity", background: GOLD, cornerRadius: 12, ...o },
  Icon("book-open", { font: 17, weight: "bold", color: ON_GOLD }), t(label, 15, "bold", { color: ON_GOLD })));
const bookIcon = () => Link(APP, Icon("book-open", { font: 17, weight: "bold", color: ON_GOLD, width: 32, height: 32, background: GOLD, cornerRadius: 10, label: "Buka Nur Quran" }));

function noPlace(ctx, i, small) {
  return VStack({ ...root, align: "leading", spacing: 4 },
    HStack({ spacing: 8, maxWidth: "infinity" }, VStack({ align: "leading", spacing: 2, ...LEFT }, t(small ? i.short : i.date, small ? 15 : 17, "semibold", LEFT), small ? null : gray(i.hijri, 15, LEFT)), small ? null : bookIcon()),
    Spacer({ minLength: 0 }),
    Icon("map-pin", { font: 28, style: "duotone", color: INK, fill: GOLD, label: "Lokasi" }),
    t("Waktu solat menunggu lokasi", small ? 15 : 20, "semibold", { ...LEFT, lineLimit: 2 }),
    small ? openApp("Buka Quran", { margin: { horizontal: -4 }, padding: { top: 0 } }) : null);
}

widget = {
  layout: 2,
  initialState: { lat: null, lng: null, city: "" },
  refreshMinutes: 720,
  async load(ctx) {
    const s = ctx.state;
    try {
      const p = await location.current({ maxAge: 3600, place: true });
      s.lat = Math.round(p.latitude * 100) / 100; s.lng = Math.round(p.longitude * 100) / 100;
      s.city = p.place?.city ?? p.place?.name ?? "";
    } catch (e) {
      if (s.lat == null) throw e;
      s.lat = null; s.lng = null; s.city = "";
    }
  },
  timeline(ctx) {
    const s = ctx.state, out = [], d = dayOf(ctx.now, ctx.timeZone);
    if (s.lat != null) for (const day of [d, d + 1, d + 2]) prayerTimes(day, s.lat, s.lng).forEach((ms, k) => { out.push(ms + 1000); if (k !== 1) out.push(ms - 20 * 60000 + 1000); });
    for (let k = 1; k <= 3; k++) { const n = new Date(ctx.now); out.push(new Date(n.getFullYear(), n.getMonth(), n.getDate() + k).getTime() + 1000); }
    return out.filter(at => at > ctx.now).sort((a, b) => a - b).slice(0, 40).map(at => ({ at, state: {} }));
  },
  relevantNow(ctx) { const i = dayInfo(ctx); return i.has && i.nextAt - ctx.now <= 20 * 60000; },
  render(ctx) {
    const f = ctx.family, i = dayInfo(ctx), W = ctx.width;
    if (!i.has) return noPlace(ctx, i, f === "small");
    const place = ctx.state.city ? ctx.state.city : "Lokasi kau";
    if (f === "small") return VStack({ ...root, align: "leading", spacing: 0 },
      t(i.short, 15, "semibold", LEFT),
      gray(nextLabel(i).replace("Seterusnya · ", ""), 15, { ...LEFT, padding: { top: 6 } }),
      t(clockOf(i.nextAt, ctx), 34, "bold", { ...LEFT, contentTransition: "numericText", accentable: true }),
      Spacer({ minLength: 0 }),
      openApp("Buka Quran", { margin: { horizontal: -4, bottom: -4 } }));
    if (f === "medium") return HStack({ ...root, align: "top", spacing: 20 },
      VStack({ align: "leading", spacing: 0, maxWidth: "infinity", maxHeight: "infinity" },
        t(i.short, 15, "semibold", LEFT), Spacer({ minLength: 0 }),
        HStack({ spacing: 6, maxWidth: "infinity" }, gray(i.nextName, 15), timer(ctx, i.nextAt, 15, { fixedSize: true }), Spacer({ minLength: 0 })),
        HStack({ spacing: 8, maxWidth: "infinity" }, t(clockOf(i.nextAt, ctx), 34, "bold", { ...LEFT, contentTransition: "numericText", accentable: true }), bookIcon())),
      VStack({ spacing: 0, width: 140, maxHeight: "infinity" }, NAMES.map((_, k) => cell(ctx, i, k))));
    const xl = f === "extraLarge", wide = f === "extraWide", h = xl ? 46 : 32, font = 20;
    const head = HStack({ align: "top", spacing: 8, maxWidth: "infinity" }, VStack({ align: "leading", spacing: 6, ...LEFT },
      t(i.date, 17, "semibold", { ...LEFT, minScale: 0.9 }), gray(i.hijri + " · " + place, 15, { ...LEFT, minScale: 0.85 })), wide ? null : bookIcon());
    const hero = VStack({ align: "leading", spacing: 2, ...LEFT }, gray(nextLabel(i), 15, LEFT),
      HStack({ align: "firstTextBaseline", spacing: 8, maxWidth: "infinity" },
        t(clockOf(i.nextAt, ctx), 34, "bold", { contentTransition: "numericText", accentable: true }), Spacer({ minLength: 0 }), timer(ctx, i.nextAt, 20, { fixedSize: true })));
    const rows = n => VStack({ spacing: 0, maxWidth: "infinity" }, NAMES.map((_, k) => row(ctx, i, k, n, font)));
    if (wide) { const cw = (W - 40 - 32) / 2;
      return HStack({ ...root, align: "top", spacing: 32 },
        VStack({ align: "leading", spacing: 16, width: cw, maxHeight: "infinity" }, head, hero, dayBar(ctx, i, cw), Spacer({ minLength: 0 }), openApp("Buka Nur Quran", { margin: { horizontal: -4, bottom: -4 } })),
        VStack({ spacing: 0, width: cw, maxHeight: "infinity", padding: { horizontal: 4 } }, rows(52), Spacer({ minLength: 0 }))); }
    if (!xl) return VStack({ ...root, align: "leading", spacing: 8 }, head, hero, Spacer({ minLength: 0 }), rows(h));
    const tom = prayerTimes(i.today + 1, ctx.state.lat, ctx.state.lng);
    return VStack({ ...root, align: "leading", spacing: 14 }, head, hero, dayBar(ctx, i, W - 40), rows(h), Spacer({ minLength: 0 }),
      HStack({ spacing: 8, maxWidth: "infinity" }, gray("Esok", 15, LEFT), gray("Subuh " + clockOf(tom[0], ctx), 15)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const i = dayInfo(ctx); return VStack({ spacing: 0 }, Text(i.has ? i.nextName : "Solat", { font: 13, weight: "semibold", lineLimit: 1, minScale: 0.6 }), Text(i.has ? clockOf(i.nextAt, ctx) : "–", { font: 17, weight: "bold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const i = dayInfo(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(i.has ? i.nextName + " " + clockOf(i.nextAt, ctx) : "Waktu solat", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }),
      i.has ? Text({ timerInterval: [ctx.now, i.nextAt], countsDown: true, font: 15, lineLimit: 1 }) : Text("Menunggu lokasi", { font: 15, lineLimit: 1, color: "secondary" }),
      Text(i.hijri || i.short, { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const i = dayInfo(ctx); return Text(i.has ? i.nextName + " " + clockOf(i.nextAt, ctx) + " · " + i.hijri.replace(/ \d+H$/, "") : i.short); },
  },
};
