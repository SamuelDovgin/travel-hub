/* New York in March. Flights, hotels, points, Airbnbs and facts: research/2027-01-01-new-york.md. In every flight and stay list the first row is the suggestion. */
(function () {
  // Most Chicago nonstops cost the same on both weekends, so these are spread over the day and the three airports. Totals are for the party of 4.
  const chicagoOut = (lands, time) => [
    { leave: '2:00 PM', land: '5:14 PM', airline: 'American', airport: 'ORD', there: 'LGA', time: '2h 14m', total: 695 },
    { leave: '12:00 PM', land: '3:13 PM', airline: 'Delta', airport: 'ORD', there: 'LGA', time: '2h 13m', total: 695 },
    { leave: '3:59 PM', land: '7:29 PM', airline: 'American', airport: 'ORD', there: 'JFK', time: '2h 30m', total: 695, note: 'Lands 20 minutes after the San Francisco flight, at the same airport.' },
    { leave: '4:14 PM', land: '7:31 PM', airline: 'United', airport: 'ORD', there: 'EWR', time: '2h 17m', total: 695, bag: false },
    { leave: '5:00 PM', land: lands, airline: 'Southwest', airport: 'MDW', there: 'LGA', time: time, total: 695 },
    { leave: '5:55 PM', land: '9:13 PM', airline: 'American', airport: 'ORD', there: 'LGA', time: '2h 18m', total: 695, note: 'After a full day of work.' }
  ];
  const chicagoBack = (southwest) => [
    { leave: '5:29 PM', land: '7:39 PM', airline: 'American', airport: 'ORD', there: 'LGA', time: '3h 10m', total: 695 },
    { leave: '11:00 AM', land: '1:00 PM', airline: 'American', airport: 'ORD', there: 'LGA', time: '3h', total: 695 },
    { leave: '5:13 PM', land: '7:19 PM', airline: 'American', airport: 'ORD', there: 'JFK', time: '3h 6m', total: 695 },
    { leave: '5:18 PM', land: '7:24 PM', airline: 'American', airport: 'ORD', there: 'EWR', time: '3h 6m', total: 695 },
    { leave: '7:19 PM', land: '9:19 PM', airline: 'American', airport: 'ORD', there: 'LGA', time: '3h', total: 695, note: 'Gives you nearly all of Sunday there.' },
    southwest
  ];

  window.TRAVEL_HUB.trips.push({
    id: 'nyc',
    group: 'march',
    name: 'New York',
    color: '#1f5fa8',
    pitch: 'The cheapest flights of the three, but also the coldest in March.',
    home: 'ny',
    people: { chi: 4, sf: 2, ny: 0 },
    perRoom: 2,
    photo: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu.jpg/1280px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu.jpg',
      page: 'https://commons.wikimedia.org/wiki/File:View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu.jpg',
      by: 'Dllu', license: 'CC BY-SA 4.0', at: '50% 12%'
    },

    dates: [
      { id: 'mar-5', start: '2027-03-05', end: '2027-03-07' },
      { id: 'mar-12', start: '2027-03-12', end: '2027-03-14' }
    ],

    why: [
      [null, 'Flights cost about the same both weekends, so it’s the place to stay. Most of the hotels here charge more on Mar 12 to 14. The Big East basketball tournament is at Madison Square Garden that week, which may be why.']
    ],

    flights: {
      'mar-5': {
        chi: {
          party: 4, nonstop: true, level: 'high',
          out: chicagoOut('8:10 PM', '2h 10m'),
          back: chicagoBack({ leave: '6:00 PM', land: '7:35 PM', airline: 'Southwest', airport: 'MDW', there: 'LGA', time: '2h 35m', total: 835 })
        },
        sf: {
          party: 2, nonstop: true,
          out: [
            { leave: '10:35 AM', land: '7:09 PM', airline: 'JetBlue', airport: 'SFO', there: 'JFK', time: '5h 34m', total: 278 },
            { leave: '1:26 PM', land: '9:55 PM', airline: 'American', airport: 'SFO', there: 'JFK', time: '5h 29m', total: 244 },
            { leave: '2:40 PM', land: '11:00 PM', airline: 'Delta', airport: 'SFO', there: 'JFK', time: '5h 20m', total: 244 },
            { leave: '6:34 AM', land: '3:05 PM', airline: 'Alaska', airport: 'SFO', there: 'JFK', time: '5h 31m', total: 244 },
            { leave: '10:38 PM', land: '7:00 AM', nextDay: true, airline: 'American', airport: 'SFO', there: 'JFK', time: '5h 22m', total: 244, note: 'Overnight, so you land on Saturday.' }
          ],
          back: [
            { leave: '5:10 PM', land: '8:49 PM', airline: 'American', airport: 'SFO', there: 'JFK', time: '6h 39m', total: 408 },
            { leave: '6:30 PM', land: '10:20 PM', airline: 'JetBlue', airport: 'SFO', there: 'JFK', time: '6h 50m', total: 408 },
            { leave: '3:45 PM', land: '7:32 PM', airline: 'JetBlue', airport: 'SFO', there: 'JFK', time: '6h 47m', total: 408 },
            { leave: '11:00 AM', land: '2:40 PM', airline: 'American', airport: 'SFO', there: 'JFK', time: '6h 40m', total: 408 }
          ]
        }
      },
      'mar-12': {
        chi: {
          party: 4, nonstop: true, level: 'high',
          out: chicagoOut('8:00 PM', '2h'),
          back: chicagoBack({ leave: '8:55 PM', land: '10:30 PM', airline: 'Southwest', airport: 'MDW', there: 'LGA', time: '2h 35m', total: 695 })
        },
        sf: {
          party: 2, nonstop: true,
          out: [
            { leave: '10:35 AM', land: '7:09 PM', airline: 'JetBlue', airport: 'SFO', there: 'JFK', time: '5h 34m', total: 278 },
            { leave: '1:31 PM', land: '10:00 PM', airline: 'JetBlue', airport: 'SFO', there: 'JFK', time: '5h 29m', total: 278 },
            { leave: '11:50 AM', land: '8:23 PM', airline: 'Delta', airport: 'SFO', there: 'JFK', time: '5h 33m', total: 318 },
            { leave: '6:34 AM', land: '3:05 PM', airline: 'Alaska', airport: 'SFO', there: 'JFK', time: '5h 31m', total: 278 },
            { leave: '10:38 PM', land: '7:00 AM', nextDay: true, airline: 'American', airport: 'SFO', there: 'JFK', time: '5h 22m', total: 244, note: 'Overnight, so you land on Saturday.' }
          ],
          back: [
            { leave: '6:30 PM', land: '10:20 PM', airline: 'JetBlue', airport: 'SFO', there: 'JFK', time: '6h 50m', total: 408 },
            { leave: '5:29 PM', land: '9:19 PM', airline: 'Alaska', airport: 'SFO', there: 'JFK', time: '6h 50m', total: 478 },
            { leave: '3:45 PM', land: '7:32 PM', airline: 'JetBlue', airport: 'SFO', there: 'JFK', time: '6h 47m', total: 518 },
            { leave: '10:05 AM', land: '1:50 PM', airline: 'JetBlue', airport: 'SFO', there: 'JFK', time: '6h 45m', total: 408 }
          ]
        }
      }
    },

    // Hotel `price` is one room for two people for the whole stay, taxes and fees included. `flex` is the cheapest rate with free cancellation.
    // `member` marks a price only Hyatt members get, and holds what Google shows without it. `points` is that room for the whole stay in Hyatt points.
    hotelNote: 'Most of these rooms have one bed. Two beds cost about $40 more each where we checked.',
    hotels: [
      { code: 'lgazc', name: 'Hyatt Place Chelsea', search: 'Hyatt Place New York Chelsea', area: 'Chelsea', rating: 3.8, reviews: '2.4K', sleeps: 2, beds: '1 king',
        breakfast: true, note: 'The cheapest in cash on Mar 5 to 7, though one of the two lowest rated.',
        price: { 'mar-5': 420, 'mar-12': 539 }, member: { 'mar-5': 521, 'mar-12': 670 }, flex: { 'mar-5': [434, 'Mar 2'], 'mar-12': [558, 'Mar 9'] }, points: { 'mar-5': 40000, 'mar-12': 40000 } },
      { code: 'lgazl', name: 'Hyatt Place Long Island City', search: 'Hyatt Place Long Island City New York', area: 'Queens, a few minutes’ walk from the subway', rating: 4.3, reviews: '982', sleeps: 2, beds: '1 king',
        breakfast: true, note: 'Not in Manhattan. The cheapest in cash on Mar 12 to 14, and the fewest points both weekends.',
        price: { 'mar-5': 456, 'mar-12': 458 }, flex: { 'mar-5': [533, 'Mar 3'], 'mar-12': [533, 'Mar 10'] }, points: { 'mar-5': 24000, 'mar-12': 27000 } },
      { code: 'nycdm', name: 'Dream Midtown', search: 'Dream Midtown New York', area: 'Midtown, near Central Park', rating: 3.9, reviews: '2.1K', sleeps: 2, beds: { 'mar-5': '1 queen', 'mar-12': '1 double' },
        price: { 'mar-5': 434, 'mar-12': 549 }, flex: { 'mar-5': [434, 'Mar 1'], 'mar-12': [549, 'Mar 8'] }, points: { 'mar-5': 50000, 'mar-12': 50000 } },
      { code: 'nyczt', name: 'Hyatt Place Times Square', search: 'Hyatt Place Times Square 350 W 39th St New York', area: 'Midtown, near Times Square', rating: 3.8, reviews: '3.4K', sleeps: 2, beds: '1 king',
        breakfast: true,
        price: { 'mar-5': 468, 'mar-12': 643 }, member: { 'mar-5': 559, 'mar-12': 751 }, flex: { 'mar-5': [559, 'Mar 2'], 'mar-12': [751, 'Mar 9'] }, points: { 'mar-5': 40000, 'mar-12': 40000 } },
      { code: 'nycaw', name: 'Hyatt Centric Wall Street', search: 'Hyatt Centric Wall Street New York', area: 'Financial District', rating: 4.2, reviews: '1.8K', sleeps: 2, beds: '1 king',
        price: { 'mar-5': 550, 'mar-12': 628 }, flex: { 'mar-5': [633, 'Mar 2'], 'mar-12': [725, 'Mar 9'] }, points: { 'mar-5': 40000, 'mar-12': 40000 } },
      { code: 'lgajp', name: 'Park South Hotel', search: 'Park South Hotel New York', area: 'NoMad', rating: 4.5, reviews: '973', sleeps: 2, beds: '1 queen',
        price: { 'mar-5': 551, 'mar-12': 676 }, flex: { 'mar-5': [551, 'Mar 1'], 'mar-12': [676, 'Mar 8'] }, points: { 'mar-5': null, 'mar-12': null } },
      { code: 'nycgh', name: 'Hyatt Grand Central', search: 'Hyatt Grand Central New York', area: 'Midtown, by Grand Central', rating: 3.9, reviews: '8.8K', sleeps: 2, beds: '1 queen',
        price: { 'mar-5': 556, 'mar-12': 611 }, flex: { 'mar-5': [556, 'Mar 1'], 'mar-12': [611, 'Mar 8'] }, points: { 'mar-5': 40000, 'mar-12': 40000 } },
      { code: 'lgajd', name: 'Hotel 50 Bowery', search: 'Hotel 50 Bowery New York', area: 'Chinatown', rating: 4.5, reviews: '2.2K', sleeps: 2, beds: '1 king',
        price: { 'mar-5': 611, 'mar-12': 657 }, flex: { 'mar-5': [634, 'Mar 1'], 'mar-12': [683, 'Mar 8'] }, points: { 'mar-5': 40000, 'mar-12': 40000 } }
    ],

    // Airbnb `price` is the whole place for the whole stay with Airbnb's fees, before tax. A home with no price for a weekend did not come up in that search.
    homeNote: 'These are in Jersey City, across the river from Manhattan.',
    homes: [
      { room: '1269607709933474268', name: '3-bedroom with a shared rooftop', listing: 'Grand Apt mins toNYC wRooftop & PrivateParking', area: 'The Heights, Jersey City', rating: 4.8, reviews: '102', sleeps: 6, bedrooms: 3, beds: 3, baths: 2.5,
        note: 'The host says a bus to Times Square stops outside and the PATH train is 10 minutes on foot.', price: { 'mar-5': 635, 'mar-12': 661 }, cancel: { 'mar-5': 'Feb 3', 'mar-12': 'Feb 10' } },
      { room: '1447128550572473014', name: '2-bedroom with a den', listing: 'Easy to NYC/15 min/-Parking & Laundry/sleep 6', area: 'Jersey City, near Journal Square', rating: 4.85, reviews: '55', sleeps: 6, bedrooms: 2, beds: 3, baths: 2,
        note: 'The cheapest bed of all. The third queen bed is in the den.', price: { 'mar-5': 502 }, cancel: { 'mar-5': 'Feb 3' } },
      { room: '1278389821125649342', name: '3-bedroom with eight beds', listing: '3 bedroom 2 bath 25 Min to NYC! Cozy place to stay', area: 'Jersey City', rating: 4.88, reviews: '66', sleeps: 7, bedrooms: 3, beds: 8, baths: 2,
        note: 'A bed each.', price: { 'mar-12': 610 }, cancel: { 'mar-12': 'Feb 10' } },
      { room: '1267695202004857018', name: '3-bedroom in the Heights', listing: 'Luxury Jersey City Heights 3BR | 20 Min to NYC', area: 'The Heights, Jersey City', rating: 4.98, reviews: '51', sleeps: 6, bedrooms: 3, beds: 3, baths: 1,
        note: 'One bathroom for everyone.', price: { 'mar-5': 671, 'mar-12': 706 }, cancel: { 'mar-5': 'Feb 3', 'mar-12': 'Feb 10' } },
      { room: '1543646263884004325', name: '3-bedroom by Journal Square', listing: 'Cozy Modern Home - 20 mins from NYC + Metlife!', area: 'Journal Square, Jersey City', rating: 4.9, reviews: '30', sleeps: 6, bedrooms: 3, beds: 4, baths: 2,
        note: 'The host says the PATH train is 8 minutes on foot.', price: { 'mar-5': 720, 'mar-12': 720 }, cancel: { 'mar-5': 'Feb 3', 'mar-12': 'Feb 10' } },
      { room: '1088432198069891435', name: '3-bedroom house', listing: 'Private 3BR Home • Driveway Parking• 15 min to NYC', area: 'Journal Square, Jersey City', rating: 4.99, reviews: '74', sleeps: 8, bedrooms: 3, beds: 5, baths: 2.5,
        note: 'A whole house to yourselves, with room for two more.', price: { 'mar-5': 1104, 'mar-12': 1168 }, cancel: { 'mar-5': 'Feb 3', 'mar-12': 'Feb 10' } }
    ],
    homeTax: { rate: 0.20625, perNight: 0, url: 'https://www.airbnb.com/help/article/2317' },

    facts: [
      { text: 'March days are about 50°F and nights about 36°F, so bring a coat.', source: ['Current Results', 'https://www.currentresults.com/Weather/US/average-city-temperatures-in-march.php'] },
      { text: 'From Chicago, most nonstops cost the same at any hour and to any airport, so pick the time you like.' },
      { text: 'New York City doesn’t let hosts rent out a whole home for under 30 days. That is why the Airbnbs are in Jersey City.', source: ['NYC 311', 'https://portal.311.nyc.gov/article/?kanumber=KA-03559'] },
      { text: 'The Big East basketball tournament is at Madison Square Garden from Mar 10 to 13.', source: ['amNewYork', 'https://www.amny.com/sports/madison-square-garden-ncaa-bball-10-23-26/'] }
    ]
  });
})();
