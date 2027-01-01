/* Travel Hub: vanilla JS, no dependencies, no network. Works from file:// (classic scripts only).
 *
 *   data/plans.js     -> window.TRAVEL_HUB       real data
 *   data/research.js  -> TRAVEL_HUB.research     the Research tab (#/research)
 *   dev/demo-data.js  -> window.TRAVEL_HUB_DEMO  fake data, injected only when the URL has ?demo=1
 *
 * Data format: data/SCHEMA.md.   Math: README.md ("How the numbers work").
 */
(function () {
  'use strict';

  /* ====================================================================
   * 1. Utilities and formatters
   * ================================================================== */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
  const str = (v) => (v == null ? '' : String(v).trim());
  const arr = (v) => (Array.isArray(v) ? v : []);
  const isNum = (v) => typeof v === 'number' && isFinite(v);
  const sum = (a) => a.reduce((t, n) => t + n, 0);
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
  const slug = (s) => String(s || '').replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase();

  function num(v) {
    if (v === null || v === undefined || v === '' || typeof v === 'boolean') return null;
    if (typeof v === 'number') return isFinite(v) ? v : null;
    const n = parseFloat(String(v).replace(/[^0-9.\-]/g, ''));
    return isFinite(n) ? n : null;
  }
  const safeUrl = (u) => { u = str(u); return /^https?:\/\//i.test(u) ? u : ''; };
  const safeColor = (c) => {
    c = str(c);
    return /^(#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([0-9.,%\s\/-]+\)|[a-z]{3,20})$/i.test(c) ? c : '';
  };
  function uniqueId(base, used) {
    let id = base, n = 2;
    while (used[id]) id = base + '-' + n++;
    used[id] = true;
    return id;
  }
  function findById(list, id) {
    if (id == null) return null;
    for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  const NF0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const NF1 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
  function money(n) {
    if (!isNum(n)) return '—';
    const r = Math.round(n);
    return (r < 0 ? '−' : '') + '$' + NF0.format(Math.abs(r));
  }
  function signed(n) {
    const r = Math.round(n);
    if (r === 0) return '±$0';
    return (r > 0 ? '+' : '−') + '$' + NF0.format(Math.abs(r));
  }
  function pts(n) { return isNum(n) ? NF0.format(Math.round(n)) + ' pts' : '—'; }
  function ptsShort(n) {
    if (!isNum(n)) return '—';
    if (n >= 1000) {
      const k = n / 1000;
      return (Math.abs(k - Math.round(k)) < 0.05 ? NF0.format(Math.round(k)) : NF1.format(k)) + 'k pts';
    }
    return NF0.format(Math.round(n)) + ' pts';
  }

  /* Largest-remainder rounding so the rounded parts add up to the rounded total. */
  function roundShares(vals) {
    const total = Math.round(sum(vals));
    const floors = vals.map(Math.floor);
    let rem = total - sum(floors);
    const order = vals.map((v, i) => ({ i, f: v - Math.floor(v) })).sort((a, b) => b.f - a.f);
    for (let k = 0; k < order.length && rem > 0; k++, rem--) floors[order[k].i] += 1;
    return floors;
  }

  const DAY_FMT = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const LONG_FMT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  function parseISO(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(d.getTime()) ? null : d;
  }
  const isoOrNull = (s) => { s = str(s); return parseISO(s) ? s : null; };
  const dayLabel = (iso) => { const d = parseISO(iso); return d ? DAY_FMT.format(d).replace(',', '') : ''; };
  const longDate = (iso) => { const d = parseISO(iso); return d ? LONG_FMT.format(d) : ''; };
  const rangeLabel = (a, b) => (a ? (b ? dayLabel(a) + ' – ' + dayLabel(b) : dayLabel(a)) : '');
  function daysBetween(a, b) {
    const x = parseISO(a), y = parseISO(b);
    return x && y ? Math.round((y - x) / 86400000) : null;
  }

  /* "13:05" or "1:05 PM" -> minutes after midnight */
  function parseTime(t) {
    if (t == null || t === '') return null;
    const m = /^\s*(\d{1,2}):(\d{2})\s*([ap])?\.?m?\.?\s*$/i.exec(String(t));
    if (!m) return null;
    let h = +m[1];
    const mi = +m[2];
    if (mi > 59 || h > 24) return null;
    if (m[3]) {
      const pm = m[3].toLowerCase() === 'p';
      if (h === 12) h = pm ? 12 : 0; else if (pm) h += 12;
    }
    return h * 60 + mi;
  }
  function fmtTime(mins) {
    if (!isNum(mins)) return '—';
    const h = Math.floor(mins / 60) % 24, m = mins % 60;
    return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + ' ' + (h >= 12 ? 'PM' : 'AM');
  }
  function parseDuration(v) {
    if (v == null || v === '') return null;
    if (typeof v === 'number') return isFinite(v) ? v : null;
    const s = String(v).toLowerCase().trim();
    const clock = /^(\d+):(\d{2})$/.exec(s);
    if (clock) return +clock[1] * 60 + +clock[2];
    const mh = /(\d+(?:\.\d+)?)\s*h/.exec(s);
    const mm = /(\d+)\s*m/.exec(s);
    if (!mh && !mm) { const n = parseFloat(s); return isFinite(n) ? n : null; }
    return Math.round((mh ? parseFloat(mh[1]) : 0) * 60 + (mm ? parseInt(mm[1], 10) : 0));
  }
  function fmtDuration(mins) {
    if (!isNum(mins)) return '';
    const h = Math.floor(mins / 60), m = Math.round(mins % 60);
    return h ? h + 'h' + (m ? ' ' + m + 'm' : '') : m + 'm';
  }

  /* ====================================================================
   * 2. Normalising the data (never trust the shape; never print undefined)
   * ================================================================== */
  const PLAN_STATUSES = ['pending', 'partial', 'ready'];

  function normFlight(f, i, leg, used) {
    f = f && typeof f === 'object' ? f : {};
    const dur = parseDuration(f.duration);
    return {
      id: uniqueId(str(f.id) || leg + '-' + (i + 1), used),
      airline: str(f.airline), flightNo: str(f.flightNo),
      from: str(f.from).toUpperCase(), to: str(f.to).toUpperCase(),
      dep: parseTime(f.depart), arr: parseTime(f.arrive), nextDay: !!f.nextDay,
      dur: dur, durText: str(f.duration) || fmtDuration(dur),
      price: num(f.price), fare: str(f.fare),
      carryOnFee: Math.max(0, num(f.carryOnFee) || 0), bagNote: str(f.bagNote),
      chasePoints: num(f.chasePoints), source: str(f.source), url: safeUrl(f.url),
      tags: arr(f.tags).map(str).filter(Boolean), note: str(f.note)
    };
  }

  function normLodging(l, i, nights, used) {
    l = l && typeof l === 'object' ? l : {};
    const perNight = num(l.perNight);
    let total = num(l.totalPerRoom);
    let totalIsEstimate = false;
    if (total == null && perNight != null && nights) { total = perNight * nights; totalIsEstimate = true; }
    let points = null;
    if (l.points && typeof l.points === 'object') {
      let pn = num(l.points.perNight), pt = num(l.points.total);
      if (pt == null && pn != null && nights) pt = pn * nights;
      if (pn == null && pt != null && nights) pn = pt / nights;
      if (pt != null && pt > 0) {
        points = { program: str(l.points.program), perNight: pn, total: pt, cashCopay: Math.max(0, num(l.points.cashCopay) || 0), note: str(l.points.note) };
      }
    }
    const cpp = points && total != null ? (Math.max(0, total - points.cashCopay) / points.total) * 100 : null;
    const a = l.award && typeof l.award === 'object' && Object.prototype.hasOwnProperty.call(AWARD, l.award.status) ? l.award : null;
    const award = a ? { status: a.status, room: str(a.room), checked: isoOrNull(a.checked), category: num(a.category), miles: num(a.miles), breakfast: !!a.breakfast } : null;
    return {
      id: uniqueId(str(l.id) || 'lodging-' + (i + 1), used),
      name: str(l.name) || 'Lodging option', brand: str(l.brand), area: str(l.area),
      stars: num(l.stars), rating: num(l.rating), ratingCount: num(l.ratingCount),
      source: str(l.source), roomType: str(l.roomType), sleeps: num(l.sleeps),
      perNight: perNight, totalPerRoom: total, totalIsEstimate: totalIsEstimate,
      refundable: l.refundable === true || l.refundable === false ? l.refundable : null,
      cancellation: str(l.cancellation), points: points, cpp: cpp, award: award,
      tags: arr(l.tags).map(str).filter(Boolean),
      pros: arr(l.pros).map(str).filter(Boolean), cons: arr(l.cons).map(str).filter(Boolean),
      note: str(l.note), url: safeUrl(l.url), package: !!l.package
    };
  }

  function normExtra(x, i, used) {
    x = x && typeof x === 'object' ? x : {};
    const qty = num(x.qty);
    return {
      id: uniqueId(str(x.id) || 'extra-' + (i + 1), used),
      label: str(x.label) || 'Extra',
      perPerson: num(x.perPerson), packagePerPerson: num(x.packagePerPerson), qty: qty != null && qty > 0 ? qty : 1,
      optional: x.optional === undefined ? true : !!x.optional,
      defaultOn: x.defaultOn === undefined ? true : !!x.defaultOn,
      note: str(x.note)
    };
  }

  function normPick(k, i, used) {
    k = k && typeof k === 'object' ? k : {};
    const rooms = num(k.rooms);
    return {
      id: uniqueId(str(k.id) || 'pick-' + (i + 1), used),
      label: str(k.label) || 'Pick ' + (i + 1),
      outbound: str(k.outbound) || null, ret: str(k['return']) || null, lodging: str(k.lodging) || null,
      rooms: rooms === 1 || rooms === 2 ? rooms : null,
      pay: k.pay === 'points' ? 'points' : k.pay === 'cash' ? 'cash' : null,
      extras: Array.isArray(k.extras) ? k.extras.map(str) : null,
      why: str(k.why)
    };
  }

  function normScan(s) {
    s = s && typeof s === 'object' ? s : {};
    return {
      label: str(s.label), start: isoOrNull(s.start), end: isoOrNull(s.end),
      best: num(s.bestRoundTrip), airline: str(s.airline), note: str(s.note), chosen: !!s.chosen
    };
  }

  const TIER_LETTERS = ['S', 'A', 'B', 'C', 'D', 'F'];
  /* Hyatt award status of a hotel on the trip's dates, in the order the points table lists them. */
  const AWARD = {
    open: { cls: 'ok', text: '✓ Award room confirmed', order: 0 },
    unchecked: { cls: '', text: 'Not confirmed', order: 1 },
    suite: { cls: 'no', text: 'Only a suite on points', order: 2 },
    none: { cls: 'no', text: 'No award rooms', order: 3 }
  };

  function normTier(t) {
    if (!t || typeof t !== 'object') return null;
    const rooms = num(t.rooms), total = num(t.totalStay), tier = str(t.tier).toUpperCase(), hotel = str(t.hotel);
    if (!hotel || total == null || (rooms !== 1 && rooms !== 2) || TIER_LETTERS.indexOf(tier) < 0) return null;
    return {
      hotel: hotel, area: str(t.area), rooms: rooms, tier: tier, totalStay: total, nightly: num(t.nightly),
      rating: num(t.rating), reviews: num(t.reviews), beds: str(t.beds), why: str(t.why),
      breakfast: !!t.breakfast, url: safeUrl(t.url), package: !!t.package
    };
  }

  /* ---- guest reviews (data/reviews.js) -------------------------------- */
  const SITES = [['google', 'Google'], ['tripadvisor', 'Tripadvisor'], ['tripcom', 'Trip.com'], ['priceline', 'Priceline'], ['ihg', 'IHG']];
  const QUICK = { Good: 'ok', Mixed: '', Weak: 'no' };

  function normReviewHotel(h) {
    if (!h || typeof h !== 'object' || !str(h.name)) return null;
    const sites = [];
    SITES.forEach((s) => {
      const v = arr(h.sites && h.sites[s[0]]);
      const score = num(v[0]), n = num(v[1]), of = num(v[2]) || 5;
      if (score != null && n > 0) sites.push({ label: s[1], score: score, of: of, n: n });
    });
    const n = sum(sites.map((s) => s.n));
    let bf = null;
    const b = h.breakfast;
    if (b && typeof b === 'object') {
      const good = num(b.good) || 0, mixed = num(b.mixed) || 0, poor = num(b.poor) || 0, count = good + mixed + poor;
      if (count) {
        bf = {
          free: !!b.free, good: good, mixed: mixed, poor: poor, count: count, score: (good + mixed / 2) / count,
          newest: str(b.newest), span: str(b.span), served: str(b.served), gripe: str(b.gripe)
        };
      }
    }
    const quick = str(h.breakfastQuick);
    return {
      name: str(h.name), match: arr(h.match).map(str), sites: sites, n: n,
      score: n ? sum(sites.map((s) => (s.score / s.of) * 5 * s.n)) / n : null,
      breakfast: bf, quick: Object.prototype.hasOwnProperty.call(QUICK, quick) ? quick : '', quickNote: str(h.breakfastNote)
    };
  }

  function normReviews(r) {
    if (!r || typeof r !== 'object') return null;
    const cities = arr(r.cities).map((c) => ({
      id: str(c && c.id), label: str(c && c.label), plans: arr(c && c.plans).map(str),
      hotels: arr(c && c.hotels).map(normReviewHotel).filter((h) => h && h.score != null)
    })).filter((c) => c.id && c.hotels.length);
    return cities.length ? { checked: isoOrNull(r.checked), cities: cities } : null;
  }

  /* ---- booking-site rates (data/quotes.js) ----------------------------- */
  function normRate(x) {
    if (!x || typeof x !== 'object') return null;
    return { nr: num(x.nr), flex: num(x.flex), until: str(x.until), memberNr: num(x.memberNr), memberFlex: num(x.memberFlex), unsure: !!x.unsure, note: str(x.note), url: safeUrl(x.url) };
  }
  function normQuotes(all) {
    const out = {};
    Object.keys(all && typeof all === 'object' ? all : {}).forEach((id) => {
      const q = all[id] || {};
      const sites = arr(q.sites).map((s) => ({ id: str(s && s.id), label: str(s && s.label) })).filter((s) => s.id && s.label);
      const rows = arr(q.rows).filter((r) => r && str(r.hotel)).map((r) => {
        const rates = {};
        sites.forEach((s) => { rates[s.id] = normRate(r.rates && r.rates[s.id]); });
        return { hotel: str(r.hotel), lodging: str(r.lodging), guests: num(r.guests) || 4, note: str(r.note), rates: rates };
      });
      if (sites.length && rows.length) out[id] = { checked: isoOrNull(q.checked), sites: sites, rows: rows, notes: arr(q.notes).map(str).filter(Boolean) };
    });
    return out;
  }

  /* ---- research topics (data/research.js) ------------------------------- */
  const OPEN_CLS = { yes: 'ok', tight: 'warn', no: 'no', unknown: '' };
  const COST_FROM = { menu: 'Posted prices', reported: 'Reported prices', guess: 'Rough guess' };
  const strings = (a) => arr(a).map(str).filter(Boolean);
  const linkPairs = (a) => arr(a).map((l) => ({ label: str(arr(l)[0]), url: safeUrl(arr(l)[1]) })).filter((l) => l.label && l.url);

  function normPlace(p) {
    if (!p || typeof p !== 'object') return null;
    const name = str(p.name), tier = str(p.tier).toUpperCase();
    if (!name || TIER_LETTERS.indexOf(tier) < 0) return null;
    const o = p.open && typeof p.open === 'object' ? p.open : {};
    const d = p.drive && typeof p.drive === 'object' ? p.drive : {};
    const c = p.cost && typeof p.cost === 'object' ? p.cost : {};
    return {
      id: str(p.id) || slug(name), name: name, tier: tier, town: str(p.town), address: str(p.address), phone: str(p.phone),
      url: safeUrl(p.url), tags: strings(p.tags), says: str(p.says), order: str(p.order), gripes: str(p.gripes),
      ratings: arr(p.ratings).map(arr).map((r) => ({ site: str(r[0]), score: isNum(r[1]) ? r[1].toFixed(1) : str(r[1]), n: isNum(r[2]) ? NF0.format(r[2]) : str(r[2]) }))
        .filter((r) => r.site && r.score),
      links: linkPairs(p.links), booking: str(p.booking), bookUrl: safeUrl(p.bookUrl),
      open: { cls: Object.prototype.hasOwnProperty.call(OPEN_CLS, o.status) ? OPEN_CLS[o.status] : '', label: str(o.label), hours: str(o.hours), confirmed: !!o.confirmed },
      drive: num(d.min) == null ? null : { min: num(d.min), lo: num(d.lo), hi: num(d.hi), leave: str(d.leave), miles: num(d.miles) },
      cost: num(c.food) == null ? null : { food: num(c.food), from: Object.prototype.hasOwnProperty.call(COST_FROM, c.from) ? c.from : 'guess', how: str(c.how), alt: str(c.alt), url: safeUrl(c.url) }
    };
  }

  /* Two places side by side, ordered one or more ways (`views`). Each item's `prices` follow the order of `places`; null means only
     the other place's order has it. `grill` is how many orders for the grill it counts as, so a set can count as several. */
  function normDuo(d, places) {
    const two = strings(d && d.places).map((id) => findById(places, id)).filter(Boolean);
    const names = strings(d && d.names);
    const count = (v) => Math.max(0, Math.round(num(v) || 0));
    const views = arr(d && d.views).map((v) => ({
      id: str(v && v.id), label: str(v && v.label), why: strings(v && v.why),
      about: arr(v && v.about).map((x) => [str(arr(x)[0]), str(arr(x)[1])]),
      groups: arr(v && v.groups).map((g) => ({
        label: str(g && g.label),
        items: arr(g && g.items).map((i) => ({
          name: str(i && i.name), sub: str(i && i.sub), qty: count(i && i.qty), grill: count(i && i.grill), prices: arr(i && i.prices).map((n) => (num(n) > 0 ? num(n) : null))
        })).filter((i) => i.name && i.prices.length === 2 && i.prices.some(Boolean))
      })).filter((g) => g.items.length)
    })).filter((v) => v.id && v.label && v.groups.length);
    if (two.length !== 2 || !views.length) return null;
    return { title: str(d.title) || 'Side by side', sub: str(d.sub), places: two, names: two.map((p, k) => names[k] || p.name), views: views, ask: strings(d.ask) };
  }

  /* A restaurant's menu and a few ways to order from it (`order`). Presets name dishes in the order they are added until the group has
     enough, and toggles leave things out or add more. Ids that are not on the menu are dropped. */
  const COURSES = { grill: 'For the grill', side: 'To share', finish: 'To finish', plate: 'Individual plates', drink: 'Drinks' };
  function normOrder(o, places) {
    const place = findById(places, str(o && o.place));
    if (!place) return null;
    const count = (v) => Math.max(0, Math.round(num(v) || 0));
    const photo = (x) => { const src = safeUrl(x && x.src); return src ? { src: src, big: safeUrl(x.big) || src, by: str(x.by), url: safeUrl(x.url) } : null; };
    const dish = Object.create(null);
    const menu = arr(o.menu).map((d) => ({
      id: str(d && d.id), name: str(d && d.name), menu: str(d && d.menu), note: str(d && d.note), price: num(d && d.price), meat: count(d && d.meat),
      course: Object.prototype.hasOwnProperty.call(COURSES, d && d.course) ? d.course : 'side', has: strings(d && d.has), swap: strings(d && d.swap), parts: strings(d && d.parts), photo: photo(d && d.photo)
    })).filter((d) => d.id && d.name && d.price > 0);
    menu.forEach((d) => { dish[d.id] = d; });
    const known = (ids) => strings(ids).filter((id) => dish[id]);
    menu.forEach((d) => { d.swap = known(d.swap); d.parts = known(d.parts); });
    const presets = arr(o.presets).map((p) => ({
      id: str(p && p.id), label: str(p && p.label), tag: str(p && p.tag), why: str(p && p.why), extra: Math.round(num(p && p.extra) || 0),
      each: known([p && p.each])[0] || '', grill: known(p && p.grill), shared: known(p && p.shared)
    })).filter((p) => p.id && p.label && (p.each || p.grill.length));
    if (!presets.length) return null;
    const b = o.basis && typeof o.basis === 'object' ? o.basis : {};
    const basis = num(b.people) > 0 && num(b.meat) > 0 ? { people: num(b.people), meat: num(b.meat), shared: num(b.shared) || 0, note: str(b.note) } : { people: 2, meat: 2, shared: 1, note: '' };
    return {
      place: place, title: str(o.title) || 'What to order', sub: str(o.sub), checked: isoOrNull(o.checked), min: count(o.min) || 1, max: count(o.max) || 12,
      basis: basis, menu: menu, dish: dish, presets: presets, sides: known(o.sides), why: strings(o.why), ask: strings(o.ask),
      toggles: arr(o.toggles).map((x) => ({
        id: str(x && x.id), label: str(x && x.label), note: str(x && x.note), avoid: str(x && x.avoid), meat: count(x && x.meat), sides: count(x && x.sides),
        each: known([x && x.each])[0] || '', instead: known([x && x.instead])[0] || '', set: known([x && x.set])[0] || ''
      })).filter((x) => x.id && x.label)
    };
  }

  function normResearch(r) {
    return arr(r && r.topics).map((t) => {
      const places = arr(t && t.places).map(normPlace).filter(Boolean);
      if (!places.length) return null;
      const d = t.drive && typeof t.drive === 'object' ? t.drive : {};
      const g = t.party && typeof t.party === 'object' ? t.party : {};
      const tierText = {};
      TIER_LETTERS.forEach((L) => { tierText[L] = str(t.tierText && t.tierText[L]); });
      return {
        id: str(t.id) || slug(t.title), title: str(t.title) || 'Research', label: str(t.label) || str(t.title) || 'Research',
        ask: str(t.ask), facts: strings(t.facts), checked: isoOrNull(t.checked), slot: str(t.slot), booked: str(t.booked), tierText: tierText, places: places,
        bets: arr(t.bets).map((b) => ({ place: findById(places, str(b && b.place)), label: str(b && b.label), why: str(b && b.why) })).filter((b) => b.place),
        drive: { origin: str(d.origin), benchmark: findById(places, str(d.benchmark)), maxExtra: num(d.maxExtra), note: str(d.note) },
        party: num(g.size) > 0 ? { size: num(g.size), addOn: num(g.addOn) || 0, note: str(g.note) } : null,
        duo: num(g.size) > 0 ? normDuo(t.sideBySide, places) : null,
        order: num(g.size) > 0 ? normOrder(t.order, places) : null,
        notes: strings(t.notes), leftOff: strings(t.leftOff), sources: linkPairs(t.sources)
      };
    }).filter(Boolean);
  }

  function normalizePlan(p, idx, usedPlanIds) {
    if (!p || typeof p !== 'object') return null;
    const mode = p.mode === 'drive' ? 'drive' : 'fly';
    const d = p.dates && typeof p.dates === 'object' ? p.dates : {};
    const scan = arr(p.weekendScan).map(normScan);
    const chosen = scan.filter((s) => s.chosen && s.start)[0] || null;

    let start = isoOrNull(d.start), end = isoOrNull(d.end), label = str(d.label);
    if (!start && chosen) { start = chosen.start; end = chosen.end; label = ''; }
    let nights = num(d.nights);
    if ((nights == null || !d.start) && start && end) nights = daysBetween(start, end);
    if (!label && start) label = rangeLabel(start, end);

    const usedFo = {}, usedFr = {}, usedL = {}, usedX = {}, usedK = {};
    const fl = p.flights && typeof p.flights === 'object' ? p.flights : {};
    const flights = {
      outbound: arr(fl.outbound).map((f, i) => normFlight(f, i, 'out', usedFo)),
      return: arr(fl['return']).map((f, i) => normFlight(f, i, 'ret', usedFr))
    };
    const lodging = arr(p.lodging).map((l, i) => normLodging(l, i, nights, usedL));
    const extras = arr(p.extras).map((x, i) => normExtra(x, i, usedX));
    const picks = arr(p.picks).map((k, i) => normPick(k, i, usedK));
    const tiers = arr(p.tiers).map(normTier).filter(Boolean);

    let drive = null;
    if (p.drive && typeof p.drive === 'object') {
      drive = {
        miles: num(p.drive.miles), oneWayHours: num(p.drive.oneWayHours),
        gasPerCar: num(p.drive.gasPerCar), tollsPerCar: num(p.drive.tollsPerCar),
        cars: Math.max(1, Math.round(num(p.drive.cars) || 1)), note: str(p.drive.note)
      };
    }
    const ap = p.airports && typeof p.airports === 'object' ? p.airports : {};
    const hasFlights = flights.outbound.length + flights['return'].length > 0;
    let status = PLAN_STATUSES.indexOf(p.status) >= 0 ? p.status : null;
    if (!status) status = hasFlights && lodging.length ? 'ready' : hasFlights || lodging.length ? 'partial' : 'pending';

    return {
      id: uniqueId(str(p.id) || 'plan-' + (idx + 1), usedPlanIds),
      group: str(p.group), destination: str(p.destination) || 'Untitled trip', state: str(p.state),
      emoji: str(p.emoji) || '📍', accent: safeColor(p.accent), tagline: str(p.tagline),
      mode: mode, status: status,
      dates: { start: start, end: end, nights: nights != null && nights > 0 ? Math.round(nights) : null, label: label },
      checked: isoOrNull(p.checked), tiersChecked: isoOrNull(p.tiersChecked),
      airports: { origin: arr(ap.origin).map(str).filter(Boolean), dest: arr(ap.dest).map(str).filter(Boolean) },
      weekendScan: scan, flights: flights, drive: drive,
      lodging: lodging, extras: extras, picks: picks, tiers: tiers, hyattNote: str(p.hyattNote),
      verdict: str(p.verdict), notes: arr(p.notes).map(str).filter(Boolean),
      sources: arr(p.sources).map((s) => {
        s = s && typeof s === 'object' ? s : {};
        return { label: str(s.label) || str(s.url), url: safeUrl(s.url) };
      }).filter((s) => s.label)
    };
  }

  function normalizeHub(raw) {
    raw = raw && typeof raw === 'object' ? raw : {};
    const m = raw.meta && typeof raw.meta === 'object' ? raw.meta : {};
    const meta = {
      title: str(m.title) || 'Travel Hub', subtitle: str(m.subtitle),
      travelers: Math.max(1, Math.round(num(m.travelers) || 4)),
      origin: str(m.origin) || 'Chicago (ORD / MDW)', updated: isoOrNull(m.updated),
      rules: arr(m.rules).map(str).filter(Boolean), notes: arr(m.notes).map(str).filter(Boolean),
      tiersChecked: isoOrNull(raw.tierMeta && raw.tierMeta.checked), hyattNote: str(m.hyattNote)
    };
    const usedP = {};
    const plans = arr(raw.plans).map((p, i) => normalizePlan(p, i, usedP)).filter(Boolean);
    const groups = arr(raw.groups).map((g, i) => {
      g = g && typeof g === 'object' ? g : {};
      return { id: str(g.id) || 'group-' + (i + 1), label: str(g.label) || str(g.id) || 'Trips', dates: str(g.dates), blurb: str(g.blurb) };
    });
    plans.forEach((p) => {
      if (!groups.some((g) => g.id === p.group)) groups.push({ id: p.group, label: p.group || 'Other trips', dates: '', blurb: '' });
    });
    const groupById = {};
    groups.forEach((g) => { groupById[g.id] = g; });
    if (!meta.updated) {
      const latest = plans.map((p) => p.checked).filter(Boolean).sort().pop();
      meta.updated = latest || null;
    }
    const searchFixes = raw.searchFixes && typeof raw.searchFixes === 'object' ? raw.searchFixes : {};
    return { meta: meta, groups: groups, groupById: groupById, plans: plans, reviews: normReviews(raw.reviews), quotes: normQuotes(raw.quotes), research: normResearch(raw.research), outings: arr(raw.outings).filter((o) => o && o.id && o.title), searchFixes: searchFixes };
  }

  /* ====================================================================
   * 3. Model: selections, per-person math, combos, headline numbers
   * ================================================================== */
  let HUB = null;
  const METRICS = {};

  const state = {
    filter: 'all',
    tableSort: { key: 'order', dir: 1 },
    sels: {},
    homeScroll: 0,
    tierRooms: {},
    tierMore: {},
    reviewsMore: {},
    duo: {},
    order: {},
    navCount: 0,
    demo: false,
    demoError: false
  };
  const view = { mode: 'home', planId: null, topicId: null, ctx: null, observer: null };
  let appEl = null;

  const travelers = () => HUB.meta.travelers;
  const lodgingAllowed = (l, rooms) => !(l.sleeps != null && l.sleeps * rooms < travelers());
  const payFor = (l, pay) => {
    if (pay === 'points' && !l.points) return 'cash';
    if (pay !== 'points' && l.totalPerRoom == null && l.points) return 'points';
    return pay === 'points' ? 'points' : 'cash';
  };
  const effFare = (f, carryOn) => (f.price == null ? null : f.price + (carryOn ? f.carryOnFee : 0));
  const flightName = (f) => [f.airline, f.flightNo].filter(Boolean).join(' ') || 'Flight';
  const flightTimes = (f) => fmtTime(f.dep) + ' → ' + fmtTime(f.arr) + (f.nextDay ? ' +1' : '');

  function baseSel(plan) {
    const sel = {
      out: null, ret: null, lodging: null,
      rooms: plan.mode === 'drive' ? 1 : 2, pay: 'cash', carryOn: true, extras: {},
      sort: { out: { key: 'price', dir: 1 }, ret: { key: 'price', dir: 1 } },
      lodgingSort: 'price', lodgingSource: 'all', comboMode: 'hotel', notice: ''
    };
    plan.extras.forEach((x) => { sel.extras[x.id] = !x.optional || x.defaultOn; });
    return sel;
  }

  function cheapestFlightId(list, carryOn) {
    let best = null;
    list.forEach((f) => {
      const e = effFare(f, carryOn);
      if (e != null && (best == null || e < best.e)) best = { id: f.id, e: e };
    });
    return best ? best.id : null;
  }

  function bestLodging(plan, sel) {
    const ok = plan.lodging.filter((l) => lodgingAllowed(l, sel.rooms));
    const cash = ok.filter((l) => l.totalPerRoom != null).sort((a, b) => a.totalPerRoom - b.totalPerRoom);
    if (cash.length) return cash[0];
    const pt = ok.filter((l) => l.points).sort((a, b) => a.points.total - b.points.total);
    return pt[0] || ok[0] || null;
  }

  function ensureValid(plan, sel) {
    if (sel.rooms !== 1 && sel.rooms !== 2) sel.rooms = plan.mode === 'drive' ? 1 : 2;
    if (plan.lodging.length && sel.rooms === 1 && !plan.lodging.some((l) => lodgingAllowed(l, 1))) sel.rooms = 2;
    if (plan.mode === 'fly') {
      const o = findById(plan.flights.outbound, sel.out);
      if (!o || o.price == null) sel.out = cheapestFlightId(plan.flights.outbound, sel.carryOn);
      const r = findById(plan.flights.return, sel.ret);
      if (!r || r.price == null) sel.ret = cheapestFlightId(plan.flights.return, sel.carryOn);
    } else { sel.out = null; sel.ret = null; }
    let l = findById(plan.lodging, sel.lodging);
    if (!l || !lodgingAllowed(l, sel.rooms)) { l = bestLodging(plan, sel); sel.lodging = l ? l.id : null; }
    sel.pay = l ? payFor(l, sel.pay) : 'cash';
  }

  function applyPick(plan, sel, k) {
    if (k.rooms === 1 || k.rooms === 2) sel.rooms = k.rooms;
    sel.out = k.outbound; sel.ret = k.ret; sel.lodging = k.lodging;
    sel.pay = k.pay || 'cash';
    plan.extras.forEach((x) => {
      sel.extras[x.id] = !x.optional || (k.extras ? k.extras.indexOf(x.id) >= 0 : x.defaultOn);
    });
    ensureValid(plan, sel);
  }

  function pickSelection(plan, sel, k) {
    const s = Object.assign({}, sel, { extras: Object.assign({}, sel.extras) });
    applyPick(plan, s, k);
    return s;
  }

  function sameSel(a, b, plan) {
    if (a.out !== b.out || a.ret !== b.ret || a.lodging !== b.lodging || a.rooms !== b.rooms || a.pay !== b.pay) return false;
    return plan.extras.every((x) => !!a.extras[x.id] === !!b.extras[x.id]);
  }

  function makeSelection(plan, prev) {
    const sel = baseSel(plan);
    if (prev) {
      sel.sort = prev.sort; sel.lodgingSort = prev.lodgingSort; sel.lodgingSource = prev.lodgingSource;
      sel.comboMode = prev.comboMode; sel.carryOn = prev.carryOn;
    }
    if (plan.picks.length) { applyPick(plan, sel, plan.picks[0]); return sel; }
    ensureValid(plan, sel);
    const c = cheapestCombo(plan, sel);
    if (c) {
      if (c.out) sel.out = c.out.id;
      if (c.ret) sel.ret = c.ret.id;
      if (c.lod) sel.lodging = c.lod.id;
      ensureValid(plan, sel);
    }
    return sel;
  }

  /* Some rooms are sold as a package with cheaper add-ons (Granite Peak's Ski & Stay): those rooms use that price. */
  const extraPrice = (x, lod) => (lod && lod.package && x.packagePerPerson != null ? x.packagePerPerson : x.perPerson);

  /* The one place where per-person money is computed. */
  function compute(plan, sel, out, ret, lod, pay) {
    const T = travelers();
    const r = { out: out, ret: ret, lod: lod, pay: pay, rooms: sel.rooms };
    r.hasOut = !!(out && out.price != null);
    r.hasRet = !!(ret && ret.price != null);
    r.outFare = r.hasOut ? out.price : 0;
    r.retFare = r.hasRet ? ret.price : 0;
    r.carry = sel.carryOn ? (r.hasOut ? out.carryOnFee : 0) + (r.hasRet ? ret.carryOnFee : 0) : 0;
    r.flights = r.outFare + r.retFare + r.carry;

    r.lodMode = null; r.lodCash = 0; r.lodPts = 0;
    if (lod) {
      if (pay === 'points' && lod.points) {
        r.lodMode = 'points';
        r.lodPts = (lod.points.total * sel.rooms) / T;
        r.lodCash = (lod.points.cashCopay * sel.rooms) / T;
      } else if (lod.totalPerRoom != null) {
        r.lodMode = 'cash';
        r.lodCash = (lod.totalPerRoom * sel.rooms) / T;
      } else if (lod.points) {
        r.lodMode = 'points';
        r.lodPts = (lod.points.total * sel.rooms) / T;
        r.lodCash = (lod.points.cashCopay * sel.rooms) / T;
      }
    }

    r.extras = 0; r.extrasN = 0;
    plan.extras.forEach((x) => {
      if (!x.optional || sel.extras[x.id]) {
        r.extrasN++;
        const unit = extraPrice(x, r.lodMode ? lod : null);
        if (unit != null) r.extras += unit * x.qty;
      }
    });

    r.drive = 0; r.hasDrive = false;
    if (plan.mode === 'drive' && plan.drive && (plan.drive.gasPerCar != null || plan.drive.tollsPerCar != null)) {
      r.hasDrive = true;
      r.drive = (((plan.drive.gasPerCar || 0) + (plan.drive.tollsPerCar || 0)) * plan.drive.cars) / T;
    }

    r.cashPP = r.flights + r.lodCash + r.extras + r.drive;
    r.ptsPP = r.lodPts;
    r.complete = plan.mode === 'drive' ? r.hasDrive && !!r.lodMode : r.hasOut && r.hasRet && !!r.lodMode;
    return r;
  }

  function computeFromSel(plan, sel, ov) {
    const s = ov ? Object.assign({}, sel, ov) : sel;
    const out = plan.mode === 'fly' ? findById(plan.flights.outbound, s.out) : null;
    const ret = plan.mode === 'fly' ? findById(plan.flights.return, s.ret) : null;
    const lod = findById(plan.lodging, s.lodging);
    return compute(plan, s, out, ret, lod, s.pay);
  }

  /* Every outbound x return x lodging (cash). Honors rooms / carry-on / extras in `sel`. */
  function enumerate(plan, sel) {
    let outs = [], rets = [];
    if (plan.mode === 'fly') {
      outs = plan.flights.outbound.filter((f) => f.price != null);
      rets = plan.flights.return.filter((f) => f.price != null);
    }
    let lods = plan.lodging.filter((l) => lodgingAllowed(l, sel.rooms) && l.totalPerRoom != null);
    const driveCosts = plan.mode === 'drive' && !!plan.drive && (plan.drive.gasPerCar != null || plan.drive.tollsPerCar != null);
    if (!outs.length && !rets.length && !lods.length && !driveCosts) return [];
    if (!outs.length) outs = [null];
    if (!rets.length) rets = [null];
    if (!lods.length) lods = [null];
    const res = [];
    for (let a = 0; a < outs.length; a++) {
      for (let b = 0; b < rets.length; b++) {
        for (let c = 0; c < lods.length; c++) res.push(compute(plan, sel, outs[a], rets[b], lods[c], 'cash'));
      }
    }
    return res;
  }
  const byCost = (a, b) => a.cashPP - b.cashPP || a.flights - b.flights;
  function cheapestCombo(plan, sel) {
    const all = enumerate(plan, sel);
    return all.length ? all.sort(byCost)[0] : null;
  }

  function comboList(plan, sel) {
    let all = enumerate(plan, sel).sort(byCost);
    if (sel.comboMode === 'hotel') {
      const seen = {};
      all = all.filter((c) => { const k = c.lod ? c.lod.id : '_'; if (seen[k]) return false; seen[k] = true; return true; });
    }
    return all.slice(0, 8);
  }

  const hasAnyPart = (r) => !!(r && (r.hasOut || r.hasRet || r.lodMode || r.hasDrive || r.extrasN > 0));
  const hasAnyData = (p) => p.flights.outbound.length + p.flights['return'].length + p.lodging.length > 0 || !!(p.drive && (p.drive.gasPerCar != null || p.drive.tollsPerCar != null));

  /* A tier-list hotel priced like any other lodging: same flights, extras and drive as the calculator. */
  function tierTrip(plan, sel, t) {
    const s = Object.assign({}, sel, { rooms: t.rooms });
    const out = plan.mode === 'fly' ? findById(plan.flights.outbound, s.out) : null;
    const ret = plan.mode === 'fly' ? findById(plan.flights['return'], s.ret) : null;
    return compute(plan, s, out, ret, { totalPerRoom: t.totalStay / t.rooms, points: null, package: t.package }, 'cash');
  }

  /* Cheapest first by the whole trip, so a package's cheaper add-ons count. */
  const byTripPrice = (plan, sel) => (a, b) => tierTrip(plan, sel, a).cashPP - tierTrip(plan, sel, b).cashPP || a.totalStay - b.totalStay;

  /* Cheapest hotel in the best tier that exists for this room count (normally S). */
  function topTier(plan, rooms, sel) {
    const list = plan.tiers.filter((t) => t.rooms === rooms);
    if (!list.length) return null;
    const best = Math.min.apply(null, list.map((t) => TIER_LETTERS.indexOf(t.tier)));
    return list.filter((t) => TIER_LETTERS.indexOf(t.tier) === best).sort(byTripPrice(plan, sel))[0];
  }

  /* Numbers shown on the home page for each plan. */
  function computeMetrics(plan) {
    const m = { cheapest: null, rec: null };
    if (plan.status === 'pending') return m;
    const sel = baseSel(plan);
    // Compare like with like: use the same room setup as the recommended (first) pick.
    const k0 = plan.picks[0];
    if (k0 && (k0.rooms === 1 || k0.rooms === 2)) sel.rooms = k0.rooms;
    ensureValid(plan, sel);
    m.cheapest = cheapestCombo(plan, sel);
    if (plan.picks.length) {
      const s = baseSel(plan);
      applyPick(plan, s, plan.picks[0]);
      const r = computeFromSel(plan, s);
      if (hasAnyPart(r)) m.rec = r;
    }
    if (!hasAnyPart(m.cheapest)) m.cheapest = null;
    if (plan.tiers.length) {
      const s = baseSel(plan);
      if (plan.picks.length) applyPick(plan, s, plan.picks[0]); else ensureValid(plan, s);
      m.tiers = {};
      [1, 2].forEach((n) => { const t = topTier(plan, n, s); if (t) m.tiers[n] = { t: t, r: tierTrip(plan, s, t) }; });
    }
    return m;
  }
  function scopeText(r) {
    const bits = [];
    if (r.hasOut || r.hasRet) bits.push('flights');
    if (r.lodMode) bits.push('lodging');
    if (r.hasDrive) bits.push('drive');
    if (r.extrasN > 0) bits.push('extras');
    return bits.join(' + ');
  }

  /* ====================================================================
   * 4. Small HTML helpers
   * ================================================================== */
  const chip = (text, cls) => '<span class="chip' + (cls ? ' ' + cls : '') + '">' + text + '</span>';
  const STATUS_LABEL = { pending: 'Pending', partial: 'Partial', ready: 'Ready' };
  const statusChip = (plan) => chip(STATUS_LABEL[plan.status], 'st st-' + plan.status);
  const datesText = (plan) => plan.dates.label || 'Dates TBD';
  const nightsText = (plan) => (plan.dates.nights ? plural(plan.dates.nights, 'night') : '');
  const routeText = (plan) => {
    const o = plan.airports.origin.join('/'), d = plan.airports.dest.join('/');
    return o && d ? o + ' → ' + d : d || o || '';
  };
  const planStyle = (plan) => (plan.accent ? ' style="--plan:' + esc(plan.accent) + '"' : '');
  const stars = (n) => {
    if (n == null) return '';
    const full = Math.max(0, Math.min(5, Math.round(n)));
    return '<span class="stars" role="img" aria-label="' + full + '-star"><span aria-hidden="true">' + '★'.repeat(full) + '<span class="stars-off">' + '★'.repeat(5 - full) + '</span></span></span>';
  };
  function emptyHTML(title, hint) {
    return '<div class="empty"><span class="empty-ico" aria-hidden="true">🧭</span><div><b>' + esc(title) + '</b>' + (hint ? '<span>' + esc(hint) + '</span>' : '') + '</div></div>';
  }
  function panelHTML(id, title, sub, tools, body) {
    return '<section class="panel" aria-labelledby="h-' + id + '"><header class="panel-head"><div><h2 id="h-' + id + '">' + title + '</h2>' +
      (sub ? '<p class="panel-sub">' + sub + '</p>' : '') + '</div>' + (tools ? '<div class="panel-tools">' + tools + '</div>' : '') + '</header>' + body + '</section>';
  }
  const extLink = (url, text) => (url ? '<a class="ext" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + text + '&nbsp;<span aria-hidden="true">↗</span></a>' : '');

  /* ---- links to hotel prices ------------------------------------------ */
  const PORTALS = { 'Chase Travel': 'https://www.chase.com/travel' };
  /* A Google search for one hotel. Google Hotels finds nothing for some spellings ("by Wyndham", for one), so the name is
     tidied first, and data/plans.js lists the hotels that still need their own search words (null: plain Google search). */
  function hotelSearch(plan, name) {
    const city = plan.mode === 'drive' ? 'Wausau' : plan.destination.replace(/ City$/, '');
    let q = name.replace(/\s+by (Wyndham|IHG)\b/g, '').replace(/\([^)]*\)/g, '').replace(/,? Wausau,? WI$/, '').replace(/\s+/g, ' ').trim();
    if (q.indexOf(city) < 0) q += ' ' + city;
    if (plan.mode === 'drive') q += ' WI';
    const fix = Object.prototype.hasOwnProperty.call(HUB.searchFixes, q) ? HUB.searchFixes[q] : q;
    return fix === null ? 'https://www.google.com/search?q=' + encodeURIComponent(q) : 'https://www.google.com/travel/search?q=' + encodeURIComponent(fix);
  }
  const siteOf = (url) => (/google\.com\/search/.test(url) ? 'Google' : /google\.com/.test(url) ? 'Google Hotels' : /skigranitepeak\.com/.test(url) ? 'Granite Peak booking' : /hyatt\.com/.test(url) ? 'Hyatt' : /chase\.com/.test(url) ? 'Chase Travel' : 'Source');

  /* Where a price was read, plus a Google Hotels search for that one hotel when the first link is only a list or a sign-in page. */
  function priceLinks(plan, p) {
    const one = hotelSearch(plan, p.name);
    // A saved Google Hotels address is rebuilt from the name, so the fixes above apply to it too.
    const saved = /google\.com\/travel\//.test(p.url || '') ? one : p.url;
    const from = saved || PORTALS[p.source] || '';
    if (!from) return [{ label: siteOf(one), url: one }];
    const site = siteOf(from);
    if (site === 'Google Hotels' || site === 'Google' || site === 'Hyatt') return [{ label: site, url: from }];
    return [{ label: site === 'Chase Travel' ? 'Chase Travel (sign in)' : site, url: from }, { label: siteOf(one), url: one }];
  }
  const priceLinksHTML = (plan, p) => '<span class="price-links">' + priceLinks(plan, p).map((x) => extLink(x.url, esc(x.label))).join('') + '</span>';
  const tierRef = (t) => ({ name: t.hotel, url: t.url, source: '' });
  /* A hotel name that opens the page its price was read from. */
  const nameLink = (plan, p, name) => extLink(priceLinks(plan, p)[0].url, esc(name));

  /* The whole trip for the group, next to every per-person figure. */
  const forAll = (r) => money(r.cashPP * travelers()) + (r.ptsPP > 0 ? ' + ' + ptsShort(r.ptsPP * travelers()) : '') + ' for ' + travelers();

  /* ====================================================================
   * 5. Home view
   * ================================================================== */
  /* Optional section tabs stay hidden when their data is absent (including demo data). */
  function tabsHTML(current) {
    if (!HUB.research.length && !HUB.outings.length) return '';
    const tab = (id, href, label) => '<a class="tab" href="' + href + '"' + (id === current ? ' aria-current="page"' : '') + '>' + label + '</a>';
    return '<nav class="tabs" aria-label="Sections">' + tab('home', '#/', 'Trips') + (HUB.research.length ? tab('research', '#/research', 'Research') : '') + (HUB.outings.length ? tab('outings', '#/outings', 'Outings') : '') + '</nav>';
  }

  function footerHTML() {
    const notes = HUB.meta.notes.length ? '<ul class="foot-notes">' + HUB.meta.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul>' : '';
    return '<footer class="foot"><div class="wrap">' + notes +
      '<p class="muted">Prices are snapshots taken on the date shown on each trip. Fares and rates change: verify before booking.</p></div></footer>';
  }

  function homeShell() {
    const m = HUB.meta;
    const rules = m.rules.length ? '<ul class="rules" aria-label="Search rules">' + m.rules.map((r) => '<li class="rule"><span aria-hidden="true">✓</span> ' + esc(r) + '</li>').join('') + '</ul>' : '';
    const upd = m.updated ? '<p class="mast-meta">Last updated <time datetime="' + esc(m.updated) + '">' + esc(longDate(m.updated)) + '</time></p>' : '';
    return '<header class="masthead"><div class="wrap masthead-inner">' + tabsHTML('home') +
      '<p class="eyebrow">' + esc(plural(m.travelers, 'traveler')) + ' · ' + esc(m.origin) + '</p>' +
      '<h1 class="mast-title" id="page-title" tabindex="-1">' + esc(m.title) + '</h1>' +
      (m.subtitle ? '<p class="mast-sub">' + esc(m.subtitle) + '</p>' : '') + rules + upd +
      '</div></header>' +
      '<main id="main" class="wrap main" tabindex="-1">' +
      '<div data-region="home-filters"></div><div data-region="home-groups"></div><div data-region="home-reviews"></div><div data-region="home-hyatt"></div><div data-region="home-tiers"></div><div data-region="home-table"></div>' +
      '</main>' + footerHTML();
  }

  function htmlFilters() {
    const counts = {};
    HUB.plans.forEach((p) => { counts[p.group] = (counts[p.group] || 0) + 1; });
    const chips = [{ id: 'all', label: 'All trips', n: HUB.plans.length }]
      .concat(HUB.groups.filter((g) => counts[g.id]).map((g) => ({ id: g.id, label: g.label, n: counts[g.id] })));
    return '<div class="filters" role="group" aria-label="Filter trips by group">' + chips.map((c) =>
      '<button type="button" class="fchip" data-action="filter" data-value="' + esc(c.id) + '" data-fid="filter:' + esc(c.id) + '" aria-pressed="' + (state.filter === c.id) + '">' +
      esc(c.label) + ' <span class="fchip-n">' + c.n + '</span></button>').join('') + '</div>';
  }

  function stubHTML(plan, m) {
    const c = m.cheapest || m.rec;
    if (plan.status === 'pending' || !c) {
      return '<div class="ticket-stub is-empty"><span class="pulse" aria-hidden="true"></span><span class="stub-empty">Research in progress</span></div>';
    }
    const lead = m.cheapest ? m.cheapest : c;
    const label = lead.complete ? 'from' : 'so far from';
    const left = '<div class="stub-main"><span class="stub-label">' + label + '</span>' +
      '<span class="stub-line"><span class="stub-price num">' + money(lead.cashPP) + '</span><span class="stub-unit">/person</span></span>' +
      '<span class="stub-scope">' + forAll(lead) + '</span>' +
      (lead.complete ? '' : '<span class="stub-scope">' + esc(scopeText(lead)) + ' only</span>') + '</div>';
    const rec = m.rec;
    const right = '<div class="stub-side"><span class="stub-label">recommended</span>' +
      (rec
        ? '<span class="stub-price sm num">' + money(rec.cashPP) + '</span>' + (rec.ptsPP > 0 ? '<span class="stub-pts num">+ ' + ptsShort(rec.ptsPP) + '</span>' : '') +
          '<span class="stub-pts">' + forAll(rec) + '</span>' +
          (rec.lodMode ? '<span class="stub-pts">' + esc(plural(rec.rooms, 'room')) + '</span>' : '')
        : '<span class="stub-price sm muted">—</span>') + '</div>';
    return '<div class="ticket-stub">' + left + right + '</div>';
  }

  function cardHTML(plan) {
    const m = METRICS[plan.id] || {};
    const mode = plan.mode === 'drive'
      ? chip('🚗 Drive' + (plan.drive && plan.drive.oneWayHours != null ? ' · ~' + NF1.format(plan.drive.oneWayHours) + ' h each way' : ''))
      : chip('✈ Nonstop' + (routeText(plan) ? ' · ' + esc(routeText(plan)) : ''));
    const g = HUB.groupById[plan.group];
    return '<a class="ticket" href="#/plan/' + encodeURIComponent(plan.id) + '"' + planStyle(plan) + '>' +
      '<span class="ticket-band" aria-hidden="true"></span>' +
      '<span class="ticket-top"><span class="ticket-emoji" aria-hidden="true">' + esc(plan.emoji) + '</span>' +
      '<span class="ticket-id"><span class="ticket-kicker">' + esc(g ? g.label : '') + '</span>' +
      '<span class="ticket-title">' + esc(plan.destination) + '</span>' +
      (plan.state ? '<span class="ticket-state">' + esc(plan.state) + '</span>' : '') + '</span>' +
      statusChip(plan) + '</span>' +
      '<span class="ticket-meta"><span class="ticket-date"><span aria-hidden="true">📅</span> ' + esc(datesText(plan)) +
      (nightsText(plan) ? ' <span class="muted">· ' + esc(nightsText(plan)) + '</span>' : '') + '</span>' + mode + '</span>' +
      (plan.tagline ? '<span class="ticket-tagline">' + esc(plan.tagline) + '</span>' : '') +
      stubHTML(plan, m) +
      '<span class="ticket-foot"><span>' + (plan.checked ? 'Checked ' + esc(longDate(plan.checked)) : 'Not checked yet') + '</span><span class="ticket-go">Open plan <span aria-hidden="true">→</span></span></span>' +
      '</a>';
  }

  function htmlGroups() {
    let out = '';
    HUB.groups.forEach((g) => {
      if (state.filter !== 'all' && state.filter !== g.id) return;
      const plans = HUB.plans.filter((p) => p.group === g.id);
      if (!plans.length) return;
      out += '<section class="group" aria-labelledby="grp-' + esc(g.id) + '"><header class="group-head"><h2 id="grp-' + esc(g.id) + '">' + esc(g.label) + '</h2>' +
        (g.dates ? '<p class="group-dates">' + esc(g.dates) + '</p>' : '') + (g.blurb ? '<p class="group-blurb">' + esc(g.blurb) + '</p>' : '') +
        '</header><div class="cards">' + plans.map(cardHTML).join('') + '</div></section>';
    });
    return out || '<div class="wrapless">' + emptyHTML('No trips here yet', 'Add a plan to data/plans.js and it will show up.') + '</div>';
  }

  function tableCellMoney(r, key) {
    if (!r) return '<span class="muted">—</span>';
    if (key === 'flights') return r.hasOut || r.hasRet ? money(r.flights) : '<span class="muted">—</span>';
    if (key === 'lodging') {
      if (!r.lodMode) return '<span class="muted">—</span>';
      return r.lodMode === 'points'
        ? '<span class="num">' + ptsShort(r.lodPts) + '</span><small>' + (r.lodCash > 0 ? '+ ' + money(r.lodCash) + ' · ' : '') + esc(plural(r.rooms, 'room')) + '</small>'
        : money(r.lodCash) + '<small>' + esc(plural(r.rooms, 'room')) + '</small>';
    }
    const o = r.extras + r.drive;
    return o > 0 ? money(o) : '<span class="muted">—</span>';
  }

  function htmlHyattPicks() {
    const plans = HUB.plans.filter((p) => (state.filter === 'all' || p.group === state.filter) && (p.hyattNote || p.lodging.some((l) => l.award)));
    if (!plans.length) return '';
    const noPoints = (p) => !p.picks.some((x) => x.pay === 'points');
    const twin = (a, b) => noPoints(a) && noPoints(b) && a.destination === b.destination && a.hyattNote === b.hyattNote;
    const rows = plans.map((p, i) => {
      if (plans.slice(0, i).some((q) => twin(q, p))) return '';
      const dates = plans.filter((q) => q === p || twin(p, q)).map(datesText);
      const head = '<th scope="row"><a class="tbl-link" href="#/plan/' + encodeURIComponent(p.id) + '"><span class="tbl-emoji" aria-hidden="true">' + esc(p.emoji) + '</span>' +
        '<span><b>' + esc(p.destination) + '</b>' + dates.map((d) => '<small>' + esc(d) + '</small>').join('') + '</span></a></th>';
      const k = p.picks.filter((x) => x.pay === 'points')[0];
      let cells = '';
      if (k) {
        const s = baseSel(p);
        applyPick(p, s, k);
        const r = computeFromSel(p, s), l = findById(p.lodging, s.lodging);
        if (l && l.points && r.lodMode === 'points') {
          cells = '<td data-label="Hotel">' + nameLink(p, l, l.name) + (l.award ? '<small>' + awardText(l.award) + '</small>' : '') + '</td>' +
            '<td data-label="1 room" class="num"><b>' + NF0.format(l.points.total) + '</b></td>' +
            '<td data-label="2 rooms" class="num">' + NF0.format(l.points.total * 2) + '</td>' +
            '<td data-label="Cash it replaces" class="num">' + (l.totalPerRoom != null ? money(l.totalPerRoom) : DASH) + (l.cpp != null ? '<small>' + NF1.format(l.cpp) + '¢ a point</small>' : '') + '</td>' +
            '<td data-label="Each pays" class="num"><b>' + money(r.cashPP) + '</b><small>+ ' + ptsShort(r.ptsPP) + '</small><small>' + forAll(r) + '</small></td>';
        }
      }
      if (!cells) cells = '<td data-label="Hyatt" colspan="5" class="hy-none">' + esc(p.hyattNote || 'No confirmed award room yet.') + '</td>';
      return '<tr' + planStyle(p) + '>' + head + cells + '</tr>';
    }).join('');
    return '<section class="cmp" aria-labelledby="hyatt-h"><header class="group-head"><h2 id="hyatt-h">Using Hyatt points</h2>' +
      '<p class="group-blurb">One points option per trip: flights and add-ons in cash, the hotel on World of Hyatt points. The points are for the whole stay, with one room for four or two rooms (a second award room was not checked). Open a trip for every Hyatt option.</p></header>' +
      '<div class="tbl-wrap hy-wrap"><table class="tbl hy-tbl"><thead><tr><th scope="col">Trip</th><th scope="col">Hotel</th><th scope="col" class="num">1 room</th><th scope="col" class="num">2 rooms</th>' +
      '<th scope="col" class="num">Cash it replaces</th><th scope="col" class="num">Each pays</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
  }

  function htmlTierPicks() {
    const plans = HUB.plans.filter((p) => (state.filter === 'all' || p.group === state.filter) && METRICS[p.id] && METRICS[p.id].tiers);
    if (!plans.length) return '';
    const cell = (p, n) => {
      const x = METRICS[p.id].tiers[n];
      if (!x) return '<td data-label="' + plural(n, 'room') + '"><span class="muted">—</span></td>';
      return '<td data-label="' + plural(n, 'room') + '"><b class="num">' + money(x.r.cashPP) + '</b> <span class="tier-badge" data-tier="' + x.t.tier + '">' + x.t.tier + '</span><small>' + forAll(x.r) + '</small><small>' + nameLink(p, tierRef(x.t), x.t.hotel) + '</small></td>';
    };
    const rows = plans.map((p) => '<tr' + planStyle(p) + '><th scope="row"><a class="tbl-link" href="#/plan/' + encodeURIComponent(p.id) + '"><span class="tbl-emoji" aria-hidden="true">' + esc(p.emoji) + '</span>' +
      '<span><b>' + esc(p.destination) + '</b><small>' + esc(datesText(p)) + '</small></span></a></th>' + cell(p, 1) + cell(p, 2) + '</tr>').join('');
    const later = plans.map((p) => p.tiersChecked).filter((d) => d && d !== HUB.meta.tiersChecked).sort().pop();
    return '<section class="cmp" aria-labelledby="picks-h"><header class="group-head"><h2 id="picks-h">Top-tier hotel per trip</h2>' +
      '<p class="group-blurb">From the S to F hotel tier lists' + (HUB.meta.tiersChecked ? ' (checked ' + esc(longDate(HUB.meta.tiersChecked)) + (later ? '; ski ' + esc(longDate(later)) : '') + ')' : '') + ': the cheapest S-tier hotel for one room and for two, as a per-person price for the whole trip with each trip’s recommended flights. The ski list weighs breakfast reviews heavily. Open a trip for the full list.</p></header>' +
      '<div class="tbl-wrap"><table class="tbl tier-tbl"><thead><tr><th scope="col">Trip</th><th scope="col">1 room for 4</th><th scope="col">2 rooms of 2</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
  }

  /* ---- guest reviews: shared pieces ------------------------------------ */
  const bfTier = (x) => (x >= 0.9 ? 'S' : x >= 0.75 ? 'A' : x >= 0.6 ? 'B' : x >= 0.45 ? 'C' : 'D');
  const byReview = (a, b) => b.score - a.score || b.n - a.n;
  const freeBreakfastRank = (hotels) => hotels.filter((h) => h.breakfast && h.breakfast.free)
    .sort((a, b) => b.breakfast.score - a.breakfast.score || byReview(a, b));
  const cityFor = (plan) => (HUB.reviews ? HUB.reviews.cities.filter((c) => c.plans.indexOf(plan.id) >= 0)[0] || null : null);
  const hasBreakfastRank = (city) => !!city && freeBreakfastRank(city.hotels).length > 0;

  /* A one-room price for a reviewed hotel on this trip: the trip's own booking rows first, else the tier list. */
  function reviewPrice(plan, h) {
    const row = plan.lodging.filter((l) => h.match.indexOf(l.name) >= 0 && l.totalPerRoom != null && lodgingAllowed(l, 1))
      .sort((a, b) => a.totalPerRoom - b.totalPerRoom)[0];
    if (row) return { total: row.totalPerRoom, ref: row, lodging: row, package: row.package };
    const t = plan.tiers.filter((x) => x.rooms === 1 && h.match.indexOf(x.hotel) >= 0).sort((a, b) => a.totalStay - b.totalStay)[0];
    return t ? { total: t.totalStay, ref: tierRef(t), lodging: null, package: t.package } : null;
  }

  const reviewScore = (h) => '<b class="num">' + h.score.toFixed(2) + '</b>★<small>' + reviewsText(h.n) + '</small>';
  const siteList = (h) => h.sites.map((s) => s.label + ' ' + s.score.toFixed(1) + (s.of !== 5 ? '/' + s.of : '') + ' (' + NF0.format(s.n) + ')').join(' · ');
  function breakfastCell(b) {
    const counts = b.good + ' of ' + b.count + ' good' + (b.mixed ? ', ' + b.mixed + ' OK' : '') + (b.poor ? ', ' + b.poor + ' bad' : '');
    const age = (b.newest ? 'newest ' + b.newest + ' old' : '') + (b.span ? (b.newest ? ', ' : '') + 'back ' + b.span : '');
    return '<b class="num">' + Math.round(b.score * 100) + '%</b><small>' + counts + '</small>' + (age ? '<small>' + esc(age) + '</small>' : '');
  }

  /* "Price trip" puts a reviewed hotel in the calculator; only hotels with a lodging row on the trip get one. */
  function useButton(sel, h, p) {
    if (!p || !p.lodging) return '';
    const on = sel.lodging === p.lodging.id && sel.rooms === 1;
    return '<button type="button" class="btn btn-sm" data-action="use-lodging" data-id="' + esc(p.lodging.id) + '" data-fid="rv:' + esc(p.lodging.id) + '"' + (on ? ' disabled' : '') +
      ' aria-label="Price the trip with ' + esc(h.name) + '">' + (on ? 'Selected' : 'Price trip') + '</button>';
  }

  function priceCells(plan, sel, h, label, full) {
    const p = reviewPrice(plan, h);
    if (!p) return '<td data-label="' + label + '" class="num">' + DASH + '</td><td data-label="Trip, per person" class="num">' + DASH + '</td>';
    const r = tierTrip(plan, sel, { rooms: 1, totalStay: p.total, package: p.package });
    return '<td data-label="' + label + '" class="num"><b>' + money(p.total) + '</b>' + priceLinksHTML(plan, p.ref) + '</td>' +
      '<td data-label="Trip, per person" class="num"><b>' + money(r.cashPP) + '</b><small class="rv-all">' + forAll(r) + (r.complete ? '' : ', so far') + '</small>' + (full ? useButton(sel, h, p) : '') + '</td>';
  }

  const isCurrent = (plan, sel, h) => { const p = reviewPrice(plan, h); return !!(p && p.lodging && sel.lodging === p.lodging.id && sel.rooms === 1); };
  const reviewHead = (cols) => '<thead><tr>' + cols.map((c, i) => '<th scope="col"' + (i && c !== 'Breakfast reviews' ? ' class="num"' : '') + '>' + c + '</th>').join('') + '</tr></thead>';

  const shortDates = (d) => {
    if (!d.start || !d.end) return d.label || 'Dates TBD';
    const a = longDate(d.start).split(' ')[0], b = longDate(d.end).split(' ')[0];
    return a + ' ' + Number(d.start.slice(8)) + '–' + (a === b ? '' : b + ' ') + Number(d.end.slice(8));
  };

  /* One column per travel date: what the whole trip costs with that hotel. */
  function dateCell(x, h) {
    const label = shortDates(x.plan.dates);
    const p = reviewPrice(x.plan, h);
    if (!p) return '<td data-label="' + label + '" class="num"><span class="muted">Not listed</span></td>';
    const r = tierTrip(x.plan, x.sel, { rooms: 1, totalStay: p.total, package: p.package });
    return '<td data-label="' + label + '" class="num"><b>' + money(r.cashPP) + '</b><small class="rv-all">' + forAll(r) + '</small><small>room ' + money(p.total) + '</small>' + priceLinksHTML(x.plan, p.ref) + '</td>';
  }

  /* The breakfast table: free breakfasts ranked, then the hotels that charge for it.
     With `dates` (one {plan, sel} per travel date) the price columns compare the dates instead. */
  function breakfastTable(plan, sel, city, full, dates) {
    const nights = plan.dates.nights;
    const room = 'Room' + (nights ? ', ' + plural(nights, 'night') : '');
    const row = (h) => {
      const b = h.breakfast;
      const badge = b.free ? '<span class="tier-badge" data-tier="' + bfTier(b.score) + '">' + bfTier(b.score) + '</span> ' : '';
      const notes = (b.served ? '<small>' + esc(b.served) + '</small>' : '') +
        (full ? (b.gripe ? '<small class="rv-gripe">' + esc(b.gripe) + '</small>' : '') + '<small class="rv-sites">' + esc(siteList(h)) + '</small>' : '');
      return '<tr' + (full && isCurrent(plan, sel, h) ? ' class="is-current"' : '') + '><th scope="row">' + badge + esc(h.name) + notes + '</th>' +
        '<td data-label="Breakfast reviews">' + breakfastCell(b) + '</td>' +
        '<td data-label="All reviews" class="num">' + reviewScore(h) + '</td>' +
        (dates ? dates.map((x) => dateCell(x, h)).join('') : priceCells(plan, sel, h, room, full)) + '</tr>';
    };
    const paid = city.hotels.filter((h) => h.breakfast && !h.breakfast.free).sort((a, b) => b.breakfast.score - a.breakfast.score);
    const cols = ['Hotel', 'Breakfast reviews', 'All reviews'].concat(dates ? dates.map((x) => shortDates(x.plan.dates) + ', per person') : [room, 'Trip, per person']);
    const body = freeBreakfastRank(city.hotels).map(row).join('') +
      (paid.length ? '<tr class="rv-sub"><th colspan="' + cols.length + '" scope="colgroup">Breakfast not listed as free (not ranked)</th></tr>' + paid.map(row).join('') : '');
    return '<div class="tbl-wrap rv-wrap' + (dates ? ' rv-dates' : '') + '"><table class="tbl rv-tbl">' + reviewHead(cols) + '<tbody>' + body + '</tbody></table></div>';
  }

  function topList(city, n) {
    return '<ol class="rv-list">' + city.hotels.slice().sort(byReview).slice(0, n).map((h) =>
      '<li><span class="rv-name">' + esc(h.name) + '</span><span class="rv-score"><b class="num">' + h.score.toFixed(2) + '</b>★ <small>' + reviewsText(h.n) + '</small></span></li>').join('') + '</ol>';
  }

  /* What a trip total covers, in words, so "whole trip" is never a guess. */
  function tripIncludes(plan, sel) {
    const bits = plan.mode === 'fly' ? ['both flights', 'the hotel'] : ['the room'];
    plan.extras.forEach((x) => { if (!x.optional || sel.extras[x.id]) bits.push(x.label.charAt(0).toLowerCase() + x.label.slice(1)); });
    if (plan.mode === 'drive' && plan.drive && (plan.drive.gasPerCar != null || plan.drive.tollsPerCar != null)) bits.push('gas and tolls');
    return 'Trip totals cover ' + bits.join('; ') + '.';
  }

  const reviewsChecked = () => (HUB.reviews && HUB.reviews.checked ? longDate(HUB.reviews.checked) : '');
  const SCORE_NOTE = 'The score is the average of the Google, Tripadvisor, Trip.com, Priceline and IHG ratings that were listed, each weighted by its number of reviews, out of 5.';

  function htmlHomeReviews() {
    if (!HUB.reviews) return '';
    const shown = HUB.reviews.cities.map((c) => ({ c: c, plan: HUB.plans.filter((p) => c.plans.indexOf(p.id) >= 0 && (state.filter === 'all' || p.group === state.filter))[0] }))
      .filter((x) => x.plan);
    if (!shown.length) return '';
    let tables = '';
    const priced = (plan) => {
      const sel = baseSel(plan);
      if (plan.picks.length) applyPick(plan, sel, plan.picks[0]); else ensureValid(plan, sel);
      return { plan: plan, sel: sel };
    };
    shown.filter((x) => hasBreakfastRank(x.c)).forEach((x) => {
      const dates = HUB.plans.filter((p) => x.c.plans.indexOf(p.id) >= 0 && (state.filter === 'all' || p.group === state.filter)).map(priced);
      const first = dates[0];
      const several = dates.length > 1;
      const note = several
        ? 'Each date column is the whole trip per person with one room for four: the room, lift tickets (ages 13–30, at the package price where the room is sold as a Granite Peak package), and gas and tolls. Rentals are not included.'
        : tripIncludes(first.plan, first.sel);
      tables += '<h3 class="rv-h">' + esc(x.c.label) + ' breakfast, ranked</h3><p class="fine">' + esc(note) + '</p>' + breakfastTable(first.plan, first.sel, x.c, false, several ? dates : null);
    });
    const cards = '<h3 class="rv-h">Best reviewed overall</h3><div class="rv-cities">' + shown.map((x) =>
      '<div class="rv-card"><h4><a class="tbl-link" href="#/plan/' + encodeURIComponent(x.plan.id) + '">' + esc(x.c.label) + ' <span aria-hidden="true">→</span></a></h4>' + topList(x.c, 5) + '</div>').join('') + '</div>';
    return '<section class="cmp" aria-labelledby="rv-h"><header class="group-head"><h2 id="rv-h">What guests say</h2>' +
      '<p class="group-blurb">Real guest reviews, checked ' + esc(reviewsChecked()) + '. Ski breakfast is graded from the newest reviews that mention it. ' + SCORE_NOTE + ' New Orleans is not covered yet.</p></header>' +
      tables + cards + '</section>';
  }

  function htmlTable() {
    const plans = HUB.plans.filter((p) => state.filter === 'all' || p.group === state.filter);
    if (!plans.length) return '';
    const ts = state.tableSort;
    const rows = plans.map((p) => ({ p: p, m: METRICS[p.id] || {}, order: HUB.plans.indexOf(p) }));
    const val = (r) => {
      switch (ts.key) {
        case 'rec': return r.m.rec ? r.m.rec.cashPP : null;
        case 'cheap': return r.m.cheapest ? r.m.cheapest.cashPP : null;
        case 'flights': return r.m.rec && (r.m.rec.hasOut || r.m.rec.hasRet) ? r.m.rec.flights : null;
        case 'lodging': return r.m.rec && r.m.rec.lodMode ? (r.m.rec.lodMode === 'cash' ? r.m.rec.lodCash : r.m.rec.lodPts / 100) : null;
        case 'other': return r.m.rec && r.m.rec.extras + r.m.rec.drive > 0 ? r.m.rec.extras + r.m.rec.drive : null;
        default: return r.order;
      }
    };
    rows.sort((a, b) => {
      const x = val(a), y = val(b);
      if (x == null && y == null) return a.order - b.order;
      if (x == null) return 1;
      if (y == null) return -1;
      return (x - y) * ts.dir || a.order - b.order;
    });
    const th = (key, label, title, numeric) => {
      const active = ts.key === key;
      return '<th scope="col"' + (numeric ? ' class="num"' : '') + ' aria-sort="' + (active ? (ts.dir > 0 ? 'ascending' : 'descending') : 'none') + '">' +
        '<button type="button" class="th-btn" data-action="sort-table" data-key="' + key + '" data-fid="tsort:' + key + '"' + (title ? ' title="' + esc(title) + '"' : '') + '>' +
        esc(label) + '<span class="th-arrow" aria-hidden="true">' + (active ? (ts.dir > 0 ? '▲' : '▼') : '↕') + '</span></button></th>';
    };
    const body = rows.map((r) => {
      const p = r.p, rec = r.m.rec, ch = r.m.cheapest;
      return '<tr' + planStyle(p) + '><th scope="row"><a class="tbl-link" href="#/plan/' + encodeURIComponent(p.id) + '"><span class="tbl-emoji" aria-hidden="true">' + esc(p.emoji) + '</span>' +
        '<span><b>' + esc(p.destination) + '</b><small>' + esc((HUB.groupById[p.group] || {}).label || '') + '</small><small>' + esc(datesText(p)) + '</small></span></a></th>' +
        '<td class="num" data-label="Recommended">' + (rec ? '<b>' + money(rec.cashPP) + '</b>' + (rec.ptsPP > 0 ? '<small>+ ' + ptsShort(rec.ptsPP) + '</small>' : '') + '<small>' + forAll(rec) + '</small>' : (p.status === 'pending' ? '<span class="muted">In progress</span>' : '<span class="muted">—</span>')) + '</td>' +
        '<td class="num" data-label="Cheapest">' + (ch ? money(ch.cashPP) + '<small>' + forAll(ch) + '</small>' + (ch.complete ? '' : '<small>' + esc(scopeText(ch)) + '</small>') : '<span class="muted">—</span>') + '</td>' +
        '<td class="num" data-label="Flights">' + (p.mode === 'drive' ? '<span class="muted">Drive</span>' : tableCellMoney(rec, 'flights')) + '</td>' +
        '<td class="num" data-label="Lodging">' + tableCellMoney(rec, 'lodging') + (rec && rec.lod ? '<small class="cmp-hotel">' + nameLink(p, rec.lod, rec.lod.name) + '</small>' : '') + '</td>' +
        '<td class="num" data-label="Extras &amp; drive">' + tableCellMoney(rec, 'other') + '</td>' +
        '<td data-label="Status">' + statusChip(p) + '</td></tr>';
    }).join('');
    const sortOpts = [['order', 'Trip order'], ['rec', 'Recommended'], ['cheap', 'Cheapest'], ['flights', 'Flights'], ['lodging', 'Lodging'], ['other', 'Extras & drive']];
    const sortSel = '<label class="cmp-sort"><span class="fld-l">Sort by</span><span class="select sm"><select data-field="tableSort" data-fid="tableSort">' +
      sortOpts.map((o) => '<option value="' + o[0] + '"' + (ts.key === o[0] ? ' selected' : '') + '>' + esc(o[1]) + (o[0] === 'order' ? '' : ', low to high') + '</option>').join('') + '</select></span></label>';
    return '<section class="cmp" aria-labelledby="cmp-h"><header class="group-head"><h2 id="cmp-h">Side by side</h2>' +
      '<p class="group-blurb">Per person, for the recommended pick of each trip. Prices are cash unless marked pts.<span class="hide-sm"> Click a column heading to sort.</span></p>' + sortSel + '</header>' +
      '<div class="tbl-wrap" tabindex="0" role="region" aria-label="Trip comparison table"><table class="tbl cmp-tbl"><thead><tr>' +
      th('order', 'Trip & dates') + th('rec', 'Recommended', 'Per person, first pick on each plan', true) + th('cheap', 'Cheapest', 'Lowest cash combo, per person', true) +
      th('flights', 'Flights', 'Flights part of the recommended pick', true) + th('lodging', 'Lodging', 'Lodging part of the recommended pick', true) +
      th('other', 'Extras & drive', 'Gas, tolls, lift tickets and other extras', true) + '<th scope="col">Status</th></tr></thead><tbody>' + body + '</tbody></table></div></section>';
  }

  /* ====================================================================
   * 6. Plan view
   * ================================================================== */
  function heroHTML(plan) {
    const g = HUB.groupById[plan.group];
    const facts = [];
    facts.push('<li class="fact"><span aria-hidden="true">📅</span> ' + esc(datesText(plan)) + '</li>');
    if (plan.dates.nights) facts.push('<li class="fact"><span aria-hidden="true">🌙</span> ' + esc(nightsText(plan)) + '</li>');
    if (plan.mode === 'drive') {
      const d = plan.drive;
      facts.push('<li class="fact"><span aria-hidden="true">🚗</span> Drive' + (d && d.oneWayHours != null ? ' · ~' + NF1.format(d.oneWayHours) + ' h each way' : '') + (d && d.miles != null ? ' · ' + NF0.format(d.miles) + ' mi' : '') + '</li>');
    } else {
      facts.push('<li class="fact"><span aria-hidden="true">✈</span> Nonstop' + (routeText(plan) ? ' · ' + esc(routeText(plan)) : '') + '</li>');
    }
    facts.push('<li class="fact"><span aria-hidden="true">👥</span> ' + esc(plural(travelers(), 'traveler')) + ' from Chicago</li>');
    facts.push('<li class="fact">' + (plan.checked ? 'Checked ' + esc(longDate(plan.checked)) : 'Not checked yet') + '</li>');
    return '<header class="phero"><div class="phero-top"><span class="phero-emoji" aria-hidden="true">' + esc(plan.emoji) + '</span><div class="phero-id">' +
      '<p class="eyebrow">' + esc(g ? g.label : 'Trip') + '</p>' +
      '<h1 class="phero-title" id="page-title" tabindex="-1">' + esc(plan.destination) + '</h1>' +
      (plan.state ? '<p class="phero-state">' + esc(plan.state) + '</p>' : '') + '</div>' + statusChip(plan) + '</div>' +
      (plan.tagline ? '<p class="phero-tag">' + esc(plan.tagline) + '</p>' : '') +
      '<ul class="facts">' + facts.join('') + '</ul></header>';
  }

  function planShell(plan) {
    const g = HUB.groupById[plan.group];
    return '<main id="main" class="plan" tabindex="-1" data-plan="' + esc(plan.id) + '"' + planStyle(plan) + '>' +
      '<div class="wrap">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a class="back" href="#/"><span aria-hidden="true">←</span> All trips</a><span aria-hidden="true">/</span><span>' + esc(g ? g.label : 'Trip') + '</span></nav>' +
      heroHTML(plan) +
      '<div class="plan-layout">' +
      '<section class="plan-intro" data-region="intro" aria-label="Recommendation"></section>' +
      '<aside class="calc" data-region="calc" aria-label="Your trip calculator"></aside>' +
      '<div class="plan-sections">' +
      '<div data-region="quotes"></div>' +
      // A trip with a breakfast ranking leads with it; other trips show reviews after the tier list.
      (hasBreakfastRank(cityFor(plan)) ? '<div data-region="reviews"></div><div data-region="hyatt"></div><div data-region="tiers"></div>' : '<div data-region="hyatt"></div><div data-region="tiers"></div><div data-region="reviews"></div>') +
      '<div data-region="out"></div><div data-region="ret"></div><div data-region="drive"></div><div data-region="extras"></div>' +
      '<div data-region="lodging"></div><div data-region="combos"></div><div data-region="scan"></div><div data-region="notes"></div>' +
      '</div></div></div>' +
      '<div class="mbar" data-region="bar"></div></main>';
  }

  function tripHTML(tr, cur, selected) {
    if (!tr) return '';
    const label = tr.complete ? 'Trip' : 'So far';
    let delta = '';
    if (!selected) {
      const d = Math.round(tr.cashPP) - Math.round(cur.cashPP);
      delta = '<span class="delta ' + (d > 0 ? 'up' : d < 0 ? 'down' : 'same') + '" title="Compared with your current selection">' + (d === 0 ? 'same' : signed(d)) + '</span>';
    }
    return '<span class="trip"><span class="trip-l">' + label + '</span> <b class="num">' + money(tr.cashPP) + '</b> <span class="trip-u">pp</span>' +
      (tr.ptsPP > 0 ? ' <span class="trip-u">+ ' + ptsShort(tr.ptsPP) + '</span>' : '') + ' ' + delta +
      ' <span class="trip-all num">' + forAll(tr) + '</span></span>';
  }

  function pickBadges(plan, field, id) {
    const key = field === 'out' ? 'outbound' : field === 'ret' ? 'ret' : 'lodging';
    const hits = plan.picks.filter((k) => k[key] === id);
    // One chip instead of a stack when many picks share the same flight or hotel.
    if (hits.length > 2) return '<span class="chip chip-pick" title="' + esc(hits.map((k) => k.label).join(', ')) + '">★ In ' + hits.length + ' picks</span>';
    return hits.map((k) => chip('★ ' + esc(k.label) + (/\bpick$/i.test(k.label) ? '' : ' pick'), 'chip-pick')).join('');
  }

  /* ---- intro: verdict + quick picks ---------------------------------- */
  function htmlIntro(plan, sel, ctx) {
    let out = '';
    if (plan.status === 'pending') {
      out += '<div class="callout"><span class="pulse" aria-hidden="true"></span><div><h2>Research in progress</h2>' +
        '<p>' + (hasAnyData(plan) ? 'Some options are logged below, but this trip is not fully priced yet.' : 'Nothing is priced for this trip yet. Flights and hotels will appear here after the next research pass.') + '</p></div></div>';
    }
    if (plan.verdict) {
      out += '<div class="verdict"><h2 class="eyebrow">Our take</h2><p>' + esc(plan.verdict) + '</p></div>';
    }
    if (plan.picks.length) {
      const matched = ctx.matched;
      out += '<div class="picks"><h2 class="eyebrow">Quick picks</h2><div class="pick-row" role="group" aria-label="Preset selections">' +
        plan.picks.map((k, i) => {
          const r = ctx.pickTotals[i];
          return '<button type="button" class="pick" data-action="pick" data-id="' + esc(k.id) + '" data-fid="pick:' + esc(k.id) + '" aria-pressed="' + (i === matched) + '">' +
            '<span class="pick-l">' + (i === 0 ? '<span class="pick-star" aria-hidden="true">★</span> ' : '') + esc(k.label) + '</span>' +
            '<span class="pick-p num">' + money(r.cashPP) + (r.ptsPP > 0 ? ' + ' + ptsShort(r.ptsPP) : '') + ' <small>pp</small></span>' +
            '<span class="pick-all num">' + forAll(r) + '</span>' +
            (i === 0 ? '<span class="pick-rec">Recommended</span>' : '') + '</button>';
        }).join('') + '</div><p class="pick-why" aria-live="polite">' +
        (matched >= 0 ? (plan.picks[matched].why ? esc(plan.picks[matched].why) : '') : 'Custom selection. Choose a pick above to jump back to a preset.') + '</p></div>';
    }
    return out;
  }

  /* ---- calculator ----------------------------------------------------- */
  function flightOptionText(f, sel) {
    return (f.airline || f.flightNo || 'Flight') + ' · ' + flightTimes(f) + ' · ' + (f.price == null ? 'price n/a' : money(effFare(f, sel.carryOn)));
  }
  function selectHTML(field, label, optionsHtml, disabled) {
    return '<label class="fld"><span class="fld-l">' + label + '</span><span class="select"><select data-field="' + field + '" data-fid="sel:' + field + '"' + (disabled ? ' disabled' : '') + '>' + optionsHtml + '</select></span></label>';
  }

  function htmlCalc(plan, sel, ctx) {
    const T = travelers();
    const cur = ctx.cur;
    const fly = plan.mode === 'fly';
    const hasLodging = plan.lodging.length > 0;
    const lod = findById(plan.lodging, sel.lodging);
    const hasAny = hasAnyPart(cur);
    const dataToPrice = hasAnyData(plan) || plan.extras.length > 0;

    /* breakdown */
    const lines = [];
    if (cur.hasOut) lines.push({ l: 'Outbound flight', d: flightName(cur.out) + ' · ' + fmtTime(cur.out.dep), a: cur.outFare });
    if (cur.hasRet) lines.push({ l: 'Return flight', d: flightName(cur.ret) + ' · ' + fmtTime(cur.ret.dep), a: cur.retFare });
    if (cur.carry > 0) lines.push({ l: 'Carry-on fees', d: 'Where the fare excludes a carry-on', a: cur.carry });
    if (cur.lodMode === 'cash') lines.push({ l: 'Lodging', d: (lod ? lod.name + ' · ' : '') + plural(sel.rooms, 'room') + ' ÷ ' + T, a: cur.lodCash, h: lod ? priceLinksHTML(plan, lod) : '' });
    if (cur.lodMode === 'points') lines.push({ l: 'Lodging', d: (lod ? lod.name + ' · ' : '') + plural(sel.rooms, 'room') + ' ÷ ' + T, p: cur.lodPts, h: lod ? priceLinksHTML(plan, lod) : '' });
    if (cur.lodMode === 'points' && cur.lodCash > 0) lines.push({ l: 'Award co-pay', d: 'Cash due with the points stay', a: cur.lodCash });
    if (cur.extrasN > 0) lines.push({ l: 'Extras', d: plural(cur.extrasN, 'item') + ' selected', a: cur.extras });
    if (cur.hasDrive) lines.push({ l: 'Drive', d: 'Gas + tolls · ' + plural(plan.drive.cars, 'car') + ' ÷ ' + T, a: cur.drive });
    const moneyLines = lines.filter((x) => x.a != null);
    const shares = roundShares(moneyLines.map((x) => x.a));
    moneyLines.forEach((x, i) => { x.r = shares[i]; });
    const linesHtml = lines.map((x) =>
      '<li><span class="ln-l">' + esc(x.l) + (x.d ? '<small>' + esc(x.d) + '</small>' : '') + (x.h || '') + '</span><b class="num">' + (x.p != null ? pts(x.p) : money(x.r)) + '</b></li>').join('');

    const resetLabel = 'Reset to ' + (plan.picks.length ? 'recommended' : 'cheapest');
    const head = '<div class="calc-card"><header class="calc-head"><div><h2>Your trip</h2><p>' + esc(plan.destination) + ' · ' + esc(datesText(plan)) + '</p></div>' +
      (dataToPrice ? '<button type="button" class="btn btn-ghost btn-sm" data-action="reset" data-fid="reset" title="' + resetLabel + '" aria-label="' + resetLabel + '">Reset</button>' : '') + '</header>';
    if (!dataToPrice) {
      return head + '<div class="calc-empty">' + emptyHTML('Nothing to price yet', 'Pick options here once flights and hotels are researched.') + '</div></div>';
    }

    const totalBlock = '<div class="calc-total" aria-live="polite"><span class="calc-total-l">Per person</span>' +
      '<span class="calc-total-n num">' + (hasAny ? money(cur.cashPP) : '—') + '</span>' +
      (cur.ptsPP > 0 ? '<span class="calc-total-pts num">+ ' + pts(cur.ptsPP) + '</span>' : '') +
      '<span class="calc-total-g">' + (hasAny ? 'Group of ' + T + ' · <b class="num">' + money(cur.cashPP * T) + '</b>' + (cur.ptsPP > 0 ? ' + ' + pts(cur.ptsPP * T) : '') : 'Nothing priced yet') + '</span>' +
      (!cur.complete && hasAny ? '<span class="calc-partial">Partial: some parts are not researched yet.</span>' : '') + '</div>';

    /* controls */
    let ctl = '';
    if (fly) {
      const oOpts = plan.flights.outbound.length
        ? plan.flights.outbound.map((f) => '<option value="' + esc(f.id) + '"' + (sel.out === f.id ? ' selected' : '') + (f.price == null ? ' disabled' : '') + '>' + esc(flightOptionText(f, sel)) + '</option>').join('')
        : '<option value="">No flights logged yet</option>';
      const rOpts = plan.flights.return.length
        ? plan.flights.return.map((f) => '<option value="' + esc(f.id) + '"' + (sel.ret === f.id ? ' selected' : '') + (f.price == null ? ' disabled' : '') + '>' + esc(flightOptionText(f, sel)) + '</option>').join('')
        : '<option value="">No flights logged yet</option>';
      ctl += selectHTML('out', 'Outbound flight', oOpts, !plan.flights.outbound.length);
      ctl += selectHTML('ret', 'Return flight', rOpts, !plan.flights.return.length);
    }
    const lOpts = hasLodging
      ? plan.lodging.map((l) => {
        const ok = lodgingAllowed(l, sel.rooms);
        const price = l.totalPerRoom != null ? money((l.totalPerRoom * sel.rooms) / T) + ' pp' : l.points ? ptsShort((l.points.total * sel.rooms) / T) + ' pp' : 'price n/a';
        return '<option value="' + esc(l.id) + '"' + (sel.lodging === l.id ? ' selected' : '') + (ok ? '' : ' disabled') + '>' + esc(l.name + ' · ' + price + (ok ? '' : ' · needs 2 rooms')) + '</option>';
      }).join('')
      : '<option value="">No hotels logged yet</option>';
    ctl += selectHTML('lodging', 'Lodging', lOpts, !hasLodging);

    if (hasLodging) {
      const canOne = plan.lodging.some((l) => lodgingAllowed(l, 1));
      const canPts = !!(lod && lod.points), canCash = !!(lod && lod.totalPerRoom != null);
      ctl += '<div class="fld" role="group" aria-labelledby="fld-rooms"><span class="fld-l" id="fld-rooms">Rooms</span><div class="seg">' +
        '<button type="button" data-action="rooms" data-value="1" data-fid="rooms:1" aria-pressed="' + (sel.rooms === 1) + '"' + (canOne ? '' : ' disabled') + '>1 room</button>' +
        '<button type="button" data-action="rooms" data-value="2" data-fid="rooms:2" aria-pressed="' + (sel.rooms === 2) + '">2 rooms</button></div>' +
        '<small class="hint">' + Math.ceil(T / sel.rooms) + ' per room' + (canOne ? '' : ' · no option sleeps ' + T + ' yet') + '</small></div>';
      ctl += '<div class="fld" role="group" aria-labelledby="fld-pay"><span class="fld-l" id="fld-pay">Pay lodging with</span><div class="seg">' +
        '<button type="button" data-action="pay" data-value="cash" data-fid="pay:cash" aria-pressed="' + (sel.pay === 'cash') + '"' + (canCash ? '' : ' disabled') + '>Cash</button>' +
        '<button type="button" data-action="pay" data-value="points" data-fid="pay:points" aria-pressed="' + (sel.pay === 'points') + '"' + (canPts ? '' : ' disabled') + '>Points</button></div>' +
        '<small class="hint">' + (canPts ? esc(lod.points.program || 'Points') + ' · ' + (lod.cpp != null ? NF1.format(lod.cpp) + '¢ per point' : 'points available') + (lod.award && lod.award.status !== 'open' ? ' · award room not confirmed' : '') : 'This option has no points price') + '</small></div>';
    }
    if (fly && (plan.flights.outbound.length || plan.flights.return.length)) {
      ctl += '<label class="switch"><input type="checkbox" data-field="carryOn" data-fid="carryOn"' + (sel.carryOn ? ' checked' : '') + '><span class="track" aria-hidden="true"></span>' +
        '<span class="switch-l">Include carry-on fees<small>Adds the bag fee on fares that exclude a carry-on</small></span></label>';
    }
    if (plan.extras.length) {
      ctl += '<fieldset class="fld xs"><legend class="fld-l">Extras</legend>' + plan.extras.map((x) => {
        const on = !x.optional || !!sel.extras[x.id];
        const unit = extraPrice(x, lod);
        const cost = unit == null ? 'price TBD' : money(unit * x.qty) + ' pp' + (x.qty !== 1 ? ' (' + money(unit) + ' × ' + NF1.format(x.qty) + ')' : '') + (unit !== x.perPerson ? ' package price' : '');
        return '<label class="chk"><input type="checkbox" data-field="extra" data-id="' + esc(x.id) + '" data-fid="extra:' + esc(x.id) + '"' + (on ? ' checked' : '') + (x.optional ? '' : ' disabled') + '>' +
          '<span class="chk-box" aria-hidden="true"></span><span class="chk-l">' + esc(x.label) + (x.optional ? '' : ' <em>included</em>') + '<small>' + esc(cost) + '</small></span></label>';
      }).join('') + '</fieldset>';
    }
    const notice = sel.notice ? '<p class="calc-notice" role="status">' + esc(sel.notice) + '</p>' : '';
    const foot = '<footer class="calc-foot"><p class="fine">' + (plan.checked ? 'Prices checked ' + esc(longDate(plan.checked)) : 'Not checked yet') + '; fares and rates change, verify before booking.</p></footer>';
    return head + totalBlock + '<ul class="lines">' + linesHtml + '</ul><div class="calc-ctl">' + ctl + notice + '</div>' + foot + '</div>';
  }

  function htmlBar(plan, sel, ctx) {
    const cur = ctx.cur;
    if (!hasAnyPart(cur)) return '';
    return '<div class="mbar-in"><div class="mbar-t"><span class="mbar-l">Per person</span><b class="num">' + money(cur.cashPP) + '</b>' +
      (cur.ptsPP > 0 ? '<span class="mbar-pts num">+ ' + ptsShort(cur.ptsPP) + '</span>' : '') + '<small>Group ' + money(cur.cashPP * travelers()) + '</small></div>' +
      '<button type="button" class="btn" data-action="goto-calc">Adjust</button></div>';
  }

  /* ---- flights -------------------------------------------------------- */
  function flightKey(f, key, carryOn) {
    switch (key) {
      case 'depart': return f.dep;
      case 'duration': return f.dur;
      case 'arrive': return f.arr == null ? null : f.arr + (f.nextDay ? 1440 : 0);
      default: return effFare(f, carryOn);
    }
  }
  function sortFlights(list, s, carryOn) {
    return list.map((f, i) => ({ f: f, i: i })).sort((a, b) => {
      const x = flightKey(a.f, s.key, carryOn), y = flightKey(b.f, s.key, carryOn);
      if (x == null && y == null) return a.i - b.i;
      if (x == null) return 1;
      if (y == null) return -1;
      return (x - y) * s.dir || a.i - b.i;
    }).map((o) => o.f);
  }

  function flightRow(plan, sel, ctx, leg, f) {
    const checked = sel[leg] === f.id;
    const eff = effFare(f, sel.carryOn);
    const tr = ctx.flightTrip[leg][f.id];
    const tags = f.tags.filter((t) => !/^cheapest$/i.test(t));
    if (f.id === ctx.cheapest[leg] && eff != null) tags.unshift('Cheapest');
    const tagHtml = tags.map((t) => chip(esc(t), /^cheapest$/i.test(t) ? 'chip-good' : '')).join('') + pickBadges(plan, leg, f.id);
    const fareBits = [];
    if (f.fare) fareBits.push(esc(f.fare));
    if (f.carryOnFee > 0) fareBits.push('<span class="warn-t">carry-on +' + money(f.carryOnFee) + '</span>');
    else if (f.bagNote) fareBits.push(esc(f.bagNote));
    const aria = flightName(f) + ', departs ' + fmtTime(f.dep) + ' from ' + (f.from || 'origin') + ', arrives ' + fmtTime(f.arr) + (f.nextDay ? ' next day' : '') + ' at ' + (f.to || 'destination') + ', ' + (eff == null ? 'price not available' : money(eff));
    return '<label class="opt flight"><input class="opt-input" type="radio" name="' + leg + '-' + esc(plan.id) + '" value="' + esc(f.id) + '" data-field="' + leg + '" data-fid="' + leg + ':' + esc(f.id) + '"' +
      (checked ? ' checked' : '') + (f.price == null ? ' disabled' : '') + ' aria-label="' + esc(aria) + '">' +
      '<span class="opt-body">' +
      '<span class="fl-times"><span class="fl-end"><b class="num">' + esc(fmtTime(f.dep)) + '</b><i>' + esc(f.from || '—') + '</i></span>' +
      '<span class="fl-mid" aria-hidden="true"><span class="fl-dur">' + esc(f.durText || '') + '</span><span class="fl-rail"><span class="fl-plane">✈</span></span><span class="fl-stop">Nonstop</span></span>' +
      '<span class="fl-end"><b class="num">' + esc(fmtTime(f.arr)) + (f.nextDay ? '<sup>+1</sup>' : '') + '</b><i>' + esc(f.to || '—') + '</i></span></span>' +
      '<span class="fl-info"><span class="fl-airline">' + esc(f.airline || 'Airline TBD') + (f.flightNo ? ' <span class="mono">' + esc(f.flightNo) + '</span>' : '') + '</span>' +
      (fareBits.length ? '<span class="fl-fare">' + fareBits.join(' · ') + '</span>' : '') +
      (tagHtml ? '<span class="fl-tags">' + tagHtml + '</span>' : '') +
      (f.note ? '<span class="fl-note">' + esc(f.note) + '</span>' : '') +
      (f.source || f.url ? '<span class="fl-src">' + (f.source ? esc(f.source) : '') + (f.url ? ' ' + extLink(f.url, 'View') : '') + '</span>' : '') + '</span>' +
      '<span class="fl-price"><b class="num">' + (eff == null ? 'n/a' : money(eff)) + '</b>' +
      '<small>' + (f.carryOnFee > 0 && sel.carryOn && f.price != null ? 'one-way · ' + money(f.price) + ' + ' + money(f.carryOnFee) + ' bag' : 'one-way') + (f.chasePoints != null ? ' · ' + NF0.format(f.chasePoints) + ' Chase pts' : '') + '</small>' +
      tripHTML(tr, ctx.cur, checked) + '<span class="sel-mark">✓ Selected</span></span>' +
      '</span></label>';
  }

  function htmlFlights(plan, sel, ctx, leg) {
    if (plan.mode !== 'fly') return '';
    const list = leg === 'out' ? plan.flights.outbound : plan.flights['return'];
    const title = leg === 'out' ? 'Outbound' : 'Return';
    const date = leg === 'out' ? plan.dates.start : plan.dates.end;
    const o = plan.airports.origin.join('/'), d = plan.airports.dest.join('/');
    const route = o && d ? (leg === 'out' ? o + ' → ' + d : d + ' → ' + o) : '';
    const sub = [date ? dayLabel(date) : 'Date TBD', route, 'nonstop'].filter(Boolean).join(' · ');
    if (!list.length) return panelHTML('fl-' + leg, esc(title) + ' flights', esc(sub), '', emptyHTML('No ' + title.toLowerCase() + ' flights logged yet', 'Nonstop options from Google Flights will show up here.'));
    const s = sel.sort[leg];
    const sortBtn = (key, label) => {
      const on = s.key === key;
      return '<button type="button" class="sortbtn" data-action="sort-flights" data-leg="' + leg + '" data-key="' + key + '" data-fid="sort:' + leg + ':' + key + '" aria-pressed="' + on + '">' + label +
        (on ? '<span aria-hidden="true">' + (s.dir > 0 ? ' ▲' : ' ▼') + '</span><span class="sr-only">, ' + (s.dir > 0 ? 'ascending' : 'descending') + '</span>' : '') + '</button>';
    };
    const tools = list.length > 1 ? '<div class="sortbar" role="group" aria-label="Sort ' + esc(title.toLowerCase()) + ' flights"><span class="sortbar-l">Sort</span>' +
      sortBtn('price', 'Price') + sortBtn('depart', 'Depart') + sortBtn('duration', 'Duration') + '</div>' : '';
    const rows = sortFlights(list, s, sel.carryOn).map((f) => flightRow(plan, sel, ctx, leg, f)).join('');
    return panelHTML('fl-' + leg, esc(title) + ' flights', esc(sub), tools, '<div class="opt-list" role="radiogroup" aria-label="' + esc(title) + ' flights">' + rows + '</div>');
  }

  /* ---- drive card ----------------------------------------------------- */
  function htmlDrive(plan, sel, ctx) {
    if (plan.mode !== 'drive') return '';
    const d = plan.drive;
    if (!d || (d.miles == null && d.oneWayHours == null && d.gasPerCar == null && d.tollsPerCar == null)) {
      return panelHTML('drive', 'The drive', 'Chicago to ' + esc(plan.destination), '', emptyHTML('Drive details not logged yet', 'Distance, gas and tolls will show up here.'));
    }
    const T = travelers();
    const total = ((d.gasPerCar || 0) + (d.tollsPerCar || 0)) * d.cars;
    const stat = (v, l) => '<div class="stat"><b class="num">' + v + '</b><span>' + l + '</span></div>';
    const stats = [];
    if (d.miles != null) stats.push(stat(NF0.format(d.miles) + ' mi', 'each way'));
    if (d.oneWayHours != null) stats.push(stat('~' + NF1.format(d.oneWayHours) + ' h', 'each way'));
    if (d.gasPerCar != null) stats.push(stat(money(d.gasPerCar), 'gas, round trip'));
    if (d.tollsPerCar != null) stats.push(stat(money(d.tollsPerCar), 'tolls, round trip'));
    stats.push(stat(String(d.cars), d.cars === 1 ? 'car' : 'cars'));
    const split = d.gasPerCar != null || d.tollsPerCar != null
      ? '<p class="drive-split">Gas + tolls ' + money(total) + ' for ' + plural(d.cars, 'car') + ' ÷ ' + T + ' travelers = <b class="num">' + money(total / T) + '</b> per person.</p>'
      : '<p class="drive-split muted">Gas and tolls not estimated yet.</p>';
    return panelHTML('drive', '🚗 The drive', 'Chicago to ' + esc(plan.destination) + ' · no flights', '',
      '<div class="drive"><div class="stats">' + stats.join('') + '</div>' + split + (d.note ? '<p class="drive-note">' + esc(d.note) + '</p>' : '') + '</div>');
  }

  /* ---- extras --------------------------------------------------------- */
  function htmlExtras(plan, sel) {
    if (!plan.extras.length) return '';
    const lod = findById(plan.lodging, sel.lodging);
    const cards = plan.extras.map((x) => {
      const on = !x.optional || !!sel.extras[x.id];
      const unit = extraPrice(x, lod);
      const cost = unit == null ? 'Price TBD' : money(unit * x.qty) + ' pp';
      const detail = [unit != null && x.qty !== 1 ? money(unit) + ' × ' + NF1.format(x.qty) : '',
        unit !== x.perPerson && x.perPerson != null ? 'package price with ' + lod.name + ', ' + money(x.perPerson * x.qty) + ' on its own' : ''].filter(Boolean).join(' · ');
      return '<label class="opt xtra' + (x.optional ? '' : ' is-fixed') + '"><input class="opt-input" type="checkbox" data-field="extra" data-id="' + esc(x.id) + '" data-fid="extra-s:' + esc(x.id) + '"' + (on ? ' checked' : '') + (x.optional ? '' : ' disabled') + ' aria-label="' + esc(x.label + ', ' + cost) + '">' +
        '<span class="opt-body"><span class="xt-top"><span class="xt-name">' + esc(x.label) + '</span><span class="xt-cost num">' + esc(cost) + '</span></span>' +
        (detail ? '<span class="xt-detail">' + esc(detail) + '</span>' : '') + (x.note ? '<span class="xt-note">' + esc(x.note) + '</span>' : '') +
        '<span class="xt-state">' + (x.optional ? '' : 'Included · ') + '<span class="on-t">✓ In your total</span><span class="off-t">Not counted</span></span></span></label>';
    }).join('');
    return panelHTML('extras', 'Add-ons', 'Lift tickets, rentals and other per-person costs. Toggle to see your total change.', '', '<div class="xtra-grid">' + cards + '</div>');
  }

  /* ---- lodging -------------------------------------------------------- */
  const cmpNum = (a, b) => (a === b ? 0 : a < b ? -1 : 1);
  function visibleLodging(plan, sel) {
    const list = plan.lodging.filter((l) => sel.lodgingSource === 'all' || l.source === sel.lodgingSource);
    const rank = (l) => (lodgingAllowed(l, sel.rooms) ? 0 : 1);
    return list.map((l, i) => ({ l: l, i: i })).sort((a, b) => {
      if (rank(a.l) !== rank(b.l)) return rank(a.l) - rank(b.l);
      let c = 0;
      if (sel.lodgingSort === 'rating') c = cmpNum(b.l.rating == null ? -1 : b.l.rating, a.l.rating == null ? -1 : a.l.rating);
      else if (sel.lodgingSort === 'points') c = cmpNum(a.l.points ? a.l.points.total : Infinity, b.l.points ? b.l.points.total : Infinity);
      else c = cmpNum(a.l.totalPerRoom == null ? Infinity : a.l.totalPerRoom, b.l.totalPerRoom == null ? Infinity : b.l.totalPerRoom);
      return c || a.i - b.i;
    }).map((o) => o.l);
  }

  function lodgingCard(plan, sel, ctx, l) {
    const T = travelers();
    const allowed = lodgingAllowed(l, sel.rooms);
    const checked = sel.lodging === l.id;
    const nights = plan.dates.nights;
    // A room that cannot fit everyone is priced for the number of rooms it would need, not the current setting.
    const rms = allowed ? sel.rooms : Math.max(sel.rooms, Math.ceil(T / l.sleeps));
    const cashPP = l.totalPerRoom != null ? (l.totalPerRoom * rms) / T : null;
    const ptsPP = l.points ? (l.points.total * rms) / T : null;
    const aria = l.name + ', ' + (l.source || 'lodging') + ', ' + (cashPP != null ? money(cashPP) + ' per person' : ptsPP != null ? pts(ptsPP) + ' per person' : 'price not available');
    const rating = l.rating != null
      ? '<span class="rate"><b class="num">' + NF1.format(l.rating) + '</b>/' + (l.rating > 5 ? 10 : 5) + (l.ratingCount != null ? ' <small>(' + NF0.format(l.ratingCount) + ')</small>' : '') + '</span>' : '';
    const sub = [l.brand, l.area].filter(Boolean).map(esc).join(' · ');
    const room = [l.roomType, l.sleeps != null ? 'sleeps ' + NF0.format(l.sleeps) : ''].filter(Boolean).map(esc).join(' · ');
    const cash = l.totalPerRoom != null
      ? '<span class="lg-cash"><span class="lg-big num">' + money(l.perNight != null ? l.perNight : l.totalPerRoom) + '</span><span class="lg-per">' + (l.perNight != null ? '/night' : ' stay') + '</span></span>' +
        '<span class="lg-stay">' + money(l.totalPerRoom) + ' per room' + (nights ? ' for ' + plural(nights, 'night') : '') + (l.totalIsEstimate ? ' (est., before tax)' : '') + '</span>'
      : '<span class="lg-cash muted">Cash price not available</span>';
    const points = l.points
      ? '<span class="lg-points"><span class="lg-pts">' + (l.points.perNight != null ? '<b class="num">' + NF0.format(Math.round(l.points.perNight)) + '</b> pts/night · ' : '') + '<b class="num">' + NF0.format(l.points.total) + '</b> pts per room</span>' +
        (l.cpp != null ? '<span class="cpp" title="Cash price divided by points">' + NF1.format(l.cpp) + '¢ per point</span>' : '') +
        (l.points.cashCopay ? '<span class="lg-copay">+ ' + money(l.points.cashCopay) + ' cash</span>' : '') +
        (l.points.program ? '<span class="lg-prog">' + esc(l.points.program) + '</span>' : '') + (l.points.note ? '<span class="lg-prog">' + esc(l.points.note) + '</span>' : '') + '</span>'
      : '';
    const pp = (cashPP != null || ptsPP != null)
      ? '<span class="lg-pp">≈ ' + (cashPP != null ? '<b class="num">' + money(cashPP) + '</b>' : '') + (cashPP != null && ptsPP != null ? ' or ' : '') + (ptsPP != null ? '<b class="num">' + pts(ptsPP) + '</b>' : '') +
        ' per person <small>' + plural(rms, 'room') + ' ÷ ' + T + '</small></span>' : '';
    const cancel = l.refundable === true ? '<span class="pill ok">✓ ' + esc(l.cancellation || 'Free cancellation') + '</span>'
      : l.refundable === false ? '<span class="pill no">' + esc(l.cancellation || 'Non-refundable') + '</span>'
        : l.cancellation ? '<span class="pill">' + esc(l.cancellation) + '</span>' : '';
    const list = (items, cls) => items.length ? '<span class="' + cls + '" role="list">' + items.map((t) => '<span role="listitem">' + esc(t) + '</span>').join('') + '</span>' : '';
    const tags = l.tags.map((t) => chip(esc(t))).join('') + pickBadges(plan, 'lodging', l.id);
    return '<label class="opt lodge' + (allowed ? '' : ' is-off') + '"><input class="opt-input" type="radio" name="lodging-' + esc(plan.id) + '" value="' + esc(l.id) + '" data-field="lodging" data-fid="lodging:' + esc(l.id) + '"' +
      (checked ? ' checked' : '') + (allowed ? '' : ' disabled') + ' aria-label="' + esc(aria) + '">' +
      '<span class="opt-body"><span class="lg-head"><span class="lg-name">' + esc(l.name) + '</span><span class="badge" data-src="' + esc(slug(l.source)) + '">' + esc(l.source || 'Other') + '</span></span>' +
      (sub ? '<span class="lg-sub">' + sub + '</span>' : '') +
      '<span class="lg-meta">' + stars(l.stars) + rating + (room ? '<span class="lg-room">' + room + '</span>' : '') + '</span>' +
      (allowed ? '' : '<span class="lg-off">Sleeps ' + NF0.format(l.sleeps) + ': needs 2 rooms</span>') +
      '<span class="lg-prices">' + cash + pp + '</span>' + points + (l.award ? '<span class="lg-cancel">' + awardPill(l.award) + '</span>' : '') + (cancel ? '<span class="lg-cancel">' + cancel + '</span>' : '') +
      (tags ? '<span class="lg-tags">' + tags + '</span>' : '') +
      list(l.pros, 'pros') + list(l.cons, 'cons') + (l.note ? '<span class="lg-note">' + esc(l.note) + '</span>' : '') +
      '<span class="lg-foot">' + tripHTML(ctx.lodgeTrip[l.id], ctx.cur, checked) + priceLinksHTML(plan, l) + '<span class="sel-mark">✓ Selected</span></span>' +
      '</span></label>';
  }

  function htmlLodging(plan, sel, ctx) {
    const nights = plan.dates.nights;
    const sub = 'Prices per room' + (nights ? ' for ' + plural(nights, 'night') : '') + ' · ' + plural(sel.rooms, 'room') + ' ÷ ' + travelers() + ' travelers' +
      ' · The first link on each hotel is where its price came from. Google Hotels links open without your dates, so set them there.';
    if (!plan.lodging.length) {
      return panelHTML('lodging', 'Lodging', esc(sub), '', emptyHTML('No hotels logged yet', 'Chase Travel and Hyatt options will show up here.'));
    }
    const sources = [];
    plan.lodging.forEach((l) => { const s = l.source || 'Other'; if (sources.indexOf(s) < 0) sources.push(s); });
    let tools = '';
    if (sources.length > 1) {
      tools += '<div class="filters sm" role="group" aria-label="Filter lodging by source">' + ['all'].concat(sources).map((s) =>
        '<button type="button" class="fchip" data-action="lodging-source" data-value="' + esc(s) + '" data-fid="lsrc:' + esc(s) + '" aria-pressed="' + (sel.lodgingSource === s) + '">' + (s === 'all' ? 'All' : esc(s)) + '</button>').join('') + '</div>';
    }
    tools += '<label class="inline-sel"><span class="sr-only">Sort lodging</span><span class="select sm"><select data-field="lodgingSort" data-fid="lodgingSort">' +
      [['price', 'Lowest cost'], ['rating', 'Best rating'], ['points', 'Fewest points']].map((o) => '<option value="' + o[0] + '"' + (sel.lodgingSort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></span></label>';
    const list = visibleLodging(plan, sel);
    const body = list.length
      ? '<div class="lodge-grid" role="radiogroup" aria-label="Lodging options">' + list.map((l) => lodgingCard(plan, sel, ctx, l)).join('') + '</div>'
      : emptyHTML('No lodging from that source', 'Choose another source above.');
    return panelHTML('lodging', 'Lodging', esc(sub), tools, body);
  }

  /* ---- ranked combos -------------------------------------------------- */
  function comboFlightCell(f, sel) {
    if (!f) return '<span class="muted">—</span>';
    return '<span class="cc-main">' + esc(f.airline || 'Flight') + (f.flightNo ? ' <span class="nw">' + esc(f.flightNo) + '</span>' : '') + '</span>' +
      '<small><span class="nw">' + esc(fmtTime(f.dep)) + '</span> → <span class="nw">' + esc(fmtTime(f.arr)) + (f.nextDay ? ' +1' : '') + '</span> · <span class="nw">' + money(effFare(f, sel.carryOn)) + '</span></small>';
  }
  function htmlCombos(plan, sel, ctx) {
    const combos = ctx.combos;
    const showFlights = plan.mode === 'fly' && (plan.flights.outbound.length || plan.flights['return'].length);
    const showLodging = plan.lodging.length > 0;
    const sub = 'Cash prices per person · ' + plural(sel.rooms, 'room') + (sel.carryOn ? ' · carry-on fees included' : '') + ' · points deals are in the lodging cards';
    if (!combos.length) return panelHTML('combos', 'Top combos ranked by cost', esc(sub), '', emptyHTML('Nothing to rank yet', 'Combos appear once flights or lodging are logged.'));
    const tools = showLodging && showFlights && plan.lodging.length > 1
      ? '<label class="switch sm"><input type="checkbox" data-field="comboMode" data-fid="comboMode"' + (sel.comboMode === 'hotel' ? ' checked' : '') + '><span class="track" aria-hidden="true"></span><span class="switch-l">Best per hotel</span></label>' : '';
    const T = travelers();
    const rows = combos.map((c, i) => {
      const cur = (!showFlights || ((c.out ? c.out.id : null) === sel.out && (c.ret ? c.ret.id : null) === sel.ret)) && (!showLodging || (c.lod ? c.lod.id : null) === sel.lodging) && sel.pay === 'cash';
      return '<tr' + (cur ? ' class="is-current"' : '') + '><td data-label="Rank" class="rk"><span>' + (i + 1) + '</span></td>' +
        (showFlights ? '<td data-label="Outbound">' + comboFlightCell(c.out, sel) + '</td><td data-label="Return">' + comboFlightCell(c.ret, sel) + '</td>' : '') +
        (showLodging ? '<td data-label="Lodging">' + (c.lod ? '<span class="cc-main">' + esc(c.lod.name) + '</span><small>' + esc(c.lod.source || 'Lodging') + ' · ' + money(c.lod.totalPerRoom * sel.rooms) + ' for ' + plural(sel.rooms, 'room') + '</small>' + priceLinksHTML(plan, c.lod) : '<span class="muted">—</span>') + '</td>' : '') +
        '<td data-label="Per person" class="num pp"><b>' + money(c.cashPP) + '</b><small>' + money(c.cashPP * T) + ' for ' + T + '</small></td>' +
        '<td class="act"><button type="button" class="btn btn-sm" data-action="apply-combo" data-i="' + i + '" data-fid="combo:' + i + '"' + (cur ? ' disabled' : '') + ' aria-label="Use combo ' + (i + 1) + '">' + (cur ? 'Selected' : 'Use') + '</button></td></tr>';
    }).join('');
    const head = '<thead><tr><th scope="col">#</th>' + (showFlights ? '<th scope="col">Outbound</th><th scope="col">Return</th>' : '') + (showLodging ? '<th scope="col">Lodging</th>' : '') +
      '<th scope="col" class="num">Per person</th><th scope="col"><span class="sr-only">Use this combo</span></th></tr></thead>';
    return panelHTML('combos', 'Top combos ranked by cost', esc(sub), tools, '<div class="tbl-wrap"><table class="tbl combos">' + head + '<tbody>' + rows + '</tbody></table></div>');
  }

  /* ---- weekend scan, notes -------------------------------------------- */
  function htmlScan(plan) {
    if (!plan.weekendScan.length) return '';
    const prices = plan.weekendScan.map((s) => s.best).filter((n) => n != null);
    const low = prices.length ? Math.min.apply(null, prices) : null;
    const rows = plan.weekendScan.map((s) => {
      const cur = s.chosen ? ' is-current' : '';
      const flags = (s.chosen ? chip('✓ Priced below', 'chip-accent') : '') + (low != null && s.best === low ? chip('Lowest fare', 'chip-good') : '');
      return '<tr class="scan-main' + (s.note ? ' has-note' : '') + cur + '"><th scope="row"><span class="sc-label">' + esc(s.label || rangeLabel(s.start, s.end) || 'Weekend') + '</span>' + (flags ? '<span class="flags">' + flags + '</span>' : '') + '</th>' +
        '<td class="num">' + (s.best != null ? '<b>' + money(s.best) + '</b>' : '<span class="muted">—</span>') + (s.airline ? '<small>' + esc(s.airline) + '</small>' : '') + '</td></tr>' +
        (s.note ? '<tr class="scan-note' + cur + '"><td colspan="2">' + esc(s.note) + '</td></tr>' : '');
    }).join('');
    return panelHTML('scan', 'Weekend scan', 'Cheapest nonstop round trip per person for each Fri–Sun weekend, from Google Flights',
      '', '<div class="tbl-wrap"><table class="tbl scan"><thead><tr><th scope="col">Weekend</th><th scope="col" class="num">Best round trip</th></tr></thead><tbody>' + rows + '</tbody></table></div>');
  }

  function htmlNotes(plan) {
    const notes = plan.notes.length ? '<ul class="notes">' + plan.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul>' : '';
    const srcs = plan.sources.length
      ? '<h3 class="mini">Sources</h3><ul class="sources">' + plan.sources.map((s) => '<li>' + (s.url ? extLink(s.url, esc(s.label)) : esc(s.label)) + '</li>').join('') + '</ul>' : '';
    const fine = '<p class="fine">' + (plan.checked ? 'Prices checked ' + esc(longDate(plan.checked)) : 'Prices not checked yet') + '; fares and rates change, verify before booking.</p>';
    return panelHTML('notes', 'Notes &amp; sources', '', '', (notes || srcs ? notes + srcs : '<p class="muted">No notes yet.</p>') + fine);
  }

  /* ---- tier list ------------------------------------------------------ */
  const reviewsText = (n) => (n >= 1000 ? NF1.format(n / 1000) + 'K' : NF0.format(n)) + ' reviews';

  function tierItem(plan, sel, t) {
    const r = tierTrip(plan, sel, t);
    const rating = t.rating != null ? NF1.format(t.rating) + '★' + (t.reviews != null ? ' (' + reviewsText(t.reviews) + ')' : '') : '';
    const meta = [t.area, rating, t.beds, t.breakfast ? 'free breakfast' : '', t.package ? 'Granite Peak package' : ''].filter(Boolean).map(esc).join(' · ');
    const sub = 'Hotel ' + money(t.totalStay / travelers()) + ' pp' + (t.nightly != null ? ' · ' + money(t.nightly) + '/night per room' : '');
    return '<li class="ti"><div class="ti-main"><span class="ti-name">' + nameLink(plan, tierRef(t), t.hotel) + '</span>' +
      (meta ? '<span class="ti-meta">' + meta + '</span>' : '') + (t.why ? '<span class="ti-why">' + esc(t.why) + '</span>' : '') + '</div>' +
      '<div class="ti-price"><span class="ti-pp"><b class="num">' + money(r.cashPP) + '</b> <small>pp ' + (r.complete ? 'whole trip' : 'so far') + '</small></span>' +
      '<small class="num">' + forAll(r) + '</small><small>' + sub + '</small>' + priceLinksHTML(plan, tierRef(t)) + '</div></li>';
  }

  function htmlTiers(plan, sel) {
    if (!plan.tiers.length) return '';
    const rooms = state.tierRooms[plan.id] || sel.rooms;
    const list = plan.tiers.filter((t) => t.rooms === rooms);
    const more = !!state.tierMore[plan.id];
    const on = plan.tiersChecked || HUB.meta.tiersChecked;
    const checked = on ? ', checked ' + longDate(on) : '';
    const pkg = plan.tiers.some((t) => t.package);
    const sub = 'Real options from Google Hotels' + (pkg ? ' and Granite Peak’s booking page' : '') + checked + '. Each price is per person for the whole trip with the flights and add-ons you have selected. ' +
      (pkg ? 'Google links open a search, so set the dates there. ' : 'Links open a Google search, so set the dates there. ') +
      (plan.mode === 'drive' ? 'Rows marked Granite Peak package are priced from the resort’s booking page, with its package lift price. The others assume lift tickets bought on their own.' : 'Chase Travel and Hyatt rates are in Lodging below and can differ.');
    const tools = '<div class="seg" role="group" aria-label="Rooms shown in the tier list">' + [1, 2].map((n) =>
      '<button type="button" data-action="tier-rooms" data-value="' + n + '" data-fid="tier-rooms:' + n + '" aria-pressed="' + (rooms === n) + '">' + plural(n, 'room') + '</button>').join('') + '</div>';

    const one = topTier(plan, 1, sel), two = topTier(plan, 2, sel);
    let compare = '';
    if (one && two) {
      const a = tierTrip(plan, sel, one).cashPP, b = tierTrip(plan, sel, two).cashPP;
      const d = Math.round(b) - Math.round(a);
      compare = '<p class="tier-compare">Cheapest ' + one.tier + '-tier: <b class="num">' + money(a) + '</b> with 1 room, <b class="num">' + money(b) + '</b> with 2 rooms' +
        (d === 0 ? ' (the same).' : ' (2 rooms is ' + money(Math.abs(d)) + ' ' + (d > 0 ? 'more' : 'less') + ' per person).') + '</p>';
    }

    let hidden = 0;
    const rows = TIER_LETTERS.map((letter) => {
      const items = list.filter((t) => t.tier === letter).sort(byTripPrice(plan, sel));
      if (!items.length) return '';
      if (!more && (letter === 'D' || letter === 'F')) { hidden += items.length; return ''; }
      return '<div class="tier-row" role="group" aria-label="' + letter + ' tier" data-tier="' + letter + '"><div class="tier-letter" aria-hidden="true">' + letter + '</div>' +
        '<ul class="tier-items">' + items.map((t) => tierItem(plan, sel, t)).join('') + '</ul></div>';
    }).join('');
    const low = list.filter((t) => t.tier === 'D' || t.tier === 'F').length;
    const toggle = low ? '<button type="button" class="btn btn-ghost btn-sm" data-action="tier-more" data-fid="tier-more" aria-expanded="' + more + '">' +
      (more ? 'Hide D and F tiers' : 'Show D and F tiers (' + hidden + ')') + '</button>' : '';

    const ski = plan.mode === 'drive';
    const rubric = '<p class="fine">How tiers are scored: price against the other hotels on this list, ' +
      (ski ? 'breakfast reviews (weighted heavily), guest rating, distance to Granite Peak' : 'guest rating weighted by review count, free breakfast') +
      ' and, for 1 room, the bed setup. ' + (ski ? 'S needs breakfast reviews graded 75% or better, and under 60% cannot rank above B. ' : '') +
      'Tiers compare hotels within one trip and one room count; each tier lists the cheapest first. ' +
      'Very low ratings, few reviews, dorms, windowless or sofa-bed rooms and unconfirmed beds cap a hotel’s tier. Totals are estimates (nightly rate × nights plus local tax). ' +
      '2-room prices are two rooms priced for 2 guests, which can mean one bed per room: choose a 2-bed room when booking.</p>';

    const body = list.length ? compare + rows + toggle + rubric : emptyHTML('No options for this room count', 'Switch the room count above.');
    return panelHTML('tiers', 'Hotel tier list: S to F', esc(sub), tools, body);
  }

  /* ---- Hyatt points ---------------------------------------------------- */
  const shortDay = (iso) => dayLabel(iso).replace(/^\S+ /, '');
  const awardText = (a) => AWARD[a.status].text + (a.checked && a.status !== 'unchecked' ? ', ' + esc(shortDay(a.checked)) : '');
  const awardPill = (a) => '<span class="pill' + (AWARD[a.status].cls ? ' ' + AWARD[a.status].cls : '') + '">' + awardText(a) + '</span>';
  const hyattRows = (plan) => plan.lodging.filter((l) => l.award).sort((a, b) =>
    AWARD[a.award.status].order - AWARD[b.award.status].order || cmpNum(b.cpp == null ? -1 : b.cpp, a.cpp == null ? -1 : a.cpp) ||
    cmpNum(a.totalPerRoom == null ? Infinity : a.totalPerRoom, b.totalPerRoom == null ? Infinity : b.totalPerRoom));
  const DASH = '<span class="muted">—</span>';

  function htmlHyatt(plan, sel) {
    const list = hyattRows(plan);
    if (!list.length && !plan.hyattNote) return '';
    const nights = plan.dates.nights;
    const sub = 'World of Hyatt award nights' + (nights ? ' for ' + plural(nights, 'night') : '') + '. Points are for the whole stay; cash is the all-in estimate for one room. Best value per point first.';
    const rows = list.map((l) => {
      const a = l.award, on = sel.lodging === l.id && sel.pay === 'points';
      const meta = [a.category != null ? 'Category ' + a.category : '', a.miles != null ? NF1.format(a.miles) + ' mi from center' : '',
        l.rating != null ? NF1.format(l.rating) + '★' + (l.ratingCount != null ? ' (' + reviewsText(l.ratingCount) + ')' : '') : '', a.breakfast ? 'free breakfast' : ''].filter(Boolean).map(esc).join(' · ');
      return '<tr' + (on ? ' class="is-current"' : '') + '><th scope="row">' + (l.url ? extLink(l.url, esc(l.name)) : esc(l.name)) + '<small>' + meta + '</small></th>' +
        '<td data-label="Award room">' + awardPill(a) + (a.room ? '<small>' + esc(a.room) + '</small>' : '') + '</td>' +
        '<td data-label="1 room" class="num">' + (l.points ? '<b>' + NF0.format(l.points.total) + '</b>' + (l.points.perNight != null ? '<small>' + NF0.format(l.points.perNight) + ' a night</small>' : '') : DASH) + '</td>' +
        '<td data-label="2 rooms" class="num">' + (l.points ? NF0.format(l.points.total * 2) : DASH) + '</td>' +
        '<td data-label="Cash, 1 room" class="num">' + (l.totalPerRoom != null ? money(l.totalPerRoom) : DASH) + (l.cpp != null ? '<small>' + NF1.format(l.cpp) + '¢ a point</small>' : '') + '</td>' +
        '<td class="act">' + (l.points ? '<button type="button" class="btn btn-sm" data-action="use-hyatt" data-id="' + esc(l.id) + '" data-fid="hyatt:' + esc(l.id) + '"' + (on ? ' disabled' : '') +
          ' aria-label="Price the trip with ' + esc(l.name) + ' on points">' + (on ? 'Selected' : 'Use points') + '</button>' : '') + '</td></tr>';
    }).join('');
    const table = list.length ? '<div class="tbl-wrap hy-wrap"><table class="tbl hy-tbl"><thead><tr><th scope="col">Hotel</th><th scope="col">Award room</th><th scope="col" class="num">1 room</th>' +
      '<th scope="col" class="num">2 rooms</th><th scope="col" class="num">Cash, 1 room</th><th scope="col"><span class="sr-only">Use</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>' : '';
    const fine = (plan.hyattNote ? '<p class="fine">' + esc(plan.hyattNote) + '</p>' : '') + (list.length && HUB.meta.hyattNote ? '<p class="fine">' + esc(HUB.meta.hyattNote) + '</p>' : '');
    return panelHTML('hyatt', 'Hyatt points options', esc(sub), '', table + fine);
  }

  /* ---- guest reviews on a plan page ------------------------------------ */
  function htmlReviews(plan, sel) {
    const city = cityFor(plan);
    if (!city) return '';
    const checked = reviewsChecked() ? ', checked ' + reviewsChecked() : '';
    if (hasBreakfastRank(city)) {
      const sub = 'Graded from the newest guest reviews that mention breakfast (up to 10 per hotel)' + checked + '. S is 90% or better, A 75%, B 60%, C 45%. With about 10 reviews each, a gap of one or two is a tie. Ages are counted from the check date.';
      const all = '<h3 class="mini">Best reviewed overall</h3>' + topList(city, 8) + '<p class="fine">' + SCORE_NOTE + '</p>';
      return panelHTML('reviews', 'Breakfast, ranked', esc(sub + ' ' + tripIncludes(plan, sel)), '', breakfastTable(plan, sel, city, true) + all);
    }
    const list = city.hotels.filter((h) => reviewPrice(plan, h)).sort(byReview);
    if (!list.length) return '';
    const open = !!state.reviewsMore[plan.id];
    const nights = plan.dates.nights;
    const room = 'Room' + (nights ? ', ' + plural(nights, 'night') : '');
    const rows = (open ? list : list.slice(0, 10)).map((h, i) => {
      const quick = h.quick ? '<small><span class="pill' + (QUICK[h.quick] ? ' ' + QUICK[h.quick] : '') + '">Breakfast: ' + h.quick + '</span>' + (h.quickNote ? ' ' + esc(h.quickNote) : '') + '</small>' : '';
      return '<tr' + (isCurrent(plan, sel, h) ? ' class="is-current"' : '') + '><th scope="row">' + (i + 1) + '. ' + esc(h.name) + quick + '<small class="rv-sites">' + esc(siteList(h)) + '</small></th>' +
        '<td data-label="All reviews" class="num">' + reviewScore(h) + '</td>' +
        priceCells(plan, sel, h, room, true) + '</tr>';
    }).join('');
    const table = '<div class="tbl-wrap rv-wrap"><table class="tbl rv-tbl">' + reviewHead(['Hotel', 'All reviews', room, 'Trip, per person']) + '<tbody>' + rows + '</tbody></table></div>';
    const toggle = list.length > 10 ? '<button type="button" class="btn btn-ghost btn-sm" data-action="reviews-more" data-fid="reviews-more" aria-expanded="' + open + '">' + (open ? 'Show the top 10 only' : 'Show all ' + list.length) + '</button>' : '';
    const sub = 'Hotels on this trip’s lists, best reviewed first' + checked + '. ' + SCORE_NOTE + ' ' + tripIncludes(plan, sel);
    const fine = '<p class="fine">Breakfast marks are a lighter check than the ski ranking: they come from Google’s breakfast filter, which mostly shows older reviews. A hotel with no mark was not checked.</p>';
    return panelHTML('reviews', 'Best reviewed hotels', esc(sub), '', table + toggle + fine);
  }

  /* ---- booking-site rates on a plan page ------------------------------- */
  const cents = (n) => '$' + n.toFixed(2);
  const RATE_KINDS = [['nr', 'Non-refundable'], ['flex', 'Free cancellation']];

  function htmlQuotes(plan, sel) {
    const q = HUB.quotes[plan.id];
    if (!q) return '';
    const T = travelers();
    // Whole trip per person with this room price; 2-guest rates are booked twice.
    const trip = (total, guests, pkg) => {
      const rooms = Math.max(1, Math.ceil(T / guests));
      return tierTrip(plan, sel, { rooms: rooms, totalStay: total * rooms, package: !!pkg }).cashPP;
    };
    const packageRow = (r) => (r.guests >= T ? plan.lodging.filter((l) => l.id === r.lodging && l.package && l.totalPerRoom != null)[0] || null : null);
    const full = q.rows.filter((r) => r.guests >= T), split = q.rows.filter((r) => r.guests < T);

    const cell = (r, s, low) => {
      const x = r.rates[s.id];
      const open = '<td data-label="' + esc(s.label) + '">';
      if (!x) return open + '<span class="muted">Not listed</span></td>';
      const lines = RATE_KINDS.map((k) => {
        const total = x[k[0]];
        if (total == null) return '';
        const top = !x.unsure && low[k[0]] != null && total - low[k[0]] < 1;
        return '<span class="q-rate' + (top ? ' q-best' : '') + '"><small>' + k[1] + (k[0] === 'flex' && x.until ? ' to ' + esc(x.until) : '') + '</small>' +
          '<b class="num">' + cents(total) + '</b><small>' + money(trip(total, r.guests)) + ' pp trip' + (top ? ' · lowest' : '') + '</small></span>';
      }).join('');
      const member = [x.memberNr != null ? cents(x.memberNr) + ' non-refundable' : '', x.memberFlex != null ? cents(x.memberFlex) + ' free cancellation' : ''].filter(Boolean).join(', ');
      const portal = x.url ? '' : PORTALS[s.label] || '';
      return open + lines + (member ? '<small>Members: ' + member + '</small>' : '') + (x.note ? '<small>' + esc(x.note) + '</small>' : '') +
        '<span class="price-links">' + extLink(x.url || portal, esc(s.label) + (portal ? ' (sign in)' : '')) + '</span></td>';
    };
    const row = (r) => {
      const seen = {}, low = {};
      RATE_KINDS.forEach((k) => {
        seen[k[0]] = q.sites.map((s) => r.rates[s.id]).filter((x) => x && !x.unsure && x[k[0]] != null).map((x) => x[k[0]]);
        low[k[0]] = seen[k[0]].length > 1 ? Math.min.apply(null, seen[k[0]]) : null;
      });
      // A non-refundable price is only worth marking if it beats every free-cancellation one.
      if (low.nr != null && seen.flex.length && low.nr >= Math.min.apply(null, seen.flex)) low.nr = null;
      const p = packageRow(r);
      const pkg = p ? '<small class="q-pkg">Granite Peak package: about ' + money(p.totalPerRoom) + ', ' + money(trip(p.totalPerRoom, r.guests, true)) + ' pp trip</small>' + priceLinksHTML(plan, p) : '';
      return '<tr><th scope="row">' + esc(r.hotel) + (r.note ? '<small>' + esc(r.note) + '</small>' : '') + pkg + '</th>' + q.sites.map((s) => cell(r, s, low)).join('') + '</tr>';
    };

    let best = null;
    full.forEach((r) => q.sites.forEach((s) => {
      const x = r.rates[s.id];
      if (!x || x.unsure) return;
      RATE_KINDS.forEach((k) => { if (x[k[0]] != null && (!best || x[k[0]] < best.total)) best = { row: r, site: s, kind: k[0], total: x[k[0]] }; });
    }));
    let lead = '';
    if (best) {
      const pp = trip(best.total, best.row.guests);
      const cheaper = full.filter(packageRow).map((r) => ({ name: r.hotel, pp: trip(packageRow(r).totalPerRoom, r.guests, true) }))
        .filter((x) => x.pp < pp).sort((a, b) => a.pp - b.pp)[0];
      lead = '<p class="tier-compare">Lowest room rate here: ' + esc(best.row.hotel) + ' on ' + esc(best.site.label) + ', <b class="num">' + cents(best.total) + '</b> ' +
        (best.kind === 'flex' ? 'with free cancellation' : 'non-refundable') + ' (' + money(pp) + ' pp for the trip).' +
        (cheaper ? ' ' + esc(cheaper.name) + ' on Granite Peak’s page still costs less, <b class="num">' + money(cheaper.pp) + '</b> pp, because its package has cheaper lift tickets.' : '') + '</p>';
    }

    const head = '<thead><tr><th scope="col">Hotel</th>' + q.sites.map((s) => '<th scope="col">' + esc(s.label) + '</th>').join('') + '</tr></thead>';
    const body = full.map(row).join('') +
      (split.length ? '<tr class="rv-sub"><th colspan="' + (q.sites.length + 1) + '" scope="colgroup">Two rooms instead: rates for 2 guests, book two</th></tr>' + split.map(row).join('') : '');
    const notes = q.notes.length ? '<ul class="notes">' + q.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul>' : '';
    const sub = 'One room on each site for these dates' + (q.checked ? ', checked ' + longDate(q.checked) : '') + '. “pp trip” is your whole trip per person at that rate. ' + tripIncludes(plan, sel);
    return panelHTML('quotes', 'Booking-site rates', esc(sub), '', lead + '<div class="tbl-wrap rv-wrap"><table class="tbl rv-tbl q-tbl">' + head + '<tbody>' + body + '</tbody></table></div>' + notes);
  }

  /* ====================================================================
   * 6b. Research view (data/research.js)
   * ================================================================== */
  const mapsUrl = (p) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.name + ' ' + p.address);
  const routeUrl = (t, p) => 'https://www.google.com/maps/dir/?api=1&travelmode=driving' + (t.drive.origin ? '&origin=' + encodeURIComponent(t.drive.origin) : '') + '&destination=' + encodeURIComponent(p.name + ' ' + p.address);
  function telLink(p, cls, text) {
    const d = p.phone.replace(/\D/g, '');
    return d.length === 10 ? '<a class="' + cls + '" href="tel:+1' + d + '">' + text + '</a>' : '';
  }
  const tierBadge = (L) => '<span class="tier-badge" data-tier="' + L + '"><span class="sr-only">Tier </span>' + L + '</span>';
  const openPill = (p) => (p.open.label ? '<span class="pill ' + p.open.cls + '">' + esc(p.open.label) + '</span>' : '');

  /* Drive, hours and booking show on each tier card and again in the drive table, so both build them here. Cost is on the cards only. */
  const benchOf = (t) => (t.drive.benchmark && t.drive.benchmark.drive ? t.drive.benchmark : null);
  const rangeText = (d) => (d.lo != null && d.hi != null ? fmtDuration(d.lo) + ' to ' + fmtDuration(d.hi) : '');
  const milesText = (d) => (d.miles != null ? NF0.format(d.miles) + ' miles' : '');
  const hoursHTML = (t, p) => openPill(p) + (p.open.hours ? '<span class="rs-sub"><small>' + esc(p.open.hours) + '</small>' + (t.booked ? '' : '<small>' + (p.open.confirmed ? 'Holiday hours confirmed' : 'Not confirmed for the holiday') + '</small>') + '</span>' : '');
  const hoursLabel = (t) => esc((!t.booked && t.slot) || 'Hours');
  const bookingHTML = (p) => (p.bookUrl ? extLink(p.bookUrl, esc(p.booking)) : esc(p.booking)) + (p.phone ? '<small>' + telLink(p, 'ext', esc(p.phone)) + '</small>' : '');
  function versus(p, base) {
    if (p === base) return 'Benchmark';
    const n = p.drive.min - base.drive.min;
    return n === 0 ? 'Same' : fmtDuration(Math.abs(n)) + (n < 0 ? ' less' : ' more');
  }
  /* Cost of a meal for the whole party: food, plus tax and tip. Rounded to $10, because it is an estimate. */
  function costOf(t, p) {
    if (!t.party || !p.cost) return null;
    const total = Math.round((p.cost.food * (1 + t.party.addOn)) / 10) * 10;
    return { total: total, each: total / t.party.size };
  }
  function costHTML(t, p) {
    const c = costOf(t, p);
    if (!c) return '';
    const k = p.cost;
    return '<b>About ' + money(c.total) + '</b> · ' + money(c.each) + ' each <span class="pill' + (k.from === 'guess' ? ' warn' : '') + '">' + COST_FROM[k.from] + '</span>' +
      '<small>' + (k.how ? esc(k.how) + ' ' : '') + money(k.food) + ' before tax and tip.' + (k.alt ? ' ' + esc(k.alt) : '') +
      (k.url ? ' ' + extLink(k.url, k.from === 'menu' ? 'Menu' : 'Source') : '') + '</small>';
  }
  function driveBasis(t, lead, order) {
    const base = benchOf(t);
    return lead + ' ' + t.drive.origin + order + (t.slot ? ', arriving ' + t.slot : '') + ' (Google Maps estimates).' +
      (base ? ' ' + base.name + ' is the benchmark at ' + fmtDuration(base.drive.min) + (t.drive.maxExtra != null ? ', so the limit is ' + fmtDuration(base.drive.min + t.drive.maxExtra) + '.' : '.') : '');
  }

  function htmlBets(t) {
    if (!t.bets.length) return '';
    return '<section aria-labelledby="h-bets"><header class="group-head"><h2 id="h-bets">Best bets' + (t.slot ? ' for ' + esc(t.slot) : '') + '</h2></header><ul class="bets">' + t.bets.map((b) => {
      const p = b.place;
      const site = /opentable\.com/.test(p.bookUrl) ? 'Book on OpenTable' : 'Book online';
      return '<li class="bet"><p class="bet-l">' + esc(b.label) + '</p><h3>' + esc(p.name) + ' ' + tierBadge(p.tier) + '</h3>' +
        '<p class="bet-where">' + esc(p.town) + (p.drive && p.drive.leave ? ' · leave by ' + esc(p.drive.leave) : '') + (costOf(t, p) ? ' · about ' + money(costOf(t, p).total) + ' for ' + t.party.size : '') + '</p>' +
        '<p class="bet-why">' + esc(b.why) + '</p><p class="bet-act">' +
        (p.bookUrl ? '<a class="btn btn-sm" href="' + esc(p.bookUrl) + '" target="_blank" rel="noopener noreferrer">' + site + '&nbsp;<span aria-hidden="true">↗</span></a>' : '') +
        telLink(p, 'btn btn-sm' + (p.bookUrl ? ' btn-ghost' : ''), 'Call ' + esc(p.phone)) + '</p></li>';
    }).join('') + '</ul></section>';
  }

  /* Two places as mirrored bars. The + and - buttons change the amounts in state.duo, kept apart for each way of ordering. */
  const duoState = (t) => state.duo[t.id] || (state.duo[t.id] = { view: t.duo.views[0].id, qty: {} });
  const duoView = (t) => findById(t.duo.views, duoState(t).view) || t.duo.views[0];
  const duoItems = (t) => duoView(t).groups.reduce((a, g) => a.concat(g.items), []);
  function duoQty(t) {
    const all = duoState(t).qty, id = duoView(t).id;
    return all[id] || (all[id] = duoItems(t).map((i) => i.qty));
  }
  const menuPrice = (n) => (Math.abs(n - Math.round(n)) < 0.005 ? money(n) : cents(n));
  function duoTotals(t) {
    const items = duoItems(t), q = duoQty(t);
    return [0, 1].map((k) => {
      const food = sum(items.map((i, n) => q[n] * i.prices[k]));
      const grill = sum(items.map((i, n) => (i.grill ? q[n] * i.prices[k] : 0)));
      return { grill: grill, shared: food - grill, orders: sum(items.map((i, n) => (i.prices[k] ? q[n] * i.grill : 0))), total: Math.round(food * (1 + t.party.addOn)) };
    });
  }
  function duoSummary(t) {
    const x = duoTotals(t), gap = Math.abs(x[0].total - x[1].total), each = Math.round(gap / t.party.size);
    const orders = plural(x[0].orders, 'grill order') + (x[0].orders === x[1].orders ? ' at each place' : ' at ' + esc(t.duo.names[0]) + ' and ' + x[1].orders + ' at ' + esc(t.duo.names[1]));
    return orders + ' for ' + t.party.size + ' people. ' + (!gap ? 'Both cost the same.' :
      esc(t.duo.names[x[0].total < x[1].total ? 0 : 1]) + ' is ' + money(gap) + ' less, ' + (each ? 'about ' + money(each) : 'under $1') + ' each.');
  }
  function htmlDuoBoard(t) {
    const d = t.duo, v = duoView(t), items = duoItems(t), q = duoQty(t), tot = duoTotals(t);
    const max = Math.max.apply(null, items.map((i, n) => Math.max(q[n], i.qty) * Math.max(i.prices[0], i.prices[1])));
    const ways = d.views.length < 2 ? '' : '<div class="seg duo-seg" role="group" aria-label="How to order">' + d.views.map((x) =>
      '<button type="button" data-action="duo-view" data-value="' + esc(x.id) + '" data-fid="duo-view:' + esc(x.id) + '" aria-pressed="' + (x === v) + '">' + esc(x.label) + '</button>').join('') + '</div>';
    const cards = d.places.map((p, k) => '<div class="duo-card"><h3><i class="duo-key duo-' + k + '"></i>' + esc(d.names[k]) + '</h3>' +
      '<p class="rs-where">' + p.tags.map((g) => '<span class="pill">' + esc(g) + '</span>').join('') + openPill(p) + '</p>' +
      '<p class="duo-total"><b class="num">' + money(tot[k].total) + '</b> <span class="nw">' + money(tot[k].total / t.party.size) + ' each</span></p>' +
      '<p class="duo-split">Before tax and tip: grill ' + money(tot[k].grill) + ', shared dishes ' + money(tot[k].shared) + '</p>' +
      (v.about[k] ? '<p class="duo-set"><b>' + esc(v.about[k][0]) + '.</b> ' + esc(v.about[k][1]) + '</p>' : '') +
      '<p class="bet-act">' + telLink(p, 'btn btn-sm btn-ghost', '<span>Call <span class="nw">' + esc(p.phone) + '</span></span>') + (p.cost && p.cost.from === 'menu' ? extLink(p.cost.url, 'Menu') : '') + '</p></div>').join('');
    let n = -1;
    const side = (i, k) => {
      if (!i.prices[k]) return '<div class="duo-side"></div>';
      const solo = !i.prices[1 - k], lower = !solo && q[n] > 0 && i.prices[k] < i.prices[1 - k];
      const price = '<span><span class="sr-only">' + esc(d.names[k]) + ' </span>' + (q[n] ? menuPrice(q[n] * i.prices[k]) : '+' + menuPrice(i.prices[k])) + '</span>';
      const bar = q[n] ? '<i class="duo-' + k + '" style="--v:' + (q[n] * i.prices[k] / max).toFixed(4) + '"></i>' : '';
      return '<div class="duo-side' + (lower ? ' lo' : solo ? ' solo' : '') + '" title="' + menuPrice(i.prices[k]) + ' each at ' + esc(d.names[k]) + '">' + (k ? bar + price : price + bar) + '</div>';
    };
    const only = (i) => (i.prices[0] && i.prices[1] ? '' : ' at ' + esc(d.names[i.prices[0] ? 0 : 1]));
    const step = (i, by) => '<button type="button" class="duo-btn" data-action="duo" data-i="' + n + '" data-by="' + by + '" data-fid="duo:' + n + ':' + by + '" aria-label="One ' + (by > 0 ? 'more ' : 'less ') + esc(i.name) + only(i) + '">' + (by > 0 ? '+' : '−') + '</button>';
    const rows = v.groups.map((g) => (g.label ? '<p class="duo-h">' + esc(g.label) + '</p>' : '') + '<ul>' + g.items.map((i) => {
      n++;
      return '<li class="duo-row">' + side(i, 0) + '<div class="duo-mid">' + step(i, -1) + '<div><b>' + (q[n] ? q[n] + '&nbsp;× ' : '') + esc(i.name) + '</b>' + (i.sub ? '<small>' + esc(i.sub) + '</small>' : '') + '</div>' + step(i, 1) + '</div>' + side(i, 1) + '</li>';
    }).join('') + '</ul>').join('');
    return ways + '<div class="duo-cards">' + cards + '</div>' + rows;
  }
  const duoList = (title, items) => (items.length ? '<h3 class="rv-h">' + title + '</h3><ul class="notes">' + items.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '');
  const duoWhy = (t) => duoList('Why they compare', duoView(t).why);
  function htmlDuo(t) {
    if (!t.duo) return '';
    return panelHTML('duo', esc(t.duo.title), esc(t.duo.sub), '', '<div class="duo"><div><div data-region="duo">' + htmlDuoBoard(t) + '</div>' +
      '<div class="duo-foot"><p data-region="duo-sum" aria-live="polite" aria-atomic="true">' + duoSummary(t) + '</p><button type="button" class="btn btn-ghost btn-sm" data-action="duo-reset" data-fid="duo-reset">Reset</button></div></div>' +
      '<div class="duo-notes">' + duoList('When you call', t.duo.ask) + '<div data-region="duo-why">' + duoWhy(t) + '</div></div></div>');
  }
  function refreshDuo(t) {
    const fid = captureFocus();
    setRegion('duo', htmlDuoBoard(t));
    setRegion('duo-sum', duoSummary(t));
    setRegion('duo-why', duoWhy(t));
    restoreFocus(fid);
  }

  /* What to order at one place. A preset, the toggles and the head count make the order; `tweak` holds the amounts changed by hand. */
  const orderState = (t) => state.order[t.id] || (state.order[t.id] = { preset: t.order.presets[0].id, people: t.party.size, on: {}, tweak: {}, more: false, copied: '' });
  /* Amounts scale from a real meal: `basis` is how many meat orders and shared dishes filled how many people. A dish that a toggle rules out is
     replaced by its `parts` (a set) or by the next of its `swap` dishes. A toggle's `set` goes on the grill first, unless the preset gets to it anyway. */
  const enoughFor = (o, what, people) => Math.round((people * o.basis[what]) / o.basis.people);
  function planOrder(t, preset, people, on, tweak) {
    const o = t.order, active = o.toggles.filter((x) => on[x.id]);
    const skip = active.map((x) => x.avoid).filter(Boolean), add = (k) => sum(active.map((x) => x[k]));
    const ok = (id) => !o.dish[id].has.some((h) => skip.indexOf(h) >= 0);
    const weight = (id) => o.dish[id].meat || 1;
    const qty = Object.create(null), turn = {}, swaps = {}, placed = {};
    const put = (id, n) => { qty[id] = (qty[id] || 0) + n; };
    const fit = (id) => {
      if (ok(id)) return [id];
      const d = o.dish[id], alts = d.swap.filter(ok);
      const to = d.parts.length ? d.parts.reduce((a, x) => a.concat(fit(x)), []) : alts.length ? [alts[(turn[id] || 0) % alts.length]] : [];
      turn[id] = (turn[id] || 0) + 1;
      swaps[id] = (swaps[id] || []).concat(to);
      return to;
    };
    // a list is used from the top, then from the top again, until there is enough
    const take = (all, target) => {
      const list = all.filter((id) => ok(id) || o.dish[id].parts.length || o.dish[id].swap.some(ok)), out = [];
      for (let i = 0, n = 0; list.length && n < target && i < 99; i++) {
        const id = list[i % list.length], w = weight(id);
        // a set is used as often as the list names it, unless it would give the table far too much
        if (w > 1 && (i >= list.length || n + w > target + 1)) continue;
        out.push(id);
        n += w;
      }
      return out;
    };
    const use = (id) => { fit(id).forEach((x) => put(x, 1)); placed[id] = true; };
    const eaters = people - active.filter((x) => x.instead).length;
    if (preset.each) put(preset.each, eaters);
    const meat = (preset.each ? 0 : enoughFor(o, 'meat', eaters)) + preset.extra + add('meat'), own = take(preset.grill, meat);
    const sets = preset.each ? [] : active.map((x) => x.set).filter((id) => id && own.indexOf(id) < 0);
    sets.concat(sets.length ? take(preset.grill, meat - sum(sets.map(weight))) : own).forEach(use);
    take(preset.shared, enoughFor(o, 'shared', people)).forEach(use);
    active.forEach((x) => { if (x.instead) put(x.instead, 1); if (x.each) put(x.each, people); });
    let left = add('sides');
    const more = o.sides.filter(ok);
    more.filter((id) => !qty[id] && !(tweak[id] > 0)).concat(more).forEach((id) => { if (left) { put(id, 1); left--; } });
    Object.keys(tweak).forEach((id) => { if (ok(id) && (qty[id] || tweak[id] > 0)) qty[id] = Math.max(0, (qty[id] || 0) + tweak[id]); });

    const rows = o.menu.filter((d) => d.id in qty).map((d) => ({ d: d, n: qty[d.id] }));
    const tally = (c) => sum(rows.map((r) => (r.d.course === c ? r.n * (c === 'grill' ? weight(r.d.id) : 1) : 0)));
    const food = sum(rows.map((r) => r.n * r.d.price));
    return { rows: rows, food: food, total: Math.round(food * (1 + t.party.addOn)), grill: tally('grill'), shared: tally('side') + tally('finish'), plates: tally('plate'), swaps: swaps, placed: placed, ok: ok };
  }
  const orderPreset = (t) => findById(t.order.presets, orderState(t).preset) || t.order.presets[0];
  const currentOrder = (t) => { const s = orderState(t); return planOrder(t, orderPreset(t), s.people, s.on, s.tweak); };
  const orderSize = (r) => [r.grill ? plural(r.grill, 'grill order') : '', r.shared ? plural(r.shared, 'shared dish', 'shared dishes') : '', r.plates ? plural(r.plates, 'individual plate') : ''].filter(Boolean).join(', ');
  const listText = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const stepBtn = (action, attrs, by, label, off) => '<button type="button" class="duo-btn" data-action="' + action + '" ' + attrs + ' data-by="' + by + '" aria-label="' + esc(label) + '"' + (off ? ' aria-disabled="true"' : '') + '>' + (by > 0 ? '+' : '−') + '</button>';

  function htmlOrderCtl(t) {
    const o = t.order, s = orderState(t), now = orderPreset(t), cur = currentOrder(t);
    const people = '<div class="od-people" role="group" aria-label="How many people"><b>People</b>' +
      stepBtn('order-people', 'data-fid="order-people:-1"', -1, 'One person fewer', s.people <= o.min) + '<b class="num od-n">' + s.people + '</b>' +
      stepBtn('order-people', 'data-fid="order-people:1"', 1, 'One person more', s.people >= o.max) + '</div>';
    const cards = o.presets.map((p) => {
      const r = planOrder(t, p, s.people, s.on, {});
      return '<button type="button" class="pick" data-action="order-preset" data-id="' + esc(p.id) + '" data-fid="order-preset:' + esc(p.id) + '" aria-pressed="' + (p === now) + '">' +
        '<span class="pick-l">' + esc(p.label) + '</span><span class="pick-p num">' + money(r.total) + ' <small>' + money(r.total / s.people) + ' each</small></span>' +
        '<span class="pick-all">' + orderSize(r) + '</span>' + (p.tag ? '<span class="pick-rec">' + esc(p.tag) + '</span>' : '') + '</button>';
    }).join('');
    const toggle = (x) => {
      const flip = Object.assign({}, s.on, { [x.id]: !s.on[x.id] });
      const other = planOrder(t, now, s.people, flip, s.tweak), off = s.on[x.id] ? other : cur, diff = (other.total - cur.total) * (s.on[x.id] ? -1 : 1);
      const none = x.avoid && !off.rows.some((r) => r.n && r.d.has.indexOf(x.avoid) >= 0);
      // a set the preset already has, or one that does not go with it, cannot be switched
      const has = x.set && off.placed[x.set], fixed = !x.set ? '' : has ? (cur.ok(x.set) ? 'already in this one' : 'swapped, see below') : (s.on[x.id] ? cur : other).placed[x.set] ? '' : 'not with this one';
      return '<label class="switch sm"><input type="checkbox" data-field="order" data-id="' + esc(x.id) + '" data-fid="order:' + esc(x.id) + '"' + (has || (s.on[x.id] && !fixed) ? ' checked' : '') + (fixed ? ' disabled' : '') + '><span class="track" aria-hidden="true"></span>' +
        '<span class="switch-l">' + esc(x.label) + '<small>' + (fixed || (x.note ? esc(x.note) + ', ' : '') + (none ? 'none in this order' : diff ? signed(diff) : 'same price')) + '</small></span></label>';
    };
    const group = (label, list) => (list.length ? '<div role="group" aria-label="' + label + '"><p class="fld-l">' + label + '</p><div class="od-switches">' + list.map(toggle).join('') + '</div></div>' : '');
    const inText = (id) => { const n = o.dish[id].name; return /[A-Z]/.test(n.slice(1)) ? n : n.toLowerCase(); };
    const swapped = Object.keys(cur.swaps).filter((id) => cur.swaps[id].length).map((id) =>
      inText(id) + ' for ' + listText(cur.swaps[id].filter((x, i, a) => a.indexOf(x) === i).map(inText)));
    const careful = o.toggles.some((x) => s.on[x.id] && (x.avoid || x.instead));
    return people + '<div class="pick-row" role="group" aria-label="Ways to order">' + cards + '</div><p class="pick-why">' + esc(now.why) + '</p>' +
      group('Leave out', o.toggles.filter((x) => x.avoid)) + group('Change it', o.toggles.filter((x) => !x.avoid)) +
      (swapped.length ? '<p class="od-swap"><b>Swapped:</b> ' + esc(swapped.join('; ')) + '.</p>' : '') +
      (careful ? '<p class="calc-notice">These follow the menu’s descriptions. Kimchi, sauces and broths can hold things it doesn’t list, and everyone shares the grill, so tell the staff about any allergy.</p>' : '');
  }

  function htmlOrderTotal(t) {
    const s = orderState(t), r = currentOrder(t);
    return '<span class="calc-total-l">' + esc(orderPreset(t).label) + (Object.keys(s.tweak).length ? ', with your changes' : '') + ', for ' + s.people + '</span>' +
      '<span class="calc-total-n num">' + money(r.total) + '</span><span class="calc-total-pts num">' + money(r.total / s.people) + ' each</span>' +
      '<span class="calc-total-g">' + money(r.food) + ' before tax and tip. ' + (orderSize(r) || 'Nothing to eat yet') + '.</span>';
  }

  /* Dish photos load from where they were published. Each opens larger with its credit, and the credits are listed under the order. */
  const dishSmall = (d) => [d.menu, d.note].filter(Boolean).map(esc).join(' · ');
  const dishImg = (d) => (d.photo ? '<img src="' + esc(d.photo.src) + '" alt="" decoding="sync" referrerpolicy="no-referrer">' : '');
  const dishPhoto = (d) => (d.photo ? '<button type="button" class="od-photo" data-action="order-photo" data-id="' + esc(d.id) + '" data-fid="order-photo:' + esc(d.id) + '" aria-label="Larger photo of ' + esc(d.name) + '">' + dishImg(d) + '</button>' : '<span class="od-photo"></span>');
  function showPhoto(d) {
    const box = document.createElement('dialog');
    box.className = 'od-big';
    box.setAttribute('aria-label', d.name);
    box.innerHTML = '<img src="' + esc(d.photo.big) + '" alt="' + esc(d.name) + '" referrerpolicy="no-referrer" style="background-image:url(&quot;' + esc(d.photo.src) + '&quot;)">' +
      '<form method="dialog"><p><b>' + esc(d.name) + '</b><small>' + dishSmall(d) + '</small><small>Photo: ' + (extLink(d.photo.url, esc(d.photo.by)) || esc(d.photo.by)) + '</small></p><button class="btn btn-sm">Close</button></form>';
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => box.remove());
    document.body.appendChild(box);
    box.showModal();
  }
  function photoCredits(o) {
    const by = {};
    o.menu.forEach((d) => { if (d.photo && d.photo.by) (by[d.photo.by] = by[d.photo.by] || []).push(d); });
    const all = Object.keys(by).map((k) => (by[k].length > 1 ? '' : esc(by[k][0].name) + ' by ') + (extLink(by[k][0].photo.url, esc(k)) || esc(k)));
    return all.length ? '<p class="fine od-credit">Photos: ' + all.join('; ') + '.</p>' : '';
  }

  function htmlOrderList(t) {
    const o = t.order, s = orderState(t), r = currentOrder(t);
    const row = (x) => '<li class="od-row' + (x.n ? '' : ' off') + '">' + dishPhoto(x.d) + '<div class="od-name"><b>' + esc(x.d.name) + '</b><small>' + dishSmall(x.d) + '</small></div>' +
      '<span class="num od-price">' + (x.n ? menuPrice(x.n * x.d.price) : '—') + '</span><div class="od-step">' + stepBtn('order-dish', 'data-id="' + esc(x.d.id) + '" data-fid="order-dish:' + esc(x.d.id) + ':-1"', -1, 'One less ' + x.d.name, !x.n) +
      '<b class="num">' + x.n + '</b>' + stepBtn('order-dish', 'data-id="' + esc(x.d.id) + '" data-fid="order-dish:' + esc(x.d.id) + ':1"', 1, 'One more ' + x.d.name, x.n >= 20) + '</div></li>';
    const byCourse = (list, pick, draw) => Object.keys(COURSES).map((c) => {
      const some = list.filter((x) => pick(x).course === c);
      return some.length ? draw(c, some) : '';
    }).join('');
    const list = byCourse(r.rows, (x) => x.d, (c, some) => '<h3 class="od-h">' + COURSES[c] + (c === 'grill' ? '<small>Plain cuts first, marinated last: sugar burns.</small>' : '') + '</h3><ul>' + some.map(row).join('') + '</ul>');
    const rest = o.menu.filter((d) => r.ok(d.id) && !r.rows.some((x) => x.d === d) && !o.presets.some((p) => p.each === d.id));
    const more = rest.length ? '<button type="button" class="btn btn-ghost btn-sm" data-action="order-more" data-fid="order-more" aria-expanded="' + s.more + '">' + (s.more ? 'Hide other dishes' : 'Add another dish') + '</button>' : '';
    const extra = s.more ? '<div class="od-more">' + byCourse(rest, (d) => d, (c, some) => '<h3 class="od-h">' + COURSES[c] + '</h3><div class="filters sm">' + some.map((d) =>
      '<button type="button" class="fchip" data-action="order-dish" data-id="' + esc(d.id) + '" data-by="1" data-fid="order-dish:' + esc(d.id) + ':1" title="' + dishSmall(d) + '">' + dishImg(d) + '+ ' + esc(d.name) + ' ' + menuPrice(d.price) + '</button>').join('') + '</div>') + '</div>' : '';
    return list + '<div class="od-act">' + more + '<button type="button" class="btn btn-ghost btn-sm" data-action="order-copy" data-fid="order-copy">' + (s.copied || 'Copy order') + '</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="order-reset" data-fid="order-reset">Reset</button></div>' + extra + photoCredits(o);
  }

  /* The order as plain text, for a message or to read out at the table. */
  function orderText(t) {
    const s = orderState(t), r = currentOrder(t);
    const lines = Object.keys(COURSES).map((c) => {
      const some = r.rows.filter((x) => x.n && x.d.course === c);
      return some.length ? '\n' + COURSES[c] + '\n' + some.map((x) => x.n + ' x ' + x.d.name + (x.d.menu ? ' (' + x.d.menu + ')' : '')).join('\n') + '\n' : '';
    }).join('');
    return t.order.place.name + ', ' + plural(s.people, 'person', 'people') + '\n' + lines + '\nAbout ' + money(r.total) + ' with tax and tip, ' + money(r.total / s.people) + ' each';
  }
  function copyText(text) {
    const old = () => {
      const el = document.createElement('textarea');
      el.value = text; el.setAttribute('readonly', ''); el.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(el); el.select();
      let done = false;
      try { done = document.execCommand('copy'); } catch (err) { done = false; }
      el.remove();
      return done;
    };
    return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text).then(() => true, old) : Promise.resolve(old());
  }

  function htmlOrderWhy(t) {
    const o = t.order, n = orderState(t).people;
    const rule = 'For ' + n + ' people that is ' + plural(enoughFor(o, 'meat', n), 'meat order') + ' and ' + plural(enoughFor(o, 'shared', n), 'shared dish', 'shared dishes') + (o.basis.note ? ', scaled from ' + o.basis.note : '') + '.';
    return duoList('How much to order', [rule].concat(o.why));
  }

  function htmlOrder(t) {
    if (!t.order) return '';
    const o = t.order, p = o.place;
    const facts = [t.booked || p.open.hours, !t.booked && p.open.hours && !p.open.confirmed ? 'not confirmed for the holiday' : '', p.drive && p.drive.leave ? 'leave by ' + p.drive.leave : ''].filter(Boolean).map(esc).join(' · ');
    const where = '<div class="od-where"><p class="rs-where">' + openPill(p) + '<span>' + facts + '</span></p><p class="bet-act">' + telLink(p, 'btn btn-sm', 'Call ' + esc(p.phone)) +
      extLink(p.cost && p.cost.url, 'Menu') + extLink(routeUrl(t, p), 'Directions') + '</p></div>';
    return panelHTML('order', esc(o.title), esc(o.sub) + (o.checked ? ' Menu checked ' + esc(longDate(o.checked)) + '.' : ''), '', where +
      '<div class="od"><div class="od-ctl" data-region="order-ctl">' + htmlOrderCtl(t) + '</div><div class="od-card"><p class="calc-total" data-region="order-total" aria-live="polite" aria-atomic="true">' + htmlOrderTotal(t) + '</p>' +
      '<div data-region="order-list">' + htmlOrderList(t) + '</div></div></div>' +
      '<div class="od-notes"><div>' + duoList(t.booked ? 'Ask at the table' : 'Ask when you call', o.ask) + '</div><div data-region="order-why">' + htmlOrderWhy(t) + '</div></div>');
  }
  function refreshOrder(t) {
    const fid = captureFocus();
    setRegion('order-ctl', htmlOrderCtl(t));
    setRegion('order-total', htmlOrderTotal(t));
    setRegion('order-list', htmlOrderList(t));
    setRegion('order-why', htmlOrderWhy(t));
    restoreFocus(fid);
  }

  function factsHTML(t, p) {
    const d = p.drive, base = benchOf(t);
    const cell = (label, body, cls) => (body ? '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + label + '</dt><dd>' + body + '</dd></div>' : '');
    const sub = d ? [rangeText(d), milesText(d), base && p !== base ? versus(p, base) + (d.min === base.drive.min ? ' as ' : ' than ') + esc(base.name) : ''].filter(Boolean) : [];
    const drive = d ? '<b>' + fmtDuration(d.min) + '</b>' + (d.leave ? ' · leave by <span class="nw">' + esc(d.leave) + '</span>' : '') +
      '<span class="rs-sub">' + sub.map((x) => '<small>' + x + '</small>').join('') + '</span>' : '';
    const cells = cell('Drive', drive) + cell(hoursLabel(t), hoursHTML(t, p)) + cell('Booking', bookingHTML(p)) +
      cell('Estimated cost' + (t.party ? ' for ' + t.party.size : ''), costHTML(t, p), 'rs-cost');
    return cells ? '<dl class="rs-facts">' + cells + '</dl>' : '';
  }

  function placeHTML(t, p) {
    const score = (r) => esc(r.site) + ' ' + esc(r.score) + (r.n ? ' (' + esc(r.n) + ')' : '');
    const top = p.ratings[0];
    const line = (label, text) => (text ? '<p class="rs-line"><b>' + label + '</b> ' + esc(text) + '</p>' : '');
    return '<li class="ti rs"><div class="rs-head"><h3 class="ti-name">' + (extLink(p.url, esc(p.name)) || esc(p.name)) + '</h3>' +
      '<p class="rs-where"><span class="ti-meta">' + esc(p.town) + '</span>' + p.tags.map((g) => '<span class="pill">' + esc(g) + '</span>').join('') + '</p></div>' +
      '<div class="rs-score">' + (top ? '<b>' + esc(top.score) + '</b><small>' + esc(top.site) + (top.n ? ' (' + esc(top.n) + ')' : '') + '</small>' : '') +
      p.ratings.slice(1).map((r) => '<small>' + score(r) + '</small>').join('') + '</div>' +
      factsHTML(t, p) + '<div class="rs-body">' + (p.says ? '<p class="rs-says">' + esc(p.says) + '</p>' : '') + (p.order || p.gripes ? '<div class="rs-more">' + line('Order:', p.order) + line('Gripes:', p.gripes) + '</div>' : '') +
      '<p class="price-links">' + extLink(mapsUrl(p), 'Google reviews') + p.links.map((l) => extLink(l.url, esc(l.label))).join('') + extLink(routeUrl(t, p), 'Directions') + '</p></div></li>';
  }

  function htmlPlaceTiers(t) {
    const rows = TIER_LETTERS.map((L) => {
      const list = t.places.filter((p) => p.tier === L);
      if (!list.length) return '';
      return '<div class="tier-row" role="group" aria-label="' + L + ' tier" data-tier="' + L + '"><div class="tier-letter" aria-hidden="true"><span>' + L + '</span></div><div class="rs-col">' +
        (t.tierText[L] ? '<p class="rs-key">' + esc(t.tierText[L]) + '</p>' : '') + '<ul class="tier-items">' + list.map((p) => placeHTML(t, p)).join('') + '</ul></div></div>';
    }).join('');
    const drives = t.places.some((p) => p.drive);
    const sub = 'Ranked on reviews and authenticity only, best first in each tier. ' + (drives ? 'Drive time, opening' : 'Opening') + ' hours and cost do not affect the ranking.' +
      (drives ? ' ' + driveBasis(t, 'Drives are from', '') : '');
    return panelHTML('ptiers', 'Tier list', esc(sub) + (t.party && t.party.note ? '<span class="rs-note">' + esc(t.party.note) + '</span>' : ''), '', rows);
  }

  function htmlDrives(t) {
    const list = t.places.filter((p) => p.drive).sort((a, b) => a.drive.min - b.drive.min || a.drive.hi - b.drive.hi || a.drive.miles - b.drive.miles);
    if (!list.length) return '';
    const base = benchOf(t);
    const rows = list.map((p) => {
      const d = p.drive;
      return '<tr' + (p === base ? ' class="is-current"' : '') + '><th scope="row">' + esc(p.name) + ' ' + tierBadge(p.tier) + '<small>' + esc(p.town) + '</small></th>' +
        '<td data-label="Drive"><b>' + fmtDuration(d.min) + '</b>' + (rangeText(d) ? '<small class="nw">' + rangeText(d) + '</small>' : '') +
        '<span class="price-links">' + extLink(routeUrl(t, p), 'Directions') + '</span></td>' +
        '<td data-label="Leave by"><span class="nw">' + (esc(d.leave) || '—') + '</span>' + (milesText(d) ? '<small>' + milesText(d) + '</small>' : '') + '</td>' +
        (base ? '<td data-label="vs ' + esc(base.name) + '">' + versus(p, base) + '</td>' : '') +
        '<td data-label="' + hoursLabel(t) + '">' + hoursHTML(t, p) + '</td>' +
        '<td data-label="Booking">' + bookingHTML(p) + '</td></tr>';
    }).join('');
    const sub = driveBasis(t, 'From', ', shortest first') + (t.drive.note ? ' ' + t.drive.note : '');
    return panelHTML('drives', 'Drive time, hours and booking', esc(sub), '', '<div class="tbl-wrap rv-wrap"><table class="tbl rv-tbl rs-tbl"><thead><tr><th scope="col">Restaurant</th><th scope="col">Drive</th><th scope="col">Leave by</th>' +
      (base ? '<th scope="col">vs ' + esc(base.name) + '</th>' : '') + '<th scope="col">' + hoursLabel(t) + '</th><th scope="col">Booking</th></tr></thead><tbody>' + rows + '</tbody></table></div>');
  }

  function htmlResearchNotes(t) {
    const list = (title, items, cls) => (items.length ? '<h3 class="rv-h">' + title + '</h3><ul class="' + cls + '">' + items.map((x) => '<li>' + x + '</li>').join('') + '</ul>' : '');
    const body = list('About this research', t.notes.map(esc), 'notes') + list('Looked at and left off', t.leftOff.map(esc), 'notes') + list('Sources', t.sources.map((s) => extLink(s.url, esc(s.label))), 'sources');
    return body ? panelHTML('rnotes', 'Good to know', '', '', body) : '';
  }

  function researchHTML(t) {
    const topics = HUB.research.length > 1 ? '<nav class="filters" aria-label="Research topics">' + HUB.research.map((x) =>
      '<a class="fchip" href="#/research/' + encodeURIComponent(x.id) + '"' + (x === t ? ' aria-current="page"' : '') + '>' + esc(x.label) + '</a>').join('') + '</nav>' : '';
    const jump = (id, label) => '<button type="button" class="fchip" data-action="jump" data-target="h-' + id + '">' + label + '</button>';
    const jumps = '<nav class="filters sm" aria-label="On this page">' + (t.order ? jump('order', 'What to order') : '') + (t.duo ? jump('duo', 'Side by side') : '') + jump('ptiers', 'Tier list') + (t.places.some((p) => p.drive) ? jump('drives', 'Drive times') : '') +
      (t.notes.length || t.leftOff.length || t.sources.length ? jump('rnotes', 'Good to know') : '') + '</nav>';
    const facts = t.facts.length ? '<ul class="rules" aria-label="What this search is for">' + t.facts.map((f) => '<li class="rule">' + esc(f) + '</li>').join('') + '</ul>' : '';
    return '<header class="masthead masthead-sm"><div class="wrap masthead-inner">' + tabsHTML('research') +
      '<h1 class="mast-title" id="page-title" tabindex="-1">' + esc(t.title) + '</h1>' + (t.ask ? '<p class="mast-sub">' + esc(t.ask) + '</p>' : '') + facts +
      (t.checked ? '<p class="mast-meta">Checked <time datetime="' + esc(t.checked) + '">' + esc(longDate(t.checked)) + '</time></p>' : '') + '</div></header>' +
      '<main id="main" class="wrap main rs-page" tabindex="-1">' + topics + jumps + htmlOrder(t) + htmlBets(t) + htmlDuo(t) + htmlPlaceTiers(t) + htmlDrives(t) + htmlResearchNotes(t) + '</main>' +
      '<footer class="foot"><div class="wrap"><p class="muted">Ratings, hours' + (t.places.some((p) => p.drive) ? ', prices and drive times' : ' and prices') + ' are snapshots from the date above.' + (t.booked ? '' : ' Call before you go.') + '</p></div></footer>';
  }

  /* ---- Local outings ------------------------------------------------- */
  const outingMap = (address) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
  const outingRoute = (x) => 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(x.from) + '&destination=' + encodeURIComponent(x.to) + '&travelmode=' + encodeURIComponent(x.mode);
  function outingsHTML(o) {
    const topics = HUB.outings.length > 1 ? '<nav class="filters" aria-label="Outings">' + HUB.outings.map((x) =>
      '<a class="fchip" href="#/outings/' + encodeURIComponent(x.id) + '"' + (x === o ? ' aria-current="page"' : '') + '>' + esc(x.label) + '</a>').join('') + '</nav>' : '';
    const venues = arr(o.venues).map((v) => '<article class="outing-venue"><div class="outing-venue-head"><span class="outing-icon" aria-hidden="true">' + esc(v.icon) + '</span><div><strong>' + esc(v.time) + '</strong><span class="pill ok">' + esc(v.status) + '</span></div></div><h3>' + esc(v.name) + '</h3><p class="muted">' + esc(v.address) + '</p><p>' + esc(v.note) + '</p><p class="price-links">' + extLink(outingMap(v.address), 'Map') + extLink(safeUrl(v.url), 'Website') + '</p></article>').join('');
    const clock = (minutes) => fmtTime((minutes + 1440) % 1440);
    const timeline = '<ol class="outing-timeline">' + arr(o.timeline).map((x) => {
      const target = parseTime(x.target);
      const modes = [x].concat(arr(x.alternatives).map((alt) => ({ ...x, ...alt })));
      const hasModes = modes.length > 1;
      const routeOption = (m) => {
        const travel = num(m.travelMinutes);
        const deadline = target != null && travel != null && travel >= 0 ? target - travel : null;
        const times = deadline == null ? '' : '<div class="outing-departures" aria-label="' + esc(m.departureAction || 'Leave') + ' times">' +
          '<div class="outing-early"><span>' + esc(m.departureAction || 'Leave') + ' · 5 min early</span><strong>' + clock(deadline - 5) + '</strong></div>' +
          '<div class="outing-latest"><span>Latest · late after</span><strong>' + clock(deadline) + '</strong></div></div>';
        const directions = m.from && m.to ? '<p class="price-links">' + extLink(outingRoute(m), hasModes ? (m.mode === 'driving' ? 'Driving directions' : 'Walking directions') : 'Directions') + '</p>' : '';
        return hasModes ? '<div class="outing-route-option"><div class="outing-mode-heading"><strong>' + esc(m.travelLabel) + '</strong><span>' + esc(travel) + ' min budget' + (m.budgetNote ? ' · ' + esc(m.budgetNote) : '') + '</span></div>' + times + directions + '</div>' : times + '<p>' + esc(x.detail) + '</p>' + directions;
      };
      const timing = target == null ? esc(x.time) : 'Arrival target<br><strong>' + clock(target) + '</strong>';
      const options = hasModes ? '<div class="outing-route-options">' + modes.map(routeOption).join('') + '</div><p>' + esc(x.detail) + '</p>' : routeOption(x);
      return '<li' + (x.fixed ? ' class="outing-fixed"' : '') + '><div class="outing-time">' + timing + '</div><span class="outing-marker" aria-hidden="true">' + esc(x.icon) + '</span><div class="outing-step"><h3>' + esc(x.title) + (x.fixed || x.status ? ' <span class="pill ok">' + esc(x.status || 'Reserved') + '</span>' : '') + '</h3>' + options + '</div></li>';
    }).join('') + '</ol>';
    const sources = '<ul class="sources">' + arr(o.sources).map((s) => '<li>' + extLink(safeUrl(s[1]), esc(s[0])) + '</li>').join('') + '</ul>';
    return '<header class="masthead masthead-sm"><div class="wrap masthead-inner">' + tabsHTML('outings') +
      '<p class="eyebrow">' + esc(o.dates) + ' · ' + esc(o.guests) + '</p><h1 class="mast-title" id="page-title" tabindex="-1">' + esc(o.title) + '</h1>' +
      '<p class="mast-sub">Park once, dinner, hotel break, karaoke and back to the hotel.</p></div></header>' +
      '<main id="main" class="wrap main outing-page" tabindex="-1">' + topics +
      '<div class="outing-venues">' + venues + '</div>' +
      '<aside class="outing-alert"><strong>NYE traffic</strong><p>' + esc(o.alert) + '</p></aside>' +
      panelHTML('outing-timeline', 'The night', 'All times are local. Follow the green times; the red times are your latest cutoffs.', '', timeline) +
      '<details class="panel outing-sources"><summary>Sources &amp; research</summary>' + sources + '<p class="fine">Route estimates are rounded from mapped routes, with added holiday and rideshare pickup buffers. Reservation details were supplied by the traveler; no booking links or confirmation codes are stored here.</p></details></main>' +
      '<footer class="foot"><div class="wrap"><p>Leave the car parked all night. Check live ride ETAs and parking terms before departure.</p></div></footer>';
  }

  /* ---- context + regions ---------------------------------------------- */
  function buildCtx(plan, sel) {
    const ctx = { cur: computeFromSel(plan, sel), flightTrip: { out: {}, ret: {} }, lodgeTrip: {}, cheapest: { out: null, ret: null }, pickTotals: [], matched: -1, combos: [] };
    ['out', 'ret'].forEach((leg) => {
      const list = leg === 'out' ? plan.flights.outbound : plan.flights['return'];
      ctx.cheapest[leg] = cheapestFlightId(list, sel.carryOn);
      list.forEach((f) => { const ov = {}; ov[leg] = f.id; ctx.flightTrip[leg][f.id] = computeFromSel(plan, sel, ov); });
    });
    plan.lodging.forEach((l) => {
      ctx.lodgeTrip[l.id] = lodgingAllowed(l, sel.rooms) ? computeFromSel(plan, sel, { lodging: l.id, pay: payFor(l, sel.pay) }) : null;
    });
    plan.picks.forEach((k, i) => {
      const s = pickSelection(plan, sel, k);
      ctx.pickTotals.push(computeFromSel(plan, s));
      if (ctx.matched < 0 && sameSel(s, sel, plan)) ctx.matched = i;
    });
    ctx.combos = comboList(plan, sel);
    return ctx;
  }

  function setRegion(name, html) {
    const el = appEl.querySelector('[data-region="' + name + '"]');
    if (!el || el._h === html) return;
    el.innerHTML = html;
    el._h = html;
  }
  function captureFocus() {
    const a = document.activeElement;
    return a && a !== document.body && a.getAttribute ? a.getAttribute('data-fid') : null;
  }
  function restoreFocus(fid) {
    if (!fid) return;
    const nodes = appEl.querySelectorAll('[data-fid]');
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].getAttribute('data-fid') === fid) {
        if (nodes[i] !== document.activeElement && !nodes[i].disabled) nodes[i].focus({ preventScroll: true });
        return;
      }
    }
  }

  function currentPlan() { return view.mode === 'plan' ? HUB.plans.filter((p) => p.id === view.planId)[0] || null : null; }
  const currentTopic = () => (view.mode === 'research' ? findById(HUB.research, view.topicId) : null);

  function refreshPlan() {
    const plan = currentPlan();
    if (!plan) return;
    const sel = state.sels[plan.id];
    ensureValid(plan, sel);
    const ctx = buildCtx(plan, sel);
    view.ctx = ctx;
    const fid = captureFocus();
    setRegion('intro', htmlIntro(plan, sel, ctx));
    setRegion('quotes', htmlQuotes(plan, sel));
    setRegion('reviews', htmlReviews(plan, sel));
    setRegion('hyatt', htmlHyatt(plan, sel));
    setRegion('tiers', htmlTiers(plan, sel));
    setRegion('calc', htmlCalc(plan, sel, ctx));
    setRegion('out', htmlFlights(plan, sel, ctx, 'out'));
    setRegion('ret', htmlFlights(plan, sel, ctx, 'ret'));
    setRegion('drive', htmlDrive(plan, sel, ctx));
    setRegion('extras', htmlExtras(plan, sel));
    setRegion('lodging', htmlLodging(plan, sel, ctx));
    setRegion('combos', htmlCombos(plan, sel, ctx));
    setRegion('scan', htmlScan(plan));
    setRegion('notes', htmlNotes(plan));
    setRegion('bar', htmlBar(plan, sel, ctx));
    restoreFocus(fid);
  }

  function refreshHome() {
    const fid = captureFocus();
    setRegion('home-filters', htmlFilters());
    setRegion('home-groups', htmlGroups());
    setRegion('home-reviews', htmlHomeReviews());
    setRegion('home-hyatt', htmlHyattPicks());
    setRegion('home-tiers', htmlTierPicks());
    setRegion('home-table', htmlTable());
    restoreFocus(fid);
  }

  /* ====================================================================
   * 7. Interaction
   * ================================================================== */
  function selFor() { const p = currentPlan(); return p ? state.sels[p.id] : null; }

  function setChoice(plan, sel, field, id) {
    sel.notice = '';
    if (field === 'out' || field === 'ret') {
      const list = field === 'out' ? plan.flights.outbound : plan.flights['return'];
      if (findById(list, id)) sel[field] = id;
    } else if (field === 'lodging') {
      const l = findById(plan.lodging, id);
      if (l && lodgingAllowed(l, sel.rooms)) { sel.lodging = id; sel.pay = payFor(l, sel.pay); }
    }
  }

  function onChange(e) {
    const el = e.target;
    if (!el || !el.getAttribute) return;
    const field = el.getAttribute('data-field');
    if (!field) return;
    if (field === 'tableSort') { state.tableSort = { key: el.value, dir: 1 }; refreshHome(); return; }
    if (field === 'order') {
      const tp = currentTopic();
      if (tp && tp.order) { orderState(tp).on[el.getAttribute('data-id')] = !!el.checked; refreshOrder(tp); }
      return;
    }
    const plan = currentPlan();
    if (!plan) return;
    const sel = state.sels[plan.id];
    if (field === 'out' || field === 'ret' || field === 'lodging') setChoice(plan, sel, field, el.value);
    else if (field === 'carryOn') { sel.carryOn = !!el.checked; sel.notice = ''; }
    else if (field === 'extra') {
      const x = findById(plan.extras, el.getAttribute('data-id'));
      if (x && x.optional) sel.extras[x.id] = !!el.checked;
      sel.notice = '';
    } else if (field === 'lodgingSort') sel.lodgingSort = el.value;
    else if (field === 'comboMode') sel.comboMode = el.checked ? 'hotel' : 'all';
    refreshPlan();
  }

  function onClick(e) {
    const t = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!t) return;
    const a = t.getAttribute('data-action');
    const plan = currentPlan();
    const sel = plan ? state.sels[plan.id] : null;
    switch (a) {
      case 'skip': { const m = document.getElementById('main'); if (m) { m.focus({ preventScroll: false }); } break; }
      case 'jump': {
        const h = document.getElementById(t.getAttribute('data-target'));
        if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); (h.closest('section') || h).scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' }); }
        break;
      }
      case 'duo': case 'duo-view': case 'duo-reset': {
        const tp = currentTopic();
        if (!tp || !tp.duo) break;
        if (a === 'duo-view') duoState(tp).view = t.getAttribute('data-value');
        else if (a === 'duo-reset') delete duoState(tp).qty[duoView(tp).id];
        else {
          const i = +t.getAttribute('data-i'), q = duoQty(tp);
          q[i] = Math.min(9, Math.max(0, q[i] + +t.getAttribute('data-by')));
        }
        refreshDuo(tp); break;
      }
      case 'order-preset': case 'order-people': case 'order-dish': case 'order-more': case 'order-reset': {
        const tp = currentTopic();
        if (!tp || !tp.order || t.getAttribute('aria-disabled') === 'true') break;
        const s = orderState(tp), id = t.getAttribute('data-id'), by = +t.getAttribute('data-by');
        if (a === 'order-preset') { s.preset = id; s.tweak = {}; }
        else if (a === 'order-people') s.people = Math.min(tp.order.max, Math.max(tp.order.min, s.people + by));
        else if (a === 'order-more') s.more = !s.more;
        else if (a === 'order-reset') { s.people = tp.party.size; s.on = {}; s.tweak = {}; }
        else { s.tweak[id] = (s.tweak[id] || 0) + by; if (!s.tweak[id]) delete s.tweak[id]; }
        refreshOrder(tp); break;
      }
      case 'order-photo': {
        const tp = currentTopic(), d = tp && tp.order && tp.order.dish[t.getAttribute('data-id')];
        if (d && d.photo) showPhoto(d);
        break;
      }
      case 'order-copy': {
        const tp = currentTopic();
        if (!tp || !tp.order) break;
        const s = orderState(tp), show = (text) => { s.copied = text; if (currentTopic() === tp) refreshOrder(tp); };
        copyText(orderText(tp)).then((done) => { show(done ? 'Copied' : 'Copy didn’t work'); setTimeout(show, 2500, ''); });
        break;
      }
      case 'exit-demo': location.href = location.pathname + location.hash; break;
      case 'filter': state.filter = t.getAttribute('data-value'); refreshHome(); break;
      case 'sort-table': {
        const k = t.getAttribute('data-key');
        state.tableSort = state.tableSort.key === k ? { key: k, dir: -state.tableSort.dir } : { key: k, dir: 1 };
        refreshHome(); break;
      }
      case 'goto-calc': {
        const c = appEl.querySelector('[data-region="calc"]');
        if (c) { c.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' }); }
        break;
      }
      case 'sort-flights': {
        if (!sel) break;
        const leg = t.getAttribute('data-leg'), key = t.getAttribute('data-key');
        const cur = sel.sort[leg];
        sel.sort[leg] = cur.key === key ? { key: key, dir: -cur.dir } : { key: key, dir: 1 };
        refreshPlan(); break;
      }
      case 'pick': {
        if (!sel) break;
        const k = findById(plan.picks, t.getAttribute('data-id'));
        if (k) { applyPick(plan, sel, k); sel.notice = ''; delete state.tierRooms[plan.id]; }
        refreshPlan(); break;
      }
      case 'rooms': {
        if (!sel) break;
        const n = +t.getAttribute('data-value');
        const before = findById(plan.lodging, sel.lodging);
        sel.rooms = n === 1 ? 1 : 2;
        delete state.tierRooms[plan.id];
        sel.notice = '';
        ensureValid(plan, sel);
        const after = findById(plan.lodging, sel.lodging);
        if (before && after && before.id !== after.id) sel.notice = before.name + ' sleeps ' + before.sleeps + ', so one room will not fit ' + travelers() + '. Switched to ' + after.name + '.';
        refreshPlan(); break;
      }
      case 'pay': {
        if (!sel) break;
        const l = findById(plan.lodging, sel.lodging);
        const want = t.getAttribute('data-value') === 'points' ? 'points' : 'cash';
        if (l) sel.pay = payFor(l, want);
        sel.notice = '';
        refreshPlan(); break;
      }
      case 'lodging-source': if (sel) { sel.lodgingSource = t.getAttribute('data-value'); refreshPlan(); } break;
      case 'apply-combo': {
        if (!sel || !view.ctx) break;
        const c = view.ctx.combos[+t.getAttribute('data-i')];
        if (c) {
          if (c.out) sel.out = c.out.id;
          if (c.ret) sel.ret = c.ret.id;
          if (c.lod) sel.lodging = c.lod.id;
          sel.pay = 'cash'; sel.notice = '';
        }
        refreshPlan(); break;
      }
      case 'reset': {
        if (!sel) break;
        state.sels[plan.id] = makeSelection(plan, sel);
        delete state.tierRooms[plan.id];
        refreshPlan(); break;
      }
      case 'reviews-more': if (plan) { state.reviewsMore[plan.id] = !state.reviewsMore[plan.id]; refreshPlan(); } break;
      case 'use-lodging': {
        if (!sel) break;
        const l = findById(plan.lodging, t.getAttribute('data-id'));
        if (l && lodgingAllowed(l, 1)) {
          sel.rooms = 1; sel.lodging = l.id; sel.pay = payFor(l, 'cash'); sel.notice = '';
          delete state.tierRooms[plan.id];
          refreshPlan();
          const c = appEl.querySelector('[data-region="calc"]');
          if (c && window.matchMedia('(max-width: 1020px)').matches) c.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
        }
        break;
      }
      case 'use-hyatt': {
        if (!sel) break;
        const l = findById(plan.lodging, t.getAttribute('data-id'));
        if (l && l.points && lodgingAllowed(l, sel.rooms)) {
          sel.lodging = l.id; sel.pay = 'points'; sel.notice = '';
          refreshPlan();
          const c = appEl.querySelector('[data-region="calc"]');
          if (c && window.matchMedia('(max-width: 1020px)').matches) c.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
        }
        break;
      }
      case 'tier-rooms': if (sel) { state.tierRooms[plan.id] = +t.getAttribute('data-value') === 1 ? 1 : 2; refreshPlan(); } break;
      case 'tier-more': if (sel) { state.tierMore[plan.id] = !state.tierMore[plan.id]; refreshPlan(); } break;
      default: break;
    }
  }

  function onScroll() {
    if (view.mode === 'home') state.homeScroll = window.scrollY;
  }

  /* ====================================================================
   * 8. Routing + boot
   * ================================================================== */
  function parseRoute() {
    const m = /^#\/(plan|research|outings)(?:\/([^?#]*))?(?:$|[?#])/.exec(location.hash || '');
    if (!m || (m[1] === 'plan' && !m[2])) return { name: 'home' };
    const id = m[2] || '';
    try { return { name: m[1], id: decodeURIComponent(id) }; } catch (err) { return { name: m[1], id: id }; }
  }

  function teardownPlan() {
    if (view.observer) { view.observer.disconnect(); view.observer = null; }
    view.ctx = null;
  }

  function setupObserver() {
    const calc = appEl.querySelector('[data-region="calc"]');
    const bar = appEl.querySelector('.mbar');
    if (!calc || !bar) return;
    if (!('IntersectionObserver' in window)) { bar.classList.add('show'); return; }
    view.observer = new IntersectionObserver((entries) => {
      entries.forEach((en) => { bar.classList.toggle('show', !en.isIntersecting); });
    }, { threshold: 0.05 });
    view.observer.observe(calc);
  }

  function focusHeading() {
    const h = document.getElementById('page-title');
    if (h) h.focus({ preventScroll: true });
  }

  /* Page changes jump instantly even though the stylesheet smooth-scrolls in-page moves. */
  function jumpTo(y) {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, y || 0);
    root.style.scrollBehavior = prev;
  }
  const reducedMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function showHome() {
    view.mode = 'home'; view.planId = null;
    document.title = HUB.meta.title;
    appEl.innerHTML = homeShell();
    refreshHome();
    jumpTo(state.homeScroll);
    if (state.navCount > 0) focusHeading();
  }

  function showPlan(plan) {
    view.mode = 'plan'; view.planId = plan.id;
    if (!state.sels[plan.id]) state.sels[plan.id] = makeSelection(plan);
    document.title = plan.destination + ' · ' + HUB.meta.title;
    appEl.innerHTML = planShell(plan);
    refreshPlan();
    setupObserver();
    jumpTo(0);
    focusHeading();
  }

  function showResearch(t) {
    view.mode = 'research'; view.planId = null; view.topicId = t.id;
    document.title = t.label + ' · Research · ' + HUB.meta.title;
    appEl.innerHTML = researchHTML(t);
    jumpTo(0);
    if (state.navCount > 0) focusHeading();
  }

  function showOutings(o) {
    view.mode = 'outings'; view.planId = null; view.topicId = null;
    document.title = o.label + ' · Outings · ' + HUB.meta.title;
    appEl.innerHTML = outingsHTML(o);
    jumpTo(0);
    if (state.navCount > 0) focusHeading();
  }

  function showMissing(id) {
    view.mode = 'missing'; view.planId = null;
    document.title = 'Trip not found · ' + HUB.meta.title;
    appEl.innerHTML = '<main id="main" class="wrap main" tabindex="-1"><p class="crumbs"><a class="back" href="#/">← All trips</a></p>' +
      '<h1 class="phero-title" id="page-title" tabindex="-1">Trip not found</h1>' + emptyHTML('No plan called “' + id + '”', 'It may have been renamed. Head back to the list of trips.') + '</main>';
    jumpTo(0);
  }

  function updateBanner() {
    const b = document.getElementById('demo-banner');
    if (!b) return;
    if (state.demo) {
      b.hidden = false;
      b.innerHTML = '<strong>DEMO DATA - fake numbers.</strong> These trips are invented to show what the page can do. <button type="button" class="linklike" data-action="exit-demo">Back to real data</button>';
    } else if (state.demoError) {
      b.hidden = false;
      b.innerHTML = '<strong>Demo data could not be loaded.</strong> Showing your real data instead (dev/demo-data.js is missing or invalid).';
    } else { b.hidden = true; b.textContent = ''; }
    document.body.classList.toggle('has-banner', !b.hidden);
  }

  function route() {
    const r = parseRoute();
    teardownPlan();
    if (r.name === 'plan') {
      const plan = HUB.plans.filter((p) => p.id === r.id)[0];
      if (plan) showPlan(plan); else showMissing(r.id);
    } else if (r.name === 'research' && HUB.research.length) showResearch(findById(HUB.research, r.id) || HUB.research[0]);
    else if (r.name === 'outings' && HUB.outings.length) showOutings(findById(HUB.outings, r.id) || HUB.outings[0]);
    else showHome();
    state.navCount++;
  }

  function showFatal(msg) {
    appEl.innerHTML = '<main class="wrap main"><h1>Travel Hub</h1><p class="fatal">' + esc(msg) + '</p></main>';
  }

  function boot() {
    appEl = document.getElementById('app');
    const raw = state.demo && window.TRAVEL_HUB_DEMO ? window.TRAVEL_HUB_DEMO : window.TRAVEL_HUB;
    if (!raw) { showFatal('Could not load data/plans.js. Check that the file exists next to index.html.'); return; }
    HUB = normalizeHub(raw);
    HUB.plans.forEach((p) => { METRICS[p.id] = computeMetrics(p); });
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    window.addEventListener('hashchange', route);
    window.addEventListener('scroll', onScroll, { passive: true });
    updateBanner();
    route();
  }

  /* Debug / test hooks (harmless): window.TravelHubDebug */
  window.TravelHubDebug = {
    get hub() { return HUB; }, get state() { return state; }, get metrics() { return METRICS; },
    compute: computeFromSel, enumerate: enumerate, roundShares: roundShares, planOrder: planOrder
  };

  const params = new URLSearchParams(location.search);
  const demoWanted = params.has('demo') && ['0', 'false', 'no', 'off'].indexOf(String(params.get('demo')).toLowerCase()) < 0;
  if (demoWanted) {
    const s = document.createElement('script');
    s.src = 'dev/demo-data.js';
    s.onload = function () { state.demo = !!window.TRAVEL_HUB_DEMO; state.demoError = !window.TRAVEL_HUB_DEMO; boot(); };
    s.onerror = function () { state.demoError = true; boot(); };
    document.head.appendChild(s);
  } else {
    boot();
  }
})();
