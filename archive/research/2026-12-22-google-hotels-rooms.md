# Google Hotels: 1 room for 4 vs 2 rooms of 2 (captured 2026-12-22)

Source for every number in `data/tiers.js`.

## Method

- Google Hotels searches by area, in a browser. Dates were set in the calendar and the guest count in the traveler menu;
  both were read back from the page before a list was kept.
- `$/night` is Google's nightly "from" price for **one room** for the stated number of adults (fees included, tax not).
  4 adults = the 1-room option. 2 adults = one of the two rooms in the 2-room option (doubled; assumes two are available,
  and the cheapest 2-guest room may have only one bed).
- Estimated all-in stay = nightly x nights x tax factor: New York x1.1475 plus $3.50 a room-night, New Orleans x1.17,
  San Francisco x1.16, Wausau x1.13. A calculation, not a quote.
- Left out: captures where Google had reverted to other dates (New York Mar 12-14, San Francisco Feb 19-22), one capture
  with a filter chip switched on by mistake, sponsored rows and vacation rentals.
- Flags: `bf` = free breakfast listed; `Nmi` = miles to the Granite Peak ski area. Stars are Google's hotel class.

## Bed setups (Google searches, 2026-12-22)

From search-result text (hotel, booking-site and review listings), not from a booking page. Confirm the room type when booking.

| Hotel | What the listings say | Caveat |
|---|---|---|
| The Jung Hotel & Residences | 2 queen beds, about 495 sq ft |  |
| French Market Inn | 2 queen beds |  |
| Place d'Armes Hotel | 2 queen beds |  |
| NOPSI Hotel, New Orleans | 2 queen beds, up to 535 sq ft |  |
| Drury Plaza Hotel New Orleans | 2 queen beds, about 300 sq ft |  |
| Sheraton New Orleans Hotel | 2 double beds |  |
| The Rubenstein Hotel | 2 queen beds | Its standard two-queen room has no windows. |
| Virgin Hotels New Orleans | 2 queen beds |  |
| Holiday Inn New Orleans-Downtown Superdome by IHG | 2 queen beds |  |
| Holiday Inn Express New Orleans Dwtn - Fr Qtr Area | 2 double beds |  |
| Hotel St. Pierre | 2 queen beds, about 275 sq ft |  |
| Catahoula New Orleans | Bunk room: 4 twin bunks | Small bunk room (about 214 sq ft). |
| Prince Conti Hotel | 2 queen beds |  |
| Hyatt Regency New Orleans | 2 queen beds, about 314 sq ft |  |
| Canopy by Hilton New Orleans Downtown | 2 queen beds |  |
| Homewood Suites by Hilton New Orleans French Quarter | 2 queen beds in a suite |  |
| Holiday Inn Express New Orleans - Arts District | 2 queen beds |  |
| Hotel de la Monnaie | 1 queen + 1 queen sofa bed, suite | Two people share a sofa bed. |
| HI New Orleans Hostel | Hostel: queen + bunk private room exists | The low rate may be four dorm beds, not the private room. Check before counting on it. |
| EVEN Hotel New York - Times Square South by IHG | 2 double beds, about 275 sq ft |  |
| Best Western Premier Herald Square | 2 double beds, about 225 sq ft |  |
| Best Western Premier Empire State Hotel | 2 double beds, about 220 sq ft |  |
| Holiday Inn New York City - Times Square by IHG | 2 double beds, about 250 sq ft |  |
| Hilton Garden Inn New York/West 35th Street | 2 double beds |  |
| Four Points by Sheraton Midtown - Times Square | 2 double beds, about 194 sq ft | Very small room for four adults. |
| Freehand New York | Private quad: two sets of bunks |  |
| Hyatt Herald Square New York | 2 doubles or 2 queens by room type, about 220 sq ft |  |
| The Lexington Hotel, Autograph Collection | 2 queen beds |  |
| Hotel Henri NY | 2 queen beds, about 215 sq ft |  |
| Fairfield by Marriott Inn & Suites New York Manhattan/Central Park | 2 double beds |  |
| The Westin New York Grand Central | 2 double beds |  |
| Marriott Vacation Club, New York City | 2 double beds, about 241 sq ft |  |
| Moxy NYC Times Square | Quad bunk room: 4 twins, about 220 sq ft |  |
| HI San Francisco Downtown Hostel | Hostel: 4-bed bunk dorm | Private rooms there are doubles and triples; four people means a dorm room. |
| Golden Gate Hotel, San Francisco | 4-person setup not confirmed | Small inn: some rooms share a bathroom. |
| Executive Hotel Vintage Court San Francisco | 2 double beds, about 220 sq ft |  |
| FOUND Hotel, San Francisco | Bunk room: 4 twins, private bathroom |  |
| Hotel 32One | 2 double beds (its largest room) |  |
| The Marker Union Square San Francisco | 2 double beds, about 250 sq ft |  |
| Union Square Plaza Hotel | 2 double beds |  |
| Parc 55 San Francisco - a Hilton Hotel | 2 double beds |  |
| Hotel Fusion | 2 double beds, about 247 sq ft |  |
| Hotel Adagio, Autograph Collection | 2 queen beds |  |
| Tilden Hotel | 2 double beds |  |
| Kensington Park Hotel | 2 double beds, about 280 sq ft | A search listing calls the double beds small. |
| Fairfield by Marriott Inn & Suites New York Manhattan/Chelsea | 2 double beds (a suite adds a sofa bed) |  |
| La Quinta Inn by Wyndham Wausau | 2 queen beds, about 450 sq ft |  |
| Cedar Creek Hotel And Conference Center | 2 queen beds |  |
| Super 8 by Wyndham Wausau | 2 queen beds, about 290 sq ft |  |
| Days Inn & Suites by Wyndham Wausau | 2 queen beds |  |
| Best Western Plus Wausau Tower Inn | 2 queen beds |  |
| bantr Grand Hotel Wausau - Rothschild | 2 queen beds (some with a kitchen) |  |

Also searched: Freehand New York's private quad and FOUND Hotel's bunk rooms have private bathrooms.

## Captures

### New Orleans, MLK weekend (3 nights)

**French Quarter, 2 adults, Jan 15-18**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Place d'Armes Hotel | $326 | 4.6 | 1.5K | 3 |   |
| Hotel Monteleone | $413 | 4.6 | 7.0K | 4 |   |
| Bon Maison Guest House | $202 | 3.8 | 77 | 2 |   |
| Dauphine Orleans Hotel | $164 | 4.1 | 1.4K | 3 |   |
| Omni Royal Orleans | - | 4.3 | 3.6K | 4 |   |
| Hotel St. Marie | - | 4.6 | 2.0K | 3 |   |
| The Royal Sonesta New Orleans | $357 | 4.3 | 4.5K | 4 |   |
| French Market Inn | $252 | 4.6 | 2.4K | 3 |   |
| Hotel St. Pierre | $303 | 4.0 | 1.9K | 3 |   |
| Holiday Inn French Quarter-Chateau Lemoyne by IHG | $349 | 4.2 | 2.4K | 3 |   |
| Andrew Jackson Hotel, a French Quarter Inns hotel | $359 | 3.9 | 747 | 3 |   |
| Four Points by Sheraton French Quarter | $396 | 4.4 | 3.3K | 4 |   |
| The Hotel Pompadour | $102 | 5.0 | 52 | - |   |
| New Orleans Courtyard Hotel | $188 | 3.9 | 698 | 3 |   |
| Wyndham New Orleans - French Quarter | $296 | 4.0 | 4.1K | 4 |   |
| La Corte Hotel - New Orleans | $282 | 4.9 | 67 | - |   |
| Sheraton New Orleans Hotel | $267 | 4.2 | 7.8K | 4 |   |
| Homewood Suites by Hilton New Orleans French Quarter | $313 | 4.1 | 2.5K | 3 | bf |
| Bourbon Orleans Hotel | $792 | 4.4 | 3.0K | 4 |   |
| Hotel de la Poste - French Quarter, A Renaissance Hotel | $490 | 3.9 | 193 | 4 |   |
| Inn on St Ann | $318 | 4.3 | 433 | 3 |   |
| Courtyard by Marriott New Orleans French Quarter/Iberville | $372 | 4.4 | 1.8K | 3 |   |
| The Westin New Orleans | $411 | 4.3 | 2.7K | 4 |   |

**Central Business District, 2 adults, Jan 15-18**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Hyatt Regency New Orleans | $273 | 4.4 | 8.3K | 4 |   |
| NOPSI Hotel, New Orleans | $259 | 4.3 | 2.1K | 4 |   |
| HI New Orleans Hostel | $86 | 4.6 | 712 | 3 |   |
| Virgin Hotels New Orleans | $292 | 4.6 | 1.6K | 4 |   |
| Le Méridien New Orleans | $333 | 4.0 | 2.9K | 4 |   |
| Drury Plaza Hotel New Orleans | $259 | 4.7 | 2.9K | 4 | bf |
| Blake Hotel New Orleans | $185 | 3.5 | 1.6K | 3 |   |
| Holiday Inn Express New Orleans Dwtn - Fr Qtr Area | $199 | 3.7 | 1.6K | 3 | bf |
| Wyndham New Orleans - French Quarter | $296 | 4.0 | 4.1K | 4 |   |
| The Jung Hotel & Residences | $211 | 4.3 | 1.9K | 3 |   |
| Wyndham Garden New Orleans Downtown | $262 | 3.6 | 2.0K | 3 |   |
| Hilton New Orleans/St. Charles Avenue | $350 | 4.1 | 2.5K | 4 |   |
| Renaissance New Orleans Pere Marquette French Quarter Area | $311 | 4.2 | 1.8K | 4 |   |
| Maison Saint Charles | $234 | 3.7 | 1.8K | 3 |   |
| Cambria Hotel New Orleans Downtown Warehouse District | $269 | 4.4 | 1.6K | 4 |   |
| Holiday Inn New Orleans-Downtown Superdome by IHG | $245 | 4.1 | 3.3K | 3 |   |
| Renaissance New Orleans Arts Warehouse District Hotel | $296 | 4.4 | 1.4K | 4 |   |
| Sheraton New Orleans Hotel | $267 | 4.2 | 7.8K | 4 |   |
| voco St. James Hotel by IHG | $282 | 4.1 | 1.3K | 4 |   |
| Sonesta ES Suites New Orleans Convention Center | $273 | 4.1 | 1.8K | 3 | bf |
| Best Western Plus St. Christopher Hotel | $273 | 4.0 | 2.2K | 2 | bf |
| Holiday Inn Express New Orleans - Arts District | $305 | 3.7 | 1.4K | 3 | bf |
| The Old No. 77 Hotel & Chandlery | $295 | 4.2 | 1.2K | 4 |   |
| Plaza Suite Hotel | $284 | 4.0 | 178 | 3 |   |
| Element by Marriott New Orleans Downtown | $326 | 4.5 | 120 | 3 | bf |

**Central Business District, 4 adults, Jan 15-18**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| HI New Orleans Hostel | $185 | 4.6 | 712 | 3 |   |
| NOPSI Hotel, New Orleans | $352 | 4.3 | 2.1K | 4 |   |
| The Troubadour Hotel New Orleans | $279 | 3.1 | 180 | 4 |   |
| Hyatt Regency New Orleans | $401 | 4.4 | 8.3K | 4 |   |
| Sheraton New Orleans Hotel | $359 | 4.2 | 7.8K | 4 |   |
| Le Méridien New Orleans | $369 | 4.0 | 2.9K | 4 |   |
| The Jung Hotel & Residences | $303 | 4.3 | 1.9K | 3 |   |
| Element by Marriott New Orleans Downtown | $678 | 4.5 | 120 | 3 | bf |
| La Quinta Inn & Suites by Wyndham New Orleans Downtown | $1,092 | 3.8 | 2.8K | 3 | bf |
| Drury Plaza Hotel New Orleans | $413 | 4.7 | 2.9K | 4 | bf |
| Wyndham Garden New Orleans Downtown | $349 | 3.6 | 2.0K | 3 |   |
| Virgin Hotels New Orleans | $481 | 4.6 | 1.6K | 4 |   |
| Residence Inn by Marriott New Orleans French Quarter Area | $436 | 4.2 | 713 | 3 |   |
| Hilton New Orleans/St. Charles Avenue | $469 | 4.1 | 2.5K | 4 |   |
| Holiday Inn Express New Orleans Dwtn - Fr Qtr Area | $226 | 3.7 | 1.6K | 3 | bf |

**French Quarter, 4 adults, Jan 15-18**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Place d'Armes Hotel | $366 | 4.6 | 1.5K | 3 |   |
| Hotel Monteleone | $546 | 4.6 | 7.0K | 4 |   |
| Hotel St. Pierre | $361 | 4.0 | 1.9K | 3 |   |
| Holiday Inn French Quarter-Chateau Lemoyne by IHG | $472 | 4.2 | 2.4K | 3 |   |
| French Market Inn | $359 | 4.6 | 2.4K | 3 |   |
| Homewood Suites by Hilton New Orleans French Quarter | $384 | 4.1 | 2.5K | 3 | bf |

### New York, MLK weekend (3 nights)

**Midtown Manhattan, 4 adults, Jan 15-18**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| The Westin New York at Times Square | $270 | 4.2 | 6.0K | 5 |   |
| Four Points by Sheraton Midtown - Times Square | $181 | 4.0 | 2.4K | 4 |   |
| The Lexington Hotel, Autograph Collection | $210 | 3.8 | 4.0K | 4 |   |
| Holiday Inn New York City - Times Square by IHG | $139 | 4.1 | 4.0K | 3 |   |
| Hyatt Grand Central New York | $290 | 3.9 | 8.8K | 3 |   |
| EVEN Hotel New York - Times Square South by IHG | $189 | 4.5 | 1.6K | 4 |   |
| Sheraton New York Times Square Hotel | $252 | 3.8 | 12.9K | 4 |   |
| Courtyard by Marriott New York Manhattan/Midtown West | $249 | 4.2 | 1.1K | 4 |   |
| Hyatt Centric Midtown 5th Avenue New York | $273 | 4.0 | 538 | 4 |   |
| Hilton Garden Inn New York/West 35th Street | $195 | 4.2 | 2.6K | 3 |   |
| The Westin New York Grand Central | $262 | 4.2 | 4.6K | 4 |   |
| Hilton Garden Inn New York Times Square South | $236 | 4.2 | 2.0K | 3 |   |
| Renaissance New York Chelsea Hotel | $253 | 3.9 | 968 | 4 |   |
| Hyatt Herald Square New York | $246 | 4.1 | 1.2K | 4 |   |
| The New Yorker Hotel | $219 | 3.9 | 12.8K | 4 |   |
| Moxy NYC Chelsea | $252 | 4.2 | 1.9K | 4 |   |
| Moxy NYC Times Square | $253 | 4.1 | 6.9K | 3 |   |
| DoubleTree by Hilton Hotel New York Times Square | $218 | 3.5 | 7.0K | 4 |   |
| Le Méridien New York, Fifth Avenue | $269 | 4.0 | 313 | 4 |   |
| Motto by Hilton New York City Chelsea | $276 | 4.3 | 1.6K | 4 |   |
| Hilton Garden Inn New York/Midtown Park Ave | $233 | 4.2 | 2.0K | 3 |   |
| Hotel Henri NY | $199 | 4.0 | 679 | 4 |   |
| The Chelsean New York Hotel | $204 | 3.6 | 1.6K | 3 |   |
| Best Western Premier Herald Square | $197 | 4.4 | 2.1K | 3 |   |
| OYO Times Square | $229 | 3.1 | 3.1K | 4 |   |
| TRYP by Wyndham New York City Times Square South | $216 | 3.5 | 2.8K | 4 |   |
| SpringHill Suites by Marriott New York Midtown Manhattan/Park Avenue | $247 | 3.7 | 321 | 3 | bf |
| LUMA Hotel Times Square | $292 | 4.6 | 1.3K | 4 |   |
| Best Western Premier Empire State Hotel | $174 | 4.3 | 529 | - |   |
| Hilton New York Times Square | $325 | 4.1 | 5.3K | 4 |   |
| Dream Midtown, by Hyatt | $240 | 3.9 | 2.1K | 4 |   |
| Hyatt Regency Times Square | $297 | 4.5 | 900 | 4 |   |

**Midtown Manhattan, 2 adults, Jan 15-18**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| The Westin New York Grand Central | $181 | 4.2 | 4.6K | 4 |   |
| Arlo Midtown | $158 | 4.4 | 2.1K | 4 |   |
| Sheraton New York Times Square Hotel | $146 | 3.8 | 12.9K | 4 |   |
| The Muse New York | $172 | 4.4 | 1.5K | 4 |   |
| JW Marriott Essex House New York | $315 | 4.4 | 2.6K | 5 |   |
| Fairfield by Marriott Inn & Suites New York Manhattan/Central Park | $165 | 4.1 | 1.9K | 3 | bf |
| W New York - Times Square | $196 | 4.2 | 3.8K | 4 |   |
| Moxy NYC Times Square | $139 | 4.1 | 6.9K | 3 |   |
| Sanctuary Hotel New York | $147 | 4.2 | 1.6K | 4 | bf |
| Arlo NoMad | $154 | 4.2 | 2.6K | 4 |   |
| Crowne Plaza HY36 Midtown Manhattan | $161 | 4.4 | 1.9K | 4 |   |
| Hyatt Grand Central New York | $195 | 3.9 | 8.8K | 3 |   |
| Hilton Garden Inn New York Times Square South | $130 | 4.2 | 2.0K | 3 |   |
| The Lexington Hotel, Autograph Collection | $149 | 3.8 | 4.0K | 4 |   |
| Embassy Suites by Hilton New York Manhattan Times Square | $165 | 3.8 | 2.9K | 4 | bf |
| Freehand New York | $112 | 4.0 | 2.4K | 4 |   |
| Hilton New York Times Square | $190 | 4.1 | 5.3K | 4 |   |
| Hilton Garden Inn New York/Manhattan-Midtown East | $145 | 4.0 | 1.8K | 3 |   |

### San Francisco, MLK weekend (3 nights)

**Union Square, 4 adults, Jan 15-18**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| San Francisco Marriott Union Square | $317 | 4.3 | 2.2K | 4 |   |
| Executive Hotel Vintage Court San Francisco | $155 | 4.0 | 1.3K | 3 | bf |
| FOUND Hotel, San Francisco | $127 | 3.8 | 501 | 3 |   |
| Golden Gate Hotel, San Francisco | $168 | 4.3 | 328 | 3 | bf |
| Tilden Hotel | $152 | 3.5 | 672 | 4 |   |
| Union Square Plaza Hotel | $117 | 3.5 | 567 | 2 |   |
| The Barnes San Francisco, Tapestry Collection by Hilton | $180 | 3.7 | 448 | 4 |   |
| Hilton San Francisco Union Square | $289 | 4.2 | 11.9K | 4 |   |
| Hotel Fusion | $159 | 3.8 | 1.2K | 3 |   |
| Hotel Adagio, Autograph Collection | $237 | 4.2 | 1.4K | 4 |   |
| Hotel Union Square | $250 | 3.7 | 800 | 2 |   |
| JW Marriott San Francisco Union Square | $377 | 4.3 | 2.1K | 4 |   |
| Kensington Park Hotel | $206 | 4.1 | 784 | 3 |   |
| InterContinental Mark Hopkins San Francisco by IHG | $258 | 4.3 | 3.3K | 4 |   |
| The Clift Royal Sonesta San Francisco | $341 | 4.1 | 2.5K | 4 |   |
| Parc 55 San Francisco - a Hilton Hotel | $270 | 4.2 | 6.9K | 4 |   |
| HI San Francisco Downtown Hostel | $138 | 4.3 | 1.8K | 3 |   |
| Grand Hyatt San Francisco | $375 | 4.3 | 4.6K | 4 |   |

**Union Square, 2 adults, Jan 15-18**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Hotel Union Square | $97 | 3.7 | 800 | 2 |   |
| San Francisco Marriott Union Square | $209 | 4.3 | 2.2K | 4 |   |
| Hilton San Francisco Union Square | $155 | 4.2 | 11.9K | 4 |   |
| Hotel G | $128 | 4.0 | 899 | 4 |   |
| The Marker Union Square San Francisco | $130 | 4.2 | 2.0K | 4 |   |
| Hotel Fusion | $95 | 3.8 | 1.2K | 3 |   |
| Tilden Hotel | $80 | 3.5 | 672 | 4 |   |
| FOUND Hotel, San Francisco | $86 | 3.8 | 501 | 3 |   |
| InterContinental Mark Hopkins San Francisco by IHG | $169 | 4.3 | 3.3K | 4 |   |
| Handlery Union Square Hotel | $121 | 4.0 | 2.3K | 3 |   |
| Chancellor Hotel on Union Square | $111 | 4.4 | 1.7K | 3 |   |
| Stanford Court San Francisco | $138 | 4.2 | 2.4K | 4 |   |
| The Mosser Hotel | $85 | 3.8 | 1.5K | 3 |   |
| citizenM San Francisco Union Square | $181 | 4.5 | 862 | 4 |   |
| Hotel 32One | $107 | 4.0 | 540 | 3 |   |
| Kensington Park Hotel | $118 | 4.1 | 784 | 3 |   |
| The Westin St. Francis San Francisco on Union Square | $270 | 4.3 | 6.3K | 4 |   |
| Hotel Spero, Vignette Collection by IHG | $139 | 4.0 | 1.6K | 4 |   |

### Wausau (Granite Peak), ski weekend (2 nights)

**Wausau, 2 adults, Jan 29-31**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Cedar Creek Hotel And Conference Center | $88 | 4.3 | 1.1K | 2 | bf,pool,4.9mi |
| bantr Grand Hotel Wausau - Rothschild | $134 | 4.1 | 1.2K | 3 | pool,5.2mi |
| Best Western Plus Wausau Tower Inn | $107 | 4.5 | 403 | 3 | bf,2.8mi |
| La Quinta Inn by Wyndham Wausau | $109 | 3.9 | 800 | 3 | bf,pool,2.4mi |
| AmericInn by Wyndham Wausau | $95 | 3.6 | 692 | 3 | bf,pool,5.9mi |
| Days Inn & Suites by Wyndham Wausau | $85 | 3.9 | 476 | 2 | bf,pool,1.9mi |
| Hampton Inn Wausau | $156 | 4.5 | 723 | 3 | bf,pool,2.1mi |
| Holiday Inn & Suites Wausau-Rothschild by IHG | $135 | 4.2 | 663 | 2 | pool,4.9mi |
| Best Western Plus Wausau-Rothschild Hotel | $110 | 4.5 | 512 | 2 | bf,pool,5.3mi |
| Holiday Inn Express & Suites Wausau by IHG | $146 | 4.5 | 699 | 3 | bf,pool,6mi |
| Country Inn & Suites by Radisson, Wausau, WI | $125 | 4.3 | 406 | 4 | bf,4.1mi |
| Super 8 by Wyndham Wausau | $79 | 3.9 | 744 | 2 | bf,pool,2.4mi |
| Courtyard by Marriott Wausau | $170 | 4.4 | 447 | 3 | 1.7mi |
| Econo Lodge Wausau - Rothschild | $89 | 3.7 | 483 | 3 | bf,pool,5.1mi |
| Reliance Inn | $65 | 3.4 | 939 | 2 | 2.7mi |
| Fairfield by Marriott Inn & Suites Wausau | $214 | 4.6 | 526 | 3 | bf,pool,5.8mi |

**Wausau, 4 adults, Jan 29-31**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Cedar Creek Hotel And Conference Center | $117 | 4.3 | 1.1K | 2 | bf,pool,4.9mi |
| bantr Grand Hotel Wausau - Rothschild | $134 | 4.1 | 1.2K | 3 | pool,5.2mi |
| Courtyard by Marriott Wausau | $179 | 4.4 | 447 | 3 | 1.7mi |
| AmericInn by Wyndham Wausau | $119 | 3.6 | 692 | 3 | bf,pool,5.9mi |
| La Quinta Inn by Wyndham Wausau | $134 | 3.9 | 800 | 3 | bf,pool,2.4mi |
| Hampton Inn Wausau | $189 | 4.5 | 723 | 3 | bf,pool,2.1mi |
| Best Western Plus Wausau Tower Inn | $153 | 4.5 | 403 | 3 | bf,2.8mi |
| Days Inn & Suites by Wyndham Wausau | $128 | 3.9 | 476 | 2 | bf,pool,1.9mi |
| Holiday Inn Express & Suites Wausau by IHG | $195 | 4.5 | 699 | 3 | bf,pool,6mi |
| Holiday Inn & Suites Wausau-Rothschild by IHG | $195 | 4.2 | 663 | 2 | pool,4.9mi |
| Super 8 by Wyndham Wausau | $116 | 3.9 | 744 | 2 | bf,pool,2.4mi |
| Country Inn & Suites by Radisson, Wausau, WI | $173 | 4.3 | 406 | 4 | bf,4.1mi |
| Best Western Plus Wausau-Rothschild Hotel | $161 | 4.5 | 512 | 2 | bf,pool,5.3mi |
| Reliance Inn | $75 | 3.4 | 939 | 2 | 2.7mi |
| Econo Lodge Wausau - Rothschild | $137 | 3.7 | 483 | 3 | bf,pool,5.1mi |
| Fairfield by Marriott Inn & Suites Wausau | $209 | 4.6 | 526 | 3 | bf,pool,5.8mi |

### New Orleans, March (2 nights)

**Central Business District, 2 adults, Mar 12-14**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Wyndham Garden New Orleans Downtown | $104 | 3.6 | 2.0K | 3 |   |
| Hyatt Regency New Orleans | $212 | 4.4 | 8.3K | 4 |   |
| Catahoula New Orleans | $102 | 4.0 | 889 | 2 |   |
| Virgin Hotels New Orleans | $215 | 4.6 | 1.6K | 4 |   |
| The Riverfront Hotel New Orleans | $187 | 4.1 | 2.1K | 4 |   |
| Holiday Inn Express New Orleans - Arts District | $141 | 3.7 | 1.4K | 3 | bf |
| Holiday Inn New Orleans-Downtown Superdome by IHG | $132 | 4.1 | 3.3K | 3 |   |
| Hyatt House New Orleans/Downtown | $203 | 4.4 | 1.6K | 3 | bf |
| Embassy Suites by Hilton New Orleans | $193 | 3.8 | 3.9K | 3 | bf |
| Moxy New Orleans Downtown/French Quarter Area | $109 | 3.9 | 1.6K | 3 | bf |
| HI New Orleans Hostel | $88 | 4.6 | 712 | 3 |   |
| Le Méridien New Orleans | $236 | 4.0 | 2.9K | 4 |   |
| Loft 523 | $185 | 4.3 | 137 | 3 |   |
| Residence Inn by Marriott New Orleans French Quarter Area | $210 | 4.2 | 713 | 3 |   |
| Canopy by Hilton New Orleans Downtown | $179 | 4.1 | 1.2K | 4 |   |
| The Higgins Hotel New Orleans, Curio Collection by Hilton | $234 | 4.6 | 1.2K | 4 |   |
| Courtyard by Marriott New Orleans Warehouse Arts District | $208 | 3.9 | 1.3K | 3 |   |
| DoubleTree by Hilton Hotel New Orleans | $183 | 4.1 | 3.8K | 4 |   |

**Central Business District, 4 adults, Mar 12-14**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| The Rubenstein Hotel | $199 | 4.5 | 116 | 4 | bf |
| Le Méridien New Orleans | $244 | 4.0 | 2.9K | 4 |   |
| Courtyard by Marriott New Orleans Warehouse Arts District | $224 | 3.9 | 1.3K | 3 |   |
| Hyatt Regency New Orleans | $297 | 4.4 | 8.3K | 4 |   |
| NOPSI Hotel, New Orleans | $292 | 4.3 | 2.1K | 4 |   |
| Residence Inn by Marriott New Orleans French Quarter Area | $256 | 4.2 | 713 | 3 |   |
| Aloft by Marriott New Orleans Downtown | $239 | 4.1 | 1.9K | 3 |   |
| Virgin Hotels New Orleans | $231 | 4.6 | 1.6K | 4 |   |
| Holiday Inn New Orleans-Downtown Superdome by IHG | $200 | 4.1 | 3.3K | 3 |   |
| Hilton New Orleans/St. Charles Avenue | $307 | 4.1 | 2.5K | 4 |   |
| Quarter House | $321 | 4.4 | 809 | 4 |   |
| The Riverfront Hotel New Orleans | $258 | 4.1 | 2.1K | 4 |   |
| Canopy by Hilton New Orleans Downtown | $226 | 4.1 | 1.2K | 4 |   |
| Hilton New Orleans Riverside | $318 | 4.2 | 8.9K | 4 |   |
| Holiday Inn Express New Orleans - Arts District | $203 | 3.7 | 1.4K | 3 | bf |
| HI New Orleans Hostel | $176 | 4.6 | 712 | 3 |   |
| Sheraton New Orleans Hotel | $300 | 4.2 | 7.8K | 4 |   |
| Catahoula New Orleans | $209 | 4.0 | 889 | 2 |   |

**French Quarter, 2 adults, Mar 12-14**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| The Hotel Pompadour | $102 | 5.0 | 52 | - |   |
| Holiday Inn French Quarter-Chateau Lemoyne by IHG | $194 | 4.2 | 2.4K | 3 |   |
| New Orleans Courtyard Hotel | $157 | 3.9 | 698 | 3 |   |
| The Royal Sonesta New Orleans | $267 | 4.3 | 4.5K | 4 |   |
| Dauphine Orleans Hotel | $199 | 4.1 | 1.4K | 3 |   |
| Loft 523 | $185 | 4.3 | 137 | 3 |   |
| Hotel St. Pierre | $191 | 4.0 | 1.9K | 3 |   |
| Wyndham New Orleans - French Quarter | $196 | 4.0 | 4.1K | 4 |   |
| Crowne Plaza New Orleans French Qtr - Astor by IHG | $192 | 3.9 | 7.8K | 4 |   |
| DoubleTree by Hilton Hotel New Orleans | $183 | 4.1 | 3.8K | 4 |   |
| Hotel Indigo New Orleans - French Quarter by IHG | $217 | 4.0 | 676 | 3 |   |
| The Rubenstein Hotel | $192 | 4.5 | 116 | 4 | bf |
| Hotel Le Marais | $216 | 4.3 | 743 | 3 |   |
| The Jung Hotel & Residences | $157 | 4.3 | 1.9K | 3 |   |
| La Quinta Inn & Suites by Wyndham New Orleans Downtown | $157 | 3.8 | 2.8K | 3 | bf |
| Hotel Villa Convento | $200 | 4.5 | 689 | 3 |   |
| Hotel de la Monnaie | $202 | 4.3 | 457 | 4 |   |
| International House Hotel | $212 | 4.2 | 1.1K | 4 |   |

**French Quarter, 4 adults, Mar 12-14**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Hotel St. Pierre | $204 | 4.0 | 1.9K | 3 |   |
| Hotel de la Monnaie | $262 | 4.3 | 457 | 4 |   |
| Place d'Armes Hotel | $354 | 4.6 | 1.5K | 3 |   |
| Andrew Jackson Hotel, a French Quarter Inns hotel | $337 | 3.9 | 747 | 3 |   |
| Holiday Inn French Quarter-Chateau Lemoyne by IHG | $350 | 4.2 | 2.4K | 3 |   |
| Prince Conti Hotel | $260 | 4.4 | 1.2K | 3 |   |
| The Westin New Orleans | $344 | 4.3 | 2.7K | 4 |   |
| The Brakeman Hotel | $315 | 4.7 | 225 | 3 |   |
| Homewood Suites by Hilton New Orleans French Quarter | $302 | 4.1 | 2.5K | 3 | bf |
| Lamothe House Hotel | $290 | 4.4 | 620 | 3 |   |
| Hotel St. Marie | $337 | 4.6 | 2.0K | 3 |   |
| Courtyard by Marriott New Orleans French Quarter/Iberville | $369 | 4.4 | 1.8K | 3 |   |
| Best Western Plus French Quarter Courtyard Hotel | $287 | 4.3 | 2.1K | 3 | bf |
| French Quarter Mansion | $408 | 3.8 | 55 | 3 |   |
| Lafitte Hotel and Bar | $347 | 4.4 | 307 | 3 |   |
| Inn on St Peter | $266 | 4.2 | 538 | 3 |   |
| Bourbon Orleans Hotel | $483 | 4.4 | 3.0K | 4 |   |
| French Market Inn | $345 | 4.6 | 2.4K | 3 |   |

### New York, March (2 nights)

**Midtown Manhattan, 2 adults, Mar 5-7**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| InterContinental New York Barclay by IHG | $245 | 4.3 | 4.1K | 5 |   |
| The Westin New York Grand Central | $176 | 4.2 | 4.6K | 4 |   |
| Martinique New York on Broadway, Curio Collection by Hilton | $187 | 4.0 | 1.8K | 4 |   |
| Sheraton New York Times Square Hotel | $170 | 3.8 | 12.9K | 4 |   |
| W New York - Times Square | $203 | 4.2 | 3.8K | 4 |   |
| Hyatt Grand Central New York | $210 | 3.9 | 8.8K | 3 |   |
| Arlo Midtown | $186 | 4.4 | 2.1K | 4 |   |
| Courtyard by Marriott New York Manhattan/Midtown East | $167 | 4.1 | 2.3K | 4 |   |
| The Lexington Hotel, Autograph Collection | $157 | 3.8 | 4.0K | 4 |   |
| Arlo NoMad | $183 | 4.2 | 2.6K | 4 |   |
| Moxy NYC Times Square | $187 | 4.1 | 6.9K | 3 |   |
| Freehand New York | $152 | 4.0 | 2.4K | 4 |   |
| Fairfield by Marriott Inn & Suites New York Manhattan/Central Park | $162 | 4.1 | 1.9K | 3 | bf |
| Hyatt House New York/Chelsea | $157 | 4.3 | 1.3K | 3 | bf |
| Kimpton Hotel Eventi | $224 | 4.4 | 2.3K | 4 |   |
| Embassy Suites by Hilton New York Manhattan Times Square | $189 | 3.8 | 2.9K | 4 | bf |
| Hilton Garden Inn New York/West 35th Street | $163 | 4.2 | 2.6K | 3 |   |
| Park South Hotel - JDV by Hyatt | $205 | 4.5 | 969 | 4 |   |

**Midtown Manhattan, 4 adults, Mar 5-7**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| The Lexington Hotel, Autograph Collection | $206 | 3.8 | 4.0K | 4 |   |
| The Westin New York Grand Central | $255 | 4.2 | 4.6K | 4 |   |
| Marriott Vacation Club, New York City | $247 | 4.2 | 1.2K | 4 |   |
| Four Points by Sheraton Midtown - Times Square | $232 | 4.0 | 2.4K | 4 |   |
| Hilton Garden Inn New York/Manhattan-Midtown East | $263 | 4.0 | 1.8K | 3 |   |
| Freehand New York | $212 | 4.0 | 2.4K | 4 |   |
| The Westin New York at Times Square | $339 | 4.2 | 6.0K | 5 |   |
| Park South Hotel - JDV by Hyatt | $305 | 4.5 | 969 | 4 |   |
| Moxy NYC Times Square | $255 | 4.1 | 6.9K | 3 |   |
| Hotel Riu Plaza Manhattan Times Square | $308 | 4.7 | 10.2K | 4 |   |
| Hyatt Regency Times Square | $280 | 4.5 | 900 | 4 |   |
| Fairfield by Marriott Inn & Suites New York Manhattan/Chelsea | $243 | 4.0 | 968 | 3 | bf |
| Hyatt Herald Square New York | $228 | 4.1 | 1.2K | 4 |   |
| Hyatt Grand Central New York | $327 | 3.9 | 8.8K | 3 |   |
| EVEN Hotel New York - Times Square South by IHG | $288 | 4.5 | 1.6K | 4 |   |
| Hilton New York Times Square | $333 | 4.1 | 5.3K | 4 |   |
| Courtyard by Marriott New York Manhattan/Midtown West | $327 | 4.2 | 1.1K | 4 |   |
| Holiday Inn New York City - Times Square by IHG | $234 | 4.1 | 4.0K | 3 |   |

### San Francisco, March (2 nights)

**Union Square, 2 adults, Mar 5-7**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| Grand Hyatt San Francisco | $178 | 4.3 | 4.6K | 4 |   |
| Hilton San Francisco Union Square | $151 | 4.2 | 11.9K | 4 |   |
| The Marker Union Square San Francisco | $127 | 4.2 | 2.0K | 4 |   |
| JW Marriott San Francisco Union Square | $197 | 4.3 | 2.1K | 4 |   |
| citizenM San Francisco Union Square | $164 | 4.5 | 862 | 4 |   |
| Hotel G | $135 | 4.0 | 899 | 4 |   |
| Hotel Union Square | $113 | 3.7 | 800 | 2 |   |
| The Westin St. Francis San Francisco on Union Square | $218 | 4.3 | 6.3K | 4 |   |
| Hotel Nikko San Francisco | $182 | 4.4 | 4.5K | 4 |   |
| Holiday Inn Express San Francisco Union Square | $128 | 4.1 | 583 | 3 | bf |
| Beacon Grand A Union Square Hotel | $177 | 4.1 | 2.9K | 4 |   |
| Stanford Court San Francisco | $139 | 4.2 | 2.4K | 4 |   |
| Timbri Hotel San Francisco, Curio Collection by Hilton | $150 | 3.7 | 654 | 4 |   |
| Axiom Hotel | $142 | 4.2 | 1.2K | 4 |   |
| InterContinental Mark Hopkins San Francisco by IHG | $171 | 4.3 | 3.3K | 4 |   |
| Chancellor Hotel on Union Square | $118 | 4.4 | 1.7K | 3 |   |
| Hotel Stratford | $96 | 3.5 | 763 | 3 |   |
| Parc 55 San Francisco - a Hilton Hotel | $145 | 4.2 | 6.9K | 4 |   |

**Union Square, 4 adults, Mar 5-7**

| Hotel | $/night | Rating | Reviews | Stars | Flags |
|---|---|---|---|---|---|
| San Francisco Marriott Union Square | $267 | 4.3 | 2.2K | 4 |   |
| Hilton San Francisco Union Square | $242 | 4.2 | 11.9K | 4 |   |
| Hyatt Regency San Francisco Downtown SOMA | $237 | 4.2 | 4.8K | 4 |   |
| Grand Hyatt San Francisco | $261 | 4.3 | 4.6K | 4 |   |
| JW Marriott San Francisco Union Square | $272 | 4.3 | 2.1K | 4 |   |
| Beacon Grand A Union Square Hotel | $268 | 4.1 | 2.9K | 4 |   |
| Parc 55 San Francisco - a Hilton Hotel | $212 | 4.2 | 6.9K | 4 |   |
| Hotel Adagio, Autograph Collection | $217 | 4.2 | 1.4K | 4 |   |
| San Francisco Marriott Marquis | $337 | 4.3 | 10.5K | 4 |   |
| Union Square Plaza Hotel | $111 | 3.5 | 567 | 2 |   |
| FOUND Hotel, San Francisco | $135 | 3.8 | 501 | 3 |   |
| The Marker Union Square San Francisco | $167 | 4.2 | 2.0K | 4 |   |
| Hotel Emblem San Francisco | $242 | 4.5 | 660 | 4 |   |
| Golden Gate Hotel, San Francisco | $164 | 4.3 | 328 | 3 | bf |
| Tilden Hotel | $174 | 3.5 | 672 | 4 |   |
| Hotel 32One | $128 | 4.0 | 540 | 3 |   |
| Executive Hotel Vintage Court San Francisco | $180 | 4.0 | 1.3K | 3 | bf |
| The Barnes San Francisco, Tapestry Collection by Hilton | $234 | 3.7 | 448 | 4 |   |
