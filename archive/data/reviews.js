/* Guest reviews: overall scores and breakfast, checked 2026-12-22. Loaded after data/plans.js.
 * Format: data/SCHEMA.md. Research notes: research/2026-12-22-reviews.md. Scores are computed in js/app.js.
 * sites: [average score, review count, scale] (scale is 5 unless given), as shown on Google Hotels
 * (Days Inn Wausau's Trip.com score is from trip.com itself).
 * Ski breakfast counts: the newest reviews that mention breakfast (up to 10), each judged good, mixed or poor. */
window.TRAVEL_HUB.reviews = {
  "checked": "2026-12-22",
  "cities": [
    {
      "id": "ski",
      "label": "Granite Peak",
      "plans": ["ski-mlk-2n", "ski-mlk-3n", "ski-granite-peak"],
      "hotels": [
        {
          "name": "Fairfield Inn & Suites",
          "match": ["Fairfield Inn & Suites", "Fairfield by Marriott Inn & Suites Wausau"],
          "sites": { "google": [4.6, 526], "tripadvisor": [4.5, 209], "priceline": [9.0, 37, 10], "tripcom": [4.7, 69] },
          "breakfast": {
            "free": true, "good": 10, "mixed": 0, "poor": 0, "newest": "a month", "span": "about a year",
            "served": "Hot buffet: eggs, meat, waffles, gluten-free packaged items.",
            "gripe": "No complaints about the food in this sample."
          }
        },
        {
          "name": "Holiday Inn Express & Suites",
          "match": ["Holiday Inn Express & Suites Wausau by IHG"],
          "sites": { "google": [4.5, 699], "ihg": [4.7, 1740], "tripadvisor": [4.4, 259], "priceline": [9.1, 103, 10], "tripcom": [4.5, 100] },
          "breakfast": {
            "free": true, "good": 8, "mixed": 2, "poor": 0, "newest": "4 days", "span": "2 months",
            "served": "Reviewers praise how many choices there are.",
            "gripe": "Two call it only OK."
          }
        },
        {
          "name": "Country Inn & Suites",
          "match": ["Country Inn & Suites by Radisson", "Country Inn & Suites by Radisson, Wausau, WI"],
          "sites": { "google": [4.3, 406], "tripadvisor": [4.3, 354], "priceline": [8.0, 177, 10] },
          "breakfast": {
            "free": true, "good": 9, "mixed": 0, "poor": 1, "newest": "3 days", "span": "2 months",
            "served": "Free hot breakfast: omelette, sausage, French toast, waffles, scrambled eggs.",
            "gripe": "One reports a rude attendant (others praise the attendant); seating is limited."
          }
        },
        {
          "name": "Best Western Plus Tower Inn",
          "match": ["Best Western Plus Wausau Tower Inn"],
          "sites": { "google": [4.5, 403], "tripadvisor": [4.1, 109], "priceline": [8.1, 20, 10] },
          "breakfast": {
            "free": true, "good": 6, "mixed": 3, "poor": 0, "newest": "2 months", "span": "6 months",
            "served": "Hot and cold: sausage, eggs, potatoes, muffins, cereal.",
            "gripe": "One would like more choice."
          }
        },
        {
          "name": "Best Western Plus Wausau-Rothschild",
          "match": ["Best Western Plus Wausau-Rothschild Hotel"],
          "sites": { "google": [4.5, 512], "tripadvisor": [4.6, 344], "priceline": [8.7, 161, 10] },
          "breakfast": {
            "free": true, "good": 7, "mixed": 2, "poor": 1, "newest": "a month", "span": "11 months",
            "served": "Waffles, pancakes, corned beef hash, eggs.",
            "gripe": "A couple call it standard or say it needs work."
          }
        },
        {
          "name": "La Quinta",
          "match": ["La Quinta by Wyndham", "La Quinta by Wyndham (booked direct)", "La Quinta Inn by Wyndham Wausau"],
          "sites": { "google": [3.9, 800], "tripadvisor": [3.7, 559], "priceline": [7.7, 112, 10] },
          "breakfast": {
            "free": true, "good": 6, "mixed": 2, "poor": 1, "newest": "a week", "span": "about a year",
            "served": "Waffles, scrambled eggs, sausage.",
            "gripe": "One says the hot food is not hot."
          }
        },
        {
          "name": "Super 8",
          "match": ["Super 8 by Wyndham", "Super 8 by Wyndham (booked direct)", "Super 8 by Wyndham Wausau"],
          "sites": { "google": [3.9, 744], "tripadvisor": [3.8, 705], "priceline": [7.5, 138, 10], "tripcom": [4.1, 101] },
          "breakfast": {
            "free": true, "good": 5, "mixed": 3, "poor": 2, "newest": "3 weeks", "span": "9 months",
            "served": "Continental: waffles, cereal, yogurt, muffins, bagels, microwave sandwiches.",
            "gripe": "Reviewers note there is no cooked hot breakfast."
          }
        },
        {
          "name": "Hampton Inn",
          "match": ["Hampton Inn", "Hampton Inn Wausau"],
          "sites": { "google": [4.5, 723], "tripadvisor": [4.5, 650], "priceline": [8.8, 75, 10] },
          "breakfast": {
            "free": true, "good": 4, "mixed": 3, "poor": 2, "newest": "3 weeks", "span": "about a year",
            "served": "Scrambled eggs, sausage links and patties, boiled eggs.",
            "gripe": "Some call it poor or limited, and the room cramped."
          }
        },
        {
          "name": "Cedar Creek",
          "match": ["Cedar Creek Hotel And Conference Center"],
          "sites": { "google": [4.3, 1117], "tripadvisor": [4.3, 328], "priceline": [8.1, 40, 10] },
          "breakfast": {
            "free": true, "good": 3, "mixed": 4, "poor": 2, "newest": "a week", "span": "4 months",
            "served": "Hot buffet.",
            "gripe": "Recent reports of cold eggs, undercooked potatoes and watery pancake batter."
          }
        },
        {
          "name": "AmericInn",
          "match": ["AmericInn by Wyndham Wausau"],
          "sites": { "google": [3.6, 692], "tripadvisor": [3.6, 265], "priceline": [8.2, 31, 10] },
          "breakfast": {
            "free": true, "good": 4, "mixed": 2, "poor": 3, "newest": "a month", "span": "8 months",
            "served": "Waffles, sausage, eggs, cereal, oatmeal.",
            "gripe": "Some call it lacking or terrible; one found hair on the eggs."
          }
        },
        {
          "name": "Days Inn & Suites",
          "match": ["Days Inn & Suites by Wyndham", "Days Inn & Suites by Wyndham Wausau"],
          "sites": { "google": [3.9, 476], "tripadvisor": [3.9, 484], "priceline": [8.1, 225, 10], "tripcom": [8.2, 100, 10] },
          "breakfast": {
            "free": true, "good": 2, "mixed": 3, "poor": 4, "newest": "a month", "span": "about a year",
            "served": "Free continental, 6–9 a.m. per Wyndham: waffles, cereal, boiled eggs, microwave sandwiches.",
            "gripe": "A review about 2 months old says hot eggs and sausage are gone and some food is now sold from a kiosk."
          }
        },
        {
          "name": "Econo Lodge (Rothschild)",
          "match": ["Econo Lodge Wausau - Rothschild"],
          "sites": { "google": [3.7, 483], "tripadvisor": [3.3, 78], "priceline": [7.0, 180, 10] },
          "breakfast": {
            "free": true, "good": 3, "mixed": 1, "poor": 5, "newest": "2 months", "span": "9 months",
            "served": "Continental, mainly a waffle and basics.",
            "gripe": "Two reviews from spring 2026 say a group got sick after the breakfast (not verified)."
          }
        },
        {
          "name": "bantr Grand Hotel",
          "match": ["bantr Grand Hotel", "bantr Grand Hotel (booked direct)", "bantr Grand Hotel Wausau - Rothschild"],
          "sites": { "google": [4.1, 1225], "tripadvisor": [4.0, 64] },
          "breakfast": {
            "free": false, "good": 5, "mixed": 2, "poor": 1, "newest": "a week", "span": "8 months",
            "served": "Continental. Google lists breakfast but not as free: check your rate.",
            "gripe": "One calls it very small."
          }
        },
        {
          "name": "Hilton Garden Inn",
          "match": ["Hilton Garden Inn"],
          "sites": { "google": [4.8, 1077], "priceline": [9.8, 12, 10] },
          "breakfast": {
            "free": false, "good": 4, "mixed": 1, "poor": 0, "newest": "3 months", "span": "7 months",
            "served": "Restaurant breakfast, praised, but not free.",
            "gripe": "Guests note that breakfast is not included."
          }
        },
        { "name": "Courtyard by Marriott", "match": ["Courtyard by Marriott Wausau"], "sites": { "google": [4.4, 447], "tripadvisor": [4.3, 167], "priceline": [8.1, 26, 10] } },
        { "name": "Holiday Inn & Suites (Rothschild)", "match": ["Holiday Inn & Suites Wausau-Rothschild by IHG"], "sites": { "google": [4.2, 663], "ihg": [4.5, 1512], "tripadvisor": [4.1, 163], "priceline": [8.0, 112, 10] } },
        { "name": "Reliance Inn", "match": ["Reliance Inn"], "sites": { "google": [3.4, 939], "tripadvisor": [2.2, 5], "priceline": [6.3, 20, 10] } }
      ]
    },
    {
      "id": "nyc",
      "label": "New York",
      "plans": ["mlk-nyc", "mar-nyc"],
      "hotels": [
        { "name": "EVEN Hotel Times Square South", "match": ["EVEN Hotel New York - Times Square South by IHG"], "sites": { "google": [4.5, 1631], "tripadvisor": [4.7, 2063], "ihg": [4.8, 2018], "priceline": [9.1, 112, 10], "tripcom": [4.4, 127] } },
        { "name": "Hyatt Centric Times Square", "match": ["Hyatt Centric Times Square New York", "Hyatt Centric Times Square (on Hyatt)"], "sites": { "google": [4.4, 3608], "tripadvisor": [4.4, 7565], "priceline": [9.3, 207, 10], "tripcom": [4.4, 108] } },
        { "name": "Best Western Premier Herald Square", "match": ["Best Western Premier Herald Square"], "sites": { "google": [4.4, 2056], "tripadvisor": [4.5, 2977], "priceline": [8.8, 71, 10], "tripcom": [4.3, 66] } },
        { "name": "Hilton Garden Inn West 35th Street", "match": ["Hilton Garden Inn New York/West 35th Street"], "sites": { "google": [4.2, 2601], "tripadvisor": [4.5, 6741], "priceline": [8.7, 165, 10], "tripcom": [4.2, 147] } },
        { "name": "Hilton Garden Inn Times Square South", "match": ["Hilton Garden Inn New York Times Square South"], "sites": { "google": [4.2, 2050], "tripadvisor": [4.3, 894], "priceline": [9.0, 55, 10], "tripcom": [4.4, 87] } },
        { "name": "Marriott Vacation Club", "match": ["Marriott Vacation Club, New York City"], "sites": { "google": [4.2, 1184], "tripadvisor": [4.3, 2652], "tripcom": [4.3, 90] } },
        { "name": "Sanctuary Hotel", "match": ["Sanctuary Hotel New York"], "sites": { "google": [4.2, 1564], "tripadvisor": [4.5, 5263], "priceline": [9.0, 49, 10], "tripcom": [4.3, 104] }, "breakfastQuick": "Mixed", "breakfastNote": "Split reviews; check that it is included." },
        { "name": "Hyatt Place Long Island City", "match": ["Hyatt Place Long Island City"], "sites": { "google": [4.3, 982], "tripadvisor": [4.4, 678], "priceline": [8.9, 23, 10], "tripcom": [4.5, 131] }, "breakfastQuick": "Good", "breakfastNote": "Weekday breakfast ends early." },
        { "name": "Hyatt House Chelsea", "match": ["Hyatt House New York/Chelsea"], "sites": { "google": [4.3, 1257], "tripadvisor": [4.2, 1429], "priceline": [9.1, 11, 10], "tripcom": [4.4, 123] }, "breakfastQuick": "Good" },
        { "name": "Park South Hotel (JdV by Hyatt)", "match": ["Park South Hotel, JdV by Hyatt", "Park South Hotel - JDV by Hyatt"], "sites": { "google": [4.5, 969], "tripadvisor": [4.4, 3905], "priceline": [9.0, 43, 10], "tripcom": [4.4, 108] } },
        { "name": "Hyatt Grand Central", "match": ["Hyatt Grand Central", "Hyatt Grand Central New York"], "sites": { "google": [3.9, 8806], "tripadvisor": [3.5, 15102], "priceline": [8.4, 414, 10], "tripcom": [4.1, 178] } },
        { "name": "Hyatt Centric Midtown 5th Avenue", "match": ["Hyatt Centric Midtown 5th Avenue", "Hyatt Centric Midtown 5th Avenue New York"], "sites": { "google": [4.0, 538], "tripadvisor": [4.2, 538], "tripcom": [4.0, 114] } },
        { "name": "Westin Times Square", "match": ["The Westin New York at Times Square"], "sites": { "google": [4.2, 6008], "tripadvisor": [4.0, 4311], "priceline": [8.9, 560, 10], "tripcom": [3.9, 145] } },
        { "name": "Hyatt Herald Square", "match": ["Hyatt Herald Square New York", "Hyatt Herald Square"], "sites": { "google": [4.1, 1248], "tripadvisor": [4.2, 1704], "priceline": [8.2, 21, 10], "tripcom": [4.3, 52] } },
        { "name": "Moxy Times Square", "match": ["Moxy NYC Times Square"], "sites": { "google": [4.1, 6905], "tripadvisor": [4.4, 4870], "priceline": [7.7, 30, 10], "tripcom": [4.4, 48] } },
        { "name": "Holiday Inn Times Square", "match": ["Holiday Inn New York City - Times Square by IHG"], "sites": { "google": [4.1, 3967], "ihg": [4.2, 2449], "tripadvisor": [4.0, 1428], "priceline": [7.6, 291, 10], "tripcom": [4.1, 220] } },
        { "name": "Fairfield Central Park", "match": ["Fairfield by Marriott Inn & Suites New York Manhattan/Central Park"], "sites": { "google": [4.1, 1912], "tripadvisor": [4.1, 793], "priceline": [8.6, 47, 10], "tripcom": [3.9, 49] }, "breakfastQuick": "Good", "breakfastNote": "Can be crowded." },
        { "name": "Fairfield Chelsea", "match": ["Fairfield by Marriott Inn & Suites New York Manhattan/Chelsea"], "sites": { "google": [4.0, 969], "tripadvisor": [4.3, 1180], "priceline": [8.9, 66, 10], "tripcom": [4.3, 115] } },
        { "name": "Best Western Premier Empire State", "match": ["Best Western Premier Empire State Hotel"], "sites": { "google": [4.3, 529] } },
        { "name": "Hotel Henri", "match": ["Hotel Henri NY"], "sites": { "google": [4.0, 679], "tripadvisor": [2.3, 8], "tripcom": [4.0, 120] } },
        { "name": "Freehand", "match": ["Freehand New York"], "sites": { "google": [4.0, 2418], "tripadvisor": [3.8, 630], "priceline": [7.7, 19, 10], "tripcom": [4.0, 52] } },
        { "name": "The Lexington", "match": ["The Lexington Hotel, Autograph Collection"], "sites": { "google": [3.8, 3952], "tripadvisor": [3.9, 6796], "priceline": [8.1, 407, 10], "tripcom": [4.1, 41] } },
        { "name": "Embassy Suites Times Square", "match": ["Embassy Suites by Hilton New York Manhattan Times Square"], "sites": { "google": [3.8, 2917], "tripadvisor": [4.3, 3196], "priceline": [8.4, 127, 10], "tripcom": [4.0, 71] }, "breakfastQuick": "Mixed", "breakfastNote": "Free made-to-order, but crowded." },
        { "name": "Hotel Edison", "match": ["Hotel Edison Times Square"], "sites": { "google": [3.8, 8744], "tripadvisor": [3.9, 18943], "priceline": [7.4, 116, 10], "tripcom": [4.0, 136] } },
        { "name": "Row NYC", "match": ["Row NYC"], "sites": { "google": [3.7, 12407], "tripadvisor": [4.2, 575], "priceline": [5.8, 72, 10] } },
        { "name": "Hyatt Place Chelsea", "match": ["Hyatt Place New York/Chelsea"], "sites": { "google": [3.8, 2396], "tripadvisor": [3.7, 2028], "priceline": [8.6, 15, 10], "tripcom": [4.2, 41] }, "breakfastQuick": "Weak", "breakfastNote": "Crowded; average food." },
        { "name": "Hyatt Place Times Square", "match": ["Hyatt Place New York City/Times Square"], "sites": { "google": [3.8, 3344], "tripadvisor": [3.7, 1837], "priceline": [8.3, 27, 10], "tripcom": [3.9, 63] }, "breakfastQuick": "Mixed", "breakfastNote": "Crowded and limited, say some." },
        { "name": "SpringHill Suites Park Avenue", "match": ["SpringHill Suites by Marriott New York Midtown Manhattan/Park Avenue"], "sites": { "google": [3.7, 321], "tripadvisor": [3.1, 71], "priceline": [8.8, 13, 10] }, "breakfastQuick": "Mixed", "breakfastNote": "OK, little variety." }
      ]
    },
    {
      "id": "sf",
      "label": "San Francisco",
      "plans": ["mlk-sf", "mar-sf"],
      "hotels": [
        { "name": "Chancellor Hotel on Union Square", "match": ["Chancellor Hotel on Union Square"], "sites": { "google": [4.4, 1743], "tripadvisor": [4.5, 6103], "tripcom": [4.3, 73] } },
        { "name": "Hyatt Regency (Embarcadero)", "match": ["Hyatt Regency San Francisco"], "sites": { "google": [4.4, 7461], "tripadvisor": [4.1, 7520], "priceline": [8.9, 222, 10], "tripcom": [4.7, 151] } },
        { "name": "The Marker Union Square", "match": ["The Marker Union Square San Francisco"], "sites": { "google": [4.2, 1974], "tripadvisor": [4.3, 4490], "priceline": [8.7, 172, 10], "tripcom": [4.6, 77] } },
        { "name": "Hyatt Place Downtown", "match": ["Hyatt Place San Francisco Downtown"], "sites": { "google": [4.3, 931], "tripadvisor": [4.2, 730], "priceline": [9.5, 45, 10], "tripcom": [4.3, 116] }, "breakfastQuick": "Good", "breakfastNote": "All 10 sampled mentions were positive." },
        { "name": "Golden Gate Hotel", "match": ["Golden Gate Hotel", "Golden Gate Hotel, San Francisco"], "sites": { "google": [4.3, 329], "tripadvisor": [4.6, 928], "tripcom": [3.9, 105] }, "breakfastQuick": "Mixed", "breakfastNote": "Breakfast moved to a sister hotel down the street." },
        { "name": "Grand Hyatt", "match": ["Grand Hyatt San Francisco", "Grand Hyatt San Francisco (on Hyatt)"], "sites": { "google": [4.3, 4556], "tripadvisor": [4.2, 7079], "priceline": [8.7, 160, 10], "tripcom": [4.4, 133] } },
        { "name": "Hyatt Regency Downtown SOMA", "match": ["Hyatt Regency San Francisco Downtown SOMA"], "sites": { "google": [4.2, 4798], "tripadvisor": [4.3, 1148], "priceline": [8.8, 150, 10], "tripcom": [4.4, 103] } },
        { "name": "Westin St. Francis", "match": ["The Westin St. Francis San Francisco on Union Square"], "sites": { "google": [4.3, 6343], "tripadvisor": [3.9, 1323], "priceline": [8.7, 328, 10], "tripcom": [4.5, 238] } },
        { "name": "Holiday Inn Express Union Square", "match": ["Holiday Inn Express San Francisco Union Square"], "sites": { "google": [4.1, 583], "ihg": [4.3, 918], "tripadvisor": [3.9, 302], "priceline": [7.9, 51, 10], "tripcom": [4.1, 130] }, "breakfastQuick": "Good" },
        { "name": "Parc 55 (Hilton)", "match": ["Parc 55 San Francisco - a Hilton Hotel", "Parc 55 San Francisco, a Hilton Hotel"], "sites": { "google": [4.2, 6887], "tripadvisor": [3.9, 4431], "priceline": [8.5, 507, 10], "tripcom": [4.4, 262] } },
        { "name": "Hotel 32One", "match": ["Hotel 32One"], "sites": { "google": [4.0, 540], "tripadvisor": [4.2, 62], "tripcom": [4.2, 106] } },
        { "name": "Executive Hotel Vintage Court", "match": ["Executive Hotel Vintage Court San Francisco"], "sites": { "google": [4.0, 1258], "tripadvisor": [3.9, 1744], "priceline": [7.6, 19, 10], "tripcom": [4.1, 139] }, "breakfastQuick": "Good", "breakfastNote": "Simple. One review says a nightly fee is what pays for it." },
        { "name": "The Mosser", "match": ["The Mosser Hotel"], "sites": { "google": [3.8, 1511], "tripadvisor": [3.9, 2599], "priceline": [7.4, 174, 10], "tripcom": [4.1, 50] } },
        { "name": "Hotel Fusion", "match": ["Hotel Fusion"], "sites": { "google": [3.8, 1167], "tripadvisor": [3.5, 1490], "priceline": [8.1, 62, 10], "tripcom": [4.3, 137] } },
        { "name": "FOUND Hotel", "match": ["FOUND Hotel San Francisco", "FOUND Hotel, San Francisco"], "sites": { "google": [3.8, 502], "tripadvisor": [3.0, 25], "tripcom": [3.9, 115] } },
        { "name": "Fitzgerald Hotel", "match": ["Fitzgerald Hotel"], "sites": { "google": [3.5, 648], "tripadvisor": [3.3, 564], "priceline": [5.9, 38, 10], "tripcom": [4.1, 222] } },
        { "name": "Hotel Kabuki (JdV by Hyatt)", "match": ["Hotel Kabuki"], "sites": { "google": [4.2, 1854], "tripadvisor": [4.2, 1103], "priceline": [8.5, 126, 10], "tripcom": [4.3, 113] } }
      ]
    }
  ]
};
