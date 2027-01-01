/* The group trip proposal. Vanilla JS, no dependencies, works from file:// (classic scripts only).
 *
 *   data/plans.js + data/trip-*.js -> window.TRAVEL_HUB   (format: data/SCHEMA.md, math: README.md)
 *
 * One setting drives the page: the city the visitor flies from. Everything they change is kept in the address
 * (#/nola?from=sf&when=mar-5&...), so a copied link opens with the same choices.
 */
(function () {
  'use strict';

  /* Addresses from the old hub (#/plan/..., #/research, #/outings) now live in the archive. */
  const OLD = /^#\/(plan|research|outings)(?:[/?]|$)/;
  if (OLD.test(location.hash)) { location.replace('archive/index.html' + location.hash); return; }

  const HUB = window.TRAVEL_HUB;
  const app = document.getElementById('app');

  /* ---------- 1. Small helpers ---------- */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
  const NF = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const money = (n) => '$' + NF.format(Math.round(n));
  const change = (n) => { const r = Math.round(n); return r === 0 ? 'same price' : (r > 0 ? '+' : '−') + '$' + NF.format(Math.abs(r)); };
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
  const people = (n) => (n === 1 ? '1 person' : n + ' people');
  const sum = (a) => a.reduce((t, n) => t + n, 0);
  const byId = (list, id) => list.find((x) => x.id === id) || null;
  const ext = (url, text) => '<a class="ext" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + '&nbsp;<span aria-hidden="true">↗</span></a>';

  const at = (iso) => { const p = iso.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); };
  const fmt = (iso, opts) => new Intl.DateTimeFormat('en-US', opts).format(at(iso));
  const weekday = (iso) => fmt(iso, { weekday: 'long' });
  const shortDay = (iso) => fmt(iso, { weekday: 'short' });
  const monthDay = (iso) => fmt(iso, { month: 'short', day: 'numeric' });
  const fullDay = (iso) => shortDay(iso) + ' ' + monthDay(iso);
  const range = (d) => monthDay(d.start) + '–' + (d.start.slice(0, 7) === d.end.slice(0, 7) ? +d.end.slice(8) : monthDay(d.end));
  const inOrder = (t) => t.dates.slice().sort((a, b) => (a.start < b.start ? -1 : 1));
  const nights = (d) => Math.round((at(d.end) - at(d.start)) / 864e5);

  const AIRPORT = { ORD: 'O’Hare', MDW: 'Midway', LGA: 'LaGuardia', EWR: 'Newark' };
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  /* ---------- 2. Data: give every flight and place an id ---------- */
  const CITIES = HUB.cities, TRIPS = HUB.trips;
  const flightId = (f) => (f.airline + '-' + f.leave.replace(/[: ]/g, '')).toLowerCase();
  TRIPS.forEach((t) => {
    Object.keys(t.flights).forEach((d) => Object.keys(t.flights[d]).forEach((c) => {
      const f = t.flights[d][c];
      f.out.concat(f.back).forEach((x) => { x.id = flightId(x); });
    }));
    t.places = t.hotels.map((h) => Object.assign({ id: h.code, kind: 'hyatt' }, h))
      .concat(t.homes.map((h) => Object.assign({ id: 'air-' + h.room, kind: 'airbnb' }, h)));
  });

  /* ---------- 3. What the visitor has chosen ---------- */
  const S = { from: CITIES[0].id, trips: {} };
  const more = {};      // lists opened with "Show more", for this visit only
  const fresh = (t) => ({ date: t.dates[0].id, people: Object.assign({}, t.people), join: false, perRoom: t.perRoom, stay: null, fly: {} });
  TRIPS.forEach((t) => { S.trips[t.id] = fresh(t); });
  const MOST = 8;

  /* ---------- 4. The math ---------- */
  /* Whoever is looking counts as coming, so their city never drops below one person. */
  const coming = (st, c) => Math.max(st.people[c] || 0, c === S.from ? 1 : 0);

  function pair(t, st, dateId, c) {
    const f = t.flights[dateId][c], chosen = st.fly[dateId + '/' + c] || {};
    const out = byId(f.out, chosen.out) || f.out[0], back = byId(f.back, chosen.back) || f.back[0];
    return { f: f, out: out, back: back, price: fare(f, out, back) };
  }
  /* Per person, both ways: the round-trip price where Google showed one, otherwise two one-way tickets. */
  function fare(f, out, back) {
    const round = f.rounds && f.rounds[out.id + '+' + back.id];
    return (round != null ? round : out.total + back.total) / f.party;
  }

  /* A hotel needs as many rooms as it takes; people are spread evenly and each room costs what Hyatt asks for that many.
     An Airbnb is one price for everyone, plus estimated tax. */
  function stayCost(t, p, d, n, perRoom) {
    const price = p.price[d.id];
    if (p.kind === 'airbnb') return { total: price * (1 + t.homeTax.rate) + t.homeTax.perNight * nights(d), fits: n <= p.sleeps, rooms: [] };
    const rooms = Math.max(1, Math.ceil(n / Math.min(p.sleeps, perRoom))), sizes = [];
    for (let i = 0; i < rooms; i++) sizes.push(Math.floor(n / rooms) + (i < n % rooms ? 1 : 0));
    const room = (k) => {
      if (typeof price === 'number') return price;
      const steps = Object.keys(price).map(Number).sort((a, b) => a - b);
      return price[steps.find((s) => s >= k) || steps[steps.length - 1]];
    };
    return { total: sum(sizes.map(room)), fits: true, rooms: sizes };
  }

  const openOn = (t, dateId, kind) => t.places.filter((p) => p.kind === kind && p.price[dateId] != null);

  /* Everything about one trip on one weekend. `as` prices it for someone from that city even if nobody from there is coming yet. */
  function work(t, dateId, as) {
    const st = S.trips[t.id], d = byId(t.dates, dateId || st.date), count = {};
    CITIES.forEach((c) => { count[c.id] = Math.max(coming(st, c.id), c.id === as ? 1 : 0); });
    const needsBed = (c) => c !== t.home || st.join;
    const n = sum(CITIES.map((c) => count[c.id])), beds = sum(CITIES.map((c) => (needsBed(c.id) ? count[c.id] : 0)));
    const wanted = st.stay && byId(t.places, st.stay);
    let stay = wanted;
    if (!stay || stay.price[d.id] == null || !stayCost(t, stay, d, beds, st.perRoom).fits) stay = openOn(t, d.id, 'hyatt')[0];
    const bed = stayCost(t, stay, d, beds, st.perRoom);
    // Rounded first, so every figure on the page adds up to the totals beside it.
    const share = beds ? Math.round(bed.total / beds) : 0, each = {};
    CITIES.forEach((c) => {
      const fly = c.id === t.home ? 0 : Math.round(pair(t, st, d.id, c.id).price), sleep = needsBed(c.id) ? share : 0;
      each[c.id] = { fly: fly, sleep: sleep, total: fly + sleep };
    });
    return { t: t, st: st, d: d, count: count, n: n, beds: beds, wanted: wanted, stay: stay, bed: bed, each: each, total: sum(CITIES.map((c) => count[c.id] * each[c.id].total)) };
  }

  /* ---------- 5. Links to the places the prices came from ---------- */
  const flightsUrl = (t, d, f, c, n) => 'https://www.google.com/travel/flights?curr=USD&hl=en&gl=us&q=' + encodeURIComponent(
    'Flights from ' + byId(CITIES, c).name + ' to ' + t.name + ' on ' + d.start + ' through ' + d.end + (f.nonstop ? ' nonstop' : '') + ' ' + plural(n, 'passenger'));
  const googleHotelUrl = (p) => 'https://www.google.com/travel/search?q=' + encodeURIComponent(p.search);
  const hyattUrl = (p, d, guests) => 'https://www.hyatt.com/shop/rooms/' + p.code + '?checkinDate=' + d.start + '&checkoutDate=' + d.end + '&rooms=1&adults=' + guests + '&kids=0&rate=Standard';
  const airbnbUrl = (p, d, n) => 'https://www.airbnb.com/rooms/' + p.room + '?check_in=' + d.start + '&check_out=' + d.end + '&adults=' + n;

  /* ---------- 6. The address ---------- */
  function query(t) {
    const q = S.from === CITIES[0].id ? [] : ['from=' + S.from];
    if (t) {
      const st = S.trips[t.id], base = fresh(t);
      if (st.date !== base.date) q.push('when=' + st.date);
      if (CITIES.some((c) => st.people[c.id] !== base.people[c.id])) q.push('who=' + CITIES.map((c) => c.id + st.people[c.id]).join('.'));
      if (st.join) q.push('join=1');
      if (st.perRoom !== base.perRoom) q.push('room=' + st.perRoom);
      if (st.stay) q.push('stay=' + st.stay);
      const fly = Object.keys(st.fly).map((k) => {
        const at = k.split('/'), f = t.flights[at[0]][at[1]], leg = (x) => (st.fly[k][x] && st.fly[k][x] !== f[x][0].id ? st.fly[k][x] : '');
        return leg('out') || leg('back') ? k + ':' + leg('out') + ':' + leg('back') : '';
      }).filter(Boolean);
      if (fly.length) q.push('fly=' + fly.join(','));
    }
    return q.length ? '?' + q.join('&') : '';
  }
  const href = (t) => '#/' + (t ? t.id : '') + query(t);

  function readAddress() {
    const m = /^#\/([a-z]*)(?:\?(.*))?$/.exec(location.hash) || [], q = {};
    (m[2] || '').split('&').forEach((kv) => { const i = kv.indexOf('='); if (i > 0) { try { q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); } catch (err) { /* ignore a broken link part */ } } });
    if (byId(CITIES, q.from)) S.from = q.from;
    const t = byId(TRIPS, m[1]);
    if (!t) return null;
    const st = S.trips[t.id] = fresh(t);
    if (byId(t.dates, q.when)) st.date = q.when;
    (q.who || '').split('.').forEach((x) => { const w = /^([a-z]+)(\d)$/.exec(x); if (w && byId(CITIES, w[1])) st.people[w[1]] = Math.min(MOST, +w[2]); });
    st.join = q.join === '1' && !!t.home;
    if (/^[234]$/.test(q.room || '')) st.perRoom = +q.room;
    if (byId(t.places, q.stay)) st.stay = q.stay;
    (q.fly || '').split(',').forEach((x) => {
      const w = x.split(':'), k = (w[0] || '').split('/'), f = (t.flights[k[0]] || {})[k[1]];
      if (!f) return;
      const pick = {};
      if (byId(f.out, w[1])) pick.out = w[1];
      if (byId(f.back, w[2])) pick.back = w[2];
      if (pick.out || pick.back) st.fly[w[0]] = pick;
    });
    return t;
  }

  /* ---------- 7. Pieces used on both pages ---------- */
  const button = (o) => '<button type="button" id="' + o.id + '" data-a="' + o.a + '" data-v="' + esc(o.v) + '"' + (o.on == null ? '' : ' aria-pressed="' + o.on + '"') +
    (o.label ? ' aria-label="' + esc(o.label) + '"' : '') + (o.off ? ' aria-disabled="true"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + '>' + o.html + '</button>';
  const choice = (name, label, options) => '<div class="seg" role="group" aria-label="' + esc(label) + '">' + options.map((o) => button(Object.assign({ id: name + '-' + o.v }, o))).join('') + '</div>';
  const fromChoice = (name, label) => choice(name, label, CITIES.map((c) => ({ a: 'from', v: c.id, on: c.id === S.from, html: esc(c.name) })));
  const sourceLink = (s) => (s ? ' ' + ext(s[1], s[0]) : '');

  function weatherHTML(w) {
    const lo = 40, hi = 85, wet = 20, on = w.month, y = (v) => ((v - lo) / (hi - lo) * 100).toFixed(1) + '%';
    const say = (i) => MONTHS[i] + ': ' + w.months[i][0] + ' to ' + w.months[i][1] + '°F, rain on ' + plural(w.months[i][2], 'day');
    const hottest = w.months.reduce((b, m, i) => (m[1] >= w.months[b][1] ? i : b), 0), wettest = w.months.reduce((b, m, i) => (m[2] > w.months[b][2] ? i : b), 0);
    const named = (i) => i === on || i === hottest || i === wettest;
    return '<figure class="wx"><figcaption><h3>' + esc(w.title) + '</h3><p>' + esc(w.text) + '</p></figcaption>' +
      '<div class="wx-plot" role="img" aria-label="' + esc('Average night and day temperature and days with rain, by month. ' + say(on) + '. Hottest, ' + say(hottest) + '. Wettest, ' + say(wettest) + '.') + '">' +
      '<div class="wx-axis" aria-hidden="true">' + [50, 60, 70, 80].map((v) => '<span style="bottom:' + y(v) + '">' + v + '°</span>').join('') + '</div>' +
      w.months.map((m, i) => '<div class="wx-m' + (i === on ? ' is-on' : '') + '" data-wx="' + esc(say(i)) + '">' +
        '<div class="wx-temp"><i style="bottom:' + y(m[0]) + ';top:calc(100% - ' + y(m[1]) + ')">' +
          (i === on || i === hottest ? '<b class="hi">' + m[1] + '°</b>' : '') + (i === on ? '<b class="lo">' + m[0] + '°</b>' : '') + '</i></div>' +
        '<div class="wx-rain"><i style="height:' + (m[2] / wet * 100).toFixed(1) + '%">' + (named(i) && i !== hottest ? '<b>' + m[2] + '</b>' : '') + '</i></div>' +
        '<span class="wx-l' + (named(i) ? ' is-named' : '') + '">' + MONTHS[i].charAt(0) + '</span></div>').join('') + '</div>' +
      '<p class="wx-say" data-say="' + esc(say(on)) + '">' + esc(say(on)) + '</p>' +
      '<p class="wx-key"><span><i class="t"></i>Average night to day, °F</span><span><i class="r"></i>Days with rain</span></p>' +
      '<details><summary>See every month</summary><table class="mini"><thead><tr><th>Month</th><th>Night</th><th>Day</th><th>Days with rain</th></tr></thead><tbody>' +
      w.months.map((m, i) => '<tr' + (i === on ? ' class="is-on"' : '') + '><th scope="row">' + MONTHS[i] + '</th><td>' + m[0] + '°</td><td>' + m[1] + '°</td><td>' + m[2] + '</td></tr>').join('') + '</tbody></table></details>' +
      '<p class="fine">Averages for 1991 to 2020.' + sourceLink(w.source) + '</p></figure>';
  }

  function footHTML(trips) {
    return '<footer class="foot"><div class="wrap"><p>Prices were checked on ' + fmt(HUB.checked, { month: 'long', day: 'numeric', year: 'numeric' }) + ' and will change. Nothing is booked. ' +
      'Hotel prices cover the whole stay with taxes and fees. Airbnb prices add our estimate of tax.</p>' +
      '<p class="fine">Photos: ' + trips.map((t) => '<a href="' + esc(t.photo.page) + '" target="_blank" rel="noopener noreferrer">' + esc(t.name) + '</a> by ' + esc(t.photo.by) + ', ' + esc(t.photo.license)).join('; ') + '.</p>' +
      '<p class="fine"><a href="archive/index.html">Older plans</a></p></div></footer>';
  }

  const roomsText = (r) => (r.every((k) => k === r[0])
    ? plural(r.length, 'room') + (r.length === 1 ? ' for ' + r[0] : ', ' + r[0] + (r[0] === 1 ? ' person' : ' people') + ' in each')
    : r.length + ' rooms: ' + r.slice(0, -1).join(', ') + ' and ' + r[r.length - 1] + ' people');

  /* ---------- 8. Home ---------- */
  function homeHTML() {
    return '<header class="mast"><div class="wrap"><p class="eyebrow">Group trips, 2027</p><h1 id="title" tabindex="-1">Where should we go?</h1>' +
      '<p class="lead">Pick one trip for March, and say if you’re in for Mexico City in October. Choose where you’d fly from to see your flights and your cost.</p>' +
      '<div class="ask"><p id="from-l">I’m flying from</p><div data-r="from"></div></div></div></header>' +
      '<main id="main" class="wrap home">' + HUB.groups.map((g) => {
        const trips = TRIPS.filter((t) => t.group === g.id), wx = trips.length === 1 && trips[0].weather;
        return '<section class="group" aria-labelledby="g-' + g.id + '"><h2 id="g-' + g.id + '">' + esc(g.title) + '</h2><p class="sub">' + esc(g.text) + '</p><div class="cards">' +
          trips.map(cardHTML).join('') + (wx ? '<div class="panel">' + weatherHTML(wx) + '</div>' : '') + '</div></section>';
      }).join('') +
      '<section class="group" aria-labelledby="g-cost"><h2 id="g-cost">What each person would pay</h2><p class="sub">Flights plus a share of the place to stay, with the suggested picks. The New York column assumes one person joins from there.</p><div data-r="table"></div></section>' +
      '</main>' + footHTML(TRIPS);
  }

  function cardHTML(t) {
    return '<article class="tcard" style="--c:' + t.color + '"><div class="tcard-photo"><img src="' + esc(t.photo.src) + '" alt="" style="object-position:' + t.photo.at + '" decoding="async" referrerpolicy="no-referrer">' +
      '<div><h3>' + esc(t.name) + '</h3><p>' + esc(inOrder(t).map(range).join(' or ')) + '</p></div></div>' +
      '<p class="tcard-pitch">' + esc(t.pitch) + '</p><div class="tcard-body" data-r="card-' + t.id + '"></div></article>';
  }

  function cardBody(t) {
    const w = work(t), me = w.each[S.from], local = S.from === t.home;
    const p = local ? null : pair(t, w.st, w.d.id, S.from);
    const line = (k, text, price) => '<div class="line"><dt>' + k + '</dt><dd>' + text + '</dd><dd class="num">' + price + '</dd></div>';
    return '<dl>' +
      line('When', esc(fullDay(w.d.start) + ' to ' + fullDay(w.d.end)), '') +
      (local ? line('Fly', 'You live there', '$0')
        : line('Fly', esc(p.out.airline + ', ' + shortDay(w.d.start) + ' ' + p.out.leave + '. Home ' + (p.back.airline === p.out.airline ? '' : 'on ' + p.back.airline + ', ') + shortDay(w.d.end) + ' ' + p.back.leave), money(me.fly))) +
      (me.sleep || !local ? line('Stay', esc(w.stay.name + (w.bed.rooms.length ? ', ' + plural(w.bed.rooms.length, 'room') + ' for ' + w.beds : '')), money(me.sleep)) : line('Stay', 'At home', '$0')) +
      '</dl><div class="stub"><p><span>You’d pay about</span><b class="num">' + money(me.total) + '</b></p><p><span>All ' + w.n + ' together</span><b class="num sm">' + money(w.total) + '</b></p>' +
      '<a class="btn" id="go-' + t.id + '" href="' + href(t) + '">See flights and places to stay</a></div>';
  }

  function tableHTML() {
    const cell = (c, v, small) => '<td class="num' + (c === S.from ? ' is-me' : '') + '" data-l="' + esc(c ? byId(CITIES, c).short : 'Everyone') + '">' + v + (small ? '<small>' + small + '</small>' : '') + '</td>';
    return '<table class="cost"><thead><tr><th scope="col">Trip</th>' + CITIES.map((c) => '<th scope="col" class="num' + (c.id === S.from ? ' is-me' : '') + '">' + esc(c.name) + '</th>').join('') + '<th scope="col" class="num">Everyone</th></tr></thead><tbody>' +
      TRIPS.map((t) => inOrder(t).map((d) => {
        const all = work(t, d.id);
        return '<tr><th scope="row">' + esc(t.name) + '<small>' + range(d) + '</small></th>' +
          CITIES.map((c) => { const e = work(t, d.id, c.id).each[c.id]; return cell(c.id, money(e.total), c.id === t.home && !e.total ? 'local' : ''); }).join('') +
          cell('', money(all.total), 'for ' + all.n) + '</tr>';
      }).join('')).join('') + '</tbody></table>';
  }

  /* ---------- 9. One trip ---------- */
  function tripHTML(t) {
    return '<div class="trip" style="--c:' + t.color + '"><header class="hero"><img src="' + esc(t.photo.src) + '" alt="" style="object-position:' + t.photo.at + '" referrerpolicy="no-referrer"><div class="wrap">' +
      '<a class="back" data-r="back" href="#/"><span aria-hidden="true">←</span> All trips</a><p class="eyebrow">' + esc(inOrder(t).map(range).join(' or ')) + '</p><h1 id="title" tabindex="-1">' + esc(t.name) + '</h1><p class="lead">' + esc(t.pitch) + '</p></div></header>' +
      '<main id="main" class="wrap layout"><aside class="side panel" data-r="side" aria-label="Your cost"></aside><div class="col">' +
      '<section class="panel" data-r="flights" aria-labelledby="h-fly"></section>' +
      '<section class="panel" data-r="stays" aria-labelledby="h-stay"></section>' +
      (t.weather ? '<section class="panel">' + weatherHTML(t.weather) + '</section>' : '') +
      '<section class="panel" aria-labelledby="h-know"><h2 id="h-know">Good to know</h2><ul class="facts">' + t.facts.map((f) => '<li>' + esc(f.text) + sourceLink(f.source) + '</li>').join('') +
      '</ul></section></div></main><div class="bar" data-r="bar"></div></div>' + footHTML([t]);
  }

  function sideHTML(w) {
    const t = w.t, me = w.each[S.from], local = S.from === t.home;
    const when = t.dates.length > 1
      ? choice('when', 'Weekend', inOrder(t).map((d) => ({ a: 'date', v: d.id, on: d.id === w.d.id, html: esc(range(d)) })))
      : '<p class="fixed">' + esc(fullDay(w.d.start) + ' to ' + fullDay(w.d.end)) + ', ' + plural(nights(w.d), 'night') + '</p>';
    const row = (c) => {
      const n = w.count[c.id], least = c.id === S.from ? 1 : 0, home = c.id === t.home;
      const note = home && !w.st.join ? 'live there' : n ? money(w.each[c.id].total) + ' each' : c.id === t.maybe ? 'maybe one' : 'nobody yet';
      return '<li><span><b>' + esc(c.name) + '</b><small>' + note + '</small></span><span class="step">' +
        button({ id: 'sub-' + c.id, a: 'sub', v: c.id, html: '−', label: 'One fewer from ' + c.name, off: n <= least }) + '<output aria-label="' + esc(people(n) + ' from ' + c.name) + '">' + n + '</output>' +
        button({ id: 'add-' + c.id, a: 'add', v: c.id, html: '+', label: 'One more from ' + c.name, off: n >= MOST }) + '</span></li>';
    };
    return '<div class="ctl"><h2>When</h2>' + when + (w.d.note ? '<p class="fine">' + esc(w.d.note) + '</p>' : '') + '</div>' +
      '<div class="ctl"><h2>I’m flying from</h2>' + fromChoice('side', 'City you fly from') + '</div>' +
      '<div class="total" aria-live="polite"><span>You’d pay about</span><b class="num">' + money(me.total) + '</b><small>' +
        (local && !me.sleep ? 'You live there, so no flight and no room.' : (local ? 'No flight' : 'Flights ' + money(me.fly)) + ' + place to stay ' + money(me.sleep)) + '</small></div>' +
      '<div class="ctl"><h2>Who’s coming</h2><ul class="who">' + CITIES.map(row).join('') + '</ul><p class="sumline"><span>All ' + w.n + ' together</span><b class="num">' + money(w.total) + '</b></p></div>' +
      '<button type="button" class="btn" id="copy" data-a="copy">Copy my pick for the group chat</button>';
  }

  function flightRow(leg, f, x, chosen, other, first) {
    const on = x.id === chosen.id, price = leg === 'out' ? fare(f, x, other) : fare(f, other, x), now = leg === 'out' ? fare(f, chosen, other) : fare(f, other, chosen);
    return '<label class="row flight' + (on ? ' is-on' : '') + '"><input type="radio" name="' + leg + '" id="' + leg + '-' + x.id + '" value="' + x.id + '" data-p="' + leg + '"' + (on ? ' checked' : '') + '>' +
      '<span class="row-main"><span class="times num">' + esc(x.leave) + ' <i aria-label="to">→</i> ' + esc(x.land) + (x.nextDay ? ' <small>next day</small>' : '') + '</span>' +
      '<small>' + esc(x.airline) + ' · ' + esc(AIRPORT[x.airport] || x.airport) + ' · ' + (x.via ? '1 stop in ' + esc(x.via) : 'nonstop') + ', ' + esc(x.time).replace(/ /g, '&nbsp;') + '</small>' + (x.note ? '<small>' + esc(x.note) + '</small>' : '') +
      (first || x.bag === false ? '<span class="tags">' + (first ? '<i class="tag good">Suggested</i>' : '') + (x.bag === false ? '<i class="tag">No carry-on</i>' : '') + '</span>' : '') + '</span>' +
      '<span class="row-price num">' + (on ? '<b>' + money(price) + '</b><small>round trip</small>' : '<b class="diff">' + change(price - now) + '</b>') + '</span></label>';
  }

  function flightsHTML(w) {
    const t = w.t, c = byId(CITIES, S.from), head = '<header class="head"><div><h2 id="h-fly">Flights from ' + esc(c.name) + '</h2>';
    if (c.id === t.home) {
      return head + '<p class="sub">You live there, so there is nothing to book. Pick another city to see how everyone else gets in.</p></div></header>' + fromChoice('fly', 'City the flights leave from');
    }
    const p = pair(t, w.st, w.d.id, c.id), n = w.count[c.id], f = p.f;
    const list = (leg, rows, chosen, other) => rows.map((x, i) => flightRow(leg, f, x, chosen, other, i === 0)).join('');
    const nobag = f.out.concat(f.back).some((x) => x.bag === false);
    return head + '<p class="sub">' + money(p.price) + ' round trip each' + (n > 1 ? ', ' + money(p.price * n) + ' for all ' + n : '') + '.</p></div></header>' + fromChoice('fly', 'City the flights leave from') +
      '<fieldset><legend>Out on ' + weekday(w.d.start) + ', ' + monthDay(w.d.start) + '</legend>' + list('out', f.out, p.out, p.back) + (f.note ? '<p class="fine">' + esc(f.note) + '</p>' : '') + '</fieldset>' +
      '<fieldset><legend>Home on ' + weekday(w.d.end) + ', ' + monthDay(w.d.end) + '</legend>' + list('back', f.back, p.back, p.out) + '</fieldset>' +
      '<p class="fine">' + (f.level === 'high' ? 'Google rates these fares high for this route right now, so they may come down. ' : '') +
      (nobag ? '“No carry-on” fares charge extra for one, about $50 each way on United. ' : '') + ext(flightsUrl(t, w.d, f, c.id, n), 'Check on Google Flights') + '</p>';
  }

  function stayRow(w, p, first) {
    const d = w.d, c = stayCost(w.t, p, d, w.beds, w.st.perRoom), on = p.id === w.stay.id, hotel = p.kind === 'hyatt';
    const beds = p.beds && typeof p.beds === 'object' ? p.beds[d.id] : p.beds, flex = p.flex && p.flex[d.id], points = p.points && p.points[d.id], until = p.cancel && p.cancel[d.id];
    const facts = hotel ? [roomsText(c.rooms), beds, p.breakfast ? 'free breakfast' : ''] : ['sleeps ' + p.sleeps, plural(p.bedrooms, 'bedroom'), plural(p.beds, 'bed'), plural(p.baths, 'bath')];
    const cancel = hotel
      ? (!flex ? '' : flex[0] == null || flex[0] === p.price[d.id] ? 'Free to cancel until ' + flex[1] + '.' : 'To be able to cancel until ' + flex[1] + ', it’s ' + money(flex[0]) + ' a room instead of ' + money(p.price[d.id]) + '.')
      : (until ? 'Free to cancel before ' + until + '.' : 'No free cancellation shown.');
    const links = hotel ? ext(googleHotelUrl(p), 'Price on Google') + ext(hyattUrl(p, d, Math.max.apply(null, c.rooms)), 'Book at Hyatt') : ext(airbnbUrl(p, d, Math.min(w.beds, p.sleeps)), 'See it on Airbnb');
    return '<div class="row stay' + (on ? ' is-on' : '') + (c.fits ? '' : ' is-off') + '"><label><input type="radio" name="stay" id="stay-' + p.id + '" value="' + p.id + '" data-p="stay"' + (on ? ' checked' : '') + (c.fits ? '' : ' disabled') + '>' +
      '<span class="row-main"><b>' + esc(p.name) + '</b>' + (first ? '<span class="tags"><i class="tag good">Suggested</i></span>' : '') + '</span>' +
      '<span class="row-price num">' + (c.fits ? '<b>' + money(c.total / w.beds) + '</b><small>each</small><small>' + money(c.total) + ' for ' + (w.beds === 1 ? 'you' : 'all ' + w.beds) + '</small>' : '<small>Too small for ' + w.beds + '</small>') + '</span>' +
      '<span class="row-more"><small>' + esc(p.area) + (p.rating ? ' · <span class="num">★ ' + p.rating.toFixed(hotel ? 1 : 2).replace(/0$/, hotel ? '0' : '') + ' (' + p.reviews + ')</span>' : '') + '</small>' +
      '<small>' + facts.filter(Boolean).map(esc).join(' · ') + '</small>' + (p.note ? '<small>' + esc(p.note) + '</small>' : '') +
      '<small>' + cancel + (points ? ' Or ' + NF.format(points) + ' Hyatt points a room per night, as of ' + monthDay(HUB.pointsChecked) + '.' : '') + '</small></span></label>' +
      '<p class="links">' + links + '</p></div>';
  }

  function staysHTML(w) {
    const t = w.t, home = t.home && byId(CITIES, t.home), guests = home ? w.count[t.home] : 0;
    const join = home ? '<label class="switch"><input type="checkbox" id="join" data-p="join"' + (w.st.join ? ' checked' : '') + '><i></i><span>' +
      (S.from === t.home ? (guests === 1 ? 'I’d' : 'We’d') + ' stay with the group too' : 'The ' + guests + ' from ' + esc(home.name) + ' stay' + (guests === 1 ? 's' : '') + ' with the group too') + '</span></label>' : '';
    const head = '<h2 id="h-stay">Where to stay</h2>';
    if (!w.beds) return head + '<p class="sub">Nobody needs a bed yet. Add people under “Who’s coming”.</p>' + join;
    const list = (kind, title, sub) => {
      const all = openOn(t, w.d.id, kind), cost = (p) => stayCost(t, p, w.d, w.beds, w.st.perRoom);
      const rows = all.slice(0, 1).concat(all.slice(1).sort((a, b) => cost(b).fits - cost(a).fits || cost(a).total - cost(b).total));
      const open = more[t.id + kind] || rows.length <= 4, shown = open ? rows : rows.filter((p, i) => i < 3 || p.id === w.stay.id), left = rows.length - shown.length;
      return '<fieldset><legend>' + title + '</legend>' + (sub ? '<p class="fine">' + sub + '</p>' : '') + shown.map((p) => stayRow(w, p, p === all[0] && cost(p).fits)).join('') +
        (left ? button({ id: 'more-' + kind, a: 'more', v: kind, html: 'Show ' + left + ' more', cls: 'btn ghost' }) : '') + '</fieldset>';
    };
    const caps = [4, 3, 2].filter((k) => k <= Math.max.apply(null, t.hotels.map((h) => h.sleeps)) && (k < 4 || t.perRoom === 4));
    const swapped = w.wanted === w.stay || !w.wanted ? '' : '<p class="note">' + esc(w.wanted.name) + (w.wanted.price[w.d.id] == null ? ' isn’t available that weekend' : ' is too small for ' + w.beds) + ', so this shows ' + esc(w.stay.name) + '.</p>';
    return '<header class="head"><div>' + head + '<p class="sub">For ' + people(w.beds) + ', ' + plural(nights(w.d), 'night') + '. Pick one and the totals follow.</p></div></header>' + swapped + join +
      list('hyatt', 'Hyatt hotels', 'Price for the whole stay with taxes and fees. Google opens without our dates, so set ' + range(w.d) + ' there.') +
      '<div class="inline"><span id="room-l">Most people in a hotel room</span>' + choice('room', 'Most people in a hotel room', caps.map((k) => ({ a: 'room', v: k, on: k === w.st.perRoom, html: String(k) }))) + '</div>' +
      (w.st.perRoom === 2 && t.perRoom === 4 ? '<p class="fine">These are prices for up to four in a room. With two, Hyatt often charges a little less.</p>' : '') +
      list('airbnb', 'Airbnbs', 'One place for the whole group. Includes Airbnb’s fees and our estimate of tax. ' + ext(t.homeTax.url, 'Tax rules'));
  }

  const barHTML = (w) => '<div class="wrap"><p><span>You</span><b class="num">' + money(w.each[S.from].total) + '</b></p><p><span>All ' + w.n + '</span><b class="num">' + money(w.total) + '</b></p><button type="button" class="btn" id="copy-bar" data-a="copy">Copy my pick</button></div>';

  /* What "Copy my pick" puts on the clipboard: short enough for a group text. */
  function pickText(w) {
    const t = w.t, me = w.each[S.from], local = S.from === t.home, p = local ? null : pair(t, w.st, w.d.id, S.from);
    return [
      t.name + ', ' + range(w.d) + ': I’m in' + (local ? '. I live there.' : ', flying from ' + byId(CITIES, S.from).name + '.'),
      local ? '' : 'Flights: ' + p.out.airline + ' ' + shortDay(w.d.start) + ' ' + p.out.leave + ', home ' + (p.back.airline === p.out.airline ? '' : 'on ' + p.back.airline + ' ') + shortDay(w.d.end) + ' ' + p.back.leave + ' (' + money(me.fly) + ')',
      me.sleep ? 'Stay: ' + (w.stay.kind === 'airbnb' ? 'Airbnb, ' : '') + w.stay.name + ' (' + money(me.sleep) + ' each)' : '',
      me.total ? 'About ' + money(me.total) + ' for me.' : '',
      /^https?:/.test(location.protocol) && !/^(localhost|127\.|\[::1\])/.test(location.hostname) ? location.href : ''   // no link friends could not open
    ].filter(Boolean).join('\n');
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

  /* ---------- 10. Drawing ---------- */
  let trip = null, drawn = {};
  function paint(name, html) {
    const el = app.querySelector('[data-r="' + name + '"]');
    if (!el || drawn[name] === html) return;
    drawn[name] = html;
    el.innerHTML = html;
  }

  /* Redraw only the parts that changed, and keep the keyboard focus where it was. */
  function update() {
    const focus = document.activeElement && document.activeElement.id;
    if (trip) {
      const w = work(trip);
      paint('side', sideHTML(w)); paint('flights', flightsHTML(w)); paint('stays', staysHTML(w)); paint('bar', barHTML(w));
      app.querySelector('[data-r="back"]').setAttribute('href', href(null));
    } else {
      paint('from', choice('from', 'City you fly from', CITIES.map((c) => ({ a: 'from', v: c.id, on: c.id === S.from, html: '<b>' + esc(c.name) + '</b><small>' + esc(c.airports) + '</small>' }))));
      TRIPS.forEach((t) => paint('card-' + t.id, cardBody(t)));
      paint('table', tableHTML());
    }
    if (focus && (!document.activeElement || document.activeElement.id !== focus)) { const el = document.getElementById(focus); if (el) el.focus({ preventScroll: true }); }
    const url = href(trip);
    if (location.hash !== url && !(url === '#/' && !location.hash)) { try { history.replaceState(null, '', url); } catch (err) { /* some browsers refuse this for files */ } }
  }

  /* On a phone the total follows along at the bottom once the cost card has scrolled away. */
  let watcher = null;
  function watchBar() {
    if (watcher) watcher.disconnect();
    watcher = null;
    const side = app.querySelector('.side'), bar = app.querySelector('.bar');
    if (!side) return;
    if (!('IntersectionObserver' in window)) { bar.classList.add('is-up'); return; }
    watcher = new IntersectionObserver((seen) => bar.classList.toggle('is-up', !seen[seen.length - 1].isIntersecting));
    watcher.observe(side);
  }

  function show(first) {
    if (OLD.test(location.hash)) { location.replace('archive/index.html' + location.hash); return; }
    trip = readAddress();
    drawn = {};
    app.innerHTML = trip ? tripHTML(trip) : homeHTML();
    document.title = trip ? trip.name + ', ' + (trip.group === 'march' ? 'March' : 'October') + ' 2027' : 'Where should we go? Group trips, 2027';
    update();
    watchBar();
    if (!first) { window.scrollTo(0, 0); const h = document.getElementById('title'); if (h) h.focus({ preventScroll: true }); }
  }

  document.addEventListener('click', (e) => {
    // Links between pages are followed here, because inside a previewer's frame the browser would resolve them against the outer page.
    const link = e.target.closest && e.target.closest('a[href^="#/"]');
    if (link && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) { e.preventDefault(); location.hash = link.getAttribute('href'); return; }
    const b = e.target.closest && e.target.closest('[data-a]');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-a'), v = b.getAttribute('data-v'), st = trip && S.trips[trip.id];
    if (a === 'skip') { const m = document.getElementById('title'); if (m) m.focus(); return; }
    if (a === 'copy') {
      if (!b.hasAttribute('data-label')) b.setAttribute('data-label', b.textContent);   // so a second press does not keep "Copied"
      copyText(pickText(work(trip))).then((ok) => { b.textContent = ok ? 'Copied. Paste it in the chat.' : 'Copying didn’t work'; setTimeout(() => { b.textContent = b.getAttribute('data-label'); }, 2500); });
      return;
    }
    if (a === 'from') S.from = v;
    else if (a === 'date') st.date = v;
    else if (a === 'room') st.perRoom = +v;
    else if (a === 'add' || a === 'sub') st.people[v] = coming(st, v) + (a === 'add' ? 1 : -1);
    else if (a === 'more') more[trip.id + v] = true;
    update();
  });

  document.addEventListener('change', (e) => {
    const p = e.target.getAttribute && e.target.getAttribute('data-p'), st = trip && S.trips[trip.id];
    if (!p || !st) return;
    if (p === 'stay') st.stay = e.target.value;
    else if (p === 'join') st.join = e.target.checked;
    else { const k = st.date + '/' + S.from; st.fly[k] = Object.assign({}, st.fly[k]); st.fly[k][p] = e.target.value; }
    update();
  });

  /* Weather: pointing at or tapping a month reads it out under the chart. */
  ['pointerover', 'pointerout'].forEach((type) => document.addEventListener(type, (e) => {
    const m = e.target.closest && e.target.closest('[data-wx]'), say = m && m.closest('.wx').querySelector('.wx-say');
    if (say) say.textContent = type === 'pointerover' ? m.getAttribute('data-wx') : say.getAttribute('data-say');
  }));

  window.addEventListener('hashchange', () => show(false));
  show(true);
})();
