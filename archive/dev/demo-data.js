/* DEMO DATA: every number, hotel and flight number in this file is FAKE.
 * It exists only to show what the page can do. Loaded only when the URL has ?demo=1
 * (index.html?demo=1) and exposed as window.TRAVEL_HUB_DEMO. The real data lives in data/plans.js.
 */
window.TRAVEL_HUB_DEMO = {
  meta: {
    title: "Travel Hub",
    subtitle: "A research archive for four Chicago travelers: nonstop flights, hotels and points, priced per person.",
    travelers: 4,
    origin: "Chicago (ORD / MDW)",
    updated: "2026-12-20",
    rules: [
      "Nonstop flights only",
      "Leave ORD/MDW after 12 PM",
      "Land by 10 PM local",
      "Hotels: Chase Travel (cash or UR points) + Hyatt (World of Hyatt points)"
    ],
    notes: [
      "DEMO: all prices are invented. Nothing here can be booked.",
      "Per-person math covers the four Chicago travelers only."
    ]
  },

  groups: [
    { id: "mlk", label: "MLK Weekend", dates: "Fri Jan 15 – Mon Jan 18, 2027", blurb: "Three nights. Fly out Friday afternoon, fly home on MLK Day." },
    { id: "ski", label: "Ski Weekend", dates: "Fri Jan 29 – Sun Jan 31, 2027", blurb: "Granite Peak in Wausau, WI. A road trip from Chicago: one room for four, cheapest lodging wins." },
    { id: "march", label: "March Getaway", dates: "One Fri–Sun weekend in March 2027", blurb: "Scanning Mar 5–7, 12–14, 19–21 and 26–28 (Easter weekend) to find each city's cheapest weekend." }
  ],

  plans: [
    /* ------------------------------------------------------------------ */
    {
      id: "mlk-nola",
      group: "mlk",
      destination: "New Orleans",
      state: "Louisiana",
      emoji: "🎷",
      accent: "#7b3fa0",
      tagline: "Jazz, beignets and Carnival-season parades.",
      mode: "fly",
      status: "ready",
      dates: { start: "2027-01-15", end: "2027-01-18", nights: 3, label: "Fri Jan 15 – Mon Jan 18" },
      checked: "2026-12-20",
      airports: { origin: ["ORD", "MDW"], dest: ["MSY"] },
      flights: {
        outbound: [
          { id: "o-ua", airline: "United", flightNo: "UA 9001", from: "ORD", to: "MSY", depart: "13:05", arrive: "15:22", duration: "2h 17m", price: 129, fare: "Main Cabin", carryOnFee: 0, bagNote: "Carry-on included", chasePoints: 8600, source: "Google Flights", url: "https://example.com/demo/ua9001", tags: ["Best times"], note: "Lands with time for dinner." },
          { id: "o-nk", airline: "Spirit", flightNo: "NK 9002", from: "ORD", to: "MSY", depart: "12:40", arrive: "15:05", duration: "2h 25m", price: 59, fare: "Bare Fare", carryOnFee: 55, bagNote: "Carry-on costs extra", source: "Google Flights", tags: [] },
          { id: "o-wn", airline: "Southwest", flightNo: "WN 9003", from: "MDW", to: "MSY", depart: "14:20", arrive: "16:35", duration: "2h 15m", price: 119, fare: "Wanna Get Away", carryOnFee: 0, bagNote: "Carry-on included", source: "Google Flights", tags: ["Fewest fees"] },
          { id: "o-aa", airline: "American", flightNo: "AA 9004", from: "ORD", to: "MSY", depart: "16:50", arrive: "19:12", duration: "2h 22m", price: 149, fare: "Main Cabin", carryOnFee: 0, bagNote: "Carry-on included", chasePoints: 9900, source: "Chase Travel", tags: [], note: "Evening arrival." },
          { id: "o-f9", airline: "Frontier", flightNo: "F9 9005", from: "MDW", to: "MSY", depart: "18:10", arrive: "20:30", duration: "2h 20m", price: 79, fare: "Economy (basic)", carryOnFee: 60, bagNote: "Carry-on costs extra", source: "Google Flights", tags: [], note: "Late arrival." }
        ],
        return: [
          { id: "r-aa", airline: "American", flightNo: "AA 9011", from: "MSY", to: "ORD", depart: "10:15", arrive: "12:41", duration: "2h 26m", price: 139, fare: "Main Cabin", carryOnFee: 0, bagNote: "Carry-on included", source: "Google Flights", tags: [], note: "Morning flight cuts the last day short." },
          { id: "r-ua", airline: "United", flightNo: "UA 9012", from: "MSY", to: "ORD", depart: "14:30", arrive: "16:52", duration: "2h 22m", price: 129, fare: "Main Cabin", carryOnFee: 0, bagNote: "Carry-on included", chasePoints: 8600, source: "Google Flights", tags: ["Best times"] },
          { id: "r-nk", airline: "Spirit", flightNo: "NK 9013", from: "MSY", to: "ORD", depart: "17:05", arrive: "19:30", duration: "2h 25m", price: 69, fare: "Bare Fare", carryOnFee: 55, bagNote: "Carry-on costs extra", source: "Google Flights", tags: [] },
          { id: "r-wn", airline: "Southwest", flightNo: "WN 9014", from: "MSY", to: "MDW", depart: "18:45", arrive: "21:05", duration: "2h 20m", price: 109, fare: "Wanna Get Away", carryOnFee: 0, bagNote: "Carry-on included", source: "Google Flights", tags: ["Fewest fees"] },
          { id: "r-dl", airline: "Delta", flightNo: "DL 9015", from: "MSY", to: "ORD", depart: "20:10", arrive: "22:31", duration: "2h 21m", price: 159, fare: "Main", carryOnFee: 0, bagNote: "Carry-on included", source: "Chase Travel", tags: [], note: "Gets you home late on a work night." }
        ]
      },
      lodging: [
        {
          id: "l-hyatt", name: "Hyatt Regency (demo)", brand: "Hyatt Regency", area: "Edge of the French Quarter", stars: 4, rating: 4.4, ratingCount: 3120,
          source: "Hyatt", roomType: "2 Queen Beds", sleeps: 4, perNight: 289, totalPerRoom: 1000,
          refundable: true, cancellation: "Free cancellation until Jan 13",
          points: { program: "World of Hyatt", perNight: 25000, total: 75000, cashCopay: 0 },
          tags: ["Points sweet spot"], pros: ["Walk to the Quarter", "25k a night is a strong award rate"], cons: ["Pricey in cash"],
          url: "https://example.com/demo/hyatt-regency"
        },
        {
          id: "l-inn", name: "Garden District Inn (demo)", area: "Garden District", stars: 3, rating: 4.2, ratingCount: 1840,
          source: "Chase Travel", roomType: "2 Queen Beds", sleeps: 4, perNight: 169, totalPerRoom: 600,
          refundable: false, cancellation: "Non-refundable",
          points: { program: "Chase Ultimate Rewards", total: 40000, cashCopay: 0, note: "Priced at 1.5¢ per point" },
          tags: [], pros: ["Streetcar to the Quarter", "Good rating for the price"], cons: ["Non-refundable"],
          url: "https://example.com/demo/garden-inn"
        },
        {
          id: "l-boutique", name: "Boutique Hotel Marigny (demo)", area: "Marigny", stars: 4, rating: 4.6, ratingCount: 910,
          source: "Chase Travel", roomType: "King Bed", sleeps: 2, perNight: 249, totalPerRoom: 880,
          refundable: true, cancellation: "Free cancellation until Jan 12",
          tags: ["Top rated"], pros: ["Best reviews of the group", "Courtyard pool"], cons: ["King rooms only: needs 2 rooms"],
          url: "https://example.com/demo/boutique"
        },
        {
          id: "l-place", name: "Hyatt Place Downtown (demo)", brand: "Hyatt Place", area: "Central Business District", stars: 3, rating: 4.1, ratingCount: 2200,
          source: "Hyatt", roomType: "2 Double Beds", sleeps: 4, perNight: 149, totalPerRoom: 520,
          refundable: true, cancellation: "Free cancellation until Jan 14",
          points: { program: "World of Hyatt", perNight: 12000, total: 36000, cashCopay: 0 },
          tags: [], pros: ["Free breakfast", "Cheap on points"], cons: ["A short ride from the Quarter"],
          url: "https://example.com/demo/hyatt-place"
        },
        {
          id: "l-budget", name: "Budget Lodge Airport (demo)", area: "Near the airport", stars: 2, rating: 3.6, ratingCount: 640,
          source: "Google Hotels", roomType: "2 Queen Beds", sleeps: 4, perNight: 99, totalPerRoom: 360,
          refundable: false, cancellation: "Non-refundable",
          tags: ["Cheapest"], pros: ["Lowest price"], cons: ["20-minute ride to the Quarter", "Basic rooms"],
          url: "https://example.com/demo/budget-lodge"
        }
      ],
      extras: [],
      picks: [
        { id: "best", label: "Best value", outbound: "o-ua", return: "r-ua", lodging: "l-inn", rooms: 2, pay: "cash", why: "Both flights land and leave at sane hours with a carry-on included, and the Garden District inn keeps the room cost near the cheapest option for much better reviews." },
        { id: "cheap", label: "Cheapest", outbound: "o-nk", return: "r-wn", lodging: "l-budget", rooms: 2, pay: "cash", why: "The lowest all-in cash price. Spirit's carry-on fee is already counted, but the lodge is far from the action." },
        { id: "points", label: "Points play", outbound: "o-wn", return: "r-wn", lodging: "l-hyatt", rooms: 2, pay: "points", why: "Two Southwest fares plus the Hyatt Regency on points: about 37,500 World of Hyatt points each and only flight cash out of pocket." },
        { id: "splurge", label: "Splurge", outbound: "o-ua", return: "r-ua", lodging: "l-boutique", rooms: 2, pay: "cash", why: "The top-rated boutique hotel with the best flight times. The most comfortable weekend, at a price." }
      ],
      verdict: "Book United both ways and the Garden District inn: it is the best mix of price, flight times and location. Take the points play if you have a pile of Hyatt points sitting around.",
      notes: [
        "DEMO: these numbers are invented.",
        "Carry-on fees are counted for Spirit and Frontier. Switch the toggle off to see base fares.",
        "Boutique Hotel Marigny sleeps 2, so it only works as a two-room booking."
      ],
      sources: [
        { label: "Google Flights (demo link)", url: "https://example.com/demo/google-flights" },
        { label: "Chase Travel (demo link)", url: "https://example.com/demo/chase" },
        { label: "Hyatt (demo link)", url: "https://example.com/demo/hyatt" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "mlk-nyc",
      group: "mlk",
      destination: "New York City",
      state: "New York",
      emoji: "🗽",
      accent: "#d99a00",
      tagline: "Broadway, food halls and the skyline in winter.",
      mode: "fly",
      status: "partial",
      dates: { start: "2027-01-15", end: "2027-01-18", nights: 3, label: "Fri Jan 15 – Mon Jan 18" },
      checked: "2026-12-20",
      airports: { origin: ["ORD", "MDW"], dest: ["JFK", "LGA", "EWR"] },
      flights: {
        outbound: [
          { id: "o-ua", airline: "United", flightNo: "UA 9201", from: "ORD", to: "EWR", depart: "13:30", arrive: "16:50", duration: "2h 20m", price: 139, fare: "Basic Economy", carryOnFee: 0, bagNote: "Carry-on included", source: "Google Flights", tags: [] },
          { id: "o-aa", airline: "American", flightNo: "AA 9202", from: "ORD", to: "LGA", depart: "12:15", arrive: "15:35", duration: "2h 20m", price: 159, fare: "Main Cabin", carryOnFee: 0, bagNote: "Carry-on included", source: "Google Flights", tags: ["Best times"], note: "LGA is closest to Midtown." },
          { id: "o-b6", airline: "JetBlue", flightNo: "B6 9204", from: "ORD", to: "JFK", depart: "15:00", arrive: "18:20", duration: "2h 20m", price: 119, fare: "Blue Basic", carryOnFee: 35, bagNote: "Carry-on costs extra", source: "Google Flights", tags: [] }
        ],
        return: [
          { id: "r-ua", airline: "United", flightNo: "UA 9211", from: "EWR", to: "ORD", depart: "15:10", arrive: "17:00", duration: "2h 50m", price: 129, fare: "Basic Economy", carryOnFee: 0, bagNote: "Carry-on included", source: "Google Flights", tags: [] },
          { id: "r-aa", airline: "American", flightNo: "AA 9212", from: "LGA", to: "ORD", depart: "17:45", arrive: "19:40", duration: "2h 55m", price: 149, fare: "Main Cabin", carryOnFee: 0, bagNote: "Carry-on included", source: "Google Flights", tags: ["Best times"] },
          { id: "r-b6", airline: "JetBlue", flightNo: "B6 9214", from: "JFK", to: "ORD", depart: "19:20", arrive: "21:15", duration: "2h 55m", price: 109, fare: "Blue Basic", carryOnFee: 35, bagNote: "Carry-on costs extra", source: "Google Flights", tags: [] }
        ]
      },
      lodging: [],
      extras: [],
      picks: [],
      verdict: "",
      notes: ["DEMO: flights are logged but hotels are not researched yet, so the total only covers the airfare."],
      sources: []
    },

    /* ------------------------------------------------------------------ */
    {
      id: "mlk-sf",
      group: "mlk",
      destination: "San Francisco",
      state: "California",
      emoji: "🌉",
      accent: "#c8452d",
      tagline: "Hills, bay views and the Golden Gate in winter light.",
      mode: "fly",
      status: "pending",
      dates: { start: "2027-01-15", end: "2027-01-18", nights: 3, label: "Fri Jan 15 – Mon Jan 18" },
      checked: null,
      airports: { origin: ["ORD", "MDW"], dest: ["SFO", "OAK", "SJC"] },
      flights: { outbound: [], return: [] },
      lodging: [],
      extras: [],
      picks: [],
      verdict: "",
      notes: [],
      sources: []
    },

    /* ------------------------------------------------------------------ */
    {
      id: "ski-granite-peak",
      group: "ski",
      destination: "Granite Peak",
      state: "Wausau, Wisconsin",
      emoji: "⛷️",
      accent: "#2a8bb5",
      tagline: "Road trip to Rib Mountain: one room for four, lifts and lodging at the lowest price.",
      mode: "drive",
      status: "ready",
      dates: { start: "2027-01-29", end: "2027-01-31", nights: 2, label: "Fri Jan 29 – Sun Jan 31" },
      checked: "2026-12-20",
      airports: { origin: [], dest: [] },
      flights: { outbound: [], return: [] },
      drive: { miles: 262, oneWayHours: 4.2, gasPerCar: 78, tollsPerCar: 14, cars: 1, note: "DEMO numbers. Leaving around 4 PM on Friday avoids the worst of the Chicago traffic." },
      lodging: [
        {
          id: "l-inn", name: "Rib Mountain Inn (demo)", area: "5 min from the lifts", stars: 2, rating: 3.9, ratingCount: 520,
          source: "Chase Travel", roomType: "2 Queen Beds", sleeps: 4, perNight: 109, totalPerRoom: 255,
          refundable: true, cancellation: "Free cancellation until Jan 27",
          tags: ["Cheapest that fits four"], pros: ["Lowest price for a 4-person room"], cons: ["Dated rooms"],
          url: "https://example.com/demo/rib-inn"
        },
        {
          id: "l-suites", name: "Wausau Suites (demo)", area: "Downtown Wausau", stars: 3, rating: 4.3, ratingCount: 980,
          source: "Chase Travel", roomType: "2 Queens + sleeper sofa", sleeps: 6, perNight: 139, totalPerRoom: 318,
          refundable: false, cancellation: "Non-refundable",
          points: { program: "Chase Ultimate Rewards", total: 21200, cashCopay: 0, note: "Priced at 1.5¢ per point" },
          tags: [], pros: ["Room to spread out", "Free breakfast"], cons: ["15 minutes to the hill"],
          url: "https://example.com/demo/suites"
        },
        {
          id: "l-lodge", name: "Slopeside Lodge (demo)", area: "Ski-in / ski-out", stars: 3, rating: 4.5, ratingCount: 410,
          source: "Google Hotels", roomType: "2 Queen Beds", sleeps: 4, perNight: 219, totalPerRoom: 482,
          refundable: true, cancellation: "Free cancellation until Jan 26",
          tags: ["Ski-in / ski-out"], pros: ["Step out onto the slopes", "Hot tub"], cons: ["Roughly double the price"],
          url: "https://example.com/demo/slopeside"
        },
        {
          id: "l-house", name: "Hyatt House Wausau (demo)", brand: "Hyatt House", area: "Near Rib Mountain", stars: 3, rating: 4.4, ratingCount: 760,
          source: "Hyatt", roomType: "2 Queen Beds", sleeps: 4, perNight: 149, totalPerRoom: 330,
          refundable: true, cancellation: "Free cancellation until Jan 28",
          points: { program: "World of Hyatt", perNight: 15000, total: 30000, cashCopay: 0 },
          tags: [], pros: ["Kitchenette", "Breakfast included"], cons: ["Points rate is only so-so"],
          url: "https://example.com/demo/hyatt-house"
        },
        {
          id: "l-motel", name: "Roadside Motel (demo)", area: "Highway exit", stars: 2, rating: 3.4, ratingCount: 300,
          source: "Google Hotels", roomType: "1 King Bed", sleeps: 2, perNight: 79, totalPerRoom: 189,
          refundable: false, cancellation: "Non-refundable",
          tags: [], pros: ["Cheapest sticker price"], cons: ["Sleeps 2: you would need two rooms"],
          url: "https://example.com/demo/motel"
        }
      ],
      extras: [
        { id: "lift", label: "Lift tickets", perPerson: 74, qty: 2, optional: false, defaultOn: true, note: "Weekend day ticket × 2 days" },
        { id: "rental", label: "Ski or board rental", perPerson: 45, qty: 2, optional: true, defaultOn: true, note: "Skip it if anyone owns gear" },
        { id: "helmet", label: "Helmet rental", perPerson: 12, qty: 2, optional: true, defaultOn: false },
        { id: "lunch", label: "Lunch on the hill", perPerson: 18, qty: 2, optional: true, defaultOn: false, note: "Lodge cafeteria prices" }
      ],
      picks: [
        { id: "cheap", label: "Cheapest", lodging: "l-inn", rooms: 1, pay: "cash", extras: ["rental"], why: "The cheapest room that actually sleeps four, with tickets and rentals counted. Hard to beat for a two-night ski weekend." },
        { id: "slope", label: "Slopeside", lodging: "l-lodge", rooms: 1, pay: "cash", extras: ["rental"], why: "Ski-in / ski-out saves shuttling gear back and forth, and the hot tub is worth something after a long day." },
        { id: "points", label: "Points play", lodging: "l-house", rooms: 1, pay: "points", extras: ["rental"], why: "Hyatt House on points: 7,500 points each, and the only lodging cost is the drive and the lift tickets." }
      ],
      verdict: "Rib Mountain Inn is the best value for four: cheapest room that fits everyone, five minutes from the lifts.",
      notes: ["DEMO: all prices are invented.", "Lift ticket prices are per person per day. Gas and tolls assume one car."],
      sources: [{ label: "Granite Peak lift tickets (demo link)", url: "https://example.com/demo/granite-peak" }]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "mar-nola",
      group: "march",
      destination: "New Orleans",
      state: "Louisiana",
      emoji: "🎷",
      accent: "#7b3fa0",
      tagline: "An early-spring weekend of live music and long lunches.",
      mode: "fly",
      status: "ready",
      dates: { start: "2027-03-05", end: "2027-03-07", nights: 2, label: "Fri Mar 5 – Sun Mar 7" },
      checked: "2026-12-20",
      airports: { origin: ["ORD", "MDW"], dest: ["MSY"] },
      weekendScan: [
        { label: "Mar 5–7", start: "2027-03-05", end: "2027-03-07", bestRoundTrip: 168, airline: "Spirit", note: "Cheapest weekend; before spring break.", chosen: true },
        { label: "Mar 12–14", start: "2027-03-12", end: "2027-03-14", bestRoundTrip: 212, airline: "United", note: "St. Patrick's weekend in Chicago." },
        { label: "Mar 19–21", start: "2027-03-19", end: "2027-03-21", bestRoundTrip: 246, airline: "American", note: "Spring-break fares kick in." },
        { label: "Mar 26–28", start: "2027-03-26", end: "2027-03-28", bestRoundTrip: 301, airline: "United", note: "Easter weekend. Fares peak." }
      ],
      flights: {
        outbound: [
          { id: "o-nk", airline: "Spirit", flightNo: "NK 9101", from: "ORD", to: "MSY", depart: "12:50", arrive: "15:12", duration: "2h 22m", price: 49, fare: "Bare Fare", carryOnFee: 50, source: "Google Flights", tags: [] },
          { id: "o-ua", airline: "United", flightNo: "UA 9102", from: "ORD", to: "MSY", depart: "14:05", arrive: "16:27", duration: "2h 22m", price: 99, fare: "Main Cabin", carryOnFee: 0, source: "Google Flights", tags: ["Best times"] },
          { id: "o-wn", airline: "Southwest", flightNo: "WN 9103", from: "MDW", to: "MSY", depart: "15:40", arrive: "17:55", duration: "2h 15m", price: 89, fare: "Wanna Get Away", carryOnFee: 0, source: "Google Flights", tags: [] }
        ],
        return: [
          { id: "r-nk", airline: "Spirit", flightNo: "NK 9111", from: "MSY", to: "ORD", depart: "15:35", arrive: "18:00", duration: "2h 25m", price: 59, fare: "Bare Fare", carryOnFee: 50, source: "Google Flights", tags: [] },
          { id: "r-ua", airline: "United", flightNo: "UA 9112", from: "MSY", to: "ORD", depart: "17:10", arrive: "19:32", duration: "2h 22m", price: 99, fare: "Main Cabin", carryOnFee: 0, source: "Google Flights", tags: ["Best times"] },
          { id: "r-wn", airline: "Southwest", flightNo: "WN 9113", from: "MSY", to: "MDW", depart: "19:05", arrive: "21:25", duration: "2h 20m", price: 79, fare: "Wanna Get Away", carryOnFee: 0, source: "Google Flights", tags: [] }
        ]
      },
      lodging: [
        {
          id: "l-place", name: "Hyatt Place Downtown (demo)", brand: "Hyatt Place", area: "Central Business District", stars: 3, rating: 4.1, ratingCount: 2200,
          source: "Hyatt", roomType: "2 Double Beds", sleeps: 4, perNight: 165, totalPerRoom: 340,
          refundable: true, cancellation: "Free cancellation until Mar 3",
          points: { program: "World of Hyatt", perNight: 12000, total: 24000, cashCopay: 0 },
          tags: [], pros: ["Free breakfast"], cons: ["Short ride to the Quarter"], url: "https://example.com/demo/hyatt-place-mar"
        },
        {
          id: "l-inn", name: "Garden District Inn (demo)", area: "Garden District", stars: 3, rating: 4.2, ratingCount: 1840,
          source: "Chase Travel", roomType: "2 Queen Beds", sleeps: 4, perNight: 169, totalPerRoom: 360,
          refundable: false, cancellation: "Non-refundable",
          points: { program: "Chase Ultimate Rewards", total: 24000, cashCopay: 0 },
          tags: [], pros: ["Streetcar line"], cons: ["Non-refundable"], url: "https://example.com/demo/garden-inn-mar"
        },
        {
          id: "l-budget", name: "Budget Lodge Airport (demo)", area: "Near the airport", stars: 2, rating: 3.6, ratingCount: 640,
          source: "Google Hotels", roomType: "2 Queen Beds", sleeps: 4, perNight: 99, totalPerRoom: 240,
          refundable: false, cancellation: "Non-refundable",
          tags: ["Cheapest"], pros: ["Lowest price"], cons: ["Far from everything"], url: "https://example.com/demo/budget-lodge-mar"
        }
      ],
      extras: [],
      picks: [
        { id: "best", label: "Best value", outbound: "o-wn", return: "r-wn", lodging: "l-inn", rooms: 2, pay: "cash", why: "Southwest both ways keeps the carry-on free, and the inn is the best place to stay per dollar." },
        { id: "cheap", label: "Cheapest", outbound: "o-wn", return: "r-wn", lodging: "l-budget", rooms: 2, pay: "cash", why: "Lowest total. The lodge is out by the airport, so budget for rides." }
      ],
      verdict: "March 5–7 is the cheapest weekend by a wide margin. Southwest both ways plus the Garden District inn is the pick.",
      notes: ["DEMO: all prices are invented.", "The weekend scan compares nonstop round-trip fares from Google Flights."],
      sources: [{ label: "Google Flights date grid (demo link)", url: "https://example.com/demo/date-grid" }]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "mar-nyc",
      group: "march",
      destination: "New York City",
      state: "New York",
      emoji: "🗽",
      accent: "#d99a00",
      tagline: "A late-winter city weekend before spring-break prices arrive.",
      mode: "fly",
      status: "pending",
      dates: { start: null, end: null, nights: 2, label: "Fri–Sun in March (weekend TBD)" },
      checked: null,
      airports: { origin: ["ORD", "MDW"], dest: ["JFK", "LGA", "EWR"] },
      weekendScan: [],
      flights: { outbound: [], return: [] },
      lodging: [],
      extras: [],
      picks: [],
      verdict: "",
      notes: [],
      sources: []
    },

    /* ------------------------------------------------------------------ */
    {
      id: "mar-sf",
      group: "march",
      destination: "San Francisco",
      state: "California",
      emoji: "🌉",
      accent: "#c8452d",
      tagline: "Mild March weather on the bay, with the cheapest weekend picked from the scan.",
      mode: "fly",
      status: "pending",
      dates: { start: null, end: null, nights: 2, label: "Fri–Sun in March (weekend TBD)" },
      checked: null,
      airports: { origin: ["ORD", "MDW"], dest: ["SFO", "OAK", "SJC"] },
      weekendScan: [],
      flights: { outbound: [], return: [] },
      lodging: [],
      extras: [],
      picks: [],
      verdict: "",
      notes: [],
      sources: []
    }
  ]
};
