/* Travel Hub data. Loaded by index.html as a classic script, so it works from file://.
 *
 * This file holds the page header (meta + groups). The trips themselves live in one file per group,
 * loaded right after this one, and push onto TRAVEL_HUB.plans:
 *   data/plans-mlk.js    MLK weekend: New Orleans, New York, San Francisco
 *   data/plans-ski.js    Granite Peak ski weekend
 *   data/plans-march.js  March getaways: New Orleans, New York, San Francisco
 * Format reference: data/SCHEMA.md.  Math: README.md.  Research notes behind every number: research/.
 *
 * To update a trip: edit its plan in the group file, set status to "partial" or "ready" and bump `checked`.
 * Never put placeholder or invented prices here; leave arrays empty until researched.
 */
window.TRAVEL_HUB = {
  // Hotels whose Google Hotels search comes up empty or generic under their usual name (checked 2026-12-22).
  // Key: the search js/app.js builds from the hotel name. Value: words that do work, or null for a plain Google search.
  searchFixes: {
    "Aloft by Marriott New Orleans Downtown": "Aloft New Orleans Downtown",
    "Beacon Grand A Union Square Hotel San Francisco": "Beacon Grand San Francisco",
    "Best Western Plus Wausau-Rothschild Hotel WI": "Best Western Plus Wausau-Rothschild",
    "Best Western Premier Empire State Hotel New York": "Empire State Hotel Best Western",
    "Cobblestone Hotel & Suites - Central Wisconsin Airport Wausau WI": "Cobblestone Central Wisconsin Airport",
    "Cobblestone Hotel & Suites Wausau WI": "Cobblestone Central Wisconsin Airport",
    "DoubleTree by Hilton Hotel New York Times Square": null,
    "Econo Lodge Wausau - Rothschild WI": "Econo Lodge Rothschild WI",
    "Element by Marriott New Orleans Downtown": "Element New Orleans Downtown",
    "Holiday Inn & Suites Wausau-Rothschild WI": "Holiday Inn Wausau Rothschild",
    "Holiday Inn Express & Suites Wausau WI": "Holiday Inn Express Weston WI",
    "Hotel Henri NY New York": "Hotel Henri New York",
    "Hotel Indigo New Orleans - French Quarter": "Hotel Indigo New Orleans",
    "Hotel Spero, Vignette Collection San Francisco": "Hotel Spero San Francisco",
    "Hotel de la Poste - French Quarter, A Renaissance Hotel New Orleans": "Hotel de la Poste New Orleans",
    "La Corte Hotel - New Orleans": null,
    "Millennium Hotel Broadway Times Square New York": "Millennium Times Square New York",
    "Motel 6 Wausau WI": "Motel 6 Rothschild WI",
    "The Brakeman Hotel New Orleans": "The Brakeman New Orleans",
    "The Chelsean New York Hotel": null,
    "The Hotel Pompadour New Orleans": null,
    "The Rubenstein Hotel New Orleans": "The Rubenstein New Orleans",
    "Timbri Hotel San Francisco, Curio Collection by Hilton": null,
    "bantr Grand Hotel Wausau - Rothschild WI": "bantr Grand Hotel Rothschild WI",
    "bantr Grand Hotel Wausau WI": "bantr Grand Hotel Rothschild WI",
    "citizenM San Francisco Union Square": "citizenM San Francisco"
  },
  meta: {
    title: "Travel Hub archive",
    subtitle: "A research archive for four Chicago travelers: nonstop flights, hotels and points, priced per person.",
    travelers: 4,
    origin: "Chicago (ORD / MDW)",
    updated: "2026-12-23",
    rules: [
      "Nonstop flights only",
      "Leave ORD/MDW after 12 PM",
      "Land by 10 PM local",
      "Hotels: Chase Travel (cash or UR points) + Hyatt (World of Hyatt points)"
    ],
    notes: [
      "Per-person math covers the four Chicago travelers only. Friends flying in from San Francisco book and pay separately.",
      "Prices are snapshots from 2026-12-20 (Google Flights, Chase Travel, hyatt.com, Granite Peak). On 2026-12-22 the recommended flights, the San Francisco returns and Hyatt cash and points prices were rechecked, and the hotel tier lists were added from Google Hotels. On 2026-12-23 Granite Peak's rooms, packages and lift tickets were checked for MLK weekend and re-checked for Jan 29. Re-check on the booking site before you pay.",
      "Hotel totals are all-in estimates: Chase rows are the portal's all-in total (taxes and resort fees); Hyatt, Google Hotels and Granite Peak rows are the quoted rate x nights plus local tax (NYC 14.75% + $3.50 a night, New Orleans about 17%, San Francisco about 16%, Wausau about 13%).",
      "A Hyatt points price is bookable only where a card says the award room is confirmed. hyatt.com blocked the browser partway on Dec 22, so March New York and a few others show search-result prices."
    ],
    hyattNote: "Standard-room award nights run 8,000 to 20,000 points in Category 3, 12,000 to 25,000 in Category 4, 15,000 to 35,000 in Category 5 and 20,000 to 40,000 in Category 6, depending on the date. Points guides report that Hyatt waives resort and destination fees on points nights: confirm at checkout. Award rooms can disappear before you book, and a second room was not checked."
  },

  groups: [
    {
      id: "mlk",
      label: "MLK Weekend",
      dates: "Fri Jan 15 – Mon Jan 18, 2027",
      blurb: "Three nights. Fly out Friday afternoon, fly home on MLK Day. Skiing over MLK weekend is listed under Ski Weekend."
    },
    {
      id: "ski",
      label: "Ski Weekend",
      dates: "MLK weekend or Jan 29–31, 2027",
      blurb: "Granite Peak in Wausau, WI. A road trip from Chicago with one room for four, priced for three sets of dates: MLK weekend (two or three nights) and Jan 29–31."
    },
    {
      id: "march",
      label: "March Getaway",
      dates: "One Fri–Sun weekend in March 2027",
      blurb: "Scanned Mar 5–7, 12–14, 19–21 and 26–28 (Easter weekend): flights for all four, Chase hotel prices for the contenders. Each city's cheapest weekend is priced in full."
    }
  ],

  plans: []
};
