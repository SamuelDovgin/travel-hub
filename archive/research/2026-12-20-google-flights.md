# Google Flights capture — 2026-12-20

How these were pulled: Google Flights, **nonstop only, 4 adults, economy (basic included)**, Chicago = ORD + MDW.
**Every price below is the TOTAL for 4 adults, one way, taxes included** (that is what Google shows). Per person = total / 4.
Format: `depart-arrive | airline | route | duration | carry-on (co4 = carry-on included for all 4, co0 = not included) | total for 4`.
Time filter applied by hand: outbound must depart >= 12:00 PM and land <= 10:00 PM local (`LATE` = lands after 10 PM). Returns have no time rule.
Carry-on calibration: turning on Google's "4 carry-on bags" filter moved United (basic) ORD-NYC from $694 to $894 => **United basic carry-on = ~$50 per bag per direction**. American / Delta / Southwest quotes already include a carry-on.

## MLK weekend — Fri Jan 15 out, Mon Jan 18 back (2027)

### Chicago -> New Orleans (MSY), Fri Jan 15 — "prices currently high"
- 9:30PM-11:55PM | Southwest | MDW-MSY | 2h25 | co4 | $862  LATE
- 4:45PM-7:18PM | United | ORD-MSY | 2h33 | co0 | $1,138
- 3:10PM-5:30PM | Southwest | MDW-MSY | 2h20 | co4 | $1,262
- 3:59PM-6:35PM | American | ORD-MSY | 2h36 | co4 | $2,130
- 9:12PM-11:56PM | American (Envoy) | ORD-MSY | 2h44 | co4 | $2,130  LATE
- before noon (not eligible): UA 7:00AM $2,085, AA 8:05AM $2,130, WN 10:00AM $2,254, UA 10:35AM $2,386

### New Orleans -> Chicago, Mon Jan 18 — "prices currently high"; Google hint: "Travel on Jan 19 for $662"
- 7:01AM-9:45AM | United | MSY-ORD | 2h44 | co0 | $1,138
- 6:20AM-8:50AM | Southwest | MSY-MDW | 2h30 | co4 | $1,262
- 6:15PM-8:35PM | Southwest | MSY-MDW | 2h20 | co4 | $1,262
- 1:50PM-4:10PM | Southwest | MSY-MDW | 2h20 | co4 | $1,598
- 2:13PM-4:57PM | United | MSY-ORD | 2h44 | co4 | $1,656
- 10:30AM-1:15PM | United | MSY-ORD | 2h45 | co4 | $1,668
- 7:49AM-10:40AM | American (Republic) | MSY-ORD | 2h51 | co4 | $2,130
- 11:30AM-2:14PM | American (Envoy) | MSY-ORD | 2h44 | co4 | $2,130
- 7:17PM-10:00PM | American | MSY-ORD | 2h43 | co4 | $2,130

### Chicago -> New York (JFK/LGA/EWR), Fri Jan 15 — "prices currently typical", 66 nonstops, almost all $694
Eligible at $694 (all co4 unless noted): AA 12:11P-3:26P ORD-LGA; AA 12:06P-3:33P ORD-JFK; UA 12:40P-3:59P ORD-EWR (co0); UA Express 1:00P-4:24P ORD-LGA (co0); AA 1:12P-4:30P ORD-EWR; DL 1:25P-4:45P ORD-JFK (Endeavor); AA 1:44P-5:00P ORD-LGA; UA 2:00P-5:15P ORD-LGA (co0); UA 2:26P-5:45P ORD-EWR (co0); AA 2:44P-6:00P ORD-LGA; UA Express 3:00P-6:24P ORD-LGA (co0); UA 3:35P-6:54P ORD-EWR (co0); AA 3:44P-7:00P ORD-LGA; UA 4:00P-7:15P ORD-LGA (co0); AA 4:00P-7:30P ORD-JFK; AA 4:29P-7:45P ORD-LGA; UA 4:30P-7:50P ORD-EWR (co0); **WN 5:00P-8:10P MDW-LGA**; AA 5:10P-8:29P ORD-EWR; UA 6:00P-9:15P ORD-LGA (co0); UA 6:25P-9:45P ORD-EWR (co0); AA Eagle 6:29P-9:56P ORD-LGA; UA 6:30P-9:50P ORD-LGA (co0).
Higher: WN 12:25P-3:30P MDW-LGA $754; WN 2:10P-5:20P MDW-LGA $754; DL Shuttle ORD-LGA 12:00P/2:40P/5:45P $814; DL 6:00P-9:29P ORD-JFK $1,234.
Late (after 10 PM): AA/UA/DL/WN 7:20P onward, $694.

### New York -> Chicago, Mon Jan 18 — "prices currently typical", 66 nonstops, almost all $694 (dep >= 10 AM shown)
UA 12:25P-2:15P EWR-ORD (co0); UA 1:30P-3:17P EWR-ORD (co0); UA 2:15P-4:03P EWR-ORD (co0); AA 2:29P-4:13P EWR-ORD; AA 2:55P-4:54P JFK-ORD; AA 4:26P-6:29P LGA-ORD; AA 4:51P-6:55P JFK-ORD; AA 5:20P-7:19P EWR-ORD; UA 6:15P-8:08P EWR-ORD (co0); UA Express 7:25P-9:23P LGA-ORD (co0); DL 7:50P-9:52P JFK-ORD; AA 7:59P-9:50P LGA-ORD; UA 7:45P-9:32P EWR-ORD (co0).
Higher: WN 6:00P-7:35P LGA-MDW $754; WN 4:30P-6:05P LGA-MDW $814; DL Shuttle 2:55P-4:49P LGA-ORD $814; DL 7:29P-9:14P LGA-ORD $1,038; AA 12:00P/12:35P LGA-ORD $1,074; DL 5:00P-6:53P LGA-ORD $1,234.

### Chicago -> San Francisco (SFO), Fri Jan 15 — "typical"; all $846 ($211.50 pp)
UA 12:40P-3:35P (co0); AA 1:30P-4:26P; UA 1:30P-4:31P (co0); UA 2:33P-5:33P (co0); AA 2:55P-5:49P; UA 4:05P-7:05P (co0); UA 4:55P-7:55P (co0); AA 4:59P-7:56P; UA 6:05P-9:13P (co0); AA 6:50P-9:46P.
LATE (>10 PM PT): UA 8:15P-11:23P; AA 8:56P-11:52P; WN 9:40P-12:35A+1 (MDW-SFO).
Oakland/San Jose: only Southwest late-night nonstops (MDW-OAK 9:25P $848, MDW-SJC 8:45P $858; return OAK-MDW 11:45P $800) -> not eligible.

### San Francisco -> Chicago, Mon Jan 18 — "typical"
AA 2:42P-9:20P SFO-ORD co4 $798; UA 4:52P-11:15P (co0) $798; AA 5:28P-11:55P $798; UA 2:00P-8:35P (co0) $1,048; UA 12:26P-6:54P (co0) $1,191; AA 1:50P-8:24P $1,274; AA 9:00A-3:28P $1,274; AA 10:19A-4:54P $1,274; UA 8:15A-2:50P (co0) $919. Early AM and red-eyes $798.

## March 2027 weekend scan — round trip Fri->Sun, 4 adults, nonstop, best ELIGIBLE outbound (>=12PM, lands <=10PM) — total for 4 (per person in parens)
| City | Mar 5-7 | Mar 12-14 | Mar 19-21 | Mar 26-28 (Easter wknd) |
|---|---|---|---|---|
| New Orleans | $1,796 ($449) WN MDW 3:10P | **$1,740 ($435)** WN MDW 3:35P | $3,196 ($799) AA 4:03P | $2,320 ($580) WN 3:35P |
| New York | **$1,388 ($347)** many carriers | **$1,388 ($347)** | $1,528 ($382) | **$1,388 ($347)** DL |
| San Francisco | **$1,784 ($446)** AA | $1,800 ($450) AA | $2,068 ($517) AA | $1,959 ($490) AA |
Cheapest-of-any-flight for context (min all): NOLA 1,620 / 1,444 / 1,588 / 1,444; NYC 1,388 each; SFO 1,784 / 1,800 / 1,800 / 1,800.

## March one-way lists for the chosen weekends

### Chicago -> New Orleans, Fri Mar 12 ("high")
WN 9:40P-12:05A+1 MDW-MSY $722 LATE; AA 4:03P-6:33P ORD-MSY co4 $866; UA 8:20P-10:59P co0 $866 LATE; AA Eagle 9:52P-12:32A+1 $866 LATE; WN 3:35P-5:55P MDW-MSY co4 $1,018; UA 1:55P-4:42P (SkyWest) co0 $1,479.

### New Orleans -> Chicago, Sun Mar 14 ("high")
WN 5:00A-7:20A MSY-MDW co4 $722 (5 AM; this is the return behind Google's $1,740 / $435 pp round trip for Mar 12-14 with WN 3:35P out); WN 9:25P-11:45P MSY-MDW $1,038 LATE; WN 1:50P-4:10P $1,262; UA 2:18P-5:00P MSY-ORD $1,754; AA 11:09A-1:53P (Rep) $2,130; AA 7:18P-10:05P $2,130; UA 5:41P-8:35P (SkyWest) $2,370; UA 10:33A-1:15P $2,460.

### Chicago -> New York, Fri Mar 5 ("high"; 70 nonstops, 33 eligible; $694 almost all)
DL Shuttle 12:00P-3:13P ORD-LGA co4; UA 12:00P-3:13P ORD-LGA co0; UA 12:15P-3:27P ORD-EWR co0; WN 12:25P-3:30P MDW-LGA; AA 12:31P-3:58P ORD-JFK; UA Express 1:00P-4:24P; AA 1:11P-4:29P ORD-LGA; UA 1:20P-4:32P ORD-EWR; AA 1:21P-4:38P ORD-EWR; UA 2:00P-5:13P ORD-LGA; AA 2:00P-5:14P ORD-LGA; WN 2:10P-5:20P MDW-LGA; AA 2:59P-6:13P; AA 3:59P-7:29P ORD-JFK; AA 4:02P-7:21P; AA 4:57P-8:16P; WN 5:00P-8:10P MDW-LGA; AA 5:49P-9:07P ORD-EWR; AA 5:55P-9:13P; UA various 12:15P-6:29P (co0). All $694. Higher: DL 5:45P-9:10P ORD-JFK $994; DL Shuttle 2:50P-6:00P $1,038.

### New York -> Chicago, Sun Mar 7 ("high"; 68 nonstops; $694 almost all)
UA 12:05P-1:50P EWR-ORD co0; AA 12:59P-3:00P LGA-ORD; UA 1:05P-2:54P LGA-ORD co0; AA 1:55P-3:56P LGA-ORD; AA Eagle 2:23P-4:10P EWR-ORD; AA 2:59P-5:00P JFK-ORD; DL 3:50P-5:54P JFK-ORD; AA 3:59P-6:04P LGA-ORD; DL 4:30P-6:27P LGA-ORD; AA 5:13P-7:19P JFK-ORD; AA 5:18P-7:24P EWR-ORD; AA 5:29P-7:39P LGA-ORD; AA 7:19P-9:19P LGA-ORD; DL 7:50P-9:59P JFK-ORD; AA 7:59P-10:00P JFK-ORD; UA 6:18P-8:05P LGA-ORD co0; late 8:15P+ options. Higher: WN LGA-MDW 2:50P $834, 6:00P-7:35P $834; DL Shuttle 6:59P-8:49P $814.

### Chicago -> San Francisco, Fri Mar 5 ("typical"; all $846)
UA 12:40P-3:35P co0; AA 1:38P-4:34P; UA 1:43P-4:40P co0; UA 2:34P-5:32P co0; AA 3:18P-6:15P; UA 3:44P-6:47P co0; UA 4:44P-7:45P co0; AA 4:54P-7:52P; UA 6:25P-9:33P co0; AA 6:54P-9:53P. LATE: UA 8:17P-11:25P; WN 9:40P-12:35A+1; UA 9:55P-12:59A+1.

### San Francisco -> Chicago, Sun Mar 7 ("typical")
AA 8:02A-2:28P $938; AA 10:29A-4:59P $938; AA 12:15P-6:54P $938; UA 2:00P-8:25P co0 $938; UA 3:15P-9:40P co0 $938; AA 2:19P-8:59P $1,154; UA 12:42P-7:03P co0 $1,234; UA 4:53P-11:11P / AA 5:39P-11:55P $938 (late into ORD); red-eyes $938.
