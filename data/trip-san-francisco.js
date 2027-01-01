/* San Francisco in March. Flights: research/2027-01-01-google-flights.md. Hotels: research/2027-01-01-google-hotels-hyatt.md.
 * Airbnbs: research/2027-01-01-airbnb.md. In every flight and stay list the first row is the suggestion. */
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
    pitch: 'The cheaper March trip. Two of us already live there.',
    home: 'sf',
    people: { chi: 4, sf: 2, ny: 0 },
    perRoom: 4,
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

    // Hotel `price` is one room for up to 4 people for the whole stay, taxes and fees included. `flex` is the cheapest rate with free cancellation.
    hotels: [
      { code: 'sford', name: 'Hyatt Regency Downtown SOMA', search: 'Hyatt Regency San Francisco Downtown SOMA', area: 'SoMa, near Union Square', rating: 4.2, reviews: '4.8K', sleeps: 4, beds: '2 queens',
        note: 'The cheapest Hyatt both weekends.', points: { 'mar-5': 15000 },
        price: { 'mar-5': 558, 'mar-12': 553 }, flex: { 'mar-5': [627, 'Mar 1'], 'mar-12': [635, 'Mar 8'] } },
      { code: 'sfozs', name: 'Hyatt Place Downtown', search: 'Hyatt Place San Francisco Downtown', area: 'Mission Bay', rating: 4.3, reviews: '936', sleeps: 4, beds: { 'mar-5': 'king and a sofa bed', 'mar-12': '2 queens' },
        breakfast: true, points: { 'mar-5': 15000 },
        price: { 'mar-5': 611, 'mar-12': 583 }, flex: { 'mar-5': [716, 'Mar 2'], 'mar-12': [684, 'Mar 9'] } },
      { code: 'sfous', name: 'Grand Hyatt San Francisco', search: 'Grand Hyatt San Francisco', area: 'Union Square', rating: 4.3, reviews: '4.6K', sleeps: 4, beds: '2 doubles', points: { 'mar-5': 15000 },
        price: { 'mar-5': 613, 'mar-12': 663 }, flex: { 'mar-5': [690, 'Mar 1'], 'mar-12': [743, 'Mar 8'] } },
      { code: 'sfofw', name: 'Hyatt Centric Fisherman’s Wharf', search: 'Hyatt Centric Fisherman\'s Wharf San Francisco', area: 'Fisherman’s Wharf', rating: 4.2, reviews: '3.1K', sleeps: 4, beds: '2 doubles',
        price: { 'mar-5': 671, 'mar-12': 655 }, flex: { 'mar-5': [759, 'Mar 2'], 'mar-12': [733, 'Mar 8'] } },
      { code: 'sfojd', name: 'Hotel Kabuki', search: 'Hotel Kabuki San Francisco', area: 'Japantown', rating: 4.2, reviews: '1.9K', sleeps: 4, beds: '2 doubles',
        price: { 'mar-5': 840, 'mar-12': 854 }, flex: { 'mar-5': [973, 'Mar 1'], 'mar-12': [961, 'Mar 8'] } },
      { code: 'sfors', name: 'Hyatt Regency San Francisco', search: 'Hyatt Regency San Francisco Embarcadero', area: 'Embarcadero waterfront', rating: 4.4, reviews: '7.5K', sleeps: 4, beds: '2 queens',
        price: { 'mar-5': 866, 'mar-12': 1011 }, flex: { 'mar-5': [866, 'Mar 1'], 'mar-12': [1011, 'Mar 8'] } },
      { code: 'sfojl', name: 'The Laurel Inn', search: 'The Laurel Inn San Francisco', area: 'Laurel Heights', rating: 4.3, reviews: '306', sleeps: 4, beds: '2 doubles', note: 'A small hotel away from downtown.',
        price: { 'mar-5': 995, 'mar-12': 1119 }, flex: { 'mar-5': [1115, 'Mar 2'], 'mar-12': [1290, 'Mar 9'] } }
    ],

    // Airbnb `price` is the whole place for the whole stay with Airbnb's fees, before tax.
    homes: [
      { room: '50365548', name: '3-bedroom with a garden', listing: '3-BR Unit near GG Park with Garden, Gym & Parking', area: 'Outer Sunset, by the ocean and Golden Gate Park', rating: 4.9, reviews: '419', sleeps: 7, bedrooms: 3, beds: 4, baths: 2,
        note: 'A long way from downtown.', price: { 'mar-5': 771, 'mar-12': 771 }, cancel: { 'mar-12': 'Mar 7' } },
      { room: '1002454386536745431', name: '3-bedroom house', listing: 'Fullmoon’s house', area: 'Neighborhood not listed', rating: 4.96, reviews: '193', sleeps: 6, bedrooms: 3, beds: 4, baths: 2,
        price: { 'mar-5': 721, 'mar-12': 721 }, cancel: { 'mar-12': 'Mar 7' } },
      { room: '54225583', name: '3 bedrooms in a shared home', listing: 'My Lux Guest Suite In Central SF', area: 'Nob Hill', rating: 4.97, reviews: '220', sleeps: 4, bedrooms: 3, beds: 3, baths: 1,
        note: 'Central, but these are private rooms in the host’s home, not a whole place.', price: { 'mar-5': 900, 'mar-12': 900 }, cancel: { 'mar-12': 'Mar 7' } },
      { room: '7923146', name: '2-bedroom condo with bay views', listing: 'Sunny 2b/1b with great Bay views', area: 'North Beach', rating: 4.96, reviews: '211', sleeps: 4, bedrooms: 2, beds: 2, baths: 1,
        price: { 'mar-5': 1031, 'mar-12': 1031 } }
    ],
    homeTax: { rate: 0.1625, perNight: 0, url: 'https://www.airbnb.com/help/article/2297' },

    facts: [
      { text: 'March days are about 62°F and nights about 49°F. Bring a jacket.', source: ['Current Results', 'https://www.currentresults.com/Weather/US/average-city-temperatures-in-march.php'] },
      { text: 'From Chicago, most flights cost the same at any hour, so pick the time you like.' },
      { text: 'Both weekends cost about the same.' }
    ]
  });
})();
