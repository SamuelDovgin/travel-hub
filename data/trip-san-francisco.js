/* San Francisco in March. Flights: research/2027-01-01-google-flights.md. Hotels: research/2027-01-01-two-person-rooms.md.
 * Points: research/2027-01-01-hyatt-points.md. Airbnbs and every location score: research/2027-01-01-locations.md. In every flight and stay list the first row is the suggestion. */
(function () {
  // The same Chicago departures cost the same on both Fridays. Totals are for the party of 4.
  const chicagoOut = [
    { leave: '1:38 PM', land: '4:34 PM', airline: 'American', airport: 'ORD', time: '4h 56m', total: 795 },
    { leave: '3:18 PM', land: '6:15 PM', airline: 'American', airport: 'ORD', time: '4h 57m', total: 795 },
    { leave: '4:54 PM', land: '7:52 PM', airline: 'American', airport: 'ORD', time: '4h 58m', total: 795 },
    { leave: '6:54 PM', land: '9:53 PM', airline: 'American', airport: 'ORD', time: '4h 59m', total: 795 },
    { leave: '12:40 PM', land: '3:35 PM', airline: 'United', airport: 'ORD', time: '4h 55m', total: 795, bag: false }
  ];
  const chicagoBack = (united315) => [
    { leave: '12:15 PM', land: '6:54 PM', airline: 'American', airport: 'ORD', time: '4h 39m', total: 795 },
    { leave: '5:39 PM', land: '11:55 PM', airline: 'American', airport: 'ORD', time: '4h 16m', total: 795, note: 'Gives you most of Sunday in the city.' },
    { leave: '10:29 AM', land: '4:59 PM', airline: 'American', airport: 'ORD', time: '4h 30m', total: 795 },
    { leave: '3:15 PM', land: '9:40 PM', airline: 'United', airport: 'ORD', time: '4h 25m', total: united315, bag: false },
    { leave: '8:02 AM', land: '2:28 PM', airline: 'American', airport: 'ORD', time: '4h 26m', total: 795 }
  ];

  window.TRAVEL_HUB.trips.push({
    id: 'sf',
    group: 'march',
    name: 'San Francisco',
    color: '#c0362c',
    pitch: 'The cheapest for the whole group, because two of us already live there.',
    home: 'sf',
    people: { chi: 4, sf: 2, ny: 0 },
    photo: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Golden_Gate_Bridge_as_seen_from_Battery_East.jpg/1280px-Golden_Gate_Bridge_as_seen_from_Battery_East.jpg',
      page: 'https://commons.wikimedia.org/wiki/File:Golden_Gate_Bridge_as_seen_from_Battery_East.jpg',
      by: 'Frank Schulenburg', license: 'CC BY-SA 4.0', at: '50% 40%'
    },

    dates: [
      { id: 'mar-5', start: '2027-03-05', end: '2027-03-07' },
      { id: 'mar-12', start: '2027-03-12', end: '2027-03-14' }
    ],

    flights: {
      'mar-5': {
        chi: { party: 4, nonstop: true, out: chicagoOut, back: chicagoBack(795) },
        ny: {
          party: 1, nonstop: true,
          out: [
            { leave: '3:55 PM', land: '7:37 PM', airline: 'Delta', airport: 'JFK', time: '6h 42m', total: 122 },
            { leave: '5:10 PM', land: '8:49 PM', airline: 'American', airport: 'JFK', time: '6h 39m', total: 122 },
            { leave: '11:00 AM', land: '2:40 PM', airline: 'American', airport: 'JFK', time: '6h 40m', total: 122 },
            { leave: '5:29 PM', land: '9:19 PM', airline: 'Alaska', airport: 'JFK', time: '6h 50m', total: 122 }
          ],
          back: [
            { leave: '1:26 PM', land: '9:55 PM', airline: 'American', airport: 'JFK', time: '5h 29m', total: 204 },
            { leave: '11:35 AM', land: '8:09 PM', airline: 'JetBlue', airport: 'JFK', time: '5h 34m', total: 204 },
            { leave: '7:55 AM', land: '4:25 PM', airline: 'Alaska', airport: 'JFK', time: '5h 30m', total: 204 },
            { leave: '10:15 PM', land: '6:36 AM', nextDay: true, airline: 'Delta', airport: 'JFK', time: '5h 21m', total: 204 }
          ]
        }
      },
      'mar-12': {
        chi: { party: 4, nonstop: true, out: chicagoOut, back: chicagoBack(877) },
        ny: {
          party: 1, nonstop: true,
          out: [
            { leave: '11:00 AM', land: '2:40 PM', airline: 'American', airport: 'JFK', time: '6h 40m', total: 122 },
            { leave: '6:30 PM', land: '10:20 PM', airline: 'JetBlue', airport: 'JFK', time: '6h 50m', total: 139, note: 'After a full day of work.' },
            { leave: '4:30 PM', land: '8:16 PM', airline: 'United', airport: 'EWR', time: '6h 46m', total: 218, bag: false },
            { leave: '5:29 PM', land: '9:19 PM', airline: 'Alaska', airport: 'JFK', time: '6h 50m', total: 264 }
          ],
          back: [
            { leave: '11:35 AM', land: '8:09 PM', airline: 'JetBlue', airport: 'JFK', time: '5h 34m', total: 259 },
            { leave: '1:26 PM', land: '9:55 PM', airline: 'American', airport: 'JFK', time: '5h 29m', total: 284 },
            { leave: '7:55 AM', land: '4:25 PM', airline: 'Alaska', airport: 'JFK', time: '5h 30m', total: 239 },
            { leave: '3:35 PM', land: '12:05 AM', nextDay: true, airline: 'JetBlue', airport: 'JFK', time: '5h 30m', total: 204 },
            { leave: '10:15 PM', land: '6:36 AM', nextDay: true, airline: 'Delta', airport: 'JFK', time: '5h 21m', total: 204 }
          ]
        }
      }
    },

    // Hotel `price` is one room for two people for the whole stay, taxes and fees included. `flex` is the cheapest rate with free cancellation.
    // `points` is that room for the whole stay in Hyatt points. `loc` is the location score out of 5: Google's for hotels, guests' own for Airbnbs.
    hotelNote: 'Most of these rooms have one king bed. A room with two beds cost about the same where we checked.',
    hotels: [
      { code: 'sfous', name: 'Grand Hyatt San Francisco', search: 'Grand Hyatt San Francisco', area: 'Union Square', rating: 4.3, reviews: '4.6K', loc: 4.8, near: '1 minute’s walk to the square', beds: '1 king',
        note: 'The cheapest Hyatt on Mar 5 to 7.',
        price: { 'mar-5': 473, 'mar-12': 523 }, flex: { 'mar-5': [539, 'Mar 1'], 'mar-12': [594, 'Mar 8'] }, points: { 'mar-5': 30000, 'mar-12': 50000 } },
      { code: 'sfofw', name: 'Hyatt Centric Fisherman’s Wharf', search: 'Hyatt Centric Fisherman\'s Wharf San Francisco', area: 'Fisherman’s Wharf', rating: 4.2, reviews: '3.1K', loc: 4.8, near: '8 minutes by bus to PIER 39', beds: '1 king',
        note: 'The cheapest on Mar 12 to 14, and the fewest points both weekends.',
        price: { 'mar-5': 508, 'mar-12': 488 }, flex: { 'mar-5': [571, 'Mar 1'], 'mar-12': [545, 'Mar 8'] }, points: { 'mar-5': 24000, 'mar-12': 40000 } },
      { code: 'sford', name: 'Hyatt Regency Downtown SOMA', search: 'Hyatt Regency San Francisco Downtown SOMA', area: 'SoMa, near Union Square', rating: 4.2, reviews: '4.8K', loc: 4.7, near: '3 minutes’ walk to SFMOMA', beds: '1 king',
        price: { 'mar-5': 538, 'mar-12': 531 }, flex: { 'mar-5': [604, 'Mar 1'], 'mar-12': [609, 'Mar 8'] }, points: { 'mar-5': 35000, 'mar-12': 50000 } },
      { code: 'sfojd', name: 'Hotel Kabuki', search: 'Hotel Kabuki San Francisco', area: 'Japantown', rating: 4.2, reviews: '1.9K', loc: 4.5, near: '10 minutes by taxi to Union Square', beds: '1 king',
        price: { 'mar-5': 701, 'mar-12': 711 }, flex: { 'mar-5': [810, 'Mar 1'], 'mar-12': [798, 'Mar 8'] }, points: { 'mar-5': 30000, 'mar-12': 50000 } },
      { code: 'sfors', name: 'Hyatt Regency San Francisco', search: 'Hyatt Regency San Francisco 5 Embarcadero Center', area: 'Embarcadero waterfront', rating: 4.4, reviews: '7.5K', loc: 4.4, near: '3 minutes’ walk to the Ferry Building', beds: '1 king',
        note: 'Good value on points.',
        price: { 'mar-5': 796, 'mar-12': 941 }, flex: { 'mar-5': [796, 'Mar 1'], 'mar-12': [941, 'Mar 8'] }, points: { 'mar-5': 30000, 'mar-12': 50000 } }
    ],

    // Airbnb `price` is the whole place for the whole stay with Airbnb's fees, before tax. A home with no price for a weekend is taken then.
    homes: [
      { room: '49634378', name: 'Two joined queen rooms', listing: 'Adjoining Queen Rooms with Shared Ensuite', area: 'Marina', rating: 4.74, reviews: '159', loc: 4.8, near: 'a short walk to Fillmore Street', sleeps: 4, bedrooms: 2, beds: 2, baths: 1,
        note: 'Each room has its own entrance, and they share the bathroom between them.', price: { 'mar-5': 690, 'mar-12': 687 }, cancel: { 'mar-5': 'Feb 28', 'mar-12': 'Mar 7' } },
      { room: '54225583', name: '3 bedrooms in a shared home', listing: 'My Lux Guest Suite In Central SF', area: 'Nob Hill', rating: 4.97, reviews: '220', loc: 5, sleeps: 4, bedrooms: 3, beds: 3, baths: 1,
        note: 'Private rooms in the host’s home, not a whole place.', price: { 'mar-5': 900, 'mar-12': 900 }, cancel: { 'mar-5': 'Feb 28', 'mar-12': 'Mar 7' } },
      { room: '7923146', name: '2-bedroom condo with bay views', listing: 'Sunny 2b/1b with great Bay views', area: 'North Beach', rating: 4.96, reviews: '211', loc: 5, sleeps: 4, bedrooms: 2, beds: 2, baths: 1,
        price: { 'mar-5': 1031, 'mar-12': 1031 } },
      { room: '32135550', name: '2-bedroom in an 1879 Victorian', listing: 'Urban Chic in Lower Pacific Heights', area: 'Lower Pacific Heights', rating: 4.84, reviews: '250', loc: 4.9, near: '5 minutes’ walk to Fillmore Street', sleeps: 4, bedrooms: 2, beds: 3, baths: 1,
        note: 'Two single beds in one room and a double in the other.', price: { 'mar-5': 1089, 'mar-12': 1089 }, cancel: { 'mar-5': 'Feb 3', 'mar-12': 'Feb 10' } },
      { room: '1216708595194279924', name: '3-bedroom with views', listing: 'Stunning Views Historic Apartment in North Beach', area: 'North Beach', rating: 4.92, reviews: '24', loc: 5, near: '10 minutes’ walk to PIER 39', sleeps: 6, bedrooms: 3, beds: 3, baths: 1,
        note: 'The only one here with room for six.', price: { 'mar-5': 1120 }, cancel: { 'mar-5': 'Feb 3' } }
    ],
    homeTax: { rate: 0.1625, perNight: 0, url: 'https://www.airbnb.com/help/article/2297' },

    facts: [
      { text: 'March days are about 62°F and nights about 49°F. Bring a jacket.', source: ['Current Results', 'https://www.currentresults.com/Weather/US/average-city-temperatures-in-march.php'] },
      { text: 'From Chicago, most flights cost the same at any hour, so pick the time you like.' },
      { text: 'Paying cash, both weekends cost about the same. Hotels take 30 to 40% fewer points on Mar 5 to 7.' }
    ]
  });
})();
