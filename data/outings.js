/* Local outings: no confirmation numbers, reservation tokens or guest names. */
window.TRAVEL_HUB.outings = [{
  id: 'nye-2026',
  title: "New Year's Eve in Chicago",
  label: 'New Year’s Eve',
  dates: 'Thursday, Dec 31, 2026 – Friday, Jan 1, 2027',
  guests: '5 people',
  checked: '2026-12-30',
  venues: [
    { icon: '🏨', name: 'Fairfield Inn & Suites · River North', address: '60 W Illinois St, Chicago, IL', time: 'Arrive by 6 PM', status: 'Check-in email received', note: 'Check-in from 3 PM; checkout noon Jan 1. Request a mobile key in the Marriott app.', url: 'https://www.marriott.com/en-us/hotels/chift-fairfield-inn-and-suites-chicago-downtown-river-north/overview/' },
    { icon: '🍝', name: 'Rosebud on Rush', address: '720 N Rush St, Chicago, IL', time: '8:15 PM', status: 'Confirmed · 5 guests', note: 'Italian dinner. Allow about 75–90 minutes.', url: 'https://rosebudonrush.com/' },
    { icon: '🎤', name: 'Sakura Karaoke Bar', address: '234 W Cermak Rd, Chicago, IL', time: '11 PM – 1 AM', status: 'Confirmed · 5 guests', note: 'Two-hour karaoke session; arrive early and bring valid ID.', url: 'https://www.sakurakaraokebar.com/' }
  ],
  timeline: [
    { target: '6:00 PM', travelMinutes: 20, departureAction: 'Arrive at garage', icon: '🅿️', title: 'Park and check in', status: 'Parking booked', detail: 'Grand Plaza Garage · 16 W Grand Ave. Allow 20 min to park, walk about 4 min, and check in at Fairfield. Scan the SpotHero QR code at the garage; do not pull a ticket. Check the actual start/end time on your parking pass.', from: '16 W Grand Ave, Chicago, IL', to: '60 W Illinois St, Chicago, IL', mode: 'walking' },
    { time: '6:00 PM', icon: '🏨', title: 'Relax and get ready', detail: 'Meet up, unpack and get dressed. Be ready to walk out by the recommended dinner departure.' },
    { target: '8:15 PM', travelMinutes: 15, departureAction: 'Leave hotel', icon: '🚶', title: 'Head to Rosebud', travelLabel: '🚶 Walk', detail: 'About 0.6 mi. Walking is the simplest option; UberXL allows all five to ride together if it is too cold.', from: '60 W Illinois St, Chicago, IL', to: '720 N Rush St, Chicago, IL', mode: 'walking', alternatives: [{ travelLabel: '🚕 UberXL', travelMinutes: 20, departureAction: 'Request UberXL', mode: 'driving', budgetNote: 'includes pickup' }] },
    { time: '8:15 PM', icon: '🍝', title: 'Dinner at Rosebud', detail: 'Confirmed reservation for five. Ask for the check by 9:20 PM so you can request UberXL at 9:30 PM or walk at 9:35 PM.', fixed: true },
    { target: '9:55 PM', travelMinutes: 15, departureAction: 'Leave Rosebud', icon: '🚶', title: 'Head back to the hotel', travelLabel: '🚶 Walk', detail: 'Both options aim to get you back by 9:50 PM for the hotel break.', from: '720 N Rush St, Chicago, IL', to: '60 W Illinois St, Chicago, IL', mode: 'walking', alternatives: [{ travelLabel: '🚕 UberXL', travelMinutes: 20, departureAction: 'Request UberXL', mode: 'driving', budgetNote: 'includes pickup' }] },
    { time: '9:50 PM', icon: '🛋️', title: 'Chill at the hotel', detail: 'Drop off leftovers and freshen up. About 15 minutes of downtime if dinner is on schedule.' },
    { target: '11:00 PM', travelMinutes: 50, departureAction: 'Request UberXL', icon: '🚕', title: 'UberXL to Sakura', detail: 'Normally about 16 min in the car (2.8 mi). Budget 50 min from requesting the ride through traffic, pickup and check-in on NYE. One XL for five; be ready to go when requesting it.', from: '60 W Illinois St, Chicago, IL', to: '234 W Cermak Rd, Chicago, IL', mode: 'driving' },
    { time: '11:00 PM', icon: '🎤', title: 'Karaoke & midnight countdown', detail: 'Confirmed two-hour session for five, ending at 1:00 AM. Settle the bill as the session ends.', fixed: true },
    { target: '1:45 AM', travelMinutes: 40, departureAction: 'Request UberXL', icon: '🚕', title: 'UberXL back to Fairfield', detail: 'Budget 40 min including pickup and late-night traffic; aim to get back at 1:40 AM. This is a planning target, not a reservation.', from: '234 W Cermak Rd, Chicago, IL', to: '60 W Illinois St, Chicago, IL', mode: 'driving' },
    { time: 'Fri · 12:00 PM', icon: '☀️', title: 'Checkout and collect the car', detail: 'Regular hotel checkout is noon. Collect the car and exit before the end time on your booked SpotHero pass.' }
  ],
  alert: 'The green time targets arrival 5 minutes early; the red time is the latest departure/request time under the stated travel budget. After that you risk being late. Check live ETAs, leave sooner if needed, and skip or shorten the hotel break if dinner runs late. Chicago expects full river bridge closures 11:30 PM–12:30 AM; timing may change. CTA is free 10 PM–4 AM; the Red Line (Grand ↔ Cermak-Chinatown) is a backup.',
  sources: [
    ['Grand Plaza Garage · directions and garage info', 'https://spothero.com/facility/1219/540-n-state-st-parking'],
    ['Marriott · check-in, checkout and parking', 'https://www.marriott.com/en-us/hotels/chift-fairfield-inn-and-suites-chicago-downtown-river-north/overview/'],
    ['Rosebud · address', 'https://rosebudonrush.com/contact/'],
    ['Sakura · address and venue', 'https://www.sakurakaraokebar.com/'],
    ['City of Chicago · NYE bridge closures and free CTA', 'https://chicago.gov/content/city/en/depts/dca/provdrs/attractions_eventsandexhibitions/news/2026/december/nye.html']
  ]
}];
