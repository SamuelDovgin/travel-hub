/* March getaway plans, checked 2026-12-20. Loaded after data/plans.js. Each plan carries a weekendScan table;
 * the cheapest weekend is priced in full. Format: data/SCHEMA.md. Research notes: research/ */
window.TRAVEL_HUB.plans.push(
{
  "id": "mar-nola",
  "group": "march",
  "destination": "New Orleans",
  "state": "Louisiana",
  "emoji": "🎷",
  "accent": "#7b3fa0",
  "tagline": "An early-spring weekend of live music and long lunches.",
  "mode": "fly",
  "status": "ready",
  "dates": {
    "start": "2027-03-12",
    "end": "2027-03-14",
    "nights": 2,
    "label": "Fri Mar 12 – Sun Mar 14"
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
  "weekendScan": [
    {
      "label": "Mar 5–7",
      "start": "2027-03-05",
      "end": "2027-03-07",
      "bestRoundTrip": 449,
      "airline": "Southwest (MDW)",
      "note": "Chase hotels: median $358 a night all-in for 3.5-star and up (median $385 for 4-star and up). Within about $10 per person of Mar 12–14 once flights and hotels are combined.",
      "chosen": false
    },
    {
      "label": "Mar 12–14",
      "start": "2027-03-12",
      "end": "2027-03-14",
      "bestRoundTrip": 435,
      "airline": "Southwest (MDW)",
      "note": "Cheapest flights. Chase hotels: median $373 a night all-in (median $428 for 4-star and up). Priced in full below.",
      "chosen": true
    },
    {
      "label": "Mar 19–21",
      "start": "2027-03-19",
      "end": "2027-03-21",
      "bestRoundTrip": 799,
      "airline": "American",
      "note": "Flights jump to $799 per person: not priced further.",
      "chosen": false
    },
    {
      "label": "Mar 26–28",
      "start": "2027-03-26",
      "end": "2027-03-28",
      "bestRoundTrip": 580,
      "airline": "Southwest (MDW)",
      "note": "Easter weekend. Flights are $145 per person more than Mar 12–14: hotels not scanned.",
      "chosen": false
    }
  ],
  "flights": {
    "outbound": [
      {
        "id": "o-aa-403",
        "airline": "American",
        "from": "ORD",
        "to": "MSY",
        "depart": "16:03",
        "arrive": "18:33",
        "duration": "2h 30m",
        "price": 216.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Lands 6:33 PM, in time for dinner."
      },
      {
        "id": "o-wn-335",
        "airline": "Southwest",
        "from": "MDW",
        "to": "MSY",
        "depart": "15:35",
        "arrive": "17:55",
        "duration": "2h 20m",
        "price": 254.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "From Midway. Lands 5:55 PM."
      },
      {
        "id": "o-ua-155",
        "airline": "United",
        "from": "ORD",
        "to": "MSY",
        "depart": "13:55",
        "arrive": "16:42",
        "duration": "2h 47m",
        "price": 369.75,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "United Express (SkyWest). Basic fare: carry-on costs extra."
      }
    ],
    "return": [
      {
        "id": "r-wn-5am",
        "airline": "Southwest",
        "from": "MSY",
        "to": "MDW",
        "depart": "05:00",
        "arrive": "07:20",
        "duration": "2h 20m",
        "price": 180.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Cheapest return but a 5:00 AM departure: Google's $435 round-trip price uses this flight."
      },
      {
        "id": "r-wn-925",
        "airline": "Southwest",
        "from": "MSY",
        "to": "MDW",
        "depart": "21:25",
        "arrive": "23:45",
        "duration": "2h 20m",
        "price": 259.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Lands at Midway 11:45 PM Sunday."
      },
      {
        "id": "r-wn-150",
        "airline": "Southwest",
        "from": "MSY",
        "to": "MDW",
        "depart": "13:50",
        "arrive": "16:10",
        "duration": "2h 20m",
        "price": 315.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Midday Sunday, home by 4:10 PM."
      },
      {
        "id": "r-ua-218",
        "airline": "United",
        "from": "MSY",
        "to": "ORD",
        "depart": "14:18",
        "arrive": "17:00",
        "duration": "2h 42m",
        "price": 438.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on not verified for this fare",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-aa-1109",
        "airline": "American",
        "from": "MSY",
        "to": "ORD",
        "depart": "11:09",
        "arrive": "13:53",
        "duration": "2h 44m",
        "price": 532.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "American Eagle (Republic)."
      },
      {
        "id": "r-aa-718",
        "airline": "American",
        "from": "MSY",
        "to": "ORD",
        "depart": "19:18",
        "arrive": "22:05",
        "duration": "2h 47m",
        "price": 532.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-ua-541",
        "airline": "United",
        "from": "MSY",
        "to": "ORD",
        "depart": "17:41",
        "arrive": "20:35",
        "duration": "2h 54m",
        "price": 592.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on not verified for this fare",
        "source": "Google Flights",
        "tags": [],
        "note": "United Express (SkyWest)."
      },
      {
        "id": "r-ua-1033",
        "airline": "United",
        "from": "MSY",
        "to": "ORD",
        "depart": "10:33",
        "arrive": "13:15",
        "duration": "2h 42m",
        "price": 615.0,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on not verified for this fare",
        "source": "Google Flights",
        "tags": []
      }
    ]
  },
  "lodging": [
    {
      "id": "l-factors",
      "name": "Roami at Factors Row",
      "area": "Downtown",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 216,
      "totalPerRoom": 501,
      "refundable": null,
      "tags": [
        "Lowest Chase price"
      ],
      "pros": [
        "Cheapest 4-star on Chase for these dates"
      ],
      "cons": [
        "Room layout not checked: confirm it sleeps four"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 50,107 Chase points."
    },
    {
      "id": "l-hampton",
      "name": "Hampton Inn & Suites New Orleans Downtown (French Qtr Area)",
      "area": "Downtown",
      "stars": 3.5,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 266,
      "totalPerRoom": 627,
      "refundable": null,
      "tags": [],
      "pros": [
        "Free breakfast is typical for Hampton: confirm at booking"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 62,684 Chase points."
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
      "perNight": 252,
      "totalPerRoom": 662,
      "refundable": null,
      "tags": [],
      "pros": [
        "4 stars at the edge of the French Quarter",
        "Big brand, easy to rebook"
      ],
      "cons": [
        "$69 resort fee is inside the total"
      ],
      "note": "Chase all-in total, taxes and fees included (the $69 due at the property is already inside it). Chase also lists it at 59,327 Chase points."
    },
    {
      "id": "l-ac",
      "name": "AC Hotel by Marriott New Orleans French Quarter",
      "area": "French Quarter area",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 307,
      "totalPerRoom": 734,
      "refundable": null,
      "tags": [],
      "pros": [
        "Chase lists it as a 4-star on the French Quarter side of downtown"
      ],
      "cons": [
        "Guest rating not checked"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 73,408 Chase points."
    },
    {
      "id": "l-nopsi",
      "name": "NOPSI Hotel",
      "area": "Downtown",
      "stars": 4.5,
      "rating": 4.3,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 374,
      "totalPerRoom": 918,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 stars in a historic building"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included (the $70 due at the property is already inside it). Chase also lists it at 84,842 Chase points."
    },
    {
      "id": "l-jw",
      "name": "JW Marriott New Orleans",
      "area": "Canal Street",
      "stars": 4.5,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 410,
      "totalPerRoom": 1035,
      "refundable": null,
      "tags": [],
      "pros": [
        "Chase lists it at only 53,618 points: a Points Boost style deal"
      ],
      "cons": [
        "Resort fee inside the total"
      ],
      "note": "Chase all-in total, taxes and fees included (the $70 due at the property is already inside it). Chase also lists it at 53,618 Chase points."
    },
    {
      "id": "l-hregency",
      "name": "Hyatt Regency New Orleans",
      "brand": "Hyatt Regency",
      "area": "Downtown, by the Superdome",
      "rating": 4.0,
      "ratingCount": 4016,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 292,
      "totalPerRoom": 683,
      "refundable": null,
      "tags": [],
      "pros": [
        "Large hotel next to the Superdome, easy for a group"
      ],
      "cons": [
        "Award room not confirmed (Hyatt blocked the page)"
      ],
      "note": "Estimated all-in: $292 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote). Google Hotels showed $295 a night on Dec 20.",
      "url": "https://www.hyatt.com/shop/rooms/msyrn?checkinDate=2027-03-12&checkoutDate=2027-03-14&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 4,
        "miles": 0.1,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
      }
    },
    {
      "id": "l-stpierre",
      "name": "Hotel St. Pierre",
      "area": "French Quarter",
      "rating": 4.0,
      "ratingCount": 1909,
      "source": "Google Hotels",
      "roomType": "Room for 4 (Google, 4 guests)",
      "sleeps": 4,
      "perNight": 203,
      "totalPerRoom": 475,
      "refundable": null,
      "tags": [],
      "pros": [
        "Lowest-priced French Quarter hotel with good reviews"
      ],
      "cons": [
        "Google benchmark only: confirm that a room sleeps four"
      ],
      "note": "Estimated all-in: $203 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote)."
    },
    {
      "id": "l-superdome",
      "name": "Holiday Inn New Orleans Downtown Superdome",
      "area": "Downtown, by the Superdome",
      "rating": 4.1,
      "source": "Google Hotels",
      "roomType": "Room for 4 (Google, 4 guests)",
      "sleeps": 4,
      "perNight": 199,
      "totalPerRoom": 466,
      "refundable": null,
      "tags": [
        "Lowest price"
      ],
      "pros": [
        "Lowest price among the 4.0-plus hotels"
      ],
      "cons": [
        "Google benchmark only"
      ],
      "note": "Estimated all-in: $199 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote)."
    },
    {
      "id": "l-rubenstein",
      "name": "The Rubenstein",
      "area": "Downtown",
      "rating": 4.5,
      "ratingCount": 116,
      "source": "Google Hotels",
      "roomType": "Room for 4 (Google, 4 guests)",
      "sleeps": 4,
      "perNight": 199,
      "totalPerRoom": 466,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 rating at the lowest price tier"
      ],
      "cons": [
        "Only 116 reviews",
        "Google benchmark only"
      ],
      "note": "Estimated all-in: $199 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote)."
    },
    {
      "id": "l-princeconti",
      "name": "Prince Conti Hotel",
      "area": "French Quarter",
      "rating": 4.4,
      "ratingCount": 1211,
      "source": "Google Hotels",
      "roomType": "Room for 4 (Google, 4 guests)",
      "sleeps": 4,
      "perNight": 252,
      "totalPerRoom": 590,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.4 in the French Quarter"
      ],
      "cons": [
        "Google benchmark only: confirm the room sleeps four"
      ],
      "note": "Estimated all-in: $252 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote)."
    },
    {
      "id": "l-higgins",
      "name": "The Higgins Hotel (Curio Collection)",
      "area": "Downtown",
      "rating": 4.6,
      "source": "Google Hotels",
      "roomType": "Room for 4 (Google, 4 guests)",
      "sleeps": 4,
      "perNight": 295,
      "totalPerRoom": 690,
      "refundable": null,
      "tags": [
        "Top rated"
      ],
      "pros": [
        "4.6 rating, the best reviews on the list"
      ],
      "cons": [
        "Google benchmark only"
      ],
      "note": "Estimated all-in: $295 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote)."
    },
    {
      "id": "l-hp-cc",
      "name": "Hyatt Place New Orleans/Convention Center",
      "brand": "Hyatt Place",
      "area": "Warehouse District",
      "rating": 4.0,
      "ratingCount": 923,
      "source": "Hyatt",
      "roomType": "2 Queen Beds with sofa bed, breakfast included",
      "sleeps": 4,
      "perNight": 261,
      "totalPerRoom": 611,
      "refundable": null,
      "tags": [
        "Free breakfast"
      ],
      "pros": [
        "Cheapest Hyatt for four, with free breakfast"
      ],
      "cons": [
        "About a mile from the French Quarter"
      ],
      "note": "Estimated all-in: $261 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/msyzc?checkinDate=2027-03-12&checkoutDate=2027-03-14&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 3,
        "miles": 0.9,
        "checked": "2026-12-22",
        "room": "Two Queen Beds with sofa bed",
        "breakfast": true
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 30000
      }
    },
    {
      "id": "l-hhouse",
      "name": "Hyatt House New Orleans/Downtown",
      "brand": "Hyatt House",
      "area": "Downtown",
      "rating": 4.5,
      "ratingCount": 1304,
      "source": "Hyatt",
      "roomType": "2 Queen Beds with den, breakfast included",
      "sleeps": 4,
      "perNight": 299,
      "totalPerRoom": 700,
      "refundable": null,
      "tags": [
        "Free breakfast",
        "Points sweet spot"
      ],
      "pros": [
        "4.5 rating, free breakfast, central"
      ],
      "cons": [],
      "note": "Estimated all-in: $299 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/msyxd?checkinDate=2027-03-12&checkoutDate=2027-03-14&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 3,
        "miles": 0.1,
        "checked": "2026-12-22",
        "room": "Two Queen Den",
        "breakfast": true
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 30000
      }
    },
    {
      "id": "l-barnett",
      "name": "The Barnett, JdV by Hyatt",
      "brand": "JdV by Hyatt",
      "area": "Downtown",
      "rating": 4.0,
      "ratingCount": 77,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 390,
      "totalPerRoom": 913,
      "refundable": null,
      "tags": [],
      "pros": [],
      "cons": [
        "Only 77 reviews",
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $390 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/msyjd?checkinDate=2027-03-12&checkoutDate=2027-03-14&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 4,
        "miles": 0.3,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
      }
    },
    {
      "id": "l-hcfq",
      "name": "Hyatt Centric French Quarter",
      "brand": "Hyatt Centric",
      "area": "French Quarter",
      "rating": 4.5,
      "ratingCount": 618,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 531,
      "totalPerRoom": 1243,
      "refundable": null,
      "tags": [],
      "pros": [
        "In the French Quarter, 4.5 rating"
      ],
      "cons": [
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $531 a night x 2 nights + about 17% New Orleans tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/msyrf?checkinDate=2027-03-12&checkoutDate=2027-03-14&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 4,
        "miles": 0.5,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
      }
    }
  ],
  "extras": [],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "outbound": "o-aa-403",
      "return": "r-wn-150",
      "lodging": "l-superdome",
      "rooms": 1,
      "pay": "cash",
      "why": "American at 4:03 PM out, Southwest home at 1:50 PM Sunday, both with a carry-on included. Holiday Inn Superdome ($466 all-in, two queen beds, 4.1 from about 3,300 reviews) is S tier in the hotel list below: flights $532 + hotel $117 = $649 per person. It was priced on Google only, so check it on Chase."
    },
    {
      "id": "cheap",
      "label": "Cheapest (no 5 AM)",
      "outbound": "o-aa-403",
      "return": "r-wn-925",
      "lodging": "l-superdome",
      "rooms": 1,
      "pay": "cash",
      "why": "The cheapest sensible combination: the late Sunday Southwest return lands at 11:45 PM, and Holiday Inn Superdome is the lowest-priced hotel: $593 per person. A 5:00 AM return would save another $79 per person."
    },
    {
      "id": "chase",
      "label": "4-star on Chase",
      "outbound": "o-aa-403",
      "return": "r-wn-150",
      "lodging": "l-sheraton",
      "rooms": 1,
      "pay": "cash",
      "why": "The Sheraton on Chase ($662 all-in) is a 4-star at the edge of the French Quarter: flights $532 + hotel $166 = $698 per person. The hotel tier list puts it at D: you pay $49 more per person for the 4-star and the location."
    },
    {
      "id": "hyatt",
      "label": "Hyatt stay",
      "outbound": "o-aa-403",
      "return": "r-wn-150",
      "lodging": "l-hhouse",
      "rooms": 1,
      "pay": "cash",
      "why": "Hyatt House Downtown (4.5 from 1,304 reviews, free breakfast) with the best-times flights: $707 per person. Hyatt Place Convention Center is about $22 cheaper."
    },
    {
      "id": "splurge",
      "label": "Splurge",
      "outbound": "o-aa-403",
      "return": "r-wn-150",
      "lodging": "l-nopsi",
      "rooms": 1,
      "pay": "cash",
      "why": "NOPSI Hotel (4.5 stars, $918 all-in on Chase) with the best-times flights: $762 per person."
    },
    {
      "id": "p-points",
      "label": "Points play",
      "outbound": "o-aa-403",
      "return": "r-wn-150",
      "lodging": "l-hhouse",
      "rooms": 1,
      "pay": "points",
      "why": "Flights in cash ($532 per person) plus Hyatt House Downtown on points: 7,500 World of Hyatt points per person (30,000 for a two-queen room), replacing about $700 of cash (2.3¢ a point), with breakfast included."
    }
  ],
  "verdict": "New Orleans costs about $590 to $760 per person in March, depending on flights and hotel: American out, Southwest home and Holiday Inn Superdome is about $649, and the 4-star Sheraton on Chase about $698. Mar 12–14 and Mar 5–7 are within about $10 per person of each other, so take whichever works; Mar 19–21 and Easter weekend cost much more. New York is cheaper still.",
  "notes": [
    "The scan priced all four weekends. Flights ($435 per person round trip on Mar 12–14 and $449 on Mar 5–7) and Chase hotel medians put those two weekends within about $10 per person, so Mar 12–14 was priced in full. Mar 19–21 flights cost $364 per person more and Easter weekend $145 more.",
    "Google's $435 round-trip price uses the 5:00 AM Southwest return. The Southwest outbound at 3:35 PM plus the 1:50 PM return is $570 per person with a carry-on included.",
    "Excluded for breaking your rules (land after 10 PM): Southwest 9:40 PM MDW to MSY at $180.50 per person, United 8:20 PM and American Eagle 9:52 PM.",
    "Hyatt, captured Dec 22: award rooms confirmed at Hyatt Place Convention Center and Hyatt House Downtown, 15,000 points a night. The Regency, The Barnett and Centric French Quarter show 20,000 in search, but Hyatt blocked the browser before their rooms could be checked, so they are not confirmed.",
    "Hotel totals are all-in estimates. Chase rows are the portal's all-in totals; Hyatt and Google rows are the quoted nightly rate x 2 nights plus about 17% tax. Cancellation terms were not checked."
  ],
  "sources": [
    {
      "label": "Google Flights: Chicago to New Orleans, Fri Mar 12",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20Chicago%20to%20New%20Orleans%20on%202027-03-12%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Google Flights: New Orleans to Chicago, Sun Mar 14",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20New%20Orleans%20to%20Chicago%20on%202027-03-14%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Chase Travel hotels (sign in)",
      "url": "https://www.chase.com/travel"
    },
    {
      "label": "Google Hotels: New Orleans",
      "url": "https://www.google.com/travel/hotels?q=hotels%20in%20New%20Orleans"
    }
  ],
  "hyattNote": "Maison Métier (30,000 points a night, $786 cash) was not checked."
},
{
  "id": "mar-nyc",
  "group": "march",
  "destination": "New York City",
  "state": "New York",
  "emoji": "🗽",
  "accent": "#d99a00",
  "tagline": "A late-winter city weekend before spring-break prices arrive.",
  "mode": "fly",
  "status": "partial",
  "dates": {
    "start": "2027-03-05",
    "end": "2027-03-07",
    "nights": 2,
    "label": "Fri Mar 5 – Sun Mar 7"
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
  "weekendScan": [
    {
      "label": "Mar 5–7",
      "start": "2027-03-05",
      "end": "2027-03-07",
      "bestRoundTrip": 347,
      "airline": "Many carriers",
      "note": "Cheapest hotels: Chase median $439 a night all-in for 3.5-star and up. Priced in full below.",
      "chosen": true
    },
    {
      "label": "Mar 12–14",
      "start": "2027-03-12",
      "end": "2027-03-14",
      "bestRoundTrip": 347,
      "airline": "Many carriers",
      "note": "Same flights, but Chase hotels run about $93 a night more (median $532): for example the Westin Times Square is $1,128 for two nights versus $785.",
      "chosen": false
    },
    {
      "label": "Mar 19–21",
      "start": "2027-03-19",
      "end": "2027-03-21",
      "bestRoundTrip": 382,
      "airline": "Many carriers",
      "note": "Flights $35 per person more: hotels not scanned.",
      "chosen": false
    },
    {
      "label": "Mar 26–28",
      "start": "2027-03-26",
      "end": "2027-03-28",
      "bestRoundTrip": 347,
      "airline": "Delta",
      "note": "Easter weekend. Chase hotels run about $180 a night more than Mar 5–7 (median $619): Westin Times Square $1,026 for two nights.",
      "chosen": false
    }
  ],
  "flights": {
    "outbound": [
      {
        "id": "o-dl-1200",
        "airline": "Delta",
        "from": "ORD",
        "to": "LGA",
        "depart": "12:00",
        "arrive": "15:13",
        "duration": "2h 13m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Delta Shuttle to LaGuardia, leaves at noon."
      },
      {
        "id": "o-aa-1231",
        "airline": "American",
        "from": "ORD",
        "to": "JFK",
        "depart": "12:31",
        "arrive": "15:58",
        "duration": "2h 27m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "o-ua-120",
        "airline": "United",
        "from": "ORD",
        "to": "EWR",
        "depart": "13:20",
        "arrive": "16:32",
        "duration": "2h 12m",
        "price": 173.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Newark. Basic fare: carry-on costs extra."
      },
      {
        "id": "o-aa-200",
        "airline": "American",
        "from": "ORD",
        "to": "LGA",
        "depart": "14:00",
        "arrive": "17:14",
        "duration": "2h 14m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "LaGuardia, lands 5:14 PM."
      },
      {
        "id": "o-aa-359",
        "airline": "American",
        "from": "ORD",
        "to": "JFK",
        "depart": "15:59",
        "arrive": "19:29",
        "duration": "2h 30m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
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
        "id": "o-aa-549",
        "airline": "American",
        "from": "ORD",
        "to": "EWR",
        "depart": "17:49",
        "arrive": "21:07",
        "duration": "2h 18m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Newark, lands 9:07 PM."
      }
    ],
    "return": [
      {
        "id": "r-ua-1205",
        "airline": "United",
        "from": "EWR",
        "to": "ORD",
        "depart": "12:05",
        "arrive": "13:50",
        "duration": "2h 45m",
        "price": 173.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Basic fare: carry-on costs extra."
      },
      {
        "id": "r-aa-1259",
        "airline": "American",
        "from": "LGA",
        "to": "ORD",
        "depart": "12:59",
        "arrive": "15:00",
        "duration": "3h 1m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-aa-259",
        "airline": "American",
        "from": "JFK",
        "to": "ORD",
        "depart": "14:59",
        "arrive": "17:00",
        "duration": "3h 1m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-dl-350",
        "airline": "Delta",
        "from": "JFK",
        "to": "ORD",
        "depart": "15:50",
        "arrive": "17:54",
        "duration": "3h 4m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-aa-513",
        "airline": "American",
        "from": "JFK",
        "to": "ORD",
        "depart": "17:13",
        "arrive": "19:19",
        "duration": "3h 6m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-aa-719",
        "airline": "American",
        "from": "LGA",
        "to": "ORD",
        "depart": "19:19",
        "arrive": "21:19",
        "duration": "3h 0m",
        "price": 173.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Home by 9:19 PM."
      },
      {
        "id": "r-wn-600",
        "airline": "Southwest",
        "from": "LGA",
        "to": "MDW",
        "depart": "18:00",
        "arrive": "19:35",
        "duration": "2h 35m",
        "price": 208.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Midway. $35 per person more than the others."
      }
    ]
  },
  "lodging": [
    {
      "id": "l-edison",
      "name": "Hotel Edison Times Square",
      "area": "Theater District",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 222,
      "totalPerRoom": 612,
      "refundable": null,
      "tags": [
        "Lowest price"
      ],
      "pros": [
        "Cheapest 4-star in Times Square on Chase"
      ],
      "cons": [
        "Older hotel; $96 resort fee is inside the total"
      ],
      "note": "Chase all-in total, taxes and fees included (the $96 due at the property is already inside it). Chase also lists it at 51,605 Chase points."
    },
    {
      "id": "l-sanctuary",
      "name": "Sanctuary Hotel New York",
      "area": "Theater District",
      "stars": 4.5,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 246,
      "totalPerRoom": 655,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 stars under $660 all-in"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included (the $80 due at the property is already inside it). Chase also lists it at 57,501 Chase points."
    },
    {
      "id": "l-millennium",
      "name": "Millennium Hotel Broadway Times Square",
      "area": "Theater District",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 275,
      "totalPerRoom": 706,
      "refundable": null,
      "tags": [],
      "pros": [
        "Lowest resort fee of the 4-stars"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included (the $69 due at the property is already inside it). Chase also lists it at 63,726 Chase points."
    },
    {
      "id": "l-westin",
      "name": "The Westin New York at Times Square",
      "area": "Times Square",
      "stars": 4.5,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 294,
      "totalPerRoom": 785,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 stars in Times Square"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included (the $103 due at the property is already inside it). Chase also lists it at 68,174 Chase points."
    },
    {
      "id": "l-residence",
      "name": "Residence Inn New York Manhattan/Times Square",
      "area": "Times Square",
      "stars": 3.5,
      "source": "Chase Travel",
      "roomType": "Suite (check bed layout)",
      "sleeps": 4,
      "perNight": 324,
      "totalPerRoom": 751,
      "refundable": null,
      "tags": [],
      "pros": [
        "Suites suit four people"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 75,059 Chase points."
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
      "perNight": 267,
      "totalPerRoom": 620,
      "refundable": null,
      "tags": [
        "Best value"
      ],
      "pros": [
        "Near Penn Station, Macy's and the Empire State Building",
        "Lowest Hyatt price for a room for four in Manhattan"
      ],
      "cons": [
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $267 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nychh?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 5,
        "miles": 0.7,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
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
      "perNight": 276,
      "totalPerRoom": 640,
      "refundable": null,
      "tags": [],
      "pros": [
        "Times Square"
      ],
      "cons": [
        "Award room not confirmed",
        "Only 249 reviews"
      ],
      "note": "Estimated all-in: $276 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nycrt?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 6,
        "miles": 0.8,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 25000,
        "total": 50000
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
      "perNight": 293,
      "totalPerRoom": 679,
      "refundable": null,
      "tags": [],
      "pros": [
        "Downtown skyline and the Brooklyn Bridge nearby"
      ],
      "cons": [
        "Far from Broadway",
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $293 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nycaw?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 5,
        "miles": 3.6,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
      }
    },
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
      "perNight": 296,
      "totalPerRoom": 686,
      "refundable": null,
      "tags": [
        "Free breakfast"
      ],
      "pros": [
        "Free breakfast for four"
      ],
      "cons": [
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $296 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote). It was $213 a night on MLK weekend.",
      "url": "https://www.hyatt.com/shop/rooms/lgazc?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 5,
        "miles": 1.1,
        "checked": "2026-12-22",
        "breakfast": true
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
      }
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
      "perNight": 307,
      "totalPerRoom": 712,
      "refundable": null,
      "tags": [
        "Free breakfast"
      ],
      "pros": [
        "Free breakfast for four in Times Square"
      ],
      "cons": [
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $307 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nyczt?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 5,
        "miles": 1.0,
        "checked": "2026-12-22",
        "breakfast": true
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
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
      "perNight": 322,
      "totalPerRoom": 746,
      "refundable": null,
      "tags": [],
      "pros": [
        "Steps from Grand Central"
      ],
      "cons": [
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $322 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nycgh?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 5,
        "miles": 0.0,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
      }
    },
    {
      "id": "l-centric-ts",
      "name": "Hyatt Centric Times Square New York",
      "area": "Times Square",
      "stars": 4.5,
      "rating": 4.5,
      "ratingCount": 3202,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 371,
      "totalPerRoom": 975,
      "refundable": null,
      "tags": [
        "Top rated"
      ],
      "pros": [
        "Best-reviewed Hyatt in the group (4.5 from 3,202 reviews)"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included (the $131 due at the property is already inside it). Chase also lists it at 84,419 Chase points."
    },
    {
      "id": "l-hp-lic",
      "name": "Hyatt Place Long Island City",
      "brand": "Hyatt Place",
      "area": "Long Island City, Queens",
      "rating": 4.5,
      "ratingCount": 444,
      "source": "Hyatt",
      "roomType": "Room for 4, breakfast included",
      "sleeps": 4,
      "perNight": 230,
      "totalPerRoom": 535,
      "refundable": null,
      "tags": [
        "Free breakfast"
      ],
      "pros": [
        "Fewest points of any New York option, with free breakfast"
      ],
      "cons": [
        "Award room not confirmed",
        "In Queens, a subway ride from Midtown"
      ],
      "note": "Estimated all-in: $230 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/lgazl?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 4,
        "miles": 1.9,
        "checked": "2026-12-22",
        "breakfast": true
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 12000,
        "total": 24000
      }
    },
    {
      "id": "l-parksouth",
      "name": "Park South Hotel, JdV by Hyatt",
      "brand": "JdV by Hyatt",
      "area": "NoMad",
      "rating": 4.5,
      "ratingCount": 551,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 292,
      "totalPerRoom": 677,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 rating"
      ],
      "cons": [
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $292 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/lgajp?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 5,
        "miles": 0.7,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 20000,
        "total": 40000
      }
    },
    {
      "id": "l-centric-mid",
      "name": "Hyatt Centric Midtown 5th Avenue",
      "brand": "Hyatt Centric",
      "area": "Midtown",
      "rating": 4.5,
      "ratingCount": 351,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 343,
      "totalPerRoom": 794,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.5 rating, Midtown"
      ],
      "cons": [
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $343 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nycct?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 6,
        "miles": 0.3,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 25000,
        "total": 50000
      }
    },
    {
      "id": "l-centric-ts-hy",
      "name": "Hyatt Centric Times Square (on Hyatt)",
      "brand": "Hyatt Centric",
      "area": "Times Square",
      "rating": 4.5,
      "ratingCount": 3202,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 382,
      "totalPerRoom": 884,
      "refundable": null,
      "tags": [],
      "pros": [
        "Best-reviewed Hyatt here"
      ],
      "cons": [
        "Award room not confirmed"
      ],
      "note": "Estimated all-in: $382 a night x 2 nights + NYC tax 14.75% + $3.50 a night (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/nycts?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 6,
        "miles": 0.6,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 25000,
        "total": 50000
      }
    }
  ],
  "extras": [],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "outbound": "o-aa-200",
      "return": "r-aa-719",
      "lodging": "l-herald",
      "rooms": 1,
      "pay": "cash",
      "why": "Flights are the same fare on nearly every carrier, so pick times: American to LaGuardia at 2:00 PM and back at 7:19 PM Sunday, both with a carry-on included. Hyatt Herald Square is the lowest-priced Hyatt for four in Manhattan: flights $347 + hotel $155 = $502 per person."
    },
    {
      "id": "cheap",
      "label": "Cheapest in Manhattan",
      "outbound": "o-aa-200",
      "return": "r-aa-719",
      "lodging": "l-edison",
      "rooms": 1,
      "pay": "cash",
      "why": "Same flights with Hotel Edison on Chase ($612 all-in): $500 per person. Hyatt Place in Long Island City, Queens, is cheaper still at $481."
    },
    {
      "id": "westin",
      "label": "Times Square 4.5-star",
      "outbound": "o-aa-200",
      "return": "r-aa-719",
      "lodging": "l-westin",
      "rooms": 1,
      "pay": "cash",
      "why": "The Westin Times Square on Chase ($785 all-in, 4.5 stars): $543 per person."
    },
    {
      "id": "top",
      "label": "Top rated",
      "outbound": "o-aa-200",
      "return": "r-aa-719",
      "lodging": "l-centric-ts-hy",
      "rooms": 1,
      "pay": "cash",
      "why": "Hyatt Centric Times Square booked with Hyatt, about $884 all-in (Chase shows $975), rated 4.5 from 3,202 reviews: $568 per person."
    }
  ],
  "verdict": "Mar 5–7 is the cheapest New York weekend: the same $347 flights as Mar 12–14 and Easter weekend, but Chase hotel prices run about $90 to $180 a night less than on Mar 12–14 or Easter weekend. American to LaGuardia and back plus Hyatt Herald Square or Hotel Edison on Chase comes to about $500 per person; the Westin Times Square about $543. Hyatt Place in Long Island City, Queens, gets it down to about $481.",
  "notes": [
    "The scan priced all four weekends: flights are $347 per person on Mar 5–7, Mar 12–14 and Mar 26–28 and $382 on Mar 19–21. Chase hotel medians (3.5-star and up, all-in per night) were $439 on Mar 5–7, $532 on Mar 12–14 and $619 on Easter weekend, so Mar 5–7 wins clearly.",
    "Nearly every nonstop is the same fare ($173.50 per person each way). United fares here are basic, so their carry-on fee ($50 each way) makes them dearer in practice.",
    "Hyatt points for March come from search results only (20,000 to 25,000 a night, 12,000 in Long Island City). Hyatt blocked the browser before the room pages could be checked, so no award room is confirmed.",
    "Hyatt cash rates are mostly higher than on MLK weekend (Place Chelsea +$83 a night, Place Times Square +$58, Herald Square +$44, Grand Central +$36), except Hyatt Regency Times Square, which is $17 less.",
    "Hotel totals are all-in estimates. Chase rows are the portal's all-in totals (taxes and resort fees included); Hyatt rows are Hyatt's nightly rate (fees included) x 2 nights plus NYC tax (14.75% + $3.50 a night)."
  ],
  "sources": [
    {
      "label": "Google Flights: Chicago to New York, Fri Mar 5",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20Chicago%20to%20New%20York%20on%202027-03-05%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Google Flights: New York to Chicago, Sun Mar 7",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20New%20York%20to%20Chicago%20on%202027-03-07%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Chase Travel hotels (sign in)",
      "url": "https://www.chase.com/travel"
    },
    {
      "label": "Hyatt cash search",
      "url": "https://www.hyatt.com/search/hotels/en-US/New-York?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=standard"
    }
  ],
  "hyattNote": "No March award room is confirmed for New York: Hyatt blocked the browser before the room pages could be checked. The points shown are search-result prices."
},
{
  "id": "mar-sf",
  "group": "march",
  "destination": "San Francisco",
  "state": "California",
  "emoji": "🌉",
  "accent": "#c8452d",
  "tagline": "Mild March weather on the bay, with the cheapest weekend picked from the scan.",
  "mode": "fly",
  "status": "ready",
  "dates": {
    "start": "2027-03-05",
    "end": "2027-03-07",
    "nights": 2,
    "label": "Fri Mar 5 – Sun Mar 7"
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
  "weekendScan": [
    {
      "label": "Mar 5–7",
      "start": "2027-03-05",
      "end": "2027-03-07",
      "bestRoundTrip": 446,
      "airline": "American",
      "note": "Cheapest flights. Chase hotels: median $285 a night all-in for 3.5-star and up. Priced in full below.",
      "chosen": true
    },
    {
      "label": "Mar 12–14",
      "start": "2027-03-12",
      "end": "2027-03-14",
      "bestRoundTrip": 450,
      "airline": "American",
      "note": "Flights $4 per person more. Chase hotels are a tie (median $291 a night all-in).",
      "chosen": false
    },
    {
      "label": "Mar 19–21",
      "start": "2027-03-19",
      "end": "2027-03-21",
      "bestRoundTrip": 517,
      "airline": "American",
      "note": "Flights $71 per person more: hotels not scanned.",
      "chosen": false
    },
    {
      "label": "Mar 26–28",
      "start": "2027-03-26",
      "end": "2027-03-28",
      "bestRoundTrip": 490,
      "airline": "American",
      "note": "Easter weekend. Flights $44 per person more: hotels not scanned.",
      "chosen": false
    }
  ],
  "flights": {
    "outbound": [
      {
        "id": "o-aa-138",
        "airline": "American",
        "from": "ORD",
        "to": "SFO",
        "depart": "13:38",
        "arrive": "16:34",
        "duration": "4h 56m",
        "price": 211.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Lands 4:34 PM Pacific."
      },
      {
        "id": "o-aa-318",
        "airline": "American",
        "from": "ORD",
        "to": "SFO",
        "depart": "15:18",
        "arrive": "18:15",
        "duration": "4h 57m",
        "price": 211.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "o-aa-454",
        "airline": "American",
        "from": "ORD",
        "to": "SFO",
        "depart": "16:54",
        "arrive": "19:52",
        "duration": "4h 58m",
        "price": 211.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "o-aa-654",
        "airline": "American",
        "from": "ORD",
        "to": "SFO",
        "depart": "18:54",
        "arrive": "21:53",
        "duration": "4h 59m",
        "price": 211.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Lands 9:53 PM Pacific, inside your 10 PM limit."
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
        "id": "o-ua-625",
        "airline": "United",
        "from": "ORD",
        "to": "SFO",
        "depart": "18:25",
        "arrive": "21:33",
        "duration": "5h 8m",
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
        "id": "r-aa-1215",
        "airline": "American",
        "from": "SFO",
        "to": "ORD",
        "depart": "12:15",
        "arrive": "18:54",
        "duration": "4h 39m",
        "price": 238.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [
          "Best times"
        ],
        "note": "Home by 6:54 PM."
      },
      {
        "id": "r-aa-1029",
        "airline": "American",
        "from": "SFO",
        "to": "ORD",
        "depart": "10:29",
        "arrive": "16:59",
        "duration": "4h 30m",
        "price": 238.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-aa-802",
        "airline": "American",
        "from": "SFO",
        "to": "ORD",
        "depart": "08:02",
        "arrive": "14:28",
        "duration": "4h 26m",
        "price": 238.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-aa-219",
        "airline": "American",
        "from": "SFO",
        "to": "ORD",
        "depart": "14:19",
        "arrive": "20:59",
        "duration": "4h 40m",
        "price": 238.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": []
      },
      {
        "id": "r-aa-539",
        "airline": "American",
        "from": "SFO",
        "to": "ORD",
        "depart": "17:39",
        "arrive": "23:55",
        "duration": "4h 16m",
        "price": 238.5,
        "fare": "Economy",
        "carryOnFee": 0,
        "bagNote": "Carry-on included",
        "source": "Google Flights",
        "tags": [],
        "note": "Lands at O'Hare 11:55 PM."
      },
      {
        "id": "r-ua-200",
        "airline": "United",
        "from": "SFO",
        "to": "ORD",
        "depart": "14:00",
        "arrive": "20:25",
        "duration": "4h 25m",
        "price": 234.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Basic fare: carry-on costs extra."
      },
      {
        "id": "r-ua-315",
        "airline": "United",
        "from": "SFO",
        "to": "ORD",
        "depart": "15:15",
        "arrive": "21:40",
        "duration": "4h 25m",
        "price": 234.5,
        "fare": "Basic Economy",
        "carryOnFee": 50,
        "bagNote": "Carry-on not included, about $50 each way",
        "source": "Google Flights",
        "tags": [],
        "note": "Basic fare: carry-on costs extra."
      }
    ]
  },
  "lodging": [
    {
      "id": "l-found",
      "name": "FOUND Hotel San Francisco",
      "area": "Union Square area",
      "stars": 3,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 157,
      "totalPerRoom": 356,
      "refundable": null,
      "tags": [
        "Best value",
        "Lowest price"
      ],
      "pros": [
        "Cheapest hotel on the Chase list for these dates"
      ],
      "cons": [
        "Basic 3-star: check the room fits four"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 35,555 Chase points."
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
      "perNight": 140,
      "totalPerRoom": 369,
      "refundable": null,
      "tags": [],
      "pros": [
        "4.3 on Google at a very low price"
      ],
      "cons": [
        "Small historic hotel: confirm a room sleeps four"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 36,913 Chase points."
    },
    {
      "id": "l-bijou",
      "name": "Hotel Bijou - Union Square",
      "area": "Union Square",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 161,
      "totalPerRoom": 365,
      "refundable": null,
      "tags": [],
      "pros": [
        "4 stars for $365 all-in"
      ],
      "cons": [
        "Small rooms: confirm four fit",
        "Rating not checked"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 36,496 Chase points."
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
      "perNight": 194,
      "totalPerRoom": 456,
      "refundable": null,
      "tags": [],
      "pros": [],
      "cons": [
        "3.8 rating"
      ],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 45,608 Chase points."
    },
    {
      "id": "l-hotelg",
      "name": "Hotel G San Francisco",
      "area": "Union Square / Tenderloin edge",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 168,
      "totalPerRoom": 472,
      "refundable": null,
      "tags": [],
      "pros": [
        "4 stars at a low price"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included (the $80 due at the property is already inside it). Chase also lists it at 39,213 Chase points."
    },
    {
      "id": "l-parc55",
      "name": "Parc 55 San Francisco, a Hilton Hotel",
      "area": "Market Street / Union Square",
      "stars": 4,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 218,
      "totalPerRoom": 500,
      "refundable": null,
      "tags": [],
      "pros": [
        "4 stars at $500 all-in"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 49,994 Chase points."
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
      "perNight": 235,
      "totalPerRoom": 554,
      "refundable": null,
      "tags": [],
      "pros": [
        "Huge hotel with 4.2 from nearly 12,000 reviews"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included. Chase also lists it at 55,402 Chase points."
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
      "perNight": 221,
      "totalPerRoom": 613,
      "refundable": null,
      "tags": [
        "4-star Hyatt"
      ],
      "pros": [
        "4-star Hyatt right on Union Square for $613 all-in (it was $1,264 for three nights on MLK weekend)",
        "4.3 rating"
      ],
      "cons": [
        "For points, use the Hyatt row for this hotel"
      ],
      "note": "Chase all-in total, taxes and fees included (the $94 due at the property is already inside it). Chase also lists it at 51,904 Chase points."
    },
    {
      "id": "l-jw",
      "name": "JW Marriott San Francisco Union Square",
      "area": "Union Square",
      "stars": 5,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 245,
      "totalPerRoom": 659,
      "refundable": null,
      "tags": [],
      "pros": [
        "5 stars for about $330 a night all-in"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included (the $89 due at the property is already inside it). Chase also lists it at 57,015 Chase points."
    },
    {
      "id": "l-westin",
      "name": "The Westin St. Francis San Francisco on Union Square",
      "area": "Union Square",
      "stars": 4.5,
      "source": "Chase Travel",
      "roomType": "One room for 4 (as quoted by Chase for 4 adults)",
      "sleeps": 4,
      "perNight": 352,
      "totalPerRoom": 907,
      "refundable": null,
      "tags": [
        "Top rated"
      ],
      "pros": [
        "Historic landmark on Union Square"
      ],
      "cons": [],
      "note": "Chase all-in total, taxes and fees included (the $89 due at the property is already inside it). Chase also lists it at 81,782 Chase points."
    },
    {
      "id": "l-hplace",
      "name": "Hyatt Place San Francisco Downtown",
      "brand": "Hyatt Place",
      "area": "Mission Bay",
      "rating": 4.5,
      "ratingCount": 567,
      "source": "Hyatt",
      "roomType": "2 Queen Beds plus sofa bed, breakfast included",
      "sleeps": 4,
      "perNight": 247,
      "totalPerRoom": 573,
      "refundable": null,
      "tags": [
        "Free breakfast"
      ],
      "pros": [
        "Free breakfast, 363 sq ft room with a sofa bed"
      ],
      "cons": [],
      "note": "Estimated all-in: $247 a night x 2 nights + about 16% San Francisco tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/sfozs?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 1.5,
        "checked": "2026-12-22",
        "room": "Two Queen Beds plus sofa bed",
        "breakfast": true
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 30000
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
      "perNight": 257,
      "totalPerRoom": 596,
      "refundable": null,
      "tags": [],
      "pros": [
        "Right on Union Square"
      ],
      "cons": [
        "2 double beds, not queens"
      ],
      "note": "Estimated all-in: $257 a night x 2 nights + about 16% San Francisco tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/sfous?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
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
        "total": 30000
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
      "roomType": "2 Queen Beds",
      "sleeps": 4,
      "perNight": 264,
      "totalPerRoom": 612,
      "refundable": null,
      "tags": [
        "Points sweet spot"
      ],
      "pros": [
        "4.5 rating, two queen beds"
      ],
      "cons": [],
      "note": "Estimated all-in: $264 a night x 2 nights + about 16% San Francisco tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/sford?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "open",
        "category": 5,
        "miles": 1.2,
        "checked": "2026-12-22",
        "room": "2 Queen Beds"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 30000
      }
    },
    {
      "id": "l-hregency-sf",
      "name": "Hyatt Regency San Francisco",
      "brand": "Hyatt Regency",
      "area": "Embarcadero",
      "rating": 4.0,
      "ratingCount": 3473,
      "source": "Hyatt",
      "roomType": "Room for 4 (Hyatt search for 4 adults)",
      "sleeps": 4,
      "perNight": 341,
      "totalPerRoom": 791,
      "refundable": null,
      "tags": [],
      "pros": [
        "By the Ferry Building"
      ],
      "cons": [
        "Award room not confirmed for March"
      ],
      "note": "Estimated all-in: $341 a night x 2 nights + about 16% San Francisco tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/sfors?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "unchecked",
        "category": 5,
        "miles": 1.8,
        "checked": "2026-12-22"
      },
      "points": {
        "program": "World of Hyatt",
        "perNight": 15000,
        "total": 30000
      }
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
      "perNight": 264,
      "totalPerRoom": 612,
      "refundable": null,
      "tags": [],
      "pros": [
        "Walk to Fisherman's Wharf"
      ],
      "cons": [
        "Only an Executive Suite on points (21,000 a night)"
      ],
      "note": "Estimated all-in: $264 a night x 2 nights + about 16% San Francisco tax (a calculation, not a quote).",
      "url": "https://www.hyatt.com/shop/rooms/sfofw?checkinDate=2027-03-05&checkoutDate=2027-03-07&adults=4&kids=0&rooms=1&rate=Standard&rateFilter=woh",
      "award": {
        "status": "suite",
        "category": 4,
        "miles": 2.2,
        "checked": "2026-12-22"
      }
    }
  ],
  "extras": [],
  "picks": [
    {
      "id": "best",
      "label": "Best value",
      "outbound": "o-aa-138",
      "return": "r-aa-1215",
      "lodging": "l-found",
      "rooms": 1,
      "pay": "cash",
      "why": "American both ways with a carry-on included (out 1:38 PM, home 6:54 PM Sunday). FOUND Hotel ($356 all-in on Chase) is S tier in the hotel list below: flights $450 + hotel $89 = $539 per person. Its room for four is a bunk room, so check the room type when booking."
    },
    {
      "id": "mid",
      "label": "4-star for less",
      "outbound": "o-aa-138",
      "return": "r-aa-1215",
      "lodging": "l-parc55",
      "rooms": 1,
      "pay": "cash",
      "why": "Parc 55 (a Hilton, 4 stars) at $500 all-in: $575 per person."
    },
    {
      "id": "hyatt4",
      "label": "4-star Hyatt",
      "outbound": "o-aa-138",
      "return": "r-aa-1215",
      "lodging": "l-grandhyatt-hy",
      "rooms": 1,
      "pay": "cash",
      "why": "The Grand Hyatt on Union Square is about $596 all-in booked with Hyatt ($613 on Chase): flights $450 + hotel $149 = $599 per person. The hotel tier list puts it at D: you pay $60 more per person than FOUND for the 4-star room."
    },
    {
      "id": "splurge",
      "label": "Splurge",
      "outbound": "o-aa-138",
      "return": "r-aa-1215",
      "lodging": "l-westin",
      "rooms": 1,
      "pay": "cash",
      "why": "The Westin St. Francis on Union Square ($907 all-in): $677 per person."
    },
    {
      "id": "p-points",
      "label": "Points play",
      "outbound": "o-aa-138",
      "return": "r-aa-1215",
      "lodging": "l-soma",
      "rooms": 1,
      "pay": "points",
      "why": "Flights in cash ($450 per person) plus the SOMA Hyatt Regency on points: 7,500 World of Hyatt points per person (30,000 for a two-queen room), replacing about $612 of cash (2.0¢ a point)."
    }
  ],
  "verdict": "In the Dec 20 scan, Mar 5–7 and Mar 12–14 tied on hotels and Mar 5–7 flew $4 cheaper, so Mar 5–7 is the pick (its return rose $4 by Dec 22; Mar 12–14 was not rechecked). American both ways plus FOUND Hotel (a bunk room) is about $539 per person, and the 4-star Grand Hyatt on Union Square about $599 booked with Hyatt, or 30,000 points. March hotels are far cheaper than MLK weekend (the same Grand Hyatt was $1,264 on Chase for three nights).",
  "notes": [
    "The Dec 20 scan priced all four weekends: flights $446, $450, $517 and $490 per person round trip (rechecked Dec 22, Mar 5–7 is now $450). Chase hotel medians (3.5-star and up, all-in per night) were $285 on Mar 5–7 and $291 on Mar 12–14, so it is a tie and Mar 5–7 wins on flights.",
    "Hyatt, captured Dec 22: award rooms confirmed at Hyatt Place Downtown, Grand Hyatt and the SOMA Regency, 15,000 points a night. The Embarcadero Regency was not checked, and Fisherman's Wharf only had a suite.",
    "Only SFO has nonstops that meet your rules. The return at 5:39 PM lands at O'Hare at 11:55 PM; returns have no time rule in your preferences.",
    "Hotel totals are all-in. Chase rows are the portal's totals (taxes and resort fees included); Hyatt rows are Hyatt's nightly rate (fees included) x 2 nights plus about 16% tax. Some small hotels (FOUND, Golden Gate, Bijou) may not have a room that really fits four: confirm before booking."
  ],
  "sources": [
    {
      "label": "Google Flights: Chicago to San Francisco, Fri Mar 5",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20Chicago%20to%20San%20Francisco%20on%202027-03-05%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Google Flights: San Francisco to Chicago, Sun Mar 7",
      "url": "https://www.google.com/travel/flights?q=Flights%20from%20San%20Francisco%20to%20Chicago%20on%202027-03-07%20one%20way%20nonstop%204%20passengers&curr=USD&hl=en&gl=us"
    },
    {
      "label": "Chase Travel hotels (sign in)",
      "url": "https://www.chase.com/travel"
    }
  ]
}
);
