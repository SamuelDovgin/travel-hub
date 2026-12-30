# Data format: `data/plans*.js`

`data/plans.js` is a plain (classic) script that sets one global with the page header and the groups. The trips live in one file
per group (`plans-mlk.js`, `plans-ski.js`, `plans-march.js`), each a classic script that pushes onto `window.TRAVEL_HUB.plans`;
`index.html` loads them right after `plans.js`. Open `index.html` and it renders whatever is here. Nothing is fetched, so it
works straight from disk.

```js
// data/plans.js
window.TRAVEL_HUB = {
  meta:   { ... },
  groups: [ ... ],
  plans:  []
};

// data/plans-mlk.js (and the other group files)
window.TRAVEL_HUB.plans.push( { ...plan... }, { ...plan... } );
```

`dev/demo-data.js` has the same shape but sets `window.TRAVEL_HUB_DEMO`. It is invented sample data that only loads with
`index.html?demo=1`, and it never touches the real data.

## Shape

```
window.TRAVEL_HUB = {
  meta: { title, subtitle, travelers: 4, origin: "Chicago (ORD / MDW)", updated: "YYYY-MM-DD", rules: [string], notes: [string],
          hyattNote? },
  groups: [{ id, label, dates, blurb }],
  plans: [{
    id, group, destination, state, emoji, accent, tagline,
    mode: "fly" | "drive",
    status: "pending" | "partial" | "ready",
    dates: { start, end, nights, label },
    checked: "YYYY-MM-DD" | null,
    airports: { origin: [..], dest: [..] },
    weekendScan: [{ label, start, end, bestRoundTrip, airline, note, chosen }],     // optional
    flights: { outbound: [Flight], return: [Flight] },
    drive: { miles, oneWayHours, gasPerCar, tollsPerCar, cars, note },              // drive mode only
    lodging: [Lodging],
    extras: [Extra],
    picks: [{ id, label, outbound, return, lodging, rooms: 1 | 2, pay: "cash" | "points", extras: [extraId], why }],
    verdict, notes: [string], sources: [{ label, url }], hyattNote?
  }]
}

Flight  = { id, airline, flightNo, from, to, depart: "13:05", arrive: "15:22", nextDay?, duration: "2h 17m",
            price, fare, carryOnFee, bagNote?, chasePoints?, source, url?, tags: [], note? }

Lodging = { id, name, brand?, area, stars, rating (0-5), ratingCount?, source, roomType, sleeps, perNight, totalPerRoom, package?,
            refundable: true | false | null, cancellation?, points?: { program, perNight, total, cashCopay?, note? },
            award?: { status: "open" | "unchecked" | "suite" | "none", room?, checked?: "YYYY-MM-DD", category?, miles?,
                      breakfast? },
            tags: [], pros: [], cons: [], note?, url? }

Extra   = { id, label, perPerson, packagePerPerson?, qty, optional, defaultOn, note? }
```

**Packages.** A lodging or tier row with `package: true` is sold with cheaper add-ons (Granite Peak's Ski & Stay). While such a
hotel is selected, an extra with `packagePerPerson` uses that price instead of `perPerson`.

**Price links.** Every hotel price gets a link. A lodging `url` is the page the price was read from; Chase rows need none (the page
links the portal). The page builds each Google link from the hotel's name, so a saved Google Hotels `url` (tiers included) is
replaced by the built one. After adding a hotel, open its link: if Google Hotels comes up empty or shows a generic city list, add
it to `TRAVEL_HUB.searchFixes` in `data/plans.js` (working search words, or `null` for a plain Google search).

## Tier lists (`data/tiers.js`)

Loaded after the group files. It sets `window.TRAVEL_HUB.tierMeta = { checked: "YYYY-MM-DD" }` and adds `tiers: [Tier]` to each plan
by id. A plan with no `tiers` simply shows no tier panel.

```
Tier = { hotel, area, rooms: 1 | 2, tier: "S" | "A" | "B" | "C" | "D" | "F", totalStay, nightly, rating, reviews,
         beds, why, score?, breakfast?, miles?, package?, url? }
```

A plan whose list was checked on another day than `tierMeta.checked` gets its own `tiersChecked: "YYYY-MM-DD"`.

`totalStay` is all rooms and all nights, all-in (estimated). `nightly` is per room. Entries missing a name, a total, a valid
room count or a valid letter are dropped.

## Guest reviews (`data/reviews.js`)

Loaded after `data/plans.js`. It sets `window.TRAVEL_HUB.reviews`; a plan with no matching city shows no review panel.

```
reviews = { checked: "YYYY-MM-DD", cities: [ { id, label, plans: [planId], hotels: [ReviewHotel] } ] }
ReviewHotel = { name, match: [string],                    // match = the hotel's names in lodging rows and tier lists
                sites: { google | tripadvisor | tripcom | priceline | ihg: [score, count, scale?] },  // scale defaults to 5
                breakfast?: { free, good, mixed, poor, newest, span, served, gripe },  // counts of recent breakfast reviews
                breakfastQuick?: "Good" | "Mixed" | "Weak", breakfastNote? }        // a lighter, unranked mark
```

- The page computes the overall score (average of the sites scaled to 5, weighted by count) and the breakfast score
  `(good + mixed / 2) / count`, graded S 90%+, A 75%+, B 60%+, C 45%+, else D. Do not store computed scores.
- A city with graded free breakfasts gets the breakfast ranking; other cities get the best-reviewed list.
- A row's price is the plan's lodging row whose `name` is in `match` (and sleeps 4), else the cheapest 1-room tier entry.
- Paraphrase reviews. Do not paste review text.

## Booking-site rates (`data/quotes.js`)

It sets `window.TRAVEL_HUB.quotes`, keyed by plan id. A plan with an entry gets a "Booking-site rates" panel.

```
quotes[planId] = { checked, sites: [{ id, label }], notes: [string],
  rows: [{ hotel, lodging?, guests, note?, rates: { <siteId>: Rate } }] }
Rate = { nr?, flex?, until?, memberNr?, memberFlex?, unsure?, note?, url? }   // all-in, one room, the whole stay
```

`nr` is non-refundable, `flex` free cancellation (`until` is its cancel-by date). `guests` below the traveler count means a
room that is booked twice. `lodging` names a lodging row; when that row is a package, its price shows under the hotel name.
`unsure` keeps a rate out of "lowest" (for example, bed type not guaranteed). Member prices never count as lowest. A site
labeled `Chase Travel` needs no `url`. Priceline and Super.com links carry the dates.

## Field notes

**Money.** Plain USD numbers, not strings. Flight `price` is per person, one way. Lodging `totalPerRoom` is the whole stay for
one room. In this archive it is **all-in** (taxes and mandatory fees): Chase rows use the portal's all-in total, and Hyatt, Google
Hotels and Granite Peak rows use the quoted nightly rate × nights × a local tax factor (NYC 14.75% + $3.50 a night, New Orleans 17%,
San Francisco 16%, Wausau 13%), flagged in `note` as an estimate. `perNight` is display only; if `totalPerRoom` is missing the page uses
`perNight × nights` and labels it "est., before tax". The exact formulas are in the README ("How the numbers work").

**Dates and times.** Dates are ISO `"YYYY-MM-DD"`. `dates.label` is free text shown as written (for example
`"Fri Jan 15 – Mon Jan 18"`); if you leave it out the page builds one from `start`/`end`. `nights` is derived from `start`/`end` when
missing. A plan with no `dates.start` but a `weekendScan` row marked `chosen: true` takes its dates from that row. For a March
plan that is still being scanned, leave `start`/`end` as `null` and write something like `"Fri–Sun in March (weekend TBD)"` in `label`.
Times are `"13:05"` or `"1:05 PM"`; `nextDay: true` prints "+1". `duration` accepts `"2h 17m"`, `"2:17"` or minutes as a number.
Flights are always shown as nonstop, so only put nonstop options in the lists.

**Flights.** `carryOnFee` is the extra cost per person, one way, to bring a carry-on when the fare excludes it (`0` if included).
The page adds it to the fare when "Include carry-on fees" is on, which is the default. The "Cheapest" chip is computed from the
current toggle, so don't rely on a static `"Cheapest"` tag (it is ignored; other tags such as `"Best times"` show as written).
`chasePoints` is an optional Ultimate Rewards price per person, shown for reference only. Flight `id`s must be unique within
`outbound` and within `return`; outbound and return may reuse an id, but distinct ids are clearer. `picks` refer to these ids.

**Lodging.** `source` is free text but use the same spelling every time (`"Chase Travel"`, `"Hyatt"`, `"Google Hotels"`): it drives
the badge and the source filter. `sleeps` is the number of people one room holds. With 1 room selected, any option whose `sleeps`
is below the traveler count is disabled and the calculator switches to a fitting one. A two-room option is its own row with
`sleeps: 2` and the per-room price (its card shows the two-room cost per person). `rating` is 0 to 5 (values above 5 are shown out of 10).
`points.total` is points per room for the whole stay, `points.perNight` is display only, `points.cashCopay` is cash due per room with
an award stay. Cents-per-point is computed as `(totalPerRoom − cashCopay) ÷ points.total × 100`. Points-only options can leave
`totalPerRoom` out. `refundable: null` means unknown.

**Hyatt awards.** A lodging row with `award` is listed in the trip's "Hyatt points options" table. Use `"open"` only when the
hotel's room page offered a standard award room for those dates (`checked` is when); `"unchecked"` when only the search page showed a
points price; `"suite"` when only a suite was offered; `"none"` when there were no award rooms. Give `points` only on `open` and
`unchecked` rows. `category` is the World of Hyatt category and `miles` the distance from the search center. The home section
"Using Hyatt points" shows each plan's first pick with `pay: "points"`; a plan without one shows its `hyattNote` instead.
`plan.hyattNote` is a line about that trip (not checked, sold out, no Hyatt nearby) and `meta.hyattNote` is the general footnote
under every table that has rows.

**Extras.** Anything charged per person: lift tickets, rentals, a tour. Cost is `perPerson × qty` (`qty: 2` for two days).
`optional: false` means it is always counted and cannot be toggled off. Optional ones start on when `defaultOn` is true. If you
leave `optional` or `defaultOn` out, both default to `true`.

**Picks (presets).** The buttons at the top of a plan. The first pick is the "Recommended" one: it is the number on the home
page card, the home comparison table and the default selection. `outbound` and `return` are flight ids (leave them out for drive plans),
`lodging` is a lodging id, `rooms` is 1 or 2, `pay` is `"cash"` or `"points"`, and `extras` lists the optional extras that are on
for that pick (optional extras not listed are off; if you leave `extras` out, each extra's `defaultOn` applies). `why` is one or two
sentences shown when the pick is active. A pick pointing at a missing id falls back to the cheapest valid choice instead of breaking.

**Status.** `pending`: the card says "Research in progress" and shows no numbers. `partial`: shows what is priced so far ("so far from").
`ready`: fully priced. If you leave it out it is inferred (flights and lodging → ready, one of them → partial, neither → pending).

**Drive mode.** `mode: "drive"` ignores `flights`, defaults to 1 room, and prices `(gasPerCar + tollsPerCar) × cars ÷ travelers`.
Leave `gasPerCar`/`tollsPerCar` as `null` until estimated.

**Header.** `meta.updated` is shown as "Last updated"; if you leave it out, the newest plan `checked` date is used. `meta.rules` become the
chips under the title and `meta.notes` the lines in the footer.

**Everything optional.** Unknown fields are ignored, missing fields never print "undefined", and URLs are only used if they start with
`http://` or `https://`. `accent` is a hex color for the per-plan decoration. `weekendScan` rows are shown in a table: `bestRoundTrip` is
the cheapest nonstop round-trip fare per person from the date grid, and `chosen: true` marks the weekend priced in the plan.

## Research topics: `data/research.js`

Sets `window.TRAVEL_HUB.research`, shown on the Research tab (`#/research`, or `#/research/<id>` when there is more than one topic).
Leave the file out and the tab disappears.

```
research = { topics: [{
  id, label, title, ask, facts: [string], checked: "YYYY-MM-DD",
  slot,                                             // "Thursday at 1:30 PM": the time the bets, hours and drive are for
  booked?,                                          // "Table for six": hides the notes about unconfirmed hours and calling first
  bets: [{ place: placeId, label, why }],           // cards at the top, in order
  tierText: { S, A, B, C },                         // what each letter means, shown above its places
  drive: { origin, benchmark: placeId, maxExtra (minutes), note },
  party?: { size, addOn, note },                    // addOn 0.3 = add 30% to the food for tax and tip
  sideBySide?: { title, sub, places: [placeId, placeId], names?: [string, string], ask: [string],
                 views: [{ id, label, about?: [[name, contents], [name, contents]],
                           groups: [{ label, items: [{ name, sub?, qty, prices: [first, second], grill? }] }],
                           why: [string] }] },      // two places, ordered one or more ways; needs `party`
  order?: Order,                                    // a menu and ways to order from it, for the place that was picked; needs `party`
  places: [Place],
  notes: [string], leftOff: [string], sources: [[label, url]]
}] }

Place = { id, name, tier: "S".."F", town, address, phone, url?, tags: [string],
          ratings: [[site, score, count]],          // the first one is shown large; score and count may be text
          says, order?, gripes?, links: [[label, url]],
          open: { status: "yes" | "tight" | "no" | "unknown", label, hours, confirmed },
          booking, bookUrl?, drive?: { min, lo, hi, leave, miles },
          cost?: { food, from: "menu" | "reported" | "guess", how, alt?, url? } }
```

Places appear in file order within a tier, so put the best first. Each card shows `drive`, `open` and `booking` in a strip under the
name, and the drive table repeats them, sorted by `drive.min`. Both work out the difference from the benchmark. `open.confirmed`
means the source marks the hours as set for that day. Google Maps links and directions are built from `name` and `address`.
Paraphrase reviews in `says` and `gripes`; never paste them.

`sideBySide` draws mirrored bars for the two places. Each entry in `views` is a way of ordering, such as sets or by the dish, and the first
one shows until the reader switches; `about` says what each place's set holds. `prices` follow the order of `places`, and `null` means only
the other place's order has that item. `qty` is the suggested amount (0 makes it an add-on), and `grill` is how many orders for the grill it
counts as (5 for a five-item platter). Totals add `party.addOn` and are shown to the dollar. Amounts changed with the + and − buttons are
kept apart for each view and last until the page is reloaded.

`order` draws "What to order", first on the page:

```
Order = { place: placeId, title, sub, checked, min, max,             // min and max people; it starts at party.size
          basis: { people, meat, shared, note },                     // a real meal: how much filled how many. Other group sizes scale from it
          menu: [{ id, name, menu?, note?, price, course: "grill" | "side" | "finish" | "plate" | "drink",
                   meat?, has?: [string], swap?: [dishId], parts?: [dishId],
                   photo?: { src, big?, by, url } }],                // loaded from where it was published: `by` is the credit, `url` its page
          presets: [{ id, label, tag?, why, extra?, each?: dishId, grill: [dishId], shared: [dishId] }],
          toggles: [{ id, label, note?, avoid?, meat?, sides?, each?: dishId, instead?: dishId, set?: dishId }],
          sides: [dishId], why: [string], ask: [string] }
```

A preset's `grill` and `shared` lists are filled in order (then from the top again) until the group has enough, so one preset works for any
number of people. `basis` sets how much is enough, rounded to whole orders; after another meal, change it and every preset follows.
A preset's `extra` adds meat orders to that, and `each` gives everyone that dish instead of the meat. A toggle's `set` puts that dish on the grill first, in place of as many meat orders as it counts for.
`meat` is how many meat orders a dish counts as; one that counts as several is used only as often as the list names it. A toggle with `avoid`
drops every dish whose `has` includes that word: a set is replaced by its `parts`, anything else by the next of its `swap` dishes. `meat` and
`sides` on a toggle add that many (the extra sides come from `order.sides`), `each` adds one per person, and `instead` gives one person that dish
in place of a meat order. `menu` is the name printed on the menu, kept in Korean so it can be pointed at. The first preset is the default, and
menu order is the order dishes are listed in. Choices last until the page is reloaded.

`cost.food` is the whole party's food before tax and tip. The page shows `food x (1 + party.addOn)` rounded to $10, and that divided by
`party.size`. `from` says where the prices came from: the restaurant's own menu, a listing or reviewers, or a comparison with similar
places (shown as "Rough guess"). `how` says what was ordered, `alt` another way to order, and `url` links the prices.

## Outings: `data/outings.js`

Sets `window.TRAVEL_HUB.outings` (an array), shown on the Outings tab
(`#/outings` or `#/outings/<id>`). Omit the data script for the public copy; the
tab is hidden when no outings exist. Keep private confirmation codes and manage-booking tokens outside the repo.

```
Outing = { id, title, label, dates, guests, checked, alert,
  venues: [{ icon, name, address, time, status, note, url }],
  timeline: [{ time?, target?, travelMinutes?, departureAction?, icon, title, detail, fixed?, status?, from?, to?, mode?, travelLabel?, budgetNote?, alternatives?: [{ travelLabel, travelMinutes, departureAction, mode, budgetNote? }] }],
  sources: [[label, url]] }
```

For travel entries, target is the arrival time and travelMinutes is the full planning budget; the latest departure is target minus travelMinutes, and the recommended departure is five minutes earlier. Fixed events use time. Entries with from/to/mode have directions links. Alternatives inherit the same target and addresses and calculate their own departure times from their travel budget; show walking and rideshare alternatives side by side.
