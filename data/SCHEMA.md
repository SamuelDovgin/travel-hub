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
  perRoom: 2,               // most people in a hotel room. Above 2 the page shows how the group splits and lets people change it; at 2 it leaves rooms out
  photo:   { src, page, by, license, at },                   // `at` is the CSS object-position
  dates:   [{ id, start: 'YYYY-MM-DD', end }],                // the first one is the suggestion
  why?:    [[city id, 'it’s the flight home. ...']],         // reasons the two weekends cost different amounts, each read after "From Chicago".
                                                             // [null, text] is a reason that is the same from everywhere
  flights: { [date id]: { [city id]: Flights } },            // leave out `home`
  hotelNote?: text,         // added to the line above the hotels when paying cash
  hotels:  [Hotel],
  homeNote?: text,          // added to the line above the Airbnbs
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

Flight = { leave: '4:03 PM', land, airline, airport: 'ORD', there?: 'LGA', time: '2h 30m', total, via?: 'Denver', bag?: false, nextDay?: true, note? }

Hotel = { code, name, search, area, rating?, reviews?, sleeps, beds, breakfast?: true, note?,
          price: { [date id]: 546 }, member?: { [date id]: 521 }, flex?: { [date id]: [638, 'Mar 8'] }, points?: { [date id]: 30000 } }

Home  = { room, name, listing, area, rating, reviews, sleeps, bedrooms, beds, baths, note?,
          price: { [date id]: 1138 }, cancel?: { [date id]: 'Feb 10' } }
```

## Field notes

- **The first row wins.** The first flight out, the first flight back, the first hotel and the first home are the suggestions. The page lists the
  other places to stay by price.
- **Flight `total`** is one way for the whole `party`, as Google shows it. `bag: false` means the fare has no carry-on. `via` marks a one-stop.
- **Flight `airport`** is the one in the traveler's city, in both directions. **`there`** is the one in the trip's city, for a city with more than one.
- **Flight ids** are made by the page: the airline and the departure time, such as `american-403pm`. They are used in `rounds` and in shared links.
- **Hotel `price`** is one room for the whole stay with taxes and fees. Use a number when it is the same for any number of people, or
  `{ 2: 649, 3: 777 }` when it depends on how many share the room.
- **Hotel `code`** is Hyatt's own hotel code (the link to hyatt.com uses it). **`search`** is what to type into Google Hotels. Open
  the link once: if Google shows a list instead of the hotel, add the street address.
- **`beds`** is text, or `{ [date id]: text }` when the cheapest room differs by weekend.
- **`flex`** is the cheapest rate that can be cancelled, and the last free day. Use `[null, 'Oct 19']` when the normal price already allows it.
- **`member`** marks a `price` that only World of Hyatt members get, and holds the price Google shows without it. The row then says so and links to Hyatt.
- **`sleeps`** is the most people the room behind `price` takes: 2 for the March hotels, which are priced for two people.
- **`points`** is one standard room for the **whole stay**, as hyatt.com's points calendar totals it. `null` means it showed none left; leave the date out
  if it was not checked. `{ 2: 13500 }` means points only buy a room for that many people. A hotel without a number can't be picked when paying in points.
- **`why`** sits behind the "Why?" buttons, which show only where the weekends cost different amounts. The page works out the table beside it from the prices, so keep numbers that could go stale out of the text.
- **Home `price`** is the whole place for the whole stay, before tax. Leave a weekend out if the home was not offered then.
- **`listing`** is the title on Airbnb, kept so the home can be found again if the link changes.
