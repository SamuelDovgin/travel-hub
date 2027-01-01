# Data format: `data/plans.js` and `data/trip-*.js`

`data/plans.js` is a plain (classic) script that sets one global, `window.TRAVEL_HUB`. Each trip is its own file that adds itself to
`TRAVEL_HUB.trips`, and `index.html` loads them right after `plans.js`. Nothing is fetched, so the page works straight from disk.

```
TRAVEL_HUB = {
  checked: 'YYYY-MM-DD',                                     // when prices were last checked, shown at the bottom of every page
  cities:  [{ id: 'chi' | 'sf' | 'ny', name, short, airports }],   // the first one is the starting choice
  groups:  [{ id, title, text }],                            // headings on the home page, in order
  pointsChecked: 'YYYY-MM-DD',                               // when Hyatt points were last confirmed
  trips:   [Trip]
}

Trip = {
  id,                       // used in the address (#/nola), so keep it once a link has been sent
  group, name, color, pitch,
  home?:   city id,         // people from here need no flight, and no bed unless the switch is on
  maybe?:  city id,         // shown as "maybe one" while nobody from there is coming
  people:  { chi: 4, sf: 2, ny: 0 },                         // who is expected; visitors can change it
  perRoom: 4,               // most people in a hotel room to start with
  photo:   { src, page, by, license, at },                   // `at` is the CSS object-position
  dates:   [{ id, start: 'YYYY-MM-DD', end, note? }],         // the first one is the suggestion
  flights: { [date id]: { [city id]: Flights } },            // leave out `home`
  hotels:  [Hotel],
  homes:   [Home],
  homeTax: { rate: 0.1675, perNight: 20.5, url },            // estimated tax on an Airbnb
  weather?: { month: 9, title, text, months: [[night °F, day °F, days with rain] x 12], source: [label, url] },  // month 0 is January
  facts:   [{ text, source?: [label, url] }]                 // "Good to know"
}

Flights = {
  party,                    // how many people the prices below are for
  nonstop?: true,           // the Google Flights link asks for nonstops only
  level?:   'high',         // Google called these fares high for the route
  note?, out: [Flight], back: [Flight],
  rounds?: { 'aeromexico-345pm+aeromexico-650pm': 2828 }     // round-trip total for a pair, when it is not just the two added up
}

Flight = { leave: '4:03 PM', land, airline, airport: 'ORD', time: '2h 30m', total, via?: 'Denver', bag?: false, nextDay?: true, note? }

Hotel = { code, name, search, area, rating?, reviews?, sleeps, beds, breakfast?: true, note?,
          price: { [date id]: 566 }, flex?: { [date id]: [661, 'Mar 8'] }, points?: { [date id]: 15000 } }

Home  = { room, name, listing, area, rating, reviews, sleeps, bedrooms, beds, baths, note?,
          price: { [date id]: 1138 }, cancel?: { [date id]: 'Feb 10' } }
```

## Field notes

- **The first row wins.** The first flight out, the first flight back, the first hotel and the first home are the suggestions. The page lists the
  other places to stay by price.
- **Flight `total`** is one way for the whole `party`, as Google shows it. `bag: false` means the fare has no carry-on. `via` marks a one-stop.
- **Flight ids** are made by the page: the airline and the departure time, such as `american-403pm`. They are used in `rounds` and in shared links.
- **Hotel `price`** is one room for the whole stay with taxes and fees. Use a number when it is the same for any number of people, or
  `{ 2: 649, 3: 777 }` when it depends on how many share the room.
- **Hotel `code`** is Hyatt's own hotel code (the link to hyatt.com uses it). **`search`** is what to type into Google Hotels.
- **`beds`** is text, or `{ [date id]: text }` when the cheapest room differs by weekend.
- **`flex`** is the cheapest rate that can be cancelled, and the last free day. Use `[null, 'Oct 19']` when the normal price already allows it.
- **`points`** is per room per night, only where a room on points was seen on hyatt.com.
- **Home `price`** is the whole place for the whole stay, before tax. Leave a weekend out if the home was not offered then.
- **`listing`** is the title on Airbnb, kept so the home can be found again if the link changes.
