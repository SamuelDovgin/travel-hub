# Travel Hub

A local research archive for group trips: nonstop flights, hotels and points, priced **per person** for four travelers flying from
Chicago (ORD / MDW). Open one HTML file, click a trip, and see the cost with flight, hotel and room options side by side.

**See it live:** https://samueldovgin.github.io/travel-hub/

No build step, no server, no tracking. The only things it loads from the web are the dish photos on the Research tab.

## Open it

Double-click `index.html`, or from a terminal:

```bash
open index.html
```

Add `?demo=1` to the address (`index.html?demo=1`) to see invented sample data, which shows every feature. A yellow banner marks it
as fake, and it never mixes with the real numbers. Without the flag you see the real data in the `data/plans*.js` files.

## Folder map

| Path | What it is |
| --- | --- |
| `index.html` | The page. Loads the stylesheet, the data files and the app script. |
| `data/plans.js` | Page header (title, search rules, footer notes) and the trip groups (`window.TRAVEL_HUB`). |
| `data/plans-mlk.js` | **Archive:** MLK weekend (New Orleans, New York, San Francisco). |
| `data/plans-ski.js` | **Archive:** Granite Peak ski trips: MLK weekend (2 or 3 nights) and Jan 29–31. |
| `data/plans-march.js` | **Archive:** March getaways, each with its weekend scan. |
| `data/tiers.js` | S to F hotel tier lists for every trip, for one room and for two (checked 2026-12-22; ski 2026-12-23). |
| `data/reviews.js` | Guest review scores by site, and graded breakfast reviews for the ski hotels (checked 2026-12-22). |
| `data/quotes.js` | Booking-site rates side by side, refundable and not: Chase Travel, Priceline and Super.com for the two-night MLK ski trip (2026-12-23). |
| `data/research.js` | The **Research** tab: one-off questions that are not trips (Korean BBQ near Chicago, 2026-12-23, and what to order there, 2026-12-24). |
| `data/outings.js` | **Outings** tab: reservations, timelines, parking and directions for short outings. |
| `data/SCHEMA.md` | The exact data format, with field notes. |
| `js/app.js` | Rendering, calculator and routing (vanilla JS, no dependencies). |
| `css/style.css` | Styles. System fonts only, light and dark mode follow the OS. |
| `favicon.svg` | The browser tab icon. |
| `dev/demo-data.js` | Fake sample data, loaded only with `?demo=1`. |
| `research/` | Dated notes from each research pass, per source (not read by the page). |

## Using the page

- **Outings** (`#/outings`): quick itineraries with booked times, overnight parking comparisons and directions. Reservation access tokens are not stored; only explicitly approved outing data is published.
- **Home:** filter by group (MLK weekend, ski weekend, March), open a trip card, see what each trip costs with the hotel on Hyatt
  points, compare the top-tier hotel per trip for one room and for two, or compare every trip in the side-by-side table.
  A card's "from $X" is the cheapest combination of nonstop flights and hotel; "recommended $Y" is the first quick pick.
- **Hyatt points options:** every Hyatt on the trip's dates, with its points price for one room and for two, the cash it replaces,
  the value per point and whether a standard award room was confirmed. **Use points** puts it in the calculator. Only "Award room
  confirmed" rows were seen on the hotel's room page; "Not confirmed" is a search-page price. The captures are in
  `research/2026-12-20-hyatt.md` and `research/2026-12-22-hyatt.md`.
- **What guests say:** the ski hotels ranked by their recent breakfast reviews, with the whole-trip price for each of the three
  ski dates side by side, and the best-reviewed hotels for Granite Peak,
  New York and San Francisco. Each trip page for those has the same data with prices; **Price trip** puts a hotel in the
  calculator. New Orleans is not covered. The captures are in `research/2026-12-22-reviews.md`.
- **Hotel tier list:** real Google Hotels options ranked S to F, switchable between 1 room and 2 rooms. Each shows the whole-trip
  price per person with your selected flights. D and F are folded away until you ask for them.
- **Trip page:** pick a quick preset (best value, cheapest, points play) or build your own in the sticky **Your trip** calculator:
  choose outbound and return flight, lodging, 1 or 2 rooms, pay with cash or points, and decide whether to count carry-on fees and
  extras. The total updates as you click. Each flight and hotel also shows what the whole trip would cost if you swapped only that
  one part (`TRIP $543 pp  −$15`).
- **Research** (the tab at the top, `#/research`): side questions that are not trips. The first is authentic Korean BBQ. It opens with
  **What to order** at the restaurant that was picked: seven preset orders, toggles (no pork, no spicy, no seafood, the platter, more
  meat, more sides, one vegetarian, soft drinks), the number of people, and a credited photo with + and − on every dish. Amounts
  scale from what the group really ate there (six people, five meat orders, four shared dishes); every price follows the switches, and
  **Copy order** gives plain text with the Korean names. The menu and the reasoning are in `research/2026-12-24-po-seok-jeong-order.md`. Below it are the best
  bets for one day and time (left out once a table is booked), then the two finalists side by side, ordered as sets or by the dish (change
  an amount and both totals follow), then an S to C tier list. Each card has a review summary and links, plus a strip with hours, booking and an estimated cost for the party (food plus 30% for tax and tip, to the nearest $10, with where the prices came from). The tiers are a judgment call from reviews and food writers,
  with the bar for each letter shown on the page; opening hours and cost never affect them. The captures are in
  `research/2026-12-23-korean-bbq.md`.
- **Top combos** ranks the eight cheapest hotels, each with its cheapest flights (switch off "Best per hotel" to see every flight
  combination); **Use** applies one to the calculator.

## How the numbers work

Every figure is computed in one function (`compute` in `js/app.js`) from the data. With `T` = travelers (4) and `rooms` = the
Rooms toggle (1 or 2; it starts at the recommended pick's setting, which is 1 room for four in every current plan):

```
flights per person  = outbound.price + return.price
                      + (carry-on toggle on ? outbound.carryOnFee + return.carryOnFee : 0)

lodging per person  = lodging.totalPerRoom × rooms ÷ T                      (pay with cash)
lodging points      = lodging.points.total × rooms ÷ T      shown as "N pts"  (pay with points)
award co-pay        = lodging.points.cashCopay × rooms ÷ T  added to cash     (pay with points)

extras per person   = Σ perPerson × qty, over extras that are on (required ones are always on)
drive per person    = (gasPerCar + tollsPerCar) × cars ÷ T                    (driving trips only)

per person (cash)   = flights + lodging (or co-pay) + extras + drive
group of T          = per person × T
```

Worked example (demo New Orleans, best value): United out $129 + United back $129 (carry-on included) + a $600 room × 2 rooms ÷ 4 =
$300, so `129 + 129 + 300 = $558` per person and `$558 × 4 = $2,232` for the group. The cheapest option adds Spirit's carry-on fee:
`(59 + 55) + 109 + 360 × 2 ÷ 4 = $403`.

- **Rounding.** Math is done unrounded; only what is displayed is rounded. The lines in the breakdown use largest-remainder rounding,
  so the rounded lines always add up to the rounded total.
- **Points.** Points are never converted into dollars in the total. A points stay shows its cash part (if any) and the points
  separately, for example `$228 + 37,500 pts`. The cents-per-point on a hotel card is `(totalPerRoom − cashCopay) ÷ points.total × 100`, for reference.
- **Rooms and beds.** A room's `sleeps` times `rooms` must cover all `T` travelers. With 1 room selected, a room that sleeps 2 is
  disabled, and if you flip to 1 room while one is selected the calculator moves to the cheapest option that fits and tells you.
- **"Cheapest" and "from $X".** The minimum over every outbound × return × lodging cash combination, with carry-on fees on, the
  recommended pick's room count, and each extra at its default. Points-only options appear on the hotel cards but not in the cash ranking.
- **"Recommended".** The first entry in the plan's `picks`, using that pick's rooms, payment method and extras.
- **Pending trips** show "Research in progress" and no numbers until they have data.

## Ski packages

Granite Peak's booking page sells its rooms only as Ski & Stay packages: at least two lift tickets per room, at a price below
buying them separately. Such rows carry `package: true`, and the lift ticket add-ons carry a `packagePerPerson` price that the
calculator uses while one of those rooms is selected. Rooms from Google Hotels use the separate lift price. Prices and terms
are in `research/2026-12-23-ski-mlk.md`.

## Hotel tier lists

`data/tiers.js` holds them; the raw captures and bed checks are in `research/2026-12-22-google-hotels-rooms.md` (the ski
re-grade is in `research/2026-12-22-reviews.md`). A hotel's
price per person on the page is the calculator's own math with that hotel swapped in: flights + `totalStay ÷ T` + extras + drive.
`totalStay` covers all rooms and nights and is an estimate (nightly price × nights × local tax).

Points (price is measured against the other hotels on the same list; rating is weighted by review count):

| | price | rating | beds | breakfast | distance |
|---|---|---|---|---|---|
| 1 room | 45 | 35 | 2 queens 15, bunks 13, 2 doubles 9, sofa bed or unconfirmed 6, dorm 4 | free: 5 | |
| 2 rooms | 50 | 45 | | free: 5 | |
| Ski, 1 room | 35 | 20 | 2 queens 10, anything else 5 | 30 × review score | up to 5 |
| Ski, 2 rooms | 35 | 25 | | 30 × review score | up to 10 |

- Price points fall from full at the list's 10th-percentile total to zero at its 85th. Rating points run from 3.5 to 4.6 stars,
  after blending each rating with 300 reviews of 4.0.
- The tier is the gap to the best uncapped score: S within 6, A within 14, B within 23, C within 33, D within 45, else F.
- Caps: rating under 3.3 is F; 3.5 or lower cannot rank above C; under 100 reviews cannot rank above A; unchecked beds, sofa
  beds, very small rooms and windowless rooms cannot rank above B; a dorm or unconfirmed four-person setup cannot rank above C
  (a rate that may be two dorm beds cannot rank above D in the 2-room list).
- Ski only: breakfast is weighted heavily. The review score (0 to 1) comes from `data/reviews.js`, and a breakfast that is not
  free earns nothing. Under 75% cannot be S; under 60% cannot rank above B. A hotel is priced whichever way costs less: Granite
  Peak's package (with its lift discount counted) or Google's price with lift tickets bought separately. A 1-room row with
  unconfirmed beds on Google uses Granite Peak's two-bed room.
- Within a tier the cheapest whole trip is listed first. Tiers compare hotels inside one trip and one room count, not across trips.

## Updating the archive

1. Edit the trip in its group file (`data/plans-mlk.js`, `plans-ski.js` or `plans-march.js`; format in `data/SCHEMA.md`). Reload the page.
2. Set each plan's `checked` date and `status` (`pending`, `partial`, `ready`), and `meta.updated` in `data/plans.js`.
3. To add a trip, push a plan in a group file (and add a group to `groups` in `data/plans.js` if it is a new category); a new group
   file needs its own `<script>` tag in `index.html`, after `data/plans.js`.
4. Commit. Git history is the archive of past prices, so keep older research in earlier commits instead of piling it into one file.

Fares and room rates change constantly. Every number is a snapshot with a checked date; verify before booking.

## Debugging

`window.TravelHubDebug` is available in the browser console: `hub` (normalized data), `state` (current selections),
`metrics` (numbers on the home cards), `compute(plan, selection)`, `enumerate(plan, selection)` (every combo) and `roundShares`.

## Browser support

Any current Chrome, Safari, Edge or Firefox (uses CSS grid, `color-mix()` and `prefers-color-scheme`).
