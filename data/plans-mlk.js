/* MLK weekend plans (Fri Jan 15 – Mon Jan 18, 2027), checked 2026-12-20. Loaded after data/plans.js.
 * Format: data/SCHEMA.md. Research notes behind every number: research/. */
window.TRAVEL_HUB.plans.push(
{
  "id": "mlk-nola",
  "group": "mlk",
  "destination": "New Orleans",
  "state": "Louisiana",
  "emoji": "🎷",
  "accent": "#7b3fa0",
  "tagline": "Jazz, beignets and the French Quarter on a long weekend.",
  "mode": "fly",
  "status": "ready",
  "dates": {
    "start": "2027-01-15",
    "end": "2027-01-18",
    "nights": 3,
    "label": "Fri Jan 15 – Mon Jan 18"
  },
  "checked": "2026-12-22",
  "airports": {
    "origin": [
      "ORD",
      "MDW"
    ],
    "dest": [
      "MSY"
    ]
  },
  "flights": {
    "outbound": [
      {
        "id": "o-wn",
        "airline": "Southwest",
        "from": "MDW",
        "to": "MSY",
        "depart": "15:10",
        "arrive": "17:30",
        "duration": "2h 20m",
        "price": 315.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "From Midway. Lands 5:30 PM, so Friday dinner is still on."
      },
      {
        "id": "o-ua",
        "airline": "United",
        "from": "ORD",
        "to": "MSY",
        "depart": "16:45",
        "arrive": "19:18",
        "duration": "2h 33m",
        "price": 284.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Lowest fare, but it is basic: the $50 carry-on fee is counted when the toggle is on."
      },
      {
        "id": "o-aa",
        "airline": "American",
        "from": "ORD",
        "to": "MSY",
        "depart": "15:59",
        "arrive": "18:35",
        "duration": "2h 36m",
        "price": 532.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Nearly the same schedule as United for almost twice the price."
      }
    ],
    "return": [
      {
        "id": "r-wn-eve",
        "airline": "Southwest",
        "from": "MSY",
        "to": "MDW",
        "depart": "18:15",
        "arrive": "20:35",
        "duration": "2h 20m",
        "price": 315.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Leaves after dinner on Monday and lands at Midway at 8:35 PM."
      },
      {
        "id": "r-wn-aft",
        "airline": "Southwest",
        "from": "MSY",
        "to": "MDW",
        "depart": "13:50",
        "arrive": "16:10",
        "duration": "2h 20m",
        "price": 399.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-ua-aft",
        "airline": "United",
        "from": "MSY",
        "to": "ORD",
        "depart": "14:13",
        "arrive": "16:57",
        "duration": "2h 44m",
        "price": 414.0,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-ua-am",
        "airline": "United",
        "from": "MSY",
        "to": "ORD",
        "depart": "10:30",
        "arrive": "13:15",
        "duration": "2h 45m",
        "price": 417.0,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-ua-early",
        "airline": "United",
        "from": "MSY",
        "to": "ORD",
        "depart": "07:01",
        "arrive": "09:45",
        "duration": "2h 44m",
        "price": 284.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Cheapest return, but a 7:01 AM departure and a basic fare."
      },
      {
        "id": "r-wn-early",
        "airline": "Southwest",
        "from": "MSY",
        "to": "MDW",
        "depart": "06:20",
        "arrive": "08:50",
        "duration": "2h 30m",
        "price": 315.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "6:20 AM departure."
      },
      {
        "id": "r-aa-eve",
        "airline": "American",
        "from": "MSY",
        "to": "ORD",
        "depart": "19:17",
        "arrive": "22:00",
        "duration": "2h 43m",
        "price": 532.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      }
    ]
  },
  "lodging": [
    {
      "id": "l-drury",
      "name": "Drury Plaza Hotel New Orleans",
      "area": "Central Business District",
      "stars": 4,
      "rating": 4.7,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 396,
      "totalPerRoom": 1399,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.7 on Google, the best-reviewed hotel in this price band",
        "Drury hotels normally include hot breakfast and an evening reception: confirm on the booking page"
      ],
      "cons": [
        "Downtown rather than in the French Quarter: a short ride or a walk to Bourbon Street"
      ],
      "note": "Chase all-in total, taxes and fees included. Rating is Google's. Chase also lists it at 139,888 Chase points."
    },
    {
      "id": "l-sheraton",
      "name": "Sheraton New Orleans Hotel",
      "area": "Canal Street, edge of the Quarter",
      "stars": 4,
      "rating": 4.2,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 328,
      "totalPerRoom": 1272,
      "refundable": null,
      "tags": [],
      "pros": [
        "Steps from the French Quarter and the streetcar",
        "Big brand, easy to cancel or rebook"
      ],
      "cons": [
        "$104 of resort fees are part of the total"
      ],
      "note": "Chase all-in total, taxes and fees included (the $104 due at the property is already inside it). Chase also lists it at 116,872 Chase points."
    },
    {
      "id": "l-blake",
      "name": "Blake Hotel New Orleans",
      "area": "Downtown",
      "stars": 3.5,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 227,
      "totalPerRoom": 802,
      "refundable": null,
      "tags": [
        "Lowest price downtown"
      ],
      "pros": [
        "Cheapest central hotel in the Chase list"
      ],
      "cons": [
        "Rating and room layout not checked: open the listing before booking"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 80,228 Chase points."
    },
    {
      "id": "l-sonesta",
      "name": "Sonesta ES Suites New Orleans Downtown",
      "area": "Downtown",
      "stars": 3.5,
      "source": "Chase Travel",
      "roomType": "Suite (check bed layout)",
      "sleeps": 4,
      "perNight": 299,
      "totalPerRoom": 1050,
      "refundable": null,
      "tags": [],
      "pros": [
        "Suite-style rooms are easier for four people"
      ],
      "cons": [
        "Rating not checked"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 104,965 Chase points."
    },
    {
      "id": "l-hregency",
      "name": "Hyatt Regency New Orleans",
      "brand": "Hyatt Regency",
      "area": "Downtown, by the Superdome",
      "rating": 4.0,
      "ratingCount": 4016,
      "source": "Hyatt",
      "roomType": "2 Queen Beds, City View",
      "sleeps": 4,
      "perNight": 395,
      "totalPerRoom": 1386,
      "refundable": null,
      "tags": [
        "No award rooms"
      ],
      "pros": [
        "Hyatt rate includes the $30 destination fee",
        "Large hotel next to the Superdome, easy for a group"
      ],
      "cons": [
        "No World of Hyatt award rooms for these dates"
      ],
      "note": "Estimated all-in: $395 a night x 3 nights + about 17% New Orleans tax (a calculation, not a quote). Chase quotes $372 a night and $1,425 all-in for the same hotel.",
      "url": "https://www.hyatt.com/shop/rooms/msyrn?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "none",
        "category": 4,
        "miles": 0.1,
        "checked": "2026-12-20"
      }
    },
    {
      "id": "l-hregency-2r",
      "name": "Hyatt Regency New Orleans (2 rooms)",
      "brand": "Hyatt Regency",
      "area": "Downtown, by the Superdome",
      "rating": 4.0,
      "ratingCount": 4016,
      "source": "Hyatt",
      "roomType": "King room, book 2 rooms (2 guests each)",
      "sleeps": 2,
      "perNight": 335,
      "totalPerRoom": 1176,
      "refundable": null,
      "tags": [],
      "pros": [
        "Two rooms for the price of one-and-a-half: more privacy"
      ],
      "cons": [
        "Costs about $190 more per person than one room for four"
      ],
      "note": "Estimated all-in: $335 a night x 3 nights + about 17% New Orleans tax (a calculation, not a quote). Per room; pick 2 rooms in the calculator.",
      "url": "https://www.hyatt.com/shop/rooms/msyrn?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=2&kids=0&rooms=2&rate=Standard&rateFilter=standard"
    },
    {
      "id": "l-barnett",
      "name": "The Barnett, JdV by Hyatt",
      "brand": "JdV by Hyatt",
      "area": "Downtown",
      "rating": 4.0,
      "ratingCount": 77,
      "source": "Hyatt",
      "roomType": "2 Queen Beds",
      "sleeps": 4,
      "perNight": 597,
      "totalPerRoom": 2095,
      "refundable": null,
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 60000
      },
      "tags": [
        "Points sweet spot"
      ],
      "pros": [
        "20,000 points a night covers a room that costs about $2,100 in cash (roughly 3.5 cents a point)",
        "Chase quotes almost the same cash price ($2,105 all-in)"
      ],
      "cons": [
        "Only 77 reviews: it is a new property"
      ],
      "note": "Estimated all-in: $597 a night x 3 nights + about 17% New Orleans tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/msyjd?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 4,
        "miles": 0.3,
        "checked": "2026-12-20",
        "room": "2 Queen Beds"
      }
    },
    {
      "id": "l-monteleone",
      "name": "Hotel Monteleone",
      "area": "French Quarter",
      "stars": 4,
      "rating": 4.5,
      "ratingCount": 9190,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 532,
      "totalPerRoom": 1882,
      "refundable": null,
      "tags": [
        "Iconic"
      ],
      "pros": [
        "Historic French Quarter hotel, 4.5 on Tripadvisor (9,190 reviews)",
        "Carousel Bar"
      ],
      "cons": [
        "$470 a person for three nights"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 125,499 Chase points."
    },
    {
      "id": "l-homewood",
      "name": "Homewood Suites by Hilton New Orleans French Quarter",
      "area": "Near the French Quarter",
      "stars": 3,
      "rating": 4.1,
      "source": "Chase Travel",
      "roomType": "Suite (check bed layout)",
      "sleeps": 4,
      "perNight": 384,
      "totalPerRoom": 1356,
      "refundable": null,
      "tags": [],
      "pros": [
        "Suite-style room is easier for four"
      ],
      "cons": [
        "3-star property"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 135,636 Chase points."
    },
    {
      "id": "l-jung",
      "name": "The Jung Hotel",
      "area": "Canal Street, downtown",
      "rating": 4.3,
      "source": "Google Hotels",
      "roomType": "Room for 4 (Google, 4 guests)",
      "sleeps": 4,
      "perNight": 284,
      "totalPerRoom": 997,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.3 rating at one of the lowest prices for a downtown hotel with good reviews"
      ],
      "cons": [
        "Google benchmark only, not checked on Chase or Hyatt",
        "A bit of a walk to the Quarter"
      ],
      "note": "Estimated all-in: $284 a night x 3 nights + about 17% New Orleans tax (a calculation, not a quote)."
    },
    {
      "id": "l-frenchmkt",
      "name": "French Market Inn",
      "area": "French Quarter",
      "rating": 4.6,
      "source": "Google Hotels",
      "roomType": "Room for 4 (Google, 4 guests)",
      "sleeps": 4,
      "perNight": 339,
      "totalPerRoom": 1190,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.6 rating, right in the French Quarter"
      ],
      "cons": [
        "Google benchmark only: confirm the room sleeps four"
      ],
      "note": "Estimated all-in: $339 a night x 3 nights + about 17% New Orleans tax (a calculation, not a quote)."
    },
    {
      "id": "l-super8",
      "name": "Super 8 by Wyndham (location to check)",
      "area": "Location not captured: the price suggests it is outside the tourist core",
      "rating": 3.8,
      "source": "Google Hotels",
      "roomType": "Room for 4 (Google, 4 guests)",
      "sleeps": 4,
      "perNight": 101,
      "totalPerRoom": 355,
      "refundable": null,
      "tags": [
        "Rock-bottom price"
      ],
      "pros": [
        "Roughly a third of the price of a French Quarter hotel"
      ],
      "cons": [
        "Probably far from the French Quarter: check the address and budget for rides",
        "Google benchmark only"
      ],
      "note": "Estimated all-in: $101 a night x 3 nights + about 17% New Orleans tax (a calculation, not a quote)."
    }
  ],
  "extras": [],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "outbound": "o-wn",
      "return": "r-wn-eve",
      "lodging": "l-drury",
      "rooms": 1,
      "pay": "cash",
      "why": "Southwest both ways keeps a carry-on included and lands at 5:30 PM Friday. Drury Plaza is the best-reviewed room for four at this price (4.7 on Google): flights $631 + hotel $350 per person = $981."
    },
    {
      "id": "cheap",
      "label": "Cheapest central",
      "outbound": "o-wn",
      "return": "r-wn-eve",
      "lodging": "l-blake",
      "rooms": 1,
      "pay": "cash",
      "why": "Same flights, with the cheapest central hotel on Chase (Blake Hotel, $802 all-in). $832 per person. Super 8 is cheaper still ($355 all-in), but its address was not checked and it is probably far from the action."
    },
    {
      "id": "points",
      "label": "Points play",
      "outbound": "o-wn",
      "return": "r-wn-eve",
      "lodging": "l-barnett",
      "rooms": 1,
      "pay": "points",
      "why": "Flights in cash ($631 per person) plus the Barnett on World of Hyatt points: 15,000 points per person, 60,000 for the room, covering a room worth about $2,100 in cash."
    },
    {
      "id": "splurge",
      "label": "Splurge",
      "outbound": "o-wn",
      "return": "r-wn-eve",
      "lodging": "l-monteleone",
      "rooms": 1,
      "pay": "cash",
      "why": "The same flights and the Monteleone in the French Quarter: $1,102 per person. The most atmospheric stay of the three cities, and the priciest."
    }
  ],
  "verdict": "New Orleans is the most expensive of the three MLK options: Google flagged these dates as high and nonstop flights alone run about $631 per person with a carry-on. Best value is Southwest both ways plus Drury Plaza (about $981 per person). New York is about $450 per person cheaper and San Francisco about $370 cheaper.",
  "notes": [
    "Southwest from Midway both ways is the cheapest eligible pair with a carry-on included ($631 per person). United basic is $31 cheaper per leg but its $50 carry-on fee erases that.",
    "Excluded for breaking your rules: Southwest 9:30 PM MDW to MSY at $215.50 per person lands at 11:55 PM, and American Eagle 9:12 PM lands at 11:56 PM.",
    "Google flagged both directions as \"prices currently high\". Google's date hint says a Tuesday Jan 19 return starts from $662 for four (about $165 per person), roughly $150 per person less than Monday, but it adds a hotel night.",
    "Hyatt: the Hyatt Regency has no award rooms for these dates; The Barnett is 20,000 points a night. Other Hyatts (Place, House, Centric French Quarter) were sold out.",
    "Hotel totals are all-in estimates. Chase rows are the portal's all-in totals; Hyatt and Google rows are the quoted nightly rate x 3 nights plus about 17% tax. Cancellation terms were not checked: read them before paying.",
    "Chase lists points prices at roughly 1 cent a point on most of these hotels (Hyatt Regency: 131,972 points for $1,425); a few Points Boost promos reach about 1.9 cents. The Hyatt awards in this hub work out to roughly 1.6 to 3.5 cents a point."
  ],
  "sources": [
    {
      "label": "Google Flights: Chicago to New Orleans, Fri Jan 15",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20Chicago%20to%20New%20Orleans%20on%202027-01-15%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Google Flights: New Orleans to Chicago, Mon Jan 18",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20New%20Orleans%20to%20Chicago%20on%202027-01-18%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Chase Travel hotels (sign in)",
      "url": "https://www.chase.com/travel"
    },
    {
      "label": "Hyatt cash search",
      "url": "https://www.hyatt.com/search/hotels/en-US/New-Orleans?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=standard"
    },
    {
      "label": "Hyatt points search",
      "url": "https://www.hyatt.com/search/hotels/en-US/New-Orleans?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh"
    },
    {
      "label": "Google Hotels: New Orleans",
      "url": "https://www.google.com/travel/hotels?q=hotels%20in%20New%20Orleans"
    }
  ],
  "hyattNote": "Sold out for these nights: Hyatt Place Convention Center, Hyatt House Downtown, Hyatt Centric French Quarter and Maison Métier."
},
{
  "id": "mlk-nyc",
  "group": "mlk",
  "destination": "New York City",
  "state": "New York",
  "emoji": "🗽",
  "accent": "#d99a00",
  "tagline": "Broadway, food halls and the skyline in winter.",
  "mode": "fly",
  "status": "ready",
  "dates": {
    "start": "2027-01-15",
    "end": "2027-01-18",
    "nights": 3,
    "label": "Fri Jan 15 – Mon Jan 18"
  },
  "checked": "2026-12-22",
  "airports": {
    "origin": [
      "ORD",
      "MDW"
    ],
    "dest": [
      "JFK",
      "LGA",
      "EWR"
    ]
  },
  "flights": {
    "outbound": [
      {
        "id": "o-aa-1211",
        "airline": "American",
        "from": "ORD",
        "to": "LGA",
        "depart": "12:11",
        "arrive": "15:26",
        "duration": "2h 15m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "LaGuardia is the closest airport to Midtown. Leaves just after noon."
      },
      {
        "id": "o-aa-144",
        "airline": "American",
        "from": "ORD",
        "to": "LGA",
        "depart": "13:44",
        "arrive": "17:00",
        "duration": "2h 16m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "LaGuardia, lands 5:00 PM."
      },
      {
        "id": "o-dl-125",
        "airline": "Delta",
        "from": "ORD",
        "to": "JFK",
        "depart": "13:25",
        "arrive": "16:45",
        "duration": "2h 20m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "o-aa-400",
        "airline": "American",
        "from": "ORD",
        "to": "JFK",
        "depart": "16:00",
        "arrive": "19:30",
        "duration": "2h 30m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Lands 7:30 PM at JFK."
      },
      {
        "id": "o-ua-1240",
        "airline": "United",
        "from": "ORD",
        "to": "EWR",
        "depart": "12:40",
        "arrive": "15:59",
        "duration": "2h 19m",
        "price": 173.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Newark. Basic fare: carry-on costs extra."
      },
      {
        "id": "o-wn-500",
        "airline": "Southwest",
        "from": "MDW",
        "to": "LGA",
        "depart": "17:00",
        "arrive": "20:10",
        "duration": "2h 10m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Midway to LaGuardia, lands 8:10 PM."
      },
      {
        "id": "o-aa-629",
        "airline": "American",
        "from": "ORD",
        "to": "LGA",
        "depart": "18:29",
        "arrive": "21:56",
        "duration": "2h 27m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "American Eagle. Lands 9:56 PM, just inside your 10 PM limit."
      }
    ],
    "return": [
      {
        "id": "r-aa-255",
        "airline": "American",
        "from": "JFK",
        "to": "ORD",
        "depart": "14:55",
        "arrive": "16:54",
        "duration": "2h 59m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-aa-426",
        "airline": "American",
        "from": "LGA",
        "to": "ORD",
        "depart": "16:26",
        "arrive": "18:29",
        "duration": "3h 3m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Home at 6:29 PM."
      },
      {
        "id": "r-aa-520",
        "airline": "American",
        "from": "EWR",
        "to": "ORD",
        "depart": "17:20",
        "arrive": "19:19",
        "duration": "2h 59m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-dl-750",
        "airline": "Delta",
        "from": "JFK",
        "to": "ORD",
        "depart": "19:50",
        "arrive": "21:52",
        "duration": "3h 2m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Gets you most of MLK Monday in the city and home by 9:52 PM."
      },
      {
        "id": "r-aa-759",
        "airline": "American",
        "from": "LGA",
        "to": "ORD",
        "depart": "19:59",
        "arrive": "21:50",
        "duration": "2h 51m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Latest practical return: home by 9:50 PM."
      },
      {
        "id": "r-ua-1225",
        "airline": "United",
        "from": "EWR",
        "to": "ORD",
        "depart": "12:25",
        "arrive": "14:15",
        "duration": "2h 50m",
        "price": 173.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Basic fare: carry-on costs extra."
      },
      {
        "id": "r-wn-600",
        "airline": "Southwest",
        "from": "LGA",
        "to": "MDW",
        "depart": "18:00",
        "arrive": "19:35",
        "duration": "2h 35m",
        "price": 188.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Midway. $15 more per person than the others."
      }
    ]
  },
  "lodging": [
    {
      "id": "l-hp-chelsea",
      "name": "Hyatt Place New York/Chelsea",
      "brand": "Hyatt Place",
      "area": "Chelsea",
      "rating": 4.0,
      "ratingCount": 1440,
      "source": "Hyatt",
      "roomType": "2 Double Beds, breakfast included",
      "sleeps": 4,
      "perNight": 213,
      "totalPerRoom": 744,
      "refundable": null,
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      },
      "tags": [
        "Best value",
        "Free breakfast"
      ],
      "pros": [
        "Free breakfast for four every morning",
        "Cheapest Manhattan Hyatt for a room that sleeps four, and only 15,000 points a night"
      ],
      "cons": [
        "Chelsea, a subway ride from Times Square"
      ],
      "note": "Estimated all-in: $213 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/lgazc?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 1.1,
        "checked": "2026-12-20",
        "room": "2 Double Beds",
        "breakfast": true
      }
    },
    {
      "id": "l-hp-chelsea-2r",
      "name": "Hyatt Place New York/Chelsea (2 rooms)",
      "brand": "Hyatt Place",
      "area": "Chelsea",
      "rating": 4.0,
      "ratingCount": 1440,
      "source": "Hyatt",
      "roomType": "King room, book 2 rooms (2 guests each)",
      "sleeps": 2,
      "perNight": 163,
      "totalPerRoom": 572,
      "refundable": null,
      "tags": [],
      "pros": [
        "Two rooms: privacy for two couples or friends"
      ],
      "cons": [
        "About $130 more per person than one room for four"
      ],
      "note": "Estimated all-in: $163 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote). Per room; pick 2 rooms in the calculator.",
      "url": "https://www.hyatt.com/shop/rooms/lgazc?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=2&kids=0&rooms=2&rate=Standard&rateFilter=standard"
    },
    {
      "id": "l-hp-ts",
      "name": "Hyatt Place New York City/Times Square",
      "brand": "Hyatt Place",
      "area": "Times Square",
      "rating": 4.0,
      "ratingCount": 1170,
      "source": "Hyatt",
      "roomType": "2 Double Beds, breakfast included",
      "sleeps": 4,
      "perNight": 249,
      "totalPerRoom": 868,
      "refundable": null,
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      },
      "tags": [
        "Points sweet spot",
        "Free breakfast"
      ],
      "pros": [
        "Times Square location with free breakfast",
        "15,000 points a night"
      ],
      "cons": [
        "Standard rooms: no extras"
      ],
      "note": "Estimated all-in: $249 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nyczt?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 1.0,
        "checked": "2026-12-20",
        "room": "2 Double Beds",
        "breakfast": true
      }
    },
    {
      "id": "l-herald",
      "name": "Hyatt Herald Square",
      "brand": "Hyatt",
      "area": "Herald Square",
      "rating": 4.0,
      "ratingCount": 765,
      "source": "Hyatt",
      "roomType": "2 Double Beds",
      "sleeps": 4,
      "perNight": 223,
      "totalPerRoom": 778,
      "refundable": null,
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      },
      "tags": [],
      "pros": [
        "Near Penn Station, Macy's and the Empire State Building"
      ],
      "cons": [
        "Two rooms cost almost double ($236 a room)"
      ],
      "note": "Estimated all-in: $223 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nychh?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 0.7,
        "checked": "2026-12-20",
        "room": "2 Double Beds"
      }
    },
    {
      "id": "l-wallst",
      "name": "Hyatt Centric Wall Street",
      "brand": "Hyatt Centric",
      "area": "Financial District",
      "rating": 3.5,
      "ratingCount": 499,
      "source": "Hyatt",
      "roomType": "2 Double Beds",
      "sleeps": 4,
      "perNight": 255,
      "totalPerRoom": 888,
      "refundable": null,
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      },
      "tags": [],
      "pros": [
        "Downtown skyline, 9/11 Memorial and the Brooklyn Bridge nearby"
      ],
      "cons": [
        "Far from Times Square and Broadway",
        "Lowest rating of the Hyatts"
      ],
      "note": "Estimated all-in: $255 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nycaw?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 3.6,
        "checked": "2026-12-20",
        "room": "2 Double Beds"
      }
    },
    {
      "id": "l-grandcentral",
      "name": "Hyatt Grand Central",
      "brand": "Hyatt",
      "area": "Midtown East",
      "rating": 3.5,
      "ratingCount": 5612,
      "source": "Hyatt",
      "roomType": "2 Double Beds",
      "sleeps": 4,
      "perNight": 286,
      "totalPerRoom": 995,
      "refundable": null,
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      },
      "tags": [
        "Best points value"
      ],
      "pros": [
        "Best points value of the Hyatts: 45,000 points covers about $1,000 of cash (2.2 cents a point)",
        "Steps from Grand Central"
      ],
      "cons": [
        "Rating 3.5"
      ],
      "note": "Estimated all-in: $286 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nycgh?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 0.0,
        "checked": "2026-12-20",
        "room": "2 Double Beds"
      }
    },
    {
      "id": "l-regency-ts",
      "name": "Hyatt Regency Times Square",
      "brand": "Hyatt Regency",
      "area": "Times Square",
      "rating": 4.0,
      "ratingCount": 249,
      "source": "Hyatt",
      "roomType": "2 Queen Beds",
      "sleeps": 4,
      "perNight": 293,
      "totalPerRoom": 1019,
      "refundable": null,
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 60000
      },
      "tags": [],
      "pros": [
        "Chase quotes $1,056 all-in for the same hotel, a useful cross-check"
      ],
      "cons": [
        "20,000 points a night"
      ],
      "note": "Estimated all-in: $293 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote). Chase quotes $257 a night, $1,056 all-in (it includes a $171 fee).",
      "url": "https://www.hyatt.com/shop/rooms/nycrt?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 6,
        "miles": 0.8,
        "checked": "2026-12-20",
        "room": "2 Queen Beds"
      }
    },
    {
      "id": "l-centric-ts",
      "name": "Hyatt Centric Times Square New York",
      "brand": "Hyatt Centric",
      "area": "Times Square",
      "rating": 4.5,
      "ratingCount": 3202,
      "source": "Hyatt",
      "roomType": "2 Queen Beds",
      "sleeps": 4,
      "perNight": 336,
      "totalPerRoom": 1167,
      "refundable": null,
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 60000
      },
      "tags": [
        "Top rated"
      ],
      "pros": [
        "Best-reviewed Hyatt (4.5 from 3,202 reviews)",
        "Times Square"
      ],
      "cons": [
        "Most expensive Hyatt in the group"
      ],
      "note": "Estimated all-in: $336 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote). Chase quotes $319 a night, $1,286 all-in (it includes a $196 fee).",
      "url": "https://www.hyatt.com/shop/rooms/nycts?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 6,
        "miles": 0.6,
        "checked": "2026-12-20",
        "room": "2 Queen Beds"
      }
    },
    {
      "id": "l-westin",
      "name": "The Westin New York at Times Square",
      "area": "Times Square",
      "stars": 4.5,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 220,
      "totalPerRoom": 939,
      "refundable": null,
      "tags": [
        "Chase value"
      ],
      "pros": [
        "4.5 stars in Times Square for under $940 all-in"
      ],
      "cons": [
        "Resort fee ($155 for the stay) is inside the total"
      ],
      "note": "Chase all-in total, taxes and fees included (the $155 due at the property is already inside it). Chase also lists it at 78,392 Chase points."
    },
    {
      "id": "l-row",
      "name": "Row NYC",
      "area": "Times Square / Midtown West",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 149,
      "totalPerRoom": 660,
      "refundable": null,
      "tags": [
        "Lowest price in Midtown"
      ],
      "pros": [
        "Cheapest central hotel on Chase"
      ],
      "cons": [
        "Rooms are on the small side: check that your room type fits four adults",
        "$138 resort fee is inside the total"
      ],
      "note": "Chase all-in total, taxes and fees included (the $138 due at the property is already inside it). Chase also lists it at 52,228 Chase points."
    },
    {
      "id": "l-millennium",
      "name": "Millennium Hotel Broadway Times Square",
      "area": "Times Square",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 202,
      "totalPerRoom": 809,
      "refundable": null,
      "tags": [],
      "pros": [
        "4 stars in the Theater District"
      ],
      "cons": [
        "$103 resort fee is inside the total"
      ],
      "note": "Chase all-in total, taxes and fees included (the $103 due at the property is already inside it). Chase also lists it at 70,557 Chase points."
    },
    {
      "id": "l-residence",
      "name": "Residence Inn New York Manhattan/Times Square",
      "area": "Times Square",
      "stars": 3.5,
      "rating": 4.5,
      "ratingCount": 2754,
      "source": "Chase Travel",
      "roomType": "Suite (check bed layout)",
      "sleeps": 4,
      "perNight": 327,
      "totalPerRoom": 1133,
      "refundable": null,
      "tags": [],
      "pros": [
        "Suites with kitchenettes suit four people",
        "4.5 on Tripadvisor from 2,754 reviews"
      ],
      "cons": [
        "Pricier than the Hyatt Places"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 113,258 Chase points."
    },
    {
      "id": "l-muse",
      "name": "The Muse New York",
      "area": "Theater District",
      "stars": 4,
      "rating": 4.5,
      "ratingCount": 3552,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 319,
      "totalPerRoom": 1211,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 on Tripadvisor (3,552 reviews)"
      ],
      "cons": [
        "$138 resort fee is inside the total"
      ],
      "note": "Chase all-in total, taxes and fees included (the $138 due at the property is already inside it). Chase also lists it at 107,332 Chase points."
    },
    {
      "id": "l-centric-mid",
      "name": "Hyatt Centric Midtown 5th Avenue",
      "brand": "Hyatt Centric",
      "area": "Midtown",
      "rating": 4.5,
      "ratingCount": 351,
      "source": "Hyatt",
      "roomType": "2 beds (room for 4)",
      "sleeps": 4,
      "perNight": 273,
      "totalPerRoom": 950,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 rating, in the middle of Midtown"
      ],
      "cons": [
        "20,000 points a night"
      ],
      "note": "Estimated all-in: $273 a night x 3 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nycct?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 6,
        "miles": 0.3,
        "checked": "2026-12-20",
        "room": "2-bed room"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 60000
      }
    }
  ],
  "extras": [],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "outbound": "o-aa-144",
      "return": "r-aa-759",
      "lodging": "l-hp-chelsea",
      "rooms": 1,
      "pay": "cash",
      "why": "Almost every nonstop is the same fare, so pick the times you like: American to LaGuardia at 1:44 PM out and 7:59 PM back gives you most of MLK Monday. Hyatt Place Chelsea fits four with free breakfast: flights $347 + hotel $186 per person = $533."
    },
    {
      "id": "cheap",
      "label": "Cheapest",
      "outbound": "o-aa-144",
      "return": "r-aa-759",
      "lodging": "l-row",
      "rooms": 1,
      "pay": "cash",
      "why": "Same flights with Row NYC ($660 all-in, 4 stars in Midtown). $512 per person, but rooms are small and a resort fee is baked in. Hyatt Place Chelsea costs only a little more and includes breakfast."
    },
    {
      "id": "points",
      "label": "Points play",
      "outbound": "o-aa-144",
      "return": "r-aa-759",
      "lodging": "l-hp-ts",
      "rooms": 1,
      "pay": "points",
      "why": "Flights in cash ($347 per person) plus Hyatt Place Times Square on points: 11,250 World of Hyatt points per person (45,000 for the room), a room worth about $870 in cash, with breakfast included."
    },
    {
      "id": "splurge",
      "label": "Top rated",
      "outbound": "o-aa-144",
      "return": "r-aa-759",
      "lodging": "l-centric-ts",
      "rooms": 1,
      "pay": "cash",
      "why": "Hyatt Centric Times Square is the best-reviewed Hyatt (4.5). $639 per person in cash; 60,000 points covers the room if you prefer to pay with points."
    }
  ],
  "verdict": "New York is the cheapest MLK option: nonstop flights are about $347 per person round trip on nearly every flight, and Hyatt Place Chelsea or Hyatt Place Times Square fit four with free breakfast. About $533 per person all in. If you have Hyatt points, 45,000 points covers the room for the weekend.",
  "notes": [
    "Nearly every nonstop in both directions is the same fare ($173.50 per person each way; Google marks prices \"typical\"), so choose by time and airport. LaGuardia is closest to Midtown; JFK and Newark need a train or a ride.",
    "United fares here are basic (the carry-on is $50 more each way), so American, Delta and Southwest are cheaper in practice. Southwest from Midway to LaGuardia at 5:00 PM is the same fare.",
    "Hyatt points: award rooms were confirmed on each hotel's room page on Dec 20. Cash rates were rechecked Dec 22: Herald Square fell $26 a night and Place Times Square $4; the rest barely moved.",
    "Two rooms: Hyatt shows $163 a room at Place Chelsea versus $213 for one room for four, so two rooms cost about $100 more per person. Use the room selector to see it.",
    "Not shown: Hyatt House Jersey City ($191 plus breakfast, 15,000 points, search page only) and Hyatt Place Long Island City ($270 plus breakfast, no award rooms on Dec 20). Both are outside Manhattan.",
    "Hotel totals are all-in estimates. Chase rows are the portal's all-in totals (taxes and resort fees included); Hyatt rows are Hyatt's nightly rate (fees included) x 3 nights plus NYC tax (14.75% + $3.50 a night)."
  ],
  "sources": [
    {
      "label": "Google Flights: Chicago to New York, Fri Jan 15",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20Chicago%20to%20New%20York%20on%202027-01-15%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Google Flights: New York to Chicago, Mon Jan 18",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20New%20York%20to%20Chicago%20on%202027-01-18%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Chase Travel hotels (sign in)",
      "url": "https://www.chase.com/travel"
    },
    {
      "label": "Hyatt cash search",
      "url": "https://www.hyatt.com/search/hotels/en-US/New-York?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=standard"
    },
    {
      "label": "Hyatt points search",
      "url": "https://www.hyatt.com/search/hotels/en-US/New-York?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh"
    }
  ],
  "hyattNote": "Also showing a points price but not checked: Gild Hall (FiDi), The Time, Dream Midtown and Grayson. Long Island City had no award rooms on Dec 20."
},
{
  "id": "mlk-sf",
  "group": "mlk",
  "destination": "San Francisco",
  "state": "California",
  "emoji": "🌉",
  "accent": "#c8452d",
  "tagline": "Hills, bay views and the Golden Gate in winter light.",
  "mode": "fly",
  "status": "ready",
  "dates": {
    "start": "2027-01-15",
    "end": "2027-01-18",
    "nights": 3,
    "label": "Fri Jan 15 – Mon Jan 18"
  },
  "checked": "2026-12-22",
  "airports": {
    "origin": [
      "ORD",
      "MDW"
    ],
    "dest": [
      "SFO"
    ]
  },
  "flights": {
    "outbound": [
      {
        "id": "o-aa-130",
        "airline": "American",
        "from": "ORD",
        "to": "SFO",
        "depart": "13:30",
        "arrive": "16:26",
        "duration": "4h 56m",
        "price": 211.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Lands 4:26 PM Pacific."
      },
      {
        "id": "o-aa-255",
        "airline": "American",
        "from": "ORD",
        "to": "SFO",
        "depart": "14:55",
        "arrive": "17:49",
        "duration": "4h 54m",
        "price": 211.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "o-aa-459",
        "airline": "American",
        "from": "ORD",
        "to": "SFO",
        "depart": "16:59",
        "arrive": "19:56",
        "duration": "4h 57m",
        "price": 211.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "o-aa-650",
        "airline": "American",
        "from": "ORD",
        "to": "SFO",
        "depart": "18:50",
        "arrive": "21:46",
        "duration": "4h 56m",
        "price": 211.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Lands 9:46 PM Pacific, inside your 10 PM limit."
      },
      {
        "id": "o-ua-1240",
        "airline": "United",
        "from": "ORD",
        "to": "SFO",
        "depart": "12:40",
        "arrive": "15:35",
        "duration": "4h 55m",
        "price": 211.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Basic fare: carry-on costs extra."
      },
      {
        "id": "o-ua-405",
        "airline": "United",
        "from": "ORD",
        "to": "SFO",
        "depart": "16:05",
        "arrive": "19:05",
        "duration": "5h 0m",
        "price": 211.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Basic fare: carry-on costs extra."
      }
    ],
    "return": [
      {
        "id": "r-aa-242",
        "airline": "American",
        "from": "SFO",
        "to": "ORD",
        "depart": "14:42",
        "arrive": "21:20",
        "duration": "4h 38m",
        "price": 202.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Lands at O'Hare 9:20 PM."
      },
      {
        "id": "r-aa-528",
        "airline": "American",
        "from": "SFO",
        "to": "ORD",
        "depart": "17:28",
        "arrive": "23:55",
        "duration": "4h 27m",
        "price": 202.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Lands 11:55 PM in Chicago."
      },
      {
        "id": "r-ua-452",
        "airline": "United",
        "from": "SFO",
        "to": "ORD",
        "depart": "16:52",
        "arrive": "23:15",
        "duration": "4h 23m",
        "price": 199.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Basic fare: carry-on costs extra. Lands 11:15 PM."
      },
      {
        "id": "r-ua-815",
        "airline": "United",
        "from": "SFO",
        "to": "ORD",
        "depart": "08:15",
        "arrive": "14:50",
        "duration": "4h 35m",
        "price": 235.25,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Morning flight, basic fare."
      },
      {
        "id": "r-ua-200",
        "airline": "United",
        "from": "SFO",
        "to": "ORD",
        "depart": "14:00",
        "arrive": "20:35",
        "duration": "4h 35m",
        "price": 272.75,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Basic fare: carry-on costs extra."
      },
      {
        "id": "r-aa-150",
        "airline": "American",
        "from": "SFO",
        "to": "ORD",
        "depart": "13:50",
        "arrive": "20:24",
        "duration": "4h 34m",
        "price": 202.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      }
    ]
  },
  "lodging": [
    {
      "id": "l-fitz",
      "name": "Fitzgerald Hotel",
      "area": "Union Square area",
      "stars": 3,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 114,
      "totalPerRoom": 401,
      "refundable": null,
      "tags": [
        "Lowest price"
      ],
      "pros": [
        "Cheapest hotel in the Chase list"
      ],
      "cons": [
        "Basic 3-star: check the room type fits four adults"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 40,144 Chase points."
    },
    {
      "id": "l-golden",
      "name": "Golden Gate Hotel",
      "area": "Union Square area",
      "stars": 3,
      "rating": 4.3,
      "ratingCount": 328,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 124,
      "totalPerRoom": 499,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.3 on Google for a very low price"
      ],
      "cons": [
        "Small historic hotel: confirm that a room sleeps four"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 49,918 Chase points."
    },
    {
      "id": "l-bijou",
      "name": "Hotel Bijou - Union Square",
      "area": "Union Square",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 123,
      "totalPerRoom": 515,
      "refundable": null,
      "tags": [],
      "pros": [
        "4-star for about $515 all-in"
      ],
      "cons": [
        "Small rooms: confirm four fit",
        "Rating not checked"
      ],
      "note": "Chase all-in total, taxes and fees included (the $88 due at the property is already inside it). Chase also lists it at 42,668 Chase points."
    },
    {
      "id": "l-fusion",
      "name": "Hotel Fusion",
      "area": "Union Square",
      "stars": 3.5,
      "rating": 3.8,
      "ratingCount": 1167,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 144,
      "totalPerRoom": 507,
      "refundable": null,
      "tags": [],
      "pros": [
        "Low price near Union Square"
      ],
      "cons": [
        "3.8 rating"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 50,685 Chase points."
    },
    {
      "id": "l-hotelg",
      "name": "Hotel G San Francisco",
      "area": "Union Square / Tenderloin edge",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 161,
      "totalPerRoom": 685,
      "refundable": null,
      "tags": [],
      "pros": [
        "4 stars at a mid-range price"
      ],
      "cons": [
        "Rating not checked"
      ],
      "note": "Chase all-in total, taxes and fees included (the $120 due at the property is already inside it). Chase also lists it at 56,539 Chase points."
    },
    {
      "id": "l-hplace",
      "name": "Hyatt Place San Francisco Downtown",
      "brand": "Hyatt Place",
      "area": "Downtown",
      "rating": 4.5,
      "ratingCount": 567,
      "source": "Hyatt",
      "roomType": "2 Queen Beds plus sofa bed, breakfast included",
      "sleeps": 4,
      "perNight": 229,
      "totalPerRoom": 797,
      "refundable": null,
      "tags": [
        "Free breakfast"
      ],
      "pros": [
        "Free breakfast for four",
        "Reliable room for four people",
        "363 sq ft with a sofa bed, the roomiest points option here"
      ],
      "cons": [],
      "note": "Estimated all-in: $229 a night x 3 nights + about 16% San Francisco tax (a calculation, not a quote). Google Hotels showed $223 a night on Dec 20.",
      "url": "https://www.hyatt.com/shop/rooms/sfozs?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 1.5,
        "checked": "2026-12-22",
        "room": "Two Queen Beds plus sofa bed, 363 sq ft",
        "breakfast": true
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      }
    },
    {
      "id": "l-hilton",
      "name": "Hilton San Francisco Union Square",
      "area": "Union Square",
      "stars": 4,
      "rating": 4.2,
      "ratingCount": 11913,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 289,
      "totalPerRoom": 1021,
      "refundable": null,
      "tags": [],
      "pros": [
        "Huge hotel, 4.2 from nearly 12,000 reviews"
      ],
      "cons": [
        "Big and busy"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 102,099 Chase points."
    },
    {
      "id": "l-parc55",
      "name": "Parc 55 San Francisco, a Hilton Hotel",
      "area": "Market Street / Union Square",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 280,
      "totalPerRoom": 954,
      "refundable": null,
      "tags": [],
      "pros": [
        "4 stars at $954 all-in"
      ],
      "cons": [
        "Rating not checked"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 95,379 Chase points."
    },
    {
      "id": "l-hcentric-wharf",
      "name": "Hyatt Centric Fisherman's Wharf",
      "brand": "Hyatt Centric",
      "area": "Fisherman's Wharf",
      "rating": 4.0,
      "ratingCount": 1373,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 236,
      "totalPerRoom": 821,
      "refundable": null,
      "tags": [],
      "pros": [
        "Walk to Fisherman's Wharf and Pier 39"
      ],
      "cons": [
        "Far from Union Square",
        "No award rooms these dates, even though search shows 12,000 points"
      ],
      "note": "Estimated all-in: $236 a night x 3 nights + about 16% San Francisco tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/sfofw?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "none",
        "category": 4,
        "miles": 2.2,
        "checked": "2026-12-22"
      }
    },
    {
      "id": "l-grandhyatt",
      "name": "Grand Hyatt San Francisco",
      "area": "Union Square",
      "stars": 4,
      "rating": 4.3,
      "ratingCount": 4551,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 337,
      "totalPerRoom": 1264,
      "refundable": null,
      "tags": [],
      "pros": [
        "Right on Union Square"
      ],
      "cons": [
        "$122 resort fee is inside the total",
        "For points, use the Hyatt row for this hotel"
      ],
      "note": "Chase all-in total, taxes and fees included (the $122 due at the property is already inside it). Chase also lists it at 114,164 Chase points."
    },
    {
      "id": "l-hregency-sf",
      "name": "Hyatt Regency San Francisco",
      "brand": "Hyatt Regency",
      "area": "Embarcadero",
      "rating": 4.0,
      "ratingCount": 3473,
      "source": "Hyatt",
      "roomType": "2 Queen Beds",
      "sleeps": 4,
      "perNight": 339,
      "totalPerRoom": 1180,
      "refundable": null,
      "tags": [],
      "pros": [
        "By the Ferry Building and the bay",
        "Two queen beds in 385 sq ft"
      ],
      "cons": [
        "$40 a night destination fee on cash stays"
      ],
      "note": "Estimated all-in: $339 a night x 3 nights + about 16% San Francisco tax (a calculation, not a quote). The rate includes a $40 nightly destination fee.",
      "url": "https://www.hyatt.com/shop/rooms/sfors?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 1.8,
        "checked": "2026-12-22",
        "room": "2 Queen Beds, 385 sq ft"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      }
    },
    {
      "id": "l-grandhyatt-hy",
      "name": "Grand Hyatt San Francisco (on Hyatt)",
      "brand": "Grand Hyatt",
      "area": "Union Square",
      "rating": 4.0,
      "ratingCount": 2320,
      "source": "Hyatt",
      "roomType": "2 Double Beds",
      "sleeps": 4,
      "perNight": 320,
      "totalPerRoom": 1114,
      "refundable": null,
      "tags": [],
      "pros": [
        "Right on Union Square"
      ],
      "cons": [
        "No breakfast",
        "2 double beds, not queens"
      ],
      "note": "Estimated all-in: $320 a night x 3 nights + about 16% San Francisco tax (a calculation, not a quote). The rate includes a $40 nightly destination fee.",
      "url": "https://www.hyatt.com/shop/rooms/sfous?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 1.2,
        "checked": "2026-12-22",
        "room": "2 Double Beds, 312 sq ft"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      }
    },
    {
      "id": "l-soma",
      "name": "Hyatt Regency San Francisco Downtown SOMA",
      "brand": "Hyatt Regency",
      "area": "SoMa",
      "rating": 4.5,
      "ratingCount": 765,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 420,
      "totalPerRoom": 1462,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 rating"
      ],
      "cons": [
        "No award rooms these dates, even though search shows 15,000 points"
      ],
      "note": "Estimated all-in: $420 a night x 3 nights + about 16% San Francisco tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/sford?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "none",
        "category": 5,
        "miles": 1.2,
        "checked": "2026-12-22"
      }
    },
    {
      "id": "l-kabuki",
      "name": "Hotel Kabuki",
      "brand": "JdV by Hyatt",
      "area": "Japantown",
      "rating": 4.5,
      "ratingCount": 690,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 413,
      "totalPerRoom": 1437,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 rating"
      ],
      "cons": [
        "Award room and bed setup not checked"
      ],
      "note": "Estimated all-in: $413 a night x 3 nights + about 16% San Francisco tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/sfojd?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 5,
        "miles": 0.9,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 45000
      }
    }
  ],
  "extras": [],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "outbound": "o-aa-130",
      "return": "r-aa-242",
      "lodging": "l-hplace",
      "rooms": 1,
      "pay": "cash",
      "why": "American both ways (carry-on included): out at 1:30 PM, home at 9:20 PM Monday. Hyatt Place Downtown is well reviewed (4.5 on Hyatt) and the room for four includes breakfast: flights $414 + hotel $199 per person = $613."
    },
    {
      "id": "cheap",
      "label": "Cheapest",
      "outbound": "o-aa-130",
      "return": "r-aa-242",
      "lodging": "l-fitz",
      "rooms": 1,
      "pay": "cash",
      "why": "Same flights with the cheapest hotel on Chase (Fitzgerald Hotel, $401 all-in). $514 per person. Check that the room fits four before booking."
    },
    {
      "id": "premium",
      "label": "Premium",
      "outbound": "o-aa-130",
      "return": "r-aa-242",
      "lodging": "l-grandhyatt-hy",
      "rooms": 1,
      "pay": "cash",
      "why": "The Grand Hyatt on Union Square booked with Hyatt, about $1,114 all-in (Chase shows $1,264): $693 per person. Or 45,000 points for the room."
    },
    {
      "id": "p-points",
      "label": "Points play",
      "outbound": "o-aa-130",
      "return": "r-aa-242",
      "lodging": "l-hregency-sf",
      "rooms": 1,
      "pay": "points",
      "why": "Flights in cash ($414 per person) plus Hyatt Regency San Francisco on points: 11,250 World of Hyatt points per person (45,000 for a two-queen room), replacing about $1,180 of cash (2.6¢ a point). Hyatt Place Downtown costs the same points and adds breakfast."
    }
  ],
  "verdict": "San Francisco sits in the middle: flights about $414 per person on American, and hotels from $401 to about $1,460 for the room. Best value is American both ways plus Hyatt Place Downtown (about $613 per person), or 45,000 Hyatt points for the room. New York is about $80 per person cheaper; New Orleans about $370 more expensive.",
  "notes": [
    "Hyatt, captured Dec 22: award rooms confirmed at Hyatt Regency San Francisco, Grand Hyatt and Hyatt Place Downtown, 15,000 points a night each. Fisherman's Wharf and the SOMA Regency show a points price in search but had no award rooms.",
    "Only SFO has nonstops that meet your rules. Oakland and San Jose only have late-night Southwest nonstops (landing after 10 PM).",
    "Every outbound nonstop is $211.50 per person. Returns, rechecked Dec 22, are $202.50 on American and $199.50 on United basic fares; two other United times are $235.25 and $272.75. United fares are basic, so the $50 carry-on fee applies.",
    "Late returns (American 5:28 PM, United 4:52 PM) land in Chicago after 11 PM. The return flight has no time rule in your preferences, so they are listed.",
    "Hotel totals are all-in estimates. Chase rows are the portal's all-in totals; Hyatt and Google rows are the quoted nightly rate x 3 nights plus about 16% tax. Some Chase hotels (Fitzgerald, Golden Gate, Bijou) are small: confirm the room fits four adults."
  ],
  "sources": [
    {
      "label": "Google Flights: Chicago to San Francisco, Fri Jan 15",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20Chicago%20to%20San%20Francisco%20on%202027-01-15%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Google Flights: San Francisco to Chicago, Mon Jan 18",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20San%20Francisco%20to%20Chicago%20on%202027-01-18%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Chase Travel hotels (sign in)",
      "url": "https://www.chase.com/travel"
    },
    {
      "label": "Hyatt cash search (San Francisco)",
      "url": "https://www.hyatt.com/search/hotels/en-US/San-Francisco?checkinDate=2027-01-15&checkoutDate=2027-01-18&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=standard"
    },
    {
      "label": "Google Hotels: San Francisco",
      "url": "https://www.google.com/travel/hotels?q=hotels%20in%20San%20Francisco"
    }
  ],
  "hyattNote": "The Laurel Inn (20,000 points a night) was not checked."
}
);
