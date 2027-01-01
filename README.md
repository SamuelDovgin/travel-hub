# Group trips, 2027

A page to send to the group: **San Francisco or New Orleans in March, and maybe Mexico City in October**. Each person picks the city they
fly from and sees suggested flights, Hyatt hotels and Airbnbs, and what they would pay.

Everything older (MLK weekend, ski trips, New York, restaurants, outings) is in `archive/`.

**See it live:** https://samueldovgin.github.io/travel-hub/

No build step, no server, no tracking. The only things it loads from the web are three photos from Wikimedia Commons.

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
| `data/trip-san-francisco.js`, `data/trip-new-orleans.js`, `data/trip-mexico-city.js` | One trip each: dates, flights from each city, hotels, Airbnbs, good to know. |
| `data/SCHEMA.md` | The exact data format. |
| `js/app.js` | Everything the page does (vanilla JS, no dependencies). |
| `css/style.css` | Styles. System fonts only, light and dark mode follow the device. |
| `research/` | Dated notes from each research pass, with sources (not read by the page). |
| `archive/` | The December 2026 travel hub, frozen: its own page, code, data and research. |
| `favicon.svg` | The browser tab icon. |

## Using the page

- **Home:** choose where you fly from. Both March trips, the October trip and the table of what each person would pay follow that choice.
- **Trip page:** choose the weekend, your flights there and back, and a place to stay. **You'd pay about** and the total for everyone
  update as you click. Flights and prices for the other cities are one tap away in the same spot.
- **Who's coming:** change how many people come from each city. Rooms and shares adjust. An Airbnb that is too small is greyed out.
- **Most people in a hotel room:** 4, 3 or 2.
- **San Francisco trip:** the people who live there need no flight and no bed. A switch adds them to the place to stay.
- **Copy my pick for the group chat** copies a short text with your flights, place, cost and a link that opens the page with the same
  choices. Every choice is kept in the address, so the address bar works too.

## How the numbers work

```
flights per person   = (outbound total + return total) ÷ people in that city's group
                       or the round-trip price, where the airline sells one for less (Aeromexico)

hotel, everyone      = the price of each room for the whole stay, taxes and fees included
                       rooms = people ÷ most people in a room, rounded up; people are spread evenly
Airbnb, everyone     = price for the whole stay × (1 + tax rate) + any nightly tax × nights
place to stay, each  = that total ÷ everyone who needs a bed

you pay about        = flights per person + place to stay, each
everyone             = the sum of what each person pays
```

Worked example, New Orleans Mar 12–14 from Chicago: American there $867 and back $1,043 for four, so `(867 + 1043) ÷ 4 = $478` each. Six people
at Hyatt Place take two rooms at $566, so `2 × 566 ÷ 6 = $189` each. That is `478 + 189 = $667`. The two from San Francisco pay $772, so
everyone together is `4 × 667 + 2 × 772 = $4,212`.

- **Rounding.** Flights and the place to stay are each rounded to a dollar per person first, so the figures always add up.
- **Two in a room.** March hotel prices are for up to four people in a room. With two, Hyatt often charges a little less.
- **Airbnb tax** is an estimate from Airbnb's published rates; the checkout page has the final figure.
- **The home page table** prices each column as if at least one person came from that city, so New York always has a number.
- **Points** are shown only where a room on points was confirmed on hyatt.com, with the date. They are not part of any total.

## Updating it

1. Edit the trip's file in `data/` (format in `data/SCHEMA.md`). The first row of every flight and stay list is the suggestion.
2. Save what you captured as a new dated file in `research/`, then change `checked` in `data/plans.js`.
3. To add a trip, copy a trip file, give it a new `id`, and add its `<script>` tag to `index.html` after `data/plans.js`.

Fares and room rates change constantly. Every number is a snapshot with a checked date; verify before booking.

## Browser support

Any current Chrome, Safari, Edge or Firefox (uses CSS grid, `color-mix()`, `:has()` and `prefers-color-scheme`).
