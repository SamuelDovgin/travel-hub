/* Granite Peak ski trips: MLK weekend (2 or 3 nights) and Fri Jan 29 – Sun Jan 31, 2027; checked 2026-12-23. Loaded after data/plans.js.
 * Format: data/SCHEMA.md. Research notes: research/2026-12-23-ski-mlk.md (rooms, packages, lift tickets),
 * research/2026-12-20-granite-peak.md (rentals, first capture) and research/2026-12-22-reviews.md (breakfast). */
window.TRAVEL_HUB.plans.push(
{
  "id": "ski-mlk-2n",
  "group": "ski",
  "destination": "Granite Peak",
  "state": "Wausau, Wisconsin",
  "emoji": "⛷️",
  "accent": "#2a8bb5",
  "tagline": "MLK weekend, the short way: ski Saturday and Sunday, with Monday free at home.",
  "mode": "drive",
  "status": "ready",
  "dates": {
    "start": "2027-01-15",
    "end": "2027-01-17",
    "nights": 2,
    "label": "Fri Jan 15 – Sun Jan 17"
  },
  "checked": "2026-12-23",
  "airports": {
    "origin": [],
    "dest": []
  },
  "flights": {
    "outbound": [],
    "return": []
  },
  "drive": {
    "miles": 275,
    "oneWayHours": 4.75,
    "gasPerCar": 65,
    "tollsPerCar": 12,
    "cars": 1,
    "note": "Roughly 275 miles and 4h45m each way (sources quote 273 to 284 miles and 4h40m to 5h20m). Gas assumes about 28 mpg and $3 a gallon; Illinois tolls are electronic (I-PASS or pay by plate) and Wisconsin has none. Both numbers are estimates for the round trip in one car."
  },
  "lodging": [
    {
      "id": "l-days",
      "name": "Days Inn & Suites by Wyndham",
      "area": "Wausau, 1–5 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "Two Queen Beds, non-smoking",
      "sleeps": 4,
      "perNight": 95,
      "totalPerRoom": 215,
      "package": true,
      "refundable": false,
      "tags": [
        "Lowest price",
        "Closest to the lifts"
      ],
      "pros": [
        "Cheapest room that fits four (two queen beds)",
        "Free continental breakfast (6–9 a.m. per Wyndham), indoor pool and hot tub",
        "In the closest distance band to the lifts (1 to 5 minutes)"
      ],
      "cons": [
        "Budget motel",
        "Weak recent breakfast reviews: 2 of 9 good, and one says hot eggs and sausage are gone"
      ],
      "note": "Estimated all-in: $95 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-bantr-direct",
      "name": "bantr Grand Hotel (booked direct)",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Google Hotels",
      "url": "https://www.google.com/travel/hotels?q=bantr+Grand+Hotel+Wausau+-+Rothschild+WI",
      "roomType": "2 queen beds (some with a kitchen)",
      "sleeps": 4,
      "perNight": 134,
      "totalPerRoom": 303,
      "refundable": null,
      "tags": [],
      "pros": [
        "Cheaper than this hotel's Ski & Stay package for these dates"
      ],
      "cons": [
        "Lift tickets bought separately",
        "Confirm the bed type on the rate"
      ],
      "note": "Estimated all-in: $134 a night x 2 nights + about 13% tax (a calculation, not a quote). Google Hotels nightly price for 4 adults."
    },
    {
      "id": "l-tower",
      "name": "Best Western Plus Wausau Tower Inn",
      "area": "Wausau, 2.8 mi from the hill",
      "source": "Google Hotels",
      "url": "https://www.google.com/travel/hotels?q=Best+Western+Plus+Wausau+Tower+Inn+WI",
      "roomType": "2 queen beds (per listings)",
      "sleeps": 4,
      "perNight": 135,
      "totalPerRoom": 305,
      "refundable": null,
      "tags": [
        "Great breakfast"
      ],
      "pros": [
        "Recent breakfast reviews: 6 of 9 good, 3 OK, none bad",
        "Guests rate it 4.5 on Google"
      ],
      "cons": [
        "Booked direct, not through Granite Peak: lift tickets bought separately"
      ],
      "note": "Estimated all-in: $135 a night x 2 nights + about 13% tax (a calculation, not a quote). Google Hotels nightly price for 4 adults. Booking sites later showed two queen beds from $316.98 (Super.com, free cancellation): see Booking-site rates."
    },
    {
      "id": "l-super8",
      "name": "Super 8 by Wyndham",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "2 Queen Beds, non-smoking",
      "sleeps": 4,
      "perNight": 145,
      "totalPerRoom": 328,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Second-cheapest two-queen room"
      ],
      "cons": [
        "Continental breakfast only: reviewers report no cooked hot items"
      ],
      "note": "Estimated all-in: $145 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-cobblestone",
      "name": "Cobblestone Hotel & Suites",
      "area": "Wausau, 16–20 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "Standard Two Queen",
      "sleeps": 4,
      "perNight": 159,
      "totalPerRoom": 359,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Two queen beds and free breakfast (reviews not checked)"
      ],
      "cons": [
        "16 to 20 minutes from the lifts"
      ],
      "note": "Estimated all-in: $159 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-country",
      "name": "Country Inn & Suites by Radisson",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "Standard Double Queen Room (2 queen beds)",
      "sleeps": 4,
      "perNight": 160,
      "totalPerRoom": 362,
      "package": true,
      "refundable": false,
      "tags": [
        "Best breakfast value"
      ],
      "pros": [
        "Free hot breakfast: 9 of the 10 newest breakfast reviews were good",
        "Two queen beds"
      ],
      "cons": [
        "11 to 15 minutes from the lifts"
      ],
      "note": "Estimated all-in: $160 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-laquinta",
      "name": "La Quinta by Wyndham",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "2 double beds",
      "sleeps": 4,
      "perNight": 170,
      "totalPerRoom": 384,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Free breakfast with mostly good recent reviews (6 of 9)"
      ],
      "cons": [
        "Two double beds, not queens"
      ],
      "note": "Estimated all-in: $170 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-fairfield",
      "name": "Fairfield Inn & Suites",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Google Hotels",
      "url": "https://www.google.com/travel/hotels?q=Fairfield+by+Marriott+Inn+%26+Suites+Wausau+Wausau+WI",
      "roomType": "2 queen beds (per listings)",
      "sleeps": 4,
      "perNight": 178,
      "totalPerRoom": 402,
      "refundable": null,
      "tags": [
        "Best breakfast"
      ],
      "pros": [
        "All 10 newest breakfast reviews were good (hot buffet)",
        "Two queen beds"
      ],
      "cons": [
        "Not on Granite Peak's page this weekend: booked direct, with lift tickets bought separately"
      ],
      "note": "Estimated all-in: $178 a night x 2 nights + about 13% tax (a calculation, not a quote). Google Hotels nightly price for 4 adults. Booking sites later showed two queen beds: $399.72 non-refundable on Priceline (see Booking-site rates)."
    },
    {
      "id": "l-bantr",
      "name": "bantr Grand Hotel",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "2 Queen Fireplace suite",
      "sleeps": 4,
      "perNight": 189,
      "totalPerRoom": 427,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Fireplace suite with two queen beds and a queen sofa sleeper"
      ],
      "cons": [
        "Breakfast is not listed as free: check your rate"
      ],
      "note": "Estimated all-in: $189 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-jefferson",
      "name": "Jefferson Street Inn",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "Executive Queen Room (2 queen beds)",
      "sleeps": 4,
      "perNight": 195,
      "totalPerRoom": 441,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Two queen beds"
      ],
      "cons": [
        "Breakfast is not free"
      ],
      "note": "Estimated all-in: $195 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-hampton",
      "name": "Hampton Inn",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "Two Queen Beds",
      "sleeps": 4,
      "perNight": 199,
      "totalPerRoom": 450,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [],
      "cons": [
        "Mixed breakfast reviews: 4 of 9 good, 2 bad"
      ],
      "note": "Estimated all-in: $199 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-courtyard",
      "name": "Courtyard by Marriott",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55",
      "roomType": "King Room with sofa sleeper",
      "sleeps": 4,
      "perNight": 219,
      "totalPerRoom": 495,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [],
      "cons": [
        "One king bed and a sofa sleeper",
        "Breakfast costs extra"
      ],
      "note": "Estimated all-in: $219 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    }
  ],
  "extras": [
    {
      "id": "x-lift-ya",
      "label": "Lift tickets, ages 13–30, 2 days (Sat + Sun)",
      "perPerson": 214,
      "packagePerPerson": 190,
      "qty": 1,
      "optional": true,
      "defaultOn": true,
      "note": "$190 each in a Ski & Stay package, $214 bought on their own. Prices are for buying by about Jan 5. Your total uses the package price when the hotel is booked on Granite Peak's page."
    },
    {
      "id": "x-lift-adult",
      "label": "Lift tickets, ages 31–79, 2 days (Sat + Sun)",
      "perPerson": 241,
      "packagePerPerson": 214,
      "qty": 1,
      "optional": true,
      "defaultOn": false,
      "note": "$214 each in a Ski & Stay package, $241 bought on their own. Prices are for buying by about Jan 5. Your total uses the package price when the hotel is booked on Granite Peak's page."
    },
    {
      "id": "x-rental",
      "label": "Ski or snowboard rental, standard (per day)",
      "perPerson": 62,
      "qty": 2,
      "optional": true,
      "defaultOn": false,
      "note": "Sport ski $70 a day, demo $95. Packages advertise 20% off rentals; that price was not captured."
    },
    {
      "id": "x-helmet",
      "label": "Helmet rental",
      "perPerson": 14,
      "qty": 2,
      "optional": true,
      "defaultOn": false,
      "note": "Listed at $14; confirm whether it is per day or per rental."
    }
  ],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "lodging": "l-country",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "Free hot breakfast that 9 of the 10 newest breakfast reviews praised, and two queen beds. Room $91 + lift tickets $190 + gas and tolls $19 = $300 per person, $37 more than the cheapest choice."
    },
    {
      "id": "cheap",
      "label": "Cheapest",
      "lodging": "l-days",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "The lowest-priced two-queen room and the closest to the lifts, but its recent breakfast reviews are weak. Room $54 + lift tickets $190 + gas and tolls $19 = $263 per person."
    },
    {
      "id": "breakfast",
      "label": "Best breakfast",
      "lodging": "l-fairfield",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "All 10 newest breakfast reviews were good and guests rate the hotel highly. Room $101 + lift tickets $214 + gas and tolls $19 = $334 per person. Booked direct, not through Granite Peak."
    },
    {
      "id": "gear",
      "label": "No own gear",
      "lodging": "l-country",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya",
        "x-rental",
        "x-helmet"
      ],
      "why": "If nobody has gear: Country Inn plus standard rentals and helmets for every ski day brings it to $452 per person (lifts, rentals and helmets together are $342)."
    }
  ],
  "verdict": "Country Inn is again the value pick at about $300 per person, $28 more than Jan 29–31 because holiday lift tickets and rooms cost more. Days Inn is cheapest at about $263, with weak breakfast reviews. Booking now is non-refundable unless you add the Spot Refund Guarantee.",
  "notes": [
    "Every room on Granite Peak's booking page is sold only as a Ski & Stay package: each room needs at least two lift tickets, for as many days as nights. The totals assume all four ski, at the package price. Nothing was added to a cart. Phone: +1 (715) 845-2846.",
    "Booking MLK weekend now is non-refundable: Jan 15 is under 30 days away, so only the Spot Refund Guarantee add-on gives a way out.",
    "Holiday pricing: Saturday and Sunday lift tickets cost more than on Jan 30 and 31. Book by about Jan 5 (10 days ahead) for the prices shown.",
    "Check the bed type: the cheapest rooms at Country Inn and Hampton have one king bed, and Courtyard and Hilton Garden Inn are one king bed plus a sofa bed. Fairfield is not on Granite Peak's page for these dates.",
    "Google Hotels showed some of these hotels cheaper booked direct, with lift tickets bought on their own. Where the beds are confirmed, those are listed as separate 'booked direct' options.",
    "Wisconsin lodging tax was not shown by the booking engine: the estimate adds about 13% (unverified). Tax on lift tickets at checkout was not checked. Gas and tolls are estimates (see the drive note).",
    "With two rooms, the cheapest two-adult rooms often have one bed: pick a two-bed room type if you want separate beds.",
    "A lift ticket of two days or more includes free night skiing the evening before your first ski day, so Friday night is free if you arrive in time.",
    "Chase Travel was checked only for the hotels under Booking-site rates. Not captured: breakfast reviews for Cobblestone, Jefferson Street Inn, Comfort Inn and Inn at the River."
  ],
  "sources": [
    {
      "label": "Granite Peak lodging and packages (4 adults, Fri Jan 15 to Sun Jan 17)",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-17&adult=55,55,55,55"
    },
    {
      "label": "Granite Peak lift tickets",
      "url": "https://book.skigranitepeak.com/lift-tickets/?days=2&month=1&age_category=4&year=2027"
    },
    {
      "label": "Granite Peak package terms",
      "url": "https://www.skigranitepeak.com/plan-purchase/packages-specials"
    },
    {
      "label": "Google Hotels, Wausau",
      "url": "https://www.google.com/travel/hotels?q=hotels%20in%20Wausau%20WI"
    },
    {
      "label": "Chase Travel trip cart, Jan 15 to 17 (read Dec 23)"
    },
    {
      "label": "Priceline, Country Inn (4 adults, Jan 15 to 17)",
      "url": "https://www.priceline.com/relax/at/3223405/from/20270115/to/20270117/rooms/1/adults/4"
    },
    {
      "label": "Super.com, Country Inn (4 adults, Jan 15 to 17)",
      "url": "https://www.super.com/travel/hotels/country-inn-suites-by-radisson-wausau-wi-schofield/AGvZ986G?currency=USD&checkin_at=2027-01-15&checkout_at=2027-01-17&num_adults=4&children=%5B%5D"
    }
  ],
  "hyattNote": "No Hyatt is within reach of Granite Peak: the nearest is Hyatt Regency Green Bay (Category 2), 85 miles from Wausau, so this trip is cash."
},
{
  "id": "ski-mlk-3n",
  "group": "ski",
  "destination": "Granite Peak",
  "state": "Wausau, Wisconsin",
  "emoji": "⛷️",
  "accent": "#2a8bb5",
  "tagline": "MLK weekend, the long way: three nights and ski Saturday to Monday.",
  "mode": "drive",
  "status": "ready",
  "dates": {
    "start": "2027-01-15",
    "end": "2027-01-18",
    "nights": 3,
    "label": "Fri Jan 15 – Mon Jan 18"
  },
  "checked": "2026-12-23",
  "airports": {
    "origin": [],
    "dest": []
  },
  "flights": {
    "outbound": [],
    "return": []
  },
  "drive": {
    "miles": 275,
    "oneWayHours": 4.75,
    "gasPerCar": 65,
    "tollsPerCar": 12,
    "cars": 1,
    "note": "Roughly 275 miles and 4h45m each way (sources quote 273 to 284 miles and 4h40m to 5h20m). Gas assumes about 28 mpg and $3 a gallon; Illinois tolls are electronic (I-PASS or pay by plate) and Wisconsin has none. Both numbers are estimates for the round trip in one car."
  },
  "lodging": [
    {
      "id": "l-days",
      "name": "Days Inn & Suites by Wyndham",
      "area": "Wausau, 1–5 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "Two Queen Beds, non-smoking",
      "sleeps": 4,
      "perNight": 91.67,
      "totalPerRoom": 311,
      "package": true,
      "refundable": false,
      "tags": [
        "Lowest price",
        "Closest to the lifts"
      ],
      "pros": [
        "Cheapest room that fits four (two queen beds)",
        "Free continental breakfast (6–9 a.m. per Wyndham), indoor pool and hot tub",
        "In the closest distance band to the lifts (1 to 5 minutes)"
      ],
      "cons": [
        "Budget motel",
        "Weak recent breakfast reviews: 2 of 9 good, and one says hot eggs and sausage are gone"
      ],
      "note": "Estimated all-in: $91.67 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-super8-direct",
      "name": "Super 8 by Wyndham (booked direct)",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Google Hotels",
      "url": "https://www.google.com/travel/hotels?q=Super+8+by+Wyndham+Wausau+WI",
      "roomType": "2 queen beds, about 290 sq ft",
      "sleeps": 4,
      "perNight": 108,
      "totalPerRoom": 366,
      "refundable": null,
      "tags": [],
      "pros": [
        "Cheaper than this hotel's Ski & Stay package for these dates"
      ],
      "cons": [
        "Lift tickets bought separately",
        "Confirm the bed type on the rate"
      ],
      "note": "Estimated all-in: $108 a night x 3 nights + about 13% tax (a calculation, not a quote). Google Hotels nightly price for 4 adults."
    },
    {
      "id": "l-laquinta-direct",
      "name": "La Quinta by Wyndham (booked direct)",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Google Hotels",
      "url": "https://www.google.com/travel/hotels?q=La+Quinta+Inn+by+Wyndham+Wausau+WI",
      "roomType": "2 double beds on Granite Peak's page (other listings say queens)",
      "sleeps": 4,
      "perNight": 121,
      "totalPerRoom": 410,
      "refundable": null,
      "tags": [],
      "pros": [
        "Cheaper than this hotel's Ski & Stay package for these dates"
      ],
      "cons": [
        "Lift tickets bought separately",
        "Confirm the bed type on the rate"
      ],
      "note": "Estimated all-in: $121 a night x 3 nights + about 13% tax (a calculation, not a quote). Google Hotels nightly price for 4 adults."
    },
    {
      "id": "l-tower",
      "name": "Best Western Plus Wausau Tower Inn",
      "area": "Wausau, 2.8 mi from the hill",
      "source": "Google Hotels",
      "url": "https://www.google.com/travel/hotels?q=Best+Western+Plus+Wausau+Tower+Inn+WI",
      "roomType": "2 queen beds (per listings)",
      "sleeps": 4,
      "perNight": 125,
      "totalPerRoom": 424,
      "refundable": null,
      "tags": [
        "Great breakfast"
      ],
      "pros": [
        "Recent breakfast reviews: 6 of 9 good, 3 OK, none bad",
        "Guests rate it 4.5 on Google"
      ],
      "cons": [
        "Booked direct, not through Granite Peak: lift tickets bought separately",
        "Confirm two queen beds on the rate"
      ],
      "note": "Estimated all-in: $125 a night x 3 nights + about 13% tax (a calculation, not a quote). Google Hotels nightly price for 4 adults."
    },
    {
      "id": "l-bantr-direct",
      "name": "bantr Grand Hotel (booked direct)",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Google Hotels",
      "url": "https://www.google.com/travel/hotels?q=bantr+Grand+Hotel+Wausau+-+Rothschild+WI",
      "roomType": "2 queen beds (some with a kitchen)",
      "sleeps": 4,
      "perNight": 128,
      "totalPerRoom": 434,
      "refundable": null,
      "tags": [],
      "pros": [
        "Cheaper than this hotel's Ski & Stay package for these dates"
      ],
      "cons": [
        "Lift tickets bought separately",
        "Confirm the bed type on the rate"
      ],
      "note": "Estimated all-in: $128 a night x 3 nights + about 13% tax (a calculation, not a quote). Google Hotels nightly price for 4 adults."
    },
    {
      "id": "l-super8",
      "name": "Super 8 by Wyndham",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "2 Queen Beds, non-smoking",
      "sleeps": 4,
      "perNight": 141.67,
      "totalPerRoom": 480,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Second-cheapest two-queen room"
      ],
      "cons": [
        "Continental breakfast only: reviewers report no cooked hot items"
      ],
      "note": "Estimated all-in: $141.67 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-cobblestone",
      "name": "Cobblestone Hotel & Suites",
      "area": "Wausau, 16–20 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "Standard Two Queen",
      "sleeps": 4,
      "perNight": 144,
      "totalPerRoom": 488,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Two queen beds and free breakfast (reviews not checked)"
      ],
      "cons": [
        "16 to 20 minutes from the lifts"
      ],
      "note": "Estimated all-in: $144 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-country",
      "name": "Country Inn & Suites by Radisson",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "Standard Double Queen Room (2 queen beds)",
      "sleeps": 4,
      "perNight": 156.67,
      "totalPerRoom": 531,
      "package": true,
      "refundable": false,
      "tags": [
        "Best breakfast value"
      ],
      "pros": [
        "Free hot breakfast: 9 of the 10 newest breakfast reviews were good",
        "Two queen beds"
      ],
      "cons": [
        "11 to 15 minutes from the lifts"
      ],
      "note": "Estimated all-in: $156.67 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-fairfield",
      "name": "Fairfield Inn & Suites",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Google Hotels",
      "url": "https://www.google.com/travel/hotels?q=Fairfield+by+Marriott+Inn+%26+Suites+Wausau+Wausau+WI",
      "roomType": "2 queen beds (per listings)",
      "sleeps": 4,
      "perNight": 169,
      "totalPerRoom": 573,
      "refundable": null,
      "tags": [
        "Best breakfast"
      ],
      "pros": [
        "All 10 newest breakfast reviews were good (hot buffet)",
        "Two queen beds"
      ],
      "cons": [
        "Not on Granite Peak's page this weekend: booked direct, with lift tickets bought separately",
        "Confirm two queen beds on the rate"
      ],
      "note": "Estimated all-in: $169 a night x 3 nights + about 13% tax (a calculation, not a quote). Google Hotels nightly price for 4 adults."
    },
    {
      "id": "l-laquinta",
      "name": "La Quinta by Wyndham",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "2 double beds",
      "sleeps": 4,
      "perNight": 170,
      "totalPerRoom": 576,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Free breakfast with mostly good recent reviews (6 of 9)"
      ],
      "cons": [
        "Two double beds, not queens"
      ],
      "note": "Estimated all-in: $170 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-bantr",
      "name": "bantr Grand Hotel",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "2 Queen Fireplace suite",
      "sleeps": 4,
      "perNight": 182.33,
      "totalPerRoom": 618,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Fireplace suite with two queen beds and a queen sofa sleeper"
      ],
      "cons": [
        "Breakfast is not listed as free: check your rate"
      ],
      "note": "Estimated all-in: $182.33 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-jefferson",
      "name": "Jefferson Street Inn",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "Executive Queen Room (2 queen beds)",
      "sleeps": 4,
      "perNight": 185,
      "totalPerRoom": 627,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [
        "Two queen beds"
      ],
      "cons": [
        "Breakfast is not free"
      ],
      "note": "Estimated all-in: $185 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-hampton",
      "name": "Hampton Inn",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "Two Queen Beds",
      "sleeps": 4,
      "perNight": 199,
      "totalPerRoom": 675,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [],
      "cons": [
        "Mixed breakfast reviews: 4 of 9 good, 2 bad"
      ],
      "note": "Estimated all-in: $199 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-courtyard",
      "name": "Courtyard by Marriott",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "King Room with sofa sleeper",
      "sleeps": 4,
      "perNight": 212.33,
      "totalPerRoom": 720,
      "package": true,
      "refundable": false,
      "tags": [],
      "pros": [],
      "cons": [
        "One king bed and a sofa sleeper",
        "Breakfast costs extra"
      ],
      "note": "Estimated all-in: $212.33 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-hgi",
      "name": "Hilton Garden Inn",
      "area": "Wausau, 1–5 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55",
      "roomType": "Standard King with sofa bed",
      "sleeps": 4,
      "perNight": 309,
      "totalPerRoom": 1048,
      "package": true,
      "refundable": false,
      "tags": [
        "Closest to the lifts"
      ],
      "pros": [
        "Same 1 to 5 minute band as Days Inn, with Hilton amenities"
      ],
      "cons": [
        "One king bed and a sofa bed",
        "Breakfast is not free"
      ],
      "note": "Estimated all-in: $309 a night x 3 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    }
  ],
  "extras": [
    {
      "id": "x-lift-ya",
      "label": "Lift tickets, ages 13–30, 3 days (Sat, Sun, Mon)",
      "perPerson": 275,
      "packagePerPerson": 275,
      "qty": 1,
      "optional": true,
      "defaultOn": true,
      "note": "$275 each, in a package or on their own. Prices are for buying by about Jan 5. Your total uses the package price when the hotel is booked on Granite Peak's page."
    },
    {
      "id": "x-lift-adult",
      "label": "Lift tickets, ages 31–79, 3 days (Sat, Sun, Mon)",
      "perPerson": 312,
      "packagePerPerson": 278,
      "qty": 1,
      "optional": true,
      "defaultOn": false,
      "note": "$278 each in a Ski & Stay package, $312 bought on their own. Prices are for buying by about Jan 5. Your total uses the package price when the hotel is booked on Granite Peak's page."
    },
    {
      "id": "x-rental",
      "label": "Ski or snowboard rental, standard (per day)",
      "perPerson": 62,
      "qty": 3,
      "optional": true,
      "defaultOn": false,
      "note": "Sport ski $70 a day, demo $95. Packages advertise 20% off rentals; that price was not captured."
    },
    {
      "id": "x-helmet",
      "label": "Helmet rental",
      "perPerson": 14,
      "qty": 3,
      "optional": true,
      "defaultOn": false,
      "note": "Listed at $14; confirm whether it is per day or per rental."
    }
  ],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "lodging": "l-tower",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "Great recent breakfast reviews (6 of 9 good, none bad), two queen beds and a 4.5 guest score. Room $106 + lift tickets $275 + gas and tolls $19 = $400 per person, $28 more than the cheapest choice. Booked direct, not through Granite Peak. Confirm two queen beds on the rate."
    },
    {
      "id": "package",
      "label": "Package pick",
      "lodging": "l-country",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "9 of the 10 newest breakfast reviews praised the free hot breakfast. Booked on Granite Peak's page: Room $133 + lift tickets $275 + gas and tolls $19 = $427 per person. It only works out cheaper than Tower Inn if all four of you are 31 or older, where the package lift price is lower."
    },
    {
      "id": "cheap",
      "label": "Cheapest",
      "lodging": "l-days",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "The lowest-priced two-queen room and the closest to the lifts, but its recent breakfast reviews are weak. Room $78 + lift tickets $275 + gas and tolls $19 = $372 per person."
    },
    {
      "id": "breakfast",
      "label": "Best breakfast",
      "lodging": "l-fairfield",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "All 10 newest breakfast reviews were good and guests rate the hotel highly. Room $144 + lift tickets $275 + gas and tolls $19 = $438 per person. Booked direct, not through Granite Peak."
    },
    {
      "id": "gear",
      "label": "No own gear",
      "lodging": "l-tower",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya",
        "x-rental",
        "x-helmet"
      ],
      "why": "If nobody has gear: Tower Inn plus standard rentals and helmets for every ski day brings it to $628 per person (lifts, rentals and helmets together are $503)."
    }
  ],
  "verdict": "Best Western Plus Tower Inn, booked direct, is the best value at about $400 per person; Country Inn’s package is about $427 and Days Inn is cheapest at about $372, with weak breakfast reviews. The third night and ski day add about $100 per person over the two-night MLK trip.",
  "notes": [
    "Every room on Granite Peak's booking page is sold only as a Ski & Stay package: each room needs at least two lift tickets, for as many days as nights. The totals assume all four ski, at the package price. Nothing was added to a cart. Phone: +1 (715) 845-2846.",
    "Booking MLK weekend now is non-refundable: Jan 15 is under 30 days away, so only the Spot Refund Guarantee add-on gives a way out.",
    "Holiday pricing: Saturday and Sunday lift tickets cost more than on Jan 30 and 31. Book by about Jan 5 (10 days ahead) for the prices shown.",
    "Check the bed type: the cheapest rooms at Country Inn and Hampton have one king bed, and Courtyard and Hilton Garden Inn are one king bed plus a sofa bed. Fairfield is not on Granite Peak's page for these dates.",
    "Google Hotels showed some of these hotels cheaper booked direct, with lift tickets bought on their own. Where the beds are confirmed, those are listed as separate 'booked direct' options.",
    "The 3-night 'Ski More, Save More' package adds $50 in Mountain Money per room to spend at the resort. It is not subtracted from the totals.",
    "Wisconsin lodging tax was not shown by the booking engine: the estimate adds about 13% (unverified). Tax on lift tickets at checkout was not checked. Gas and tolls are estimates (see the drive note).",
    "With two rooms, the cheapest two-adult rooms often have one bed: pick a two-bed room type if you want separate beds.",
    "A lift ticket of two days or more includes free night skiing the evening before your first ski day, so Friday night is free if you arrive in time.",
    "Not captured: Chase Travel prices for the Wausau hotels, and breakfast reviews for Cobblestone, Jefferson Street Inn, Comfort Inn and Inn at the River."
  ],
  "sources": [
    {
      "label": "Granite Peak lodging and packages (4 adults, Fri Jan 15 to Mon Jan 18)",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-15&enddate=2027-01-18&adult=55,55,55,55"
    },
    {
      "label": "Granite Peak lift tickets",
      "url": "https://book.skigranitepeak.com/lift-tickets/?days=3&month=1&age_category=4&year=2027"
    },
    {
      "label": "Granite Peak package terms",
      "url": "https://www.skigranitepeak.com/plan-purchase/packages-specials"
    },
    {
      "label": "Google Hotels, Wausau",
      "url": "https://www.google.com/travel/hotels?q=hotels%20in%20Wausau%20WI"
    }
  ],
  "hyattNote": "No Hyatt is within reach of Granite Peak: the nearest is Hyatt Regency Green Bay (Category 2), 85 miles from Wausau, so this trip is cash."
},
{
  "id": "ski-granite-peak",
  "group": "ski",
  "destination": "Granite Peak",
  "state": "Wausau, Wisconsin",
  "emoji": "⛷️",
  "accent": "#2a8bb5",
  "tagline": "Last weekend of January: one room for four, lifts and lodging at the lowest price.",
  "mode": "drive",
  "status": "ready",
  "dates": {
    "start": "2027-01-29",
    "end": "2027-01-31",
    "nights": 2,
    "label": "Fri Jan 29 – Sun Jan 31"
  },
  "checked": "2026-12-23",
  "airports": {
    "origin": [],
    "dest": []
  },
  "flights": {
    "outbound": [],
    "return": []
  },
  "drive": {
    "miles": 275,
    "oneWayHours": 4.75,
    "gasPerCar": 65,
    "tollsPerCar": 12,
    "cars": 1,
    "note": "Roughly 275 miles and 4h45m each way (sources quote 273 to 284 miles and 4h40m to 5h20m). Gas assumes about 28 mpg and $3 a gallon; Illinois tolls are electronic (I-PASS or pay by plate) and Wisconsin has none. Both numbers are estimates for the round trip in one car."
  },
  "lodging": [
    {
      "id": "l-days",
      "name": "Days Inn & Suites by Wyndham",
      "area": "Wausau, 1–5 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "Two Queen Beds, non-smoking",
      "sleeps": 4,
      "perNight": 95,
      "totalPerRoom": 215,
      "package": true,
      "refundable": null,
      "tags": [
        "Lowest price",
        "Closest to the lifts"
      ],
      "pros": [
        "Cheapest room that fits four (two queen beds)",
        "Free continental breakfast (6–9 a.m. per Wyndham), indoor pool and hot tub",
        "In the closest distance band to the lifts (1 to 5 minutes)"
      ],
      "cons": [
        "Budget motel",
        "Weak recent breakfast reviews: 2 of 9 good, and one says hot eggs and sausage are gone"
      ],
      "note": "Estimated all-in: $95 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-super8",
      "name": "Super 8 by Wyndham",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "2 Queen Beds, non-smoking",
      "sleeps": 4,
      "perNight": 130,
      "totalPerRoom": 294,
      "package": true,
      "refundable": null,
      "tags": [],
      "pros": [
        "Second-cheapest two-queen room"
      ],
      "cons": [
        "Continental breakfast only: reviewers report no cooked hot items"
      ],
      "note": "Estimated all-in: $130 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-country",
      "name": "Country Inn & Suites by Radisson",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "Standard Double Queen Room (2 queen beds)",
      "sleeps": 4,
      "perNight": 140,
      "totalPerRoom": 316,
      "package": true,
      "refundable": null,
      "tags": [
        "Best breakfast value"
      ],
      "pros": [
        "Free hot breakfast: 9 of the 10 newest breakfast reviews were good",
        "Two queen beds"
      ],
      "cons": [
        "11 to 15 minutes from the lifts"
      ],
      "note": "Estimated all-in: $140 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-laquinta",
      "name": "La Quinta by Wyndham",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "2 double beds",
      "sleeps": 4,
      "perNight": 150,
      "totalPerRoom": 339,
      "package": true,
      "refundable": null,
      "tags": [],
      "pros": [
        "Free breakfast with mostly good recent reviews (6 of 9)"
      ],
      "cons": [
        "Two double beds, not queens"
      ],
      "note": "Estimated all-in: $150 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-cobblestone",
      "name": "Cobblestone Hotel & Suites",
      "area": "Wausau, 16–20 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "Standard Two Queen",
      "sleeps": 4,
      "perNight": 159,
      "totalPerRoom": 359,
      "package": true,
      "refundable": null,
      "tags": [],
      "pros": [
        "Two queen beds and free breakfast (reviews not checked)"
      ],
      "cons": [
        "16 to 20 minutes from the lifts"
      ],
      "note": "Estimated all-in: $159 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-bantr",
      "name": "bantr Grand Hotel",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "2 Queen Studio",
      "sleeps": 4,
      "perNight": 159,
      "totalPerRoom": 359,
      "package": true,
      "refundable": null,
      "tags": [],
      "pros": [],
      "cons": [
        "Breakfast is not listed as free: check your rate"
      ],
      "note": "Estimated all-in: $159 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-jefferson",
      "name": "Jefferson Street Inn",
      "area": "Wausau, 11–15 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "Executive Queen Room (2 queen beds)",
      "sleeps": 4,
      "perNight": 195,
      "totalPerRoom": 441,
      "package": true,
      "refundable": null,
      "tags": [],
      "pros": [
        "Two queen beds"
      ],
      "cons": [
        "Breakfast is not free"
      ],
      "note": "Estimated all-in: $195 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-fairfield",
      "name": "Fairfield Inn & Suites",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "Standard Queen (2 queen beds)",
      "sleeps": 4,
      "perNight": 199,
      "totalPerRoom": 450,
      "package": true,
      "refundable": null,
      "tags": [],
      "pros": [
        "All 10 newest breakfast reviews were good (hot buffet)",
        "Two queen beds"
      ],
      "cons": [],
      "note": "Estimated all-in: $199 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-hampton",
      "name": "Hampton Inn",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "Two Queen Beds",
      "sleeps": 4,
      "perNight": 199,
      "totalPerRoom": 450,
      "package": true,
      "refundable": null,
      "tags": [],
      "pros": [],
      "cons": [
        "Mixed breakfast reviews: 4 of 9 good, 2 bad"
      ],
      "note": "Estimated all-in: $199 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-courtyard",
      "name": "Courtyard by Marriott",
      "area": "Wausau, 6–10 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "Queen Room (2 queen beds)",
      "sleeps": 4,
      "perNight": 229,
      "totalPerRoom": 518,
      "package": true,
      "refundable": null,
      "tags": [],
      "pros": [
        "Two queen beds"
      ],
      "cons": [
        "Breakfast costs extra"
      ],
      "note": "Estimated all-in: $229 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    },
    {
      "id": "l-hgi",
      "name": "Hilton Garden Inn",
      "area": "Wausau, 1–5 min to the lifts",
      "source": "Granite Peak Ski & Stay",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55",
      "roomType": "Standard King with sofa bed",
      "sleeps": 4,
      "perNight": 249,
      "totalPerRoom": 563,
      "package": true,
      "refundable": null,
      "tags": [
        "Closest to the lifts"
      ],
      "pros": [
        "Same 1 to 5 minute band as Days Inn, with Hilton amenities"
      ],
      "cons": [
        "One king bed and a sofa bed",
        "Breakfast is not free"
      ],
      "note": "Estimated all-in: $249 a night x 2 nights + about 13% Wisconsin/Wausau tax (a calculation, not a quote). Granite Peak booking page rate for 4 adults, sold only as a Ski & Stay package with lift tickets."
    }
  ],
  "extras": [
    {
      "id": "x-lift-ya",
      "label": "Lift tickets, ages 13–30, 2 days (Sat + Sun)",
      "perPerson": 196,
      "packagePerPerson": 174,
      "qty": 1,
      "optional": true,
      "defaultOn": true,
      "note": "$174 each in a Ski & Stay package, $196 bought on their own. Prices are for buying by about Jan 19. Your total uses the package price when the hotel is booked on Granite Peak's page."
    },
    {
      "id": "x-lift-adult",
      "label": "Lift tickets, ages 31–79, 2 days (Sat + Sun)",
      "perPerson": 223,
      "packagePerPerson": 198,
      "qty": 1,
      "optional": true,
      "defaultOn": false,
      "note": "$198 each in a Ski & Stay package, $223 bought on their own. Prices are for buying by about Jan 19. Your total uses the package price when the hotel is booked on Granite Peak's page."
    },
    {
      "id": "x-rental",
      "label": "Ski or snowboard rental, standard (per day)",
      "perPerson": 62,
      "qty": 2,
      "optional": true,
      "defaultOn": false,
      "note": "Sport ski $70 a day, demo $95. Packages advertise 20% off rentals; that price was not captured."
    },
    {
      "id": "x-helmet",
      "label": "Helmet rental",
      "perPerson": 14,
      "qty": 2,
      "optional": true,
      "defaultOn": false,
      "note": "Listed at $14; confirm whether it is per day or per rental."
    }
  ],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "lodging": "l-country",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "Free hot breakfast that 9 of the 10 newest breakfast reviews praised, and two queen beds. Room $79 + lift tickets $174 + gas and tolls $19 = $272 per person, $25 more than the cheapest choice."
    },
    {
      "id": "cheap",
      "label": "Cheapest",
      "lodging": "l-days",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "The lowest-priced two-queen room and the closest to the lifts, but its recent breakfast reviews are weak. Room $54 + lift tickets $174 + gas and tolls $19 = $247 per person."
    },
    {
      "id": "breakfast",
      "label": "Best breakfast",
      "lodging": "l-fairfield",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "All 10 newest breakfast reviews were good and guests rate the hotel highly. Room $113 + lift tickets $174 + gas and tolls $19 = $306 per person."
    },
    {
      "id": "slopes",
      "label": "Slopeside",
      "lodging": "l-hgi",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya"
      ],
      "why": "Hilton Garden Inn is 1 to 5 minutes from the lifts and has a top guest score, but breakfast is not free and this rate is one king bed plus a sofa bed: $334 per person."
    },
    {
      "id": "gear",
      "label": "No own gear",
      "lodging": "l-country",
      "rooms": 1,
      "pay": "cash",
      "extras": [
        "x-lift-ya",
        "x-rental",
        "x-helmet"
      ],
      "why": "If nobody has gear: Country Inn plus standard rentals and helmets for every ski day brings it to $424 per person (lifts, rentals and helmets together are $326)."
    }
  ],
  "verdict": "Country Inn & Suites is the best value if breakfast matters: two queen beds for about $316 all-in ($79 per person) and a free hot breakfast that 9 of the 10 newest breakfast reviews praised. With package lift tickets for Saturday and Sunday, gas and tolls it is about $272 per person, less than either MLK option. Days Inn is cheapest at about $247, but its recent breakfast reviews are weak.",
  "notes": [
    "Every room on Granite Peak's booking page is sold only as a Ski & Stay package: each room needs at least two lift tickets, for as many days as nights. The totals assume all four ski, at the package price. Nothing was added to a cart. Phone: +1 (715) 845-2846.",
    "Lift tickets: book by about Jan 19 (10 days ahead) for these prices. The two-day ticket for Jan 30 and 31 is $174 per person in a package or $196 bought on its own (ages 13–30), and $198 or $223 (ages 31–79). Room rates and lift prices were re-checked on Dec 23.",
    "Cancellation: a 10% fee more than 30 days before arrival, then non-refundable inside 30 days unless you add Granite Peak's Spot Refund Guarantee. The cheap-to-cancel window closes around Dec 30.",
    "Check the bed type before booking: the cheapest rooms at Country Inn ($130), Fairfield ($169), Hampton ($189) and Hilton Garden Inn ($249) have one king bed.",
    "Wisconsin lodging tax was not shown by the booking engine: the estimate adds about 13% (unverified). Tax on lift tickets at checkout was not checked. Gas and tolls are estimates (see the drive note).",
    "With two rooms, the cheapest two-adult rooms often have one bed: pick a two-bed room type if you want separate beds.",
    "A lift ticket of two days or more includes free night skiing the evening before your first ski day, so Friday night is free if you arrive in time.",
    "Not captured: Chase Travel prices for the Wausau hotels, and breakfast reviews for Cobblestone, Jefferson Street Inn, Comfort Inn and Inn at the River."
  ],
  "sources": [
    {
      "label": "Granite Peak lodging and packages (4 adults, Fri Jan 29 to Sun Jan 31)",
      "url": "https://book.skigranitepeak.com/?startdate=2027-01-29&enddate=2027-01-31&adult=55,55,55,55"
    },
    {
      "label": "Granite Peak lift tickets",
      "url": "https://book.skigranitepeak.com/lift-tickets/?days=2&month=1&age_category=4&year=2027"
    },
    {
      "label": "Granite Peak package terms",
      "url": "https://www.skigranitepeak.com/plan-purchase/packages-specials"
    },
    {
      "label": "Google Hotels, Wausau",
      "url": "https://www.google.com/travel/hotels?q=hotels%20in%20Wausau%20WI"
    }
  ],
  "hyattNote": "No Hyatt is within reach of Granite Peak: the nearest is Hyatt Regency Green Bay (Category 2), 85 miles from Wausau, so this trip is cash."
}
);
