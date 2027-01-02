# Group trips, 2027

A page to send to the group: **San Francisco, New Orleans or New York in March, and maybe Mexico City in October**. Each person picks the
city they fly from and sees suggested flights, Hyatt hotels and Airbnbs, and what they would pay.

Everything older (MLK weekend, ski trips, December's New York plans, restaurants, outings) is in `archive/`.

**See it live:** https://samueldovgin.github.io/travel-hub/

No build step, no server, no tracking. The only things it loads from the web are four photos from Wikimedia Commons.

## Open it

Double-click `index.html`, or from a terminal:

```bash
open index.html
```

The archive is a complete page of its own: open `archive/index.html`, or use the "Older plans" link at the bottom. Old addresses such as
`#/plan/ski-mlk-2n`, `#/research` and `#/outings` go there by themselves.

## Folder map

| Path | What it is |
| --- | --- |
| `index.html` | The page. Loads the stylesheet, the data files and the app script. |
| `data/plans.js` | The cities people fly from, the two groups of trips, and the date prices were checked. |
| `data/trip-san-francisco.js`, `data/trip-new-orleans.js`, `data/trip-new-york.js`, `data/trip-mexico-city.js` | One trip each: dates, flights from each city, hotels, Airbnbs, good to know. |
| `data/SCHEMA.md` | The exact data format. |
| `js/app.js` | Everything the page does (vanilla JS, no dependencies). |
| `css/style.css` | Styles. System fonts only, light and dark mode follow the device. |
| `research/` | Dated notes from each research pass, with sources (not read by the page). |
| `archive/` | The December 2026 travel hub, frozen: its own page, code, data and research. |
| `favicon.svg` | The browser tab icon. |

## Using the page

- **Home:** choose where you fly from. The three March trips, the October trip and the table of what each person would pay follow that choice.
- **Pay for the hotel with:** cash to start with. Switch to Hyatt points and every estimate changes: cards, table, trip pages and the copied text then
  show flights in dollars plus a share of the hotel in points. Airbnbs stay in cash, and a hotel with no rooms left on points, or not checked yet, can't be picked.
- **Why?** next to the New Orleans and New York weekends shows how far apart they are for each city, split into flights and bed, and the likely
  reason. It opens by pointing, tapping or pressing Enter. It is there only when the weekends cost different amounts, so in points New York has none.
- **Trip page:** choose the weekend, your flights there and back, and a place to stay. **You'd pay about** and the total for everyone
  update as you click. Flights and prices for the other cities are one tap away in the same spot.
- **Who's coming:** change how many people come from each city. Rooms and shares adjust. An Airbnb that is too small is greyed out.
- **Location:** every place shows a location score and one fact about where it is. Scores come from Google for hotels and from guests for Airbnbs, and nothing weak is listed.
  New York has no Airbnbs, because whole homes can't be rented there for a weekend. The page says so.
- **San Francisco and New York trips:** the people who live there need no flight and no bed. Once at least one of them is coming, a switch adds
  them to the place to stay.
- **Member prices:** two of the New York hotels show Hyatt's member price, which Google leaves out. Those rows say so, give the price without it and
  link to Hyatt. Joining World of Hyatt is free.
- **Copy my pick for the group chat** copies a short text with your flights, place, cost and a link that opens the page with the same
  choices. Every choice is kept in the address, so the address bar works too. A link that names a place no longer on the list opens with the suggested one and says so.

## How the numbers work

```
flights per person   = (outbound total + return total) ÷ people in that city's group
                       or the round-trip price, where the airline sells one for less (Aeromexico)

hotel, everyone      = the price of each room for the whole stay, taxes and fees included
                       rooms = people ÷ 2, rounded up: never more than two people in a room, on any trip
Airbnb, everyone     = price for the whole stay × (1 + tax rate) + any nightly tax × nights
place to stay, each  = that total ÷ everyone who needs a bed
paying in points     = the same rooms at each one's points price, ÷ the same people; the cash price drops out

you pay about        = flights per person + place to stay, each
everyone             = the sum of what each person pays
```

Worked example, New Orleans Mar 12–14 from Chicago: American there $867 and back $1,043 for four, so `(867 + 1043) ÷ 4 = $478` each. Six people
at Hyatt Place take three rooms at $546, so `3 × 546 ÷ 6 = $273` each. That is `478 + 273 = $751`. The two from San Francisco pay $856, so
everyone together is `4 × 751 + 2 × 856 = $4,716`. In points the rooms are 30,000 each, so it is $478 plus `3 × 30,000 ÷ 6 = 15,000` points.

- **Rounding.** Flights and the place to stay are each rounded to a dollar per person first, so the figures always add up.
- **Two in a room.** Every hotel price is for the cheapest room for two people, which usually has one king bed.
- **Airbnb prices** can depend on the number of people. Two in Mexico City cost more for seven than for six.
- **Airbnb tax** is an estimate from Airbnb's published rates; the checkout page has the final figure.
- **The home page table** prices each column as if at least one person came from that city, so New York always has a number.
- **Points** come from hyatt.com's points calendar and cover a standard room. Hyatt waives resort fees on those nights. Wherever the
  page shows points, at least one room was open; Hyatt does not show how many, and its terms don't say whether room tax is extra.

## Updating it

1. Edit the trip's file in `data/` (format in `data/SCHEMA.md`). The first row of every flight and stay list is the suggestion.
2. Save what you captured as a new dated file in `research/`, then change `checked` in `data/plans.js`.
3. To add a trip, copy a trip file, give it a new `id`, and add its `<script>` tag to `index.html` after `data/plans.js`.

Fares and room rates change constantly. Every number is a snapshot with a checked date; verify before booking.

## Browser support

Any current Chrome, Safari, Edge or Firefox (uses CSS grid, container queries, `color-mix()`, `:has()` and `prefers-color-scheme`).
