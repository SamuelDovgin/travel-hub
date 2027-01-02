/* New Orleans in March. Flights: research/2027-01-01-google-flights.md. Hotels: research/2027-01-01-two-person-rooms.md.
 * Points: research/2027-01-01-hyatt-points.md. Airbnbs and every location score: research/2027-01-01-locations.md. In every flight and stay list the first row is the suggestion. */
window.TRAVEL_HUB.trips.push({
  id: 'nola',
  group: 'march',
  name: 'New Orleans',
  color: '#6b3fa0',
  pitch: 'Warmer and livelier, but everyone has to fly and it costs the most.',
  people: { chi: 4, sf: 2, ny: 0 },
  photo: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/New_Orleans%2C_Louisiana_April_2024_-_French_Quarter_balconies_and_crowds.jpg/1280px-New_Orleans%2C_Louisiana_April_2024_-_French_Quarter_balconies_and_crowds.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:New_Orleans,_Louisiana_April_2024_-_French_Quarter_balconies_and_crowds.jpg',
    by: 'rboed*', license: 'CC BY 2.0', at: '50% 22%'
  },

  dates: [
    { id: 'mar-12', start: '2027-03-12', end: '2027-03-14' },
    { id: 'mar-5', start: '2027-03-05', end: '2027-03-07' }
  ],

  // Shown by "Why?" beside the prices, under a table the page works out from the prices below. From research/2027-01-01-new-orleans-weekends.md.
  why: [
    ['chi', 'it’s the flight home. The cheapest evening flight on Sunday, Mar 7 costs almost twice what it does a week later. That doesn’t look like spring break, because Mar 14 and 21 are cheaper.'],
    ['sf', 'it’s the flight there. Fares go up on Mar 12 and stay up, which does look like spring break.']
  ],

  flights: {
    'mar-12': {
      chi: {
        party: 4, nonstop: true, level: 'high',
        out: [
          { leave: '4:03 PM', land: '6:33 PM', airline: 'American', airport: 'ORD', time: '2h 30m', total: 867 },
          { leave: '3:35 PM', land: '5:55 PM', airline: 'Southwest', airport: 'MDW', time: '2h 20m', total: 1019 },
          { leave: '1:55 PM', land: '4:42 PM', airline: 'United', airport: 'ORD', time: '2h 47m', total: 1178, bag: false }
        ],
        back: [
          { leave: '7:18 PM', land: '10:05 PM', airline: 'American', airport: 'ORD', time: '2h 47m', total: 1043 },
          { leave: '9:25 PM', land: '11:45 PM', airline: 'Southwest', airport: 'MDW', time: '2h 20m', total: 971 },
          { leave: '1:50 PM', land: '4:10 PM', airline: 'Southwest', airport: 'MDW', time: '2h 20m', total: 1599 },
          { leave: '10:33 AM', land: '1:15 PM', airline: 'United', airport: 'ORD', time: '2h 42m', total: 1665 },
          { leave: '5:00 AM', land: '7:20 AM', airline: 'Southwest', airport: 'MDW', time: '2h 20m', total: 723 }
        ]
      },
      sf: {
        party: 2,
        out: [
          { leave: '10:20 AM', land: '6:45 PM', airline: 'Southwest', airport: 'SFO', time: '6h 25m', via: 'San Diego', total: 598, note: 'Lands 12 minutes after the Chicago flight.' },
          { leave: '10:45 AM', land: '8:40 PM', airline: 'Southwest', airport: 'SFO', time: '7h 55m', via: 'Denver', total: 508 },
          { leave: '2:20 PM', land: '10:45 PM', airline: 'Southwest', airport: 'SFO', time: '6h 25m', via: 'Denver', total: 508 },
          { leave: '4:32 PM', land: '10:45 PM', airline: 'United', airport: 'SFO', time: '4h 13m', total: 676, bag: false },
          { leave: '10:28 AM', land: '6:51 PM', airline: 'Frontier', airport: 'SFO', time: '6h 23m', via: 'Las Vegas', total: 376, bag: false }
        ],
        back: [
          { leave: '7:50 PM', land: '12:20 AM', nextDay: true, airline: 'Southwest', airport: 'SFO', time: '6h 30m', via: 'Las Vegas', total: 568 },
          { leave: '5:55 PM', land: '10:45 PM', airline: 'Southwest', airport: 'SFO', time: '6h 50m', via: 'Denver', total: 760 },
          { leave: '8:05 AM', land: '1:30 PM', airline: 'Southwest', airport: 'SFO', time: '7h 25m', via: 'San Diego', total: 568 },
          { leave: '2:33 PM', land: '5:43 PM', airline: 'United', airport: 'SFO', time: '5h 10m', total: 1086 },
          { leave: '8:05 AM', land: '11:15 AM', airline: 'United', airport: 'SFO', time: '5h 10m', total: 848, bag: false }
        ]
      },
      ny: {
        party: 1, nonstop: true,
        out: [
          { leave: '4:15 PM', land: '6:48 PM', airline: 'Delta', airport: 'JFK', time: '3h 33m', total: 121, note: 'Lands 15 minutes after the Chicago flight.' },
          { leave: '2:33 PM', land: '5:08 PM', airline: 'JetBlue', airport: 'JFK', time: '3h 35m', total: 121 },
          { leave: '3:30 PM', land: '6:00 PM', airline: 'Delta', airport: 'LGA', time: '3h 30m', total: 139 },
          { leave: '4:35 PM', land: '7:05 PM', airline: 'Southwest', airport: 'LGA', time: '3h 30m', total: 240 }
        ],
        back: [
          { leave: '1:05 PM', land: '4:55 PM', airline: 'Southwest', airport: 'LGA', time: '2h 50m', total: 371 },
          { leave: '6:59 PM', land: '10:56 PM', airline: 'Delta', airport: 'LGA', time: '2h 57m', total: 429 },
          { leave: '5:59 PM', land: '10:00 PM', airline: 'JetBlue', airport: 'JFK', time: '3h 1m', total: 464 },
          { leave: '8:05 AM', land: '12:02 PM', airline: 'United', airport: 'EWR', time: '2h 57m', total: 353, bag: false }
        ]
      }
    },
    'mar-5': {
      chi: {
        party: 4, nonstop: true, level: 'high',
        out: [
          { leave: '4:03 PM', land: '6:33 PM', airline: 'American', airport: 'ORD', time: '2h 30m', total: 867 },
          { leave: '3:10 PM', land: '5:30 PM', airline: 'Southwest', airport: 'MDW', time: '2h 20m', total: 899 },
          { leave: '1:55 PM', land: '4:42 PM', airline: 'United', airport: 'ORD', time: '2h 47m', total: 1428, bag: false }
        ],
        back: [
          { leave: '6:15 PM', land: '8:35 PM', airline: 'Southwest', airport: 'MDW', time: '2h 20m', total: 1791 },
          { leave: '6:20 AM', land: '8:50 AM', airline: 'Southwest', airport: 'MDW', time: '2h 30m', total: 899, note: 'Much cheaper, but you lose Sunday.' },
          { leave: '7:55 AM', land: '10:41 AM', airline: 'American', airport: 'ORD', time: '2h 46m', total: 1359 },
          { leave: '10:33 AM', land: '1:15 PM', airline: 'United', airport: 'ORD', time: '2h 42m', total: 2048 },
          { leave: '7:18 PM', land: '10:05 PM', airline: 'American', airport: 'ORD', time: '2h 47m', total: 2131 }
        ]
      },
      sf: {
        party: 2,
        out: [
          { leave: '10:45 AM', land: '7:10 PM', airline: 'Southwest', airport: 'SFO', time: '6h 25m', via: 'Denver', total: 390 },
          { leave: '11:55 AM', land: '8:15 PM', airline: 'Southwest', airport: 'SFO', time: '6h 20m', via: 'Austin', total: 430 },
          { leave: '2:55 PM', land: '11:20 PM', airline: 'Southwest', airport: 'SFO', time: '6h 25m', via: 'Dallas', total: 430 },
          { leave: '4:32 PM', land: '10:45 PM', airline: 'United', airport: 'SFO', time: '4h 13m', total: 588, bag: false },
          { leave: '10:28 AM', land: '6:51 PM', airline: 'Frontier', airport: 'SFO', time: '6h 23m', via: 'Las Vegas', total: 276, bag: false }
        ],
        back: [
          { leave: '6:10 PM', land: '11:00 PM', airline: 'Southwest', airport: 'SFO', time: '6h 50m', via: 'Denver', total: 568 },
          { leave: '8:20 AM', land: '2:05 PM', airline: 'Southwest', airport: 'SFO', time: '7h 45m', via: 'Denver', total: 628 },
          { leave: '7:32 AM', land: '10:42 AM', airline: 'United', airport: 'SFO', time: '5h 10m', total: 799, bag: false },
          { leave: '2:33 PM', land: '5:43 PM', airline: 'United', airport: 'SFO', time: '5h 10m', total: 1458 }
        ]
      },
      ny: {
        party: 1, nonstop: true,
        out: [
          { leave: '5:55 PM', land: '8:35 PM', airline: 'Southwest', airport: 'LGA', time: '3h 40m', total: 212 },
          { leave: '12:00 PM', land: '2:36 PM', airline: 'American', airport: 'LGA', time: '3h 36m', total: 227 },
          { leave: '2:33 PM', land: '5:08 PM', airline: 'JetBlue', airport: 'JFK', time: '3h 35m', total: 269 },
          { leave: '4:28 PM', land: '7:04 PM', airline: 'Delta', airport: 'JFK', time: '3h 36m', total: 299 }
        ],
        back: [
          { leave: '5:59 PM', land: '10:00 PM', airline: 'JetBlue', airport: 'JFK', time: '3h 1m', total: 354 },
          { leave: '7:50 PM', land: '11:53 PM', airline: 'Delta', airport: 'JFK', time: '3h 3m', total: 399 },
          { leave: '12:35 PM', land: '4:20 PM', airline: 'Southwest', airport: 'LGA', time: '2h 45m', total: 458 },
          { leave: '8:05 AM', land: '12:02 PM', airline: 'United', airport: 'EWR', time: '2h 57m', total: 356, bag: false }
        ]
      }
    }
  },

  // Hotel `price` is one room for two people for the whole stay, taxes and fees included. `flex` is the cheapest rate with free cancellation.
  // `points` is that room for the whole stay in Hyatt points, and null where none were left. `loc` is the location score out of 5: Google's for
  // hotels, guests' own for Airbnbs.
  hotelNote: 'Most of these rooms have one king bed. A room with two beds cost about the same where we checked.',
  hotels: [
    { code: 'msyzc', name: 'Hyatt Place Convention Center', search: 'Hyatt Place New Orleans Convention Center', area: 'Warehouse District', rating: 4.0, reviews: '1.3K', loc: 4.3, near: '7 minutes by taxi to Jackson Square', beds: 'king and a sofa bed',
      breakfast: true, note: 'The cheapest Hyatt, with the lowest rating of these.',
      price: { 'mar-5': 450, 'mar-12': 546 }, flex: { 'mar-5': [499, 'Mar 1'], 'mar-12': [638, 'Mar 8'] }, points: { 'mar-5': 30000, 'mar-12': 30000 } },
    { code: 'msyrn', name: 'Hyatt Regency New Orleans', search: 'Hyatt Regency New Orleans', area: 'Downtown, by the Superdome', rating: 4.4, reviews: '8.3K', loc: 4.4, near: '10 minutes by taxi to Jackson Square', beds: { 'mar-5': '2 doubles', 'mar-12': '1 king' },
      price: { 'mar-5': 614, 'mar-12': 587 }, flex: { 'mar-5': [709, 'Mar 1'], 'mar-12': [671, 'Mar 8'] }, points: { 'mar-5': 40000, 'mar-12': 40000 } },
    { code: 'msyxd', name: 'Hyatt House Downtown', search: 'Hyatt House New Orleans Downtown', area: 'Downtown', rating: 4.4, reviews: '1.7K', loc: 4.3, near: '9 minutes by taxi to Jackson Square', beds: 'king and a den',
      breakfast: true, note: 'On Mar 12 to 14 it costs only a little more than Hyatt Place, and the same points.',
      price: { 'mar-5': 693, 'mar-12': 587 }, flex: { 'mar-5': [728, 'Mar 1'], 'mar-12': [618, 'Mar 8'] }, points: { 'mar-5': null, 'mar-12': 30000 } },
    { code: 'msyjd', name: 'The Barnett', search: 'The Barnett New Orleans', area: 'Downtown', rating: 4.3, reviews: '2.3K', loc: 4.6, near: '7 minutes by taxi to Jackson Square', beds: '1 king',
      price: { 'mar-5': 777, 'mar-12': 777 }, flex: { 'mar-5': [904, 'Mar 2'], 'mar-12': [904, 'Mar 9'] }, points: { 'mar-5': 40000, 'mar-12': 40000 } },
    { code: 'msyrf', name: 'Hyatt Centric French Quarter', search: 'Hyatt Centric French Quarter New Orleans', area: 'French Quarter', rating: 4.4, reviews: '2.8K', loc: 4.8, near: '13 minutes’ walk to Jackson Square', beds: { 'mar-5': '1 king', 'mar-12': '1 king, with a balcony' },
      note: 'The best location: the only one in the French Quarter itself. Good value on points.',
      price: { 'mar-5': 908, 'mar-12': 1119 }, flex: { 'mar-5': [981, 'Mar 1'], 'mar-12': [1154, 'Mar 8'] }, points: { 'mar-5': 40000, 'mar-12': 40000 } },
    { code: 'msyum', name: 'Maison Métier', search: 'Maison Metier New Orleans', area: 'Downtown', rating: 4.6, reviews: '363', loc: 4.4, near: '7 minutes by taxi to Jackson Square', beds: '1 king', note: 'The splurge.',
      price: { 'mar-5': 1687, 'mar-12': 1692 }, flex: { 'mar-5': [1961, 'Mar 1'], 'mar-12': [1961, 'Mar 8'] }, points: { 'mar-5': 60000, 'mar-12': 60000 } }
  ],

  // Airbnb `price` is the whole place for the whole stay with Airbnb's fees, before tax. A home with no price for a weekend is taken then.
  homes: [
    { room: '228560', name: 'Creole cottage in the Marigny', listing: 'Boheme de Marigny - Historic Creole Cottage', area: 'Marigny, next to the French Quarter', rating: 4.81, reviews: '141', loc: 5, near: '10 minutes’ walk to the French Quarter', sleeps: 6, bedrooms: 3, beds: 3, baths: 3,
      note: 'The bars and music on Frenchmen Street are 2 minutes away.', price: { 'mar-5': 1250, 'mar-12': 1250 }, cancel: { 'mar-5': 'Mar 4', 'mar-12': 'Mar 11' } },
    { room: '1435492649204936425', name: 'Downtown 3-bedroom with a balcony', listing: '3BR Apartment w/ Balcony | Near French Quarter', area: 'Downtown', rating: 5, reviews: '41', loc: 5, near: '12 minutes’ walk to the French Quarter', sleeps: 7, bedrooms: 3, beds: 3, baths: 2,
      note: 'Three king beds.', price: { 'mar-5': 1362, 'mar-12': 1415 }, cancel: { 'mar-5': 'Feb 3', 'mar-12': 'Feb 10' } },
    { room: '1671207542815168244', name: 'Warehouse District 3-bedroom', listing: 'The Luzianne - Luxurious 3-Bedroom Suite', area: 'Warehouse District', rating: 4.86, reviews: '14', loc: 4.9, near: '5 minutes’ walk to the WWII Museum', sleeps: 6, bedrooms: 3, beds: 3, baths: 3,
      note: 'Three king beds and three bathrooms. Still new, with few reviews.', price: { 'mar-5': 1387, 'mar-12': 1337 } },
    { room: '12385245', name: '3-bedroom on Frenchmen Street', listing: 'French Quarter Courtyard & Frenchmen Street 1', area: 'Marigny, the quiet end of Frenchmen Street', rating: 4.98, reviews: '316', loc: 4.9, sleeps: 6, bedrooms: 3, beds: 4, baths: 2.5,
      price: { 'mar-5': 1345, 'mar-12': 1542 } },
    { room: '48429939', name: 'Downtown penthouse', listing: '3 BD 2BA Penthouse Apt Downtown New Orleans CBD', area: 'Downtown', rating: 4.83, reviews: '388', loc: 4.9, near: '5 minutes’ walk to Lafayette Square', sleeps: 6, bedrooms: 3, beds: 3, baths: 2,
      note: 'Three king beds.', price: { 'mar-5': 1385, 'mar-12': 1598 }, cancel: { 'mar-5': 'Feb 3', 'mar-12': 'Feb 10' } },
    { room: '25279375', name: 'Downtown 3-bedroom with city views', listing: 'Large Downtown 3BR, City Views, Free Parking', area: 'Downtown, near the Warehouse District', rating: 4.8, reviews: '354', loc: 4.9, near: '5 minutes’ walk to the Ogden Museum', sleeps: 6, bedrooms: 3, beds: 4, baths: 2,
      price: { 'mar-5': 1326 }, cancel: { 'mar-5': 'Feb 3' } }
  ],
  homeTax: { rate: 0.1675, perNight: 20.5, url: 'https://www.airbnb.com/help/article/2307' },

  facts: [
    { text: 'March days are about 72°F and nights about 55°F.', source: ['Current Results', 'https://www.currentresults.com/Weather/US/average-city-temperatures-in-march.php'] },
    { text: 'The Irish Channel St. Patrick’s Day parade is Saturday, Mar 13. Fun if you want it, and busier streets if you don’t.', source: ['Parade club', 'https://www.irishchannelno.org/'] },
    { text: 'From San Francisco the good fares have one stop. The nonstops on United cost more.' }
  ]
});
