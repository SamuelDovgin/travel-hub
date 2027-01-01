/* Booking-site rates: all-in totals for one room over the plan's nights, as each site showed them.
   Format in data/SCHEMA.md, sources in research/. Nothing here was booked. */
window.TRAVEL_HUB = window.TRAVEL_HUB || {};
window.TRAVEL_HUB.quotes = (() => {
  const PRICELINE = (id, adults) => 'https://www.priceline.com/relax/at/' + id + '/from/20270115/to/20270117/rooms/1/adults/' + adults;
  const SUPER = (path, adults) => 'https://www.super.com/travel/hotels/' + path + '?currency=USD&checkin_at=2027-01-15&checkout_at=2027-01-17&num_adults=' + adults + '&children=%5B%5D';
  const COUNTRY = 'country-inn-suites-by-radisson-wausau-wi-schofield/AGvZ986G';
  const TOWER = 'best-western-plus-wausau-tower-inn-wausau/j9Eq6PLj';
  const FAIRFIELD = 'fairfield-inn-suites-by-marriott-wausau-weston/7loJ43W6';
  const HIE = 'holiday-inn-express-hotel-suites-wausau-by-ihg-weston/NPjmyBjg';

  return {
    'ski-mlk-2n': {
      checked: '2026-12-23',
      sites: [
        { id: 'chase', label: 'Chase Travel' },
        { id: 'priceline', label: 'Priceline' },
        { id: 'super', label: 'Super.com' }
      ],
      rows: [
        {
          hotel: 'Country Inn & Suites', lodging: 'l-country', guests: 4, note: '2 queen beds',
          rates: {
            chase: { nr: 363.78, flex: 382.48, until: 'Jan 12' },
            priceline: { nr: 363.78, flex: 382.50, until: 'Jan 15', url: PRICELINE(3223405, 4) },
            super: { flex: 350.00, memberFlex: 315.00, url: SUPER(COUNTRY, 4) }
          }
        },
        {
          hotel: 'Best Western Tower Inn', lodging: 'l-tower', guests: 4, note: '2 queen beds',
          rates: {
            chase: { nr: 348.30, flex: 387.00, until: 'Jan 14' },
            priceline: { nr: 348.30, flex: 387.02, until: 'Jan 13', url: PRICELINE(114645605, 4) },
            super: { flex: 316.98, memberFlex: 285.28, url: SUPER(TOWER, 4) }
          }
        },
        {
          hotel: 'Fairfield Inn & Suites', lodging: 'l-fairfield', guests: 4, note: '2 queen beds',
          rates: {
            chase: { nr: 403.30, flex: 474.44, until: 'Jan 13' },
            priceline: { nr: 399.72, flex: 470.26, until: 'Jan 12', url: PRICELINE(2416003, 4) },
            super: { nr: 428.94, flex: 432.94, memberNr: 386.05, memberFlex: 389.65, note: 'Listed as a hearing-accessible room', url: SUPER(FAIRFIELD, 4) }
          }
        },
        {
          hotel: 'Holiday Inn Express', guests: 4, note: '2 queen beds',
          rates: {
            chase: { flex: 540.76, until: 'Jan 13' },
            priceline: { flex: 517.56, until: 'Jan 7', url: PRICELINE(8688605, 4) },
            super: { flex: 466.22, memberFlex: 419.60, unsure: true, note: '2 beds, but the bed type is assigned at check-in', url: SUPER(HIE, 4) }
          }
        },
        {
          hotel: 'Country Inn & Suites', guests: 2, note: '2 queen beds',
          rates: {
            chase: { nr: 318.38, flex: 340.84, until: 'Jan 12', note: 'Accessible room with a roll-in shower' },
            priceline: { nr: 318.36, flex: 337.12, until: 'Jan 13', url: PRICELINE(3223405, 2) },
            super: { note: 'No 2-queen room for 2 guests', url: SUPER(COUNTRY, 2) }
          }
        },
        {
          hotel: 'Holiday Inn Express', guests: 2, note: '2 queen beds',
          rates: {
            chase: { flex: 488.58, until: 'Jan 13' },
            priceline: { flex: 472.16, until: 'Jan 7', url: PRICELINE(8688605, 2) },
            super: { flex: 441.94, memberFlex: 397.75, url: SUPER(HIE, 2) }
          }
        }
      ],
      notes: [
        'All-in totals for one room, Fri Jan 15 to Sun Jan 17, read on Dec 23: Chase Travel from your trip cart, Priceline and Super.com signed out.',
        'With these sites you buy lift tickets separately. Only Granite Peak’s page bundles the cheaper package tickets, and an MLK booking there is non-refundable without its refund guarantee.',
        'Super.com’s non-refundable price is its rate without a free-cancellation label. It does not show the cancel-by date on the hotel page, so check that before booking. Member prices need a Super+ subscription ($15 a month after a 5-day trial).',
        'Prestigia lists no hotels in the Wausau area.'
      ]
    }
  };
})();
