/* Mexico City in October. Flights: research/2027-01-01-google-flights.md. Hotels: research/2027-01-01-google-hotels-hyatt.md.
 * Points: research/2027-01-01-hyatt-points.md. Airbnbs: research/2027-01-01-airbnb.md. In every flight and stay list the first row is the suggestion. */
window.TRAVEL_HUB.trips.push({
  id: 'mexico',
  group: 'fall',
  name: 'Mexico City',
  color: '#c2186b',
  pitch: 'A long weekend in late October, when it is mild and the rain is mostly over.',
  people: { chi: 4, sf: 2, ny: 0 },
  maybe: 'ny',
  perRoom: 3,
  photo: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Mexico_City_Palacio_de_bellas_artes.jpg/1280px-Mexico_City_Palacio_de_bellas_artes.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Mexico_City_Palacio_de_bellas_artes.jpg',
    by: 'Jeses', license: 'CC BY-SA 2.5', at: '50% 42%'
  },

  dates: [{ id: 'oct-22', start: '2027-10-22', end: '2027-10-25' }],

  // `rounds` are round-trip prices Google showed for that pair of flights. Any other pair is priced as two one-way tickets.
  flights: {
    'oct-22': {
      chi: {
        party: 4, nonstop: true, note: 'The 3:45 PM is the only nonstop after noon.',
        out: [{ leave: '3:45 PM', land: '7:35 PM', airline: 'Aeromexico', airport: 'ORD', time: '4h 50m', total: 1631 }],
        back: [
          { leave: '6:50 PM', land: '12:10 AM', nextDay: true, airline: 'Aeromexico', airport: 'ORD', time: '4h 20m', total: 1437, note: 'Gives you all of Monday there.' },
          { leave: '8:35 AM', land: '2:00 PM', airline: 'Aeromexico', airport: 'ORD', time: '4h 25m', total: 1437 },
          { leave: '1:15 PM', land: '6:59 PM', airline: 'American', airport: 'ORD', time: '4h 44m', total: 1582 },
          { leave: '2:10 PM', land: '7:29 PM', airline: 'United', airport: 'ORD', time: '4h 19m', total: 1517, bag: false },
          { leave: '6:45 PM', land: '11:47 PM', airline: 'Volaris', airport: 'ORD', time: '4h 2m', total: 862, bag: false }
        ],
        rounds: { 'aeromexico-345pm+aeromexico-650pm': 2828, 'aeromexico-345pm+aeromexico-835am': 2828 }
      },
      sf: {
        party: 2, nonstop: true,
        out: [
          { leave: '2:13 PM', land: '7:45 PM', airline: 'Aeromexico', airport: 'SFO', time: '4h 32m', total: 866, note: 'Lands 10 minutes after the Chicago flight.' },
          { leave: '10:53 AM', land: '4:15 PM', airline: 'United', airport: 'SFO', time: '4h 22m', total: 946, bag: false },
          { leave: '2:51 PM', land: '8:15 PM', airline: 'United', airport: 'SFO', time: '4h 24m', total: 946, bag: false },
          { leave: '11:55 PM', land: '5:20 AM', nextDay: true, airline: 'Aeromexico', airport: 'SFO', time: '4h 25m', total: 866 }
        ],
        back: [
          { leave: '6:10 PM', land: '10:10 PM', airline: 'Aeromexico', airport: 'SFO', time: '5h', total: 912 },
          { leave: '8:45 AM', land: '12:43 PM', airline: 'Aeromexico', airport: 'SFO', time: '4h 58m', total: 912 },
          { leave: '5:15 PM', land: '8:54 PM', airline: 'United', airport: 'SFO', time: '4h 39m', total: 915, bag: false },
          { leave: '8:05 AM', land: '11:46 AM', airline: 'United', airport: 'SFO', time: '4h 41m', total: 915, bag: false }
        ],
        rounds: {
          'aeromexico-213pm+aeromexico-610pm': 1514, 'aeromexico-213pm+aeromexico-845am': 1514,
          'aeromexico-1155pm+aeromexico-610pm': 1514, 'aeromexico-1155pm+aeromexico-845am': 1514
        }
      },
      ny: {
        party: 1, nonstop: true,
        out: [
          { leave: '3:55 PM', land: '7:25 PM', airline: 'Aeromexico', airport: 'JFK', time: '5h 30m', total: 368, note: 'Lands 10 minutes before the Chicago flight.' },
          { leave: '3:00 PM', land: '6:30 PM', airline: 'Viva', airport: 'JFK', time: '5h 30m', total: 221, bag: false },
          { leave: '9:20 AM', land: '12:55 PM', airline: 'American', airport: 'JFK', time: '5h 35m', total: 256 },
          { leave: '6:05 PM', land: '10:10 PM', airline: 'Aeromexico', airport: 'JFK', time: '6h 5m', total: 286 },
          { leave: '3:22 PM', land: '6:45 PM', airline: 'United', airport: 'EWR', time: '5h 23m', total: 460, bag: false }
        ],
        back: [
          { leave: '4:35 PM', land: '11:45 PM', airline: 'Aeromexico', airport: 'JFK', time: '5h 10m', total: 421 },
          { leave: '2:15 PM', land: '9:25 PM', airline: 'Delta', airport: 'JFK', time: '5h 10m', total: 421 },
          { leave: '6:55 AM', land: '1:55 PM', airline: 'Aeromexico', airport: 'JFK', time: '5h', total: 421 },
          { leave: '8:55 AM', land: '4:02 PM', airline: 'Aeromexico', airport: 'JFK', time: '5h 7m', total: 421 },
          { leave: '7:10 AM', land: '2:00 PM', airline: 'Viva', airport: 'JFK', time: '4h 50m', total: 266, bag: false }
        ],
        rounds: {
          'aeromexico-355pm+aeromexico-435pm': 742, 'aeromexico-355pm+aeromexico-655am': 742,
          'aeromexico-355pm+aeromexico-855am': 777, 'aeromexico-355pm+delta-215pm': 777
        }
      }
    }
  },

  // Hotel `price` is one room for the whole stay, taxes and fees included, by how many people are in it. `points` is one room for the whole stay,
  // and { 2: ... } where Hyatt only had rooms for two on points.
  hotels: [
    { code: 'mexrm', name: 'Hyatt Regency Insurgentes', search: 'Hyatt Regency Mexico City Insurgentes', area: 'Colonia Nápoles, south of Roma', rating: 4.5, reviews: '668', sleeps: 3, beds: '2 queens',
      note: 'The best value for a group: two real beds for three people.',
      price: { 'oct-22': { 2: 649, 3: 777 } }, flex: { 'oct-22': [null, 'Oct 19'] }, points: { 'oct-22': 45000 } },
    { code: 'mexxs', name: 'Hyatt House Santa Fe', search: 'Hyatt House Mexico City Santa Fe', area: 'Santa Fe, 8 to 9 miles west of Roma', rating: 4.5, reviews: '1.2K', sleeps: 3, beds: 'king and a sofa bed',
      breakfast: true, note: 'Cheapest, but in a business district far from the sights.',
      price: { 'oct-22': { 2: 428, 3: 558 } }, points: { 'oct-22': { 2: 13500 } } },
    { code: 'mexaz', name: 'Andaz Condesa', search: 'Andaz Mexico City Condesa by Hyatt', area: 'Condesa, 7 minutes’ walk from Parque México', rating: 4.4, reviews: '845', sleeps: 3, beds: '2 doubles', note: 'The best location of the Hyatts.',
      price: { 'oct-22': { 2: 1432, 3: 1591 } }, points: { 'oct-22': 75000 } },
    { code: 'mexhr', name: 'Hyatt Regency Mexico City', search: 'Hyatt Regency Mexico City Polanco', area: 'Polanco', rating: 4.7, reviews: '10.3K', sleeps: 2, beds: 'king or 2 twins', note: 'The best rated, but it only fits two to a room.',
      price: { 'oct-22': { 2: 1116 } }, points: { 'oct-22': 75000 } },
    { code: 'mexph', name: 'Park Hyatt Polanco', search: 'Park Hyatt Mexico City Polanco', area: 'Polanco', sleeps: 4, beds: '2 queens', note: 'Brand new, so there are no guest reviews yet.',
      price: { 'oct-22': { 4: 3298 } }, flex: { 'oct-22': [null, 'Oct 19'] }, points: { 'oct-22': { 2: 120000 } } }
  ],

  // Airbnb `price` is the whole place for the whole stay with Airbnb's fees, before tax.
  homes: [
    { room: '15087013', name: '3-bedroom apartment', listing: 'Beautiful apartment full of light', area: 'Roma Norte', rating: 4.95, reviews: '244', sleeps: 7, bedrooms: 3, beds: 6, baths: 2,
      note: 'The most reviews of these, and a bed for almost everyone.', price: { 'oct-22': 912 }, cancel: { 'oct-22': 'Oct 17' } },
    { room: '1634364768200821110', name: '4-bedroom penthouse', listing: 'Casa Miravalle, 4 bd Penthouse', area: 'Condesa', rating: 5, reviews: '16', sleeps: 9, bedrooms: 4, beds: 4, baths: 3,
      note: 'Four king beds. Cheapest here, but still new, with few reviews.', price: { 'oct-22': 783 }, cancel: { 'oct-22': 'Oct 17' } },
    { room: '42719154', name: '1925 townhouse', listing: 'Casa Mori, 1925 townhouse', area: 'Roma Norte', rating: 4.96, reviews: '181', sleeps: 8, bedrooms: 3, beds: 4, baths: 3.5,
      price: { 'oct-22': 1007 }, cancel: { 'oct-22': 'Sep 22' } },
    { room: '1764638937666457341', name: '4-bedroom flat', listing: 'Alvaro Obregon High end Flat', area: 'Roma Norte', rating: 5, reviews: '13', sleeps: 7, bedrooms: 4, beds: 4, baths: 3.5,
      price: { 'oct-22': 1232 }, cancel: { 'oct-22': 'Oct 21' } }
  ],
  homeTax: { rate: 0.21, perNight: 0, url: 'https://www.airbnb.com/help/article/2288' },

  // Monthly averages for 1991 to 2020: low °F, high °F, days with rain.
  weather: {
    month: 9,
    title: 'Why late October',
    text: 'April and May are the hot months, near 80°F. By October it is about 73°F in the day and 52°F at night, and the summer rain is tapering off.',
    months: [[44, 71, 1], [47, 75, 2], [50, 78, 3], [54, 80, 4], [56, 80, 11], [57, 77, 13], [56, 75, 17], [56, 75, 17], [56, 73, 15], [52, 73, 7], [47, 73, 2], [45, 71, 2]],
    source: ['Climates to Travel', 'https://www.climatestotravel.com/climate/mexico/mexico-city']
  },

  facts: [
    { text: 'You would need Monday, Oct 25 off.' },
    { text: 'It ends before the Formula 1 race (Oct 29 to 31) and Day of the Dead (Nov 1 and 2), when the city fills up.', source: ['Formula 1', 'https://www.formula1.com/en/results/2027/races/1329/mexico/race-result'] },
    { text: 'The suggested flights from all three cities land within 20 minutes of each other on Friday evening.' },
    { text: 'Everyone needs a valid passport.' },
    { text: 'October is far off, so these prices are early and will move.' }
  ]
});
