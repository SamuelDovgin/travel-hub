/* The group trip proposal: who might come and from where. Loaded by index.html as a classic script, so it works from file://.
 *
 * Each trip is its own file, loaded right after this one, and adds itself to TRAVEL_HUB.trips:
 *   data/trip-san-francisco.js   March, pick one of these three
 *   data/trip-new-orleans.js
 *   data/trip-new-york.js
 *   data/trip-mexico-city.js     October
 * Format: data/SCHEMA.md. Where every number came from: research/. Never put placeholder or invented prices here.
 */
window.TRAVEL_HUB = {
  checked: '2027-01-01',

  // The places people fly from. How many come from each is set per trip (`people`), because the group can differ.
  cities: [
    { id: 'chi', name: 'Chicago', short: 'Chicago', airports: 'O’Hare or Midway' },
    { id: 'sf', name: 'San Francisco', short: 'SF', airports: 'SFO' },
    { id: 'ny', name: 'New York', short: 'NYC', airports: 'JFK, LaGuardia or Newark' }
  ],

  groups: [
    { id: 'march', title: 'March: pick one', text: 'A Friday to Sunday, either Mar 5 to 7 or Mar 12 to 14.' },
    { id: 'fall', title: 'October: Mexico City', text: 'A separate trip in the fall, for whoever is up for it.' }
  ],

  // Hyatt's site often blocks a refresh, so points keep a date of their own.
  pointsChecked: '2027-01-01',

  trips: []
};
