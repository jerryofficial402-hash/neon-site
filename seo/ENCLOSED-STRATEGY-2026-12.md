# Enclosed Car Transport — Keyword Universe, SERP Research & SEO Architecture for Neon Auto Transport

**Prepared:** 4 Dec 2026 · **Market:** United States · **Site:** neonautotransport.com
**Status:** Research phase complete except third-party search volumes / KD (see §0). No pages have been changed yet.

---

## 0. Data sources, dates and limitations (read first)

| Source | What it gave | Date | Reliability |
|---|---|---|---|
| Google Search Console (neonautotransport.com, URL-prefix property) | 140+ real "enclosed" queries with impressions, clicks, average position, and which Neon page ranks | 90 days to ~1 Dec 2026, pulled 4 Dec 2026 | **Verified first-party** |
| Live Google SERPs (12 queries, `gl=us&hl=en&pws=0`, signed-out-style) | Top organic URLs, AI Overview presence, ads, People Also Ask, related searches | 4 Dec 2026 | **Verified, single snapshot.** Browser exits from Pakistan, so the local pack/Maps may differ from a US user; organic results use `gl=us` |
| Google Autocomplete (`suggestqueries.google.com`, `gl=us`) | 557 suggestion strings for 8 seeds × a–z | 4 Dec 2026 | Verified that people type these; **gives no volume** |
| Competitor pages (fetched directly or in browser) | Titles, word counts, headings, pricing claims, schema | 4 Dec 2026 | Verified where fetched. **Blocked:** uShip (Cloudflare 1009 country block), Passport Transport, Intercity Lines, Acertus, RoadRunner (403/503) |
| Navi Auto Transport public Car Shipping Cost Index (Aug–Oct 2026) and 181 Nexus city pages | Market price benchmarks, enclosed vs open ratio | Collected 2–3 Dec 2026 | Verified public data (competitor-published) |

**What is NOT in this report, and why:**
- **US monthly search volume, Keyword Difficulty, CPC, competition.** Neon has no Ahrefs/Semrush access, and the OpenSEO account (DataForSEO-backed) has **3 credits left** (checked 4 Dec 2026) — not enough for a keyword-metrics or SERP call. Per the brief, **no volume or KD is estimated or invented.** Every volume/KD cell below says *n/a*.
- **Competitor traffic, referring domains, ranking-keyword counts** — same reason (needs a paid backlink/keyword database).

**How to fill the gap (pick one):**
1. Add OpenSEO credits, then run `get_keyword_metrics` on the ~180 keywords in Appendix A (one call) and `get_serp_results` for anything not already checked. I can do this in one pass.
2. Or export from Ahrefs/Semrush: *Keywords Explorer → US →* the Appendix A list (volume, KD, CPC, SERP features, parent topic), and *Site Explorer → organic keywords* for montway.com/enclosed-auto-transport, move.org/best-enclosed-car-shipping-companies, reliablecarriers.com, intercitylines.com, passporttransport.com.
3. Or Google Keyword Planner (free with a Google Ads account): gives volume **ranges** and Google Ads competition/CPC — not organic KD.

**Until then, demand is ranked with a clearly labelled proxy:** Neon's own GSC impressions (how often Google already shows Neon for the query) + live SERP intent + current position. This is real data, but it reflects Neon's visibility, not total market volume.

---

## 1. Executive summary — the 7 findings that matter

1. **Neon already ranks #16.8 for "enclosed car transport" — with the wrong page.** 393 of 401 impressions (90 days) go to the **homepage**, not `/services/enclosed-auto-transport/`. Across all "enclosed" queries the homepage takes **939 of 1,377 impressions (pos 30.9)**; the dedicated enclosed page gets **49 (pos 43.6)**. Google currently sees the homepage as Neon's most relevant enclosed page. Fixing the pillar page and pointing internal links at it is the single biggest quick win.
2. **The three core terms share one SERP.** "enclosed car transport", "enclosed auto transport" and "enclosed car shipping" return the same domains (Montway, Reliable Carriers, uShip, Reddit, Move.org, Intercity, Acertus) → **one pillar page** targets all three. No separate pages for synonyms.
3. **"Best enclosed … companies" is a different SERP** (CarTalk, Move.org, U.S. News, CarHaulDirect listicles + Reddit + YouTube) → needs its **own** comparison-style page, written honestly (a broker ranking itself #1 is a trust risk; see §4).
4. **Classic car transport is a gap.** Its SERP is dedicated classic pages (Hemmings, U.S. News, American Collectors, Montway classic, Onyx). Neon has **no classic page**.
5. **The open-vs-enclosed page is thin (434 words) and carries an `AggregateRating` schema** that Google's review-snippet policy does not allow on that kind of page. The SERP is informational (Reddit, Passport, Move.org, forums, Quora) and every query here shows an **AI Overview**.
6. **Neon's enclosed pricing is inconsistent and below market.** Site says enclosed costs 30–50% more (cost page), 40–55% and 30–60% (enclosed page); market evidence says **~40–60%** (Montway "40% more", Easy Car Shipping "40–60%", Navi index "40–70%", Nexus city pages average **×1.56**). The enclosed page also calls Virginia→Florida "under 500 miles" (~900 mi) and lists open prices that contradict the cost page. AI Overviews and buyers penalise contradictions.
7. **Every one of the 12 priority SERPs shows a Google AI Overview, and 11 of 12 show no ads** (organic-led market). Reddit ranks top-3 on most enclosed queries — community presence matters for both Google and AI answers.

---

## 2. Neon's current position (GSC, 90 days, US + all countries)

### 2.1 Top "enclosed" queries Neon already appears for

| Query | Impr. | Clicks | Avg pos | Page Google uses | Read |
|---|---|---|---|---|---|
| enclosed car transport | 401 | 0 | **17.2** | Homepage (393) | Page-2 top; wrong page |
| enclosed auto transport | 123 | 0 | 32.8 | mixed | Core |
| enclosed car shipping | 93 | 0 | 44.6 | mixed | Core |
| enclosed car shipping cost | 40 | 0 | 67.9 | cost-calculator | Cost cluster weak |
| enclosed auto transport cost | 32 | 0 | 63.0 | — | Cost |
| enclosed car shipping rates | 27 | 0 | 54.7 | — | Cost |
| enclosed car transport cost | 27 | 0 | 73.9 | — | Cost |
| enclosed vehicle transport | 26 | 0 | 49.2 | — | Core synonym |
| enclosed auto transport sunrise / plantation / weston / lombard | 24 / 6 / 5 / 17 | 0 | 43–80 | — | Branded/local competitor names (South FL, Lombard IL) — **not targets** |
| best enclosed car shipping companies | 23 | 0 | 32.7 | best-car-shipping-companies | Best-companies cluster |
| enclosed auto transport companies | 23 | 0 | 63.8 | — | Core/companies |
| enclosed car shipping services / companies | 19 / 19 | 0 | 35.7 / 39.4 | — | Core |
| enclosed vehicle transportation | 18 | 0 | 19.4 | — | Core synonym |
| enclosed car shipping new york / transport new york | 15 / 10 | 0 | 38.9 / 38.5 | new-york-car-shipping | State |
| enclosed car delivery service | 14 | 0 | 24.3 | — | Core |
| enclosed classic car transport | 14 | 0 | 24.4 | — | **Classic (no page)** |
| enclosed car transport cost per mile | 8 | 0 | 56.6 | — | Cost |
| enclosed car transport florida | 7 | 0 | 25.3 | — | State |
| how much cheaper is open transport compared to enclosed? | 6 | 0 | 10.2 | — | Comparison/AI |
| nationwide enclosed auto transport | 6 | 0 | 18.7 | — | Core |
| enclosed … texas (7 variants) | ~15 | 0 | 13–24 | — | State |
| single car enclosed transport | 3 | 0 | 60.0 | — | Equipment |
| luxury car enclosed transport / exotic enclosed | 2 / 2 | 0 | 23 / 43 | — | Luxury/exotic |

Totals for queries containing "enclosed": **1,377 impressions, 1 click, avg pos 35.4**.

### 2.2 Neon pages in this topic

| URL | Words | Status | Problems |
|---|---|---|---|
| `/services/enclosed-auto-transport/` (pillar candidate) | 2,805 | Indexed, 49 enclosed impr. | Title targets "Enclosed **Auto** Transport | Luxury & Classic…" (misses "car transport", the biggest query); price table contradicts cost page; "Under 500 miles: VA to FL"; premium stated as ~40–55% **and** 30–60% |
| `/compare/open-vs-enclosed/` | 434 | Indexed | Thin; `AggregateRating` (5.0/47) + `Offer`, `GovernmentOrganization` schema on a comparison page |
| `/blog/open-vs-enclosed-auto-transport/` | 853 | 301 → compare (vercel.json) | Fine (consolidated) |
| `/services/luxury-car-shipping/` | 864 | Indexed | Thin vs exotic SERP; generic "tips" sections |
| `/routes/california-to-texas-enclosed/` | 1,151 | Indexed, 1 impr (pos 68) | Only enclosed route page; unvalidated demand |
| `/services/expedited-auto-transport/`, `/services/door-to-door-car-shipping/` | 805 / 1,737 | Indexed | Supporting; link to pillar |
| `/insurance/` | ~1,250 | Indexed | Supporting (broker vs carrier insurance explained) |
| Classic / antique / collector page | — | **Missing** | Gap |

---

## 3. Live SERP analysis (Google US, 4 Dec 2026)

All 12 SERPs showed an **AI Overview**. Ads: 0 on 11 of 12 (1 "Sponsored" on "best enclosed car transport companies").

| # | Query | Top organic (in order) | Google prefers | One page or own page? |
|---|---|---|---|---|
| 1 | enclosed car transport | reliablecarriers.com/fleet · montway.com/enclosed-auto-transport · reddit r/AutoTransport · move.org/best-enclosed… · uship.com/vehicles/enclosed-auto-transport · intercitylines.com · runbuggy.com/open-vs-enclosed | Service pages + 1 listicle + Reddit | **Pillar** |
| 2 | enclosed auto transport | montway · reliablecarriers · reddit · uship · acertusdelivers.com/enclosed-car-shipping · move.org | Same as #1 | **Pillar** |
| 3 | enclosed car shipping | montway · reliablecarriers · uship · reddit · move.org · intercity · acertus · cartalk · easycarshipping | Same as #1 | **Pillar** |
| 4 | best enclosed car transport companies | reddit · cartalk/best-enclosed… · reliablecarriers · cars.usnews.com/best-car-shipping · montway · carhauldirect/best-enclosed… · move.org · YouTube | Listicles + Reddit + brands | **Own page** |
| 5 | best enclosed auto transport companies | cartalk · reddit · reliablecarriers · usnews · move.org · montway · transportvibe | Same as #4 | Same page as #4 |
| 6 | enclosed car transport cost | uship · passporttransport.com/how-much-does-enclosed-car-transport-cost · nexusautotransport.com/car-shipping-calculator · reddit · montway · easycarshipping cost · move.org/vehicle-transport-costs · transportvibe open-vs-enclosed cost · roadrunner enclosed | Mixed: dedicated cost articles + calculators + service pages | **Own cost page** (supported by pillar cost section) |
| 7 | enclosed car shipping companies | reliablecarriers · montway · reddit · move.org · cartalk · intercity · uship | Closer to #1 than #4 | **Pillar** (+ link to #4) |
| 8 | enclosed car shipping quotes | montway · reliablecarriers · uship · intercity · nexus calculator · directconnect · cars.com · schumacher | Service + quote/calculator | **Pillar** (quote form above the fold) |
| 9 | luxury car enclosed transport | reliablecarriers · montway · intercitylines.com/exotic-car-transport · reddit · easycarshipping exotic · moveauto enclosed-exotic · autoexpress123 · jplogistics · exoticknights | Exotic/luxury service pages | **Luxury & exotic page** |
| 10 | classic car enclosed transport | reliablecarriers/fleet · hemmings.com/ship-your-car · reddit r/classiccars · usnews best classic · americancollectors guide · montway/classic-cars · onyx classic · mileautotransport classic cost · uship blog | Dedicated classic pages + collector publishers | **New classic page** |
| 11 | enclosed car transport near me | montway · reliablecarriers · intercity · pilottransport · yelp · abcautoshipping (Tulsa) · a1autotransport (Tulsa) · passport · uship + Places block | National service pages + local pack | **Pillar** (no "near me" pages) |
| 12 | enclosed vs open car transport | reddit · passport · move.org/open-vs-enclosed · m3post forum · runbuggy · quora · pickuptrucktalk | Informational + forums | **Compare page** |

**People Also Ask (repeated across SERPs):** How much does it cost to transport a car enclosed? · Is enclosed car transport worth it? · What is the best enclosed car transport company? · Is open or enclosed car transport cheaper? · How much does it typically cost to ship a car 1000 miles? · How much does it cost to transport a luxury car? · How much does it cost to transport a classic car? · What is the best way to transport a classic car? · What is considered an enclosed vehicle? · Is Montway or Sherpa better? · Can you put a car in an enclosed cargo trailer? *(DIY — not a target)*

**Related searches:** enclosed car transport cost · single car enclosed transport · enclosed car transport companies · enclosed car transport reviews · enclosed car transport near me · best enclosed car transport companies · *(for sale / trailer — equipment buyers, not targets)*

### 3.1 What winning pages do (and Neon can beat)

| Competitor page | Words | What works | Weakness Neon can exploit |
|---|---|---|---|
| montway.com/enclosed-auto-transport | ~1,400 (rendered) | Brand, reviews, quote widget, "40% more" stated plainly | No price table by distance; generic |
| reliablecarriers.com (home, /fleet) | ~540 | Real carrier: "North America's largest enclosed auto transport company", 60+ yrs, fleet photos | Thin text, no pricing; Neon cannot claim carrier/fleet experience — compete on **transparent pricing + process**, not fleet |
| move.org/best-enclosed-car-shipping-companies | ~6,860 | Comparison table, methodology, FAQ, ItemList schema | Affiliate-style; Neon can't out-review Move.org — aim to be **listed/cited** by it (off-page, §10) |
| cartalk.com/best-enclosed-auto-transport-companies | ~2,440 | Six named brands, "cost of shipping enclosed" section | No route-level prices |
| carhauldirect.com/best-enclosed-car-transport-companies | ~2,680 | Broker ranks itself #1 ("CHD leads 2026") and still ranks | Shows the format is tolerated, but it is a trust risk; Neon should disclose and stay factual |
| easycarshipping.com/enclosed-auto-transport | ~2,500 | "40–60% more", classics/exotics in H1 | No schema, no headings structure |
| move.org/open-vs-enclosed-car-shipping | ~1,950 | "At a glance", "When should I use enclosed", FAQ | No numbers by distance |
| runbuggy.com/open-vs-enclosed-car-shipping | ~865 | Ranks with short content | Thin — Neon's expanded compare page can beat it |

---

## 4. Keyword universe & clusters (with one-page-per-intent decisions)

Volume/KD = *n/a* until §0 is resolved. "GSC" = Neon's 90-day impressions / avg position.

| # | Cluster | Primary keyword | Secondary / semantic | GSC evidence | SERP | Decision & URL | Priority |
|---|---|---|---|---|---|---|---|
| 1 | Core enclosed transport (pillar) | enclosed car transport | enclosed auto transport, enclosed car shipping, enclosed vehicle transport/shipping/transportation, enclosed automobile transport, enclosed car shipping services/companies, enclosed car carrier, enclosed car haulers, covered car transport, nationwide enclosed auto transport, enclosed car transport near me, enclosed car delivery service | 401 @17.2; 123 @32.8; 93 @44.6; +~150 long tail | Same domains for all → one intent | **One page:** `/services/enclosed-auto-transport/` (keep URL; retitle) | **P1** |
| 2 | Enclosed pricing | enclosed car transport cost | enclosed car shipping cost/rates/prices, enclosed auto transport cost, cost per mile, how much does enclosed car shipping cost, enclosed vs open cost, cost of enclosed car transport, enclosed car shipping estimate/calculator | ~170 impr @55–75 | Dedicated cost articles + calculators | **New** `/enclosed-car-shipping-cost/`; pillar keeps a short cost table linking to it | **P1** |
| 3 | Quotes / transactional | enclosed car shipping quotes | enclosed auto transport quote(s), instant quote, book/schedule enclosed | ~25 impr | Service + calculator | **Pillar** (form + "get enclosed quote" CTA); calculator gets an "Enclosed" default via `?transport=enclosed` | P1 (on-page) |
| 4 | Best companies | best enclosed car transport companies | best enclosed auto transport companies, best enclosed car shipping company, top rated enclosed auto transport, enclosed car transport reviews, … reddit | ~35 impr @25–63 | Listicles + Reddit | **New** `/best-enclosed-car-transport-companies/` — honest "how to choose + compared" guide (disclose Neon is a broker; criteria, not self-awarded #1) | P2 |
| 5 | Open vs enclosed | open vs enclosed car transport | enclosed vs open auto transport/car shipping, open or enclosed, is enclosed worth it, how much cheaper is open, difference between open and enclosed | ~15 impr, 1 @10 | Informational + forums; AI Overview | **Expand** `/compare/open-vs-enclosed/`; remove AggregateRating/Offer schema | **P1** |
| 6 | Classic / antique / collector | classic car transport | classic car enclosed transport, classic car shipping, antique car transport, vintage car shipping, collector car transport, classic car transport cost, best classic car transport companies, classic and muscle car transport | 14 @24.4 | Dedicated classic pages | **New** `/services/classic-car-shipping/` | **P1–P2** |
| 7 | Luxury / exotic / sports | exotic car transport | luxury car transport, luxury car enclosed transport, enclosed exotic car transport, supercar transport, sports car shipping, high-value vehicle transport, luxury car transport cost | ~6 impr | Exotic service pages | **Expand** `/services/luxury-car-shipping/` → "Luxury & Exotic Car Transport" (keep URL) | P2 |
| 8 | Brand-specific (Porsche, Ferrari, Lamborghini, Corvette, Tesla…) | — | — | 0 | Not checked | **No pages now.** Validate volume first; most brand queries are low and served by the exotic page. Add a "Brands we ship" section with real examples only | P4 |
| 9 | Equipment & method | single car enclosed transport | hard-sided vs soft-sided, liftgate, low-clearance, climate-controlled, multi-car enclosed, white-glove | 3 @60 | Related search only | **Sections on pillar** (H2 "Types of enclosed trailers" exists) — no separate pages | P2 (on-page) |
| 10 | Door-to-door / expedited enclosed | door to door enclosed car transport | expedited enclosed, can I expedite enclosed | 1–2 | — | **Sections + links** to existing `/services/door-to-door-car-shipping/` and `/services/expedited-auto-transport/` | P3 |
| 11 | Insurance & safety | enclosed car transport insurance | is enclosed safer, cargo coverage, high-value declared value, broker vs carrier | — | — | **Section on pillar** + link to `/insurance/` | P2 (on-page) |
| 12 | Preparation | how to prepare a car for enclosed transport | luxury/classic prep checklist | — | — | **Section on pillar** (exists) + classic page checklist | P3 |
| 13 | State enclosed | enclosed car transport florida / texas / new york / california | enclosed car shipping in texas, ny enclosed car transport, los angeles enclosed | FL 7 @25 · TX ~15 @13–24 · NY ~30 @38 · CA 3 | Not checked | **No new pages yet.** Add an "Enclosed transport in [state]" section (real routes, prices, local concerns e.g. salt, hurricanes) to existing state pages; validate volume before standalone pages | P3 |
| 14 | City enclosed | enclosed car transport los angeles / dallas / phoenix | — | 1 each | — | **No pages.** Mention on city pages only where the city page is already strong | P4 |
| 15 | Routes / cross-country | cross country enclosed car transport | enclosed car transport california to texas, ny to florida … | 0–1 | Not checked | Keep `/routes/california-to-texas-enclosed/`; add an enclosed price row to existing open route pages instead of new enclosed route pages. Validate before building more | P3 |
| 16 | Motorcycle enclosed | enclosed car transport and motorcycle shipping | enclosed motorcycle transport | autocomplete only | — | Covered by motorcycle service page; link | P4 |

**Excluded on purpose:** UK/Australia/NZ/Canada strings from autocomplete (Sydney, Melbourne, Perth, Bedfordshire, Kent…), equipment-buyer terms (enclosed car trailer for sale, hauler for sale, rental, jobs, owner-operator, dimensions), DIY ("can you put a car in an enclosed cargo trailer"), and branded competitor-name queries (Sunrise/Plantation/Weston/Lombard "enclosed auto transport" — appear to be named businesses).

**Spelling variants seen in GSC:** "enclosed car transporrt" (4), "enclosed car shippping" (2), "califonia auto transport" — Google maps these to the main terms; **no separate targeting**.

---

## 5. Recommended architecture (pillar & clusters)

```
/services/enclosed-auto-transport/            PILLAR  "Enclosed Car Transport"
 ├─ /enclosed-car-shipping-cost/              NEW     cost & per-mile, by distance/vehicle/season
 ├─ /compare/open-vs-enclosed/                EXPAND  decision guide
 ├─ /best-enclosed-car-transport-companies/   NEW     how to choose + compared (honest)
 ├─ /services/classic-car-shipping/           NEW     classic, antique, collector
 ├─ /services/luxury-car-shipping/            EXPAND  luxury & exotic (keep URL)
 ├─ /insurance/                               LINK    broker vs carrier coverage
 ├─ /services/expedited-auto-transport/       LINK
 ├─ /services/door-to-door-car-shipping/      LINK
 └─ /routes/california-to-texas-enclosed/     KEEP    (only route page until demand is validated)
Homepage → pillar with anchor "enclosed car transport" (fixes the homepage absorbing the query)
```

### 5.1 Page specs

**A. Pillar — `/services/enclosed-auto-transport/` (rework, keep URL)**
- **Title:** Enclosed Car Transport: Cost, Trailers & Quotes | Neon *(≤60)*
- **H1:** Enclosed Car Transport & Auto Shipping
- **Primary:** enclosed car transport · **Secondary:** enclosed auto transport, enclosed car shipping, enclosed vehicle transport, covered car transport, enclosed car carrier, nationwide/near me
- **Intent:** commercial · **Length:** keep ~2,500–3,000 (SERP leaders 1,400–2,500 + Neon's extra price data); cut repetition rather than add
- **Structure:** Quick Answer (cost range, % premium, transit, who it's for — 50–70 words, AI-citable) → Get an enclosed quote (form defaults to enclosed) → What enclosed transport is (hard vs soft sided, liftgate, single vs multi-car) → **Enclosed cost by distance** (one table consistent with cost page; link to cost page) → When enclosed is worth it / which vehicles → How it works with Neon (broker vs carrier explained) → Insurance & declared value → Preparing the car → Routes we often move enclosed (links) → Open vs enclosed summary (link) → FAQs (only questions not answered on the cost/compare pages)
- **Schema:** Service (provider = Organization, areaServed US), BreadcrumbList, FAQPage (visible FAQs only). No AggregateRating unless the page shows first-party reviews that meet Google's policy
- **Links in:** homepage ("enclosed car transport"), services hub, cost page, compare page, luxury, classic, state pages with enclosed sections
- **CTA:** form in hero + after cost table + end · **Goal:** enclosed quote requests

**B. NEW `/enclosed-car-shipping-cost/`**
- **Title:** Enclosed Car Shipping Cost (2026): Price per Mile & Examples · **H1:** How Much Does Enclosed Car Shipping Cost?
- **Primary:** enclosed car transport cost · **Secondary:** enclosed car shipping rates/prices, cost per mile, enclosed vs open cost, luxury/classic transport cost
- **Content:** Quick Answer → cost by distance (open vs enclosed side by side) → per mile → by vehicle (sedan / SUV / exotic low-clearance / classic non-runner) → hard- vs soft-sided and liftgate surcharges → season → 6–8 real route examples (linked) → what makes quotes differ / low-ball warning → FAQs
- **Schema:** Article (dateModified), BreadcrumbList, FAQPage · **Length:** ~1,500–2,000 (Passport/move.org-type articles)

**C. EXPAND `/compare/open-vs-enclosed/`** (434 → ~1,500)
- **Title:** Open vs Enclosed Car Transport: Cost, Risk & When It's Worth It
- **Content:** At-a-glance table → price difference by distance (same numbers as cost page) → real risks of open transport (weather, road debris, low clearance) stated without exaggeration → decision checklist (car value, ground clearance, season/salt routes, convertibles/soft tops) → "is enclosed worth it?" with worked examples → FAQs
- **Schema fix:** remove `AggregateRating`, `Offer`, `GovernmentOrganization`, `EducationalOccupationalCredential` from this page; keep Article/WebPage + BreadcrumbList + FAQPage

**D. NEW `/services/classic-car-shipping/`**
- **Title:** Classic Car Shipping: Enclosed Transport for Collector Cars | Neon · **H1:** Classic & Collector Car Shipping
- **Secondary:** antique, vintage, collector, muscle car transport, classic car transport cost, best way to transport a classic car
- **Content:** cost (non-running/winch, low clearance, soft-sided vs hard-sided) → choosing a carrier (agreed/declared value, collector insurance vs cargo cover) → preparation checklist (fluids, battery, photos, loose trim) → shipping to/from auctions & shows (factual, no partnerships claimed) → FAQs
- **Schema:** Service, BreadcrumbList, FAQPage · **Length:** ~1,500

**E. EXPAND `/services/luxury-car-shipping/`** (864 → ~1,400) — retitle "Luxury & Exotic Car Transport"; low-clearance/liftgate, single-car enclosed, declared value, dealer/auction deliveries; remove generic "tips" filler.

**F. NEW `/best-enclosed-car-transport-companies/`** — *write last.* "How to choose an enclosed car transport company" + factual comparison of publicly verifiable facts (carrier vs broker, deposit policy, insurance minimums, FMCSA authority, typical enclosed premium) for the brands Google shows (Montway, Reliable Carriers, Intercity Lines, uShip marketplace, Sherpa) and Neon, with a clear disclosure. No star ratings for competitors; no self-awarded "#1". Neon already has honest compare pages (neon-vs-montway, neon-vs-nexus) — reuse that tone.

---

## 6. Pricing — fix before writing new pages

| Source | Enclosed vs open |
|---|---|
| Neon cost page (3 Dec) | 30–50% |
| Neon enclosed page | "~40–55%" table **and** "30–60%" text |
| Montway enclosed page | ~40% more |
| Move.org open-vs-enclosed | ~40% more |
| Easy Car Shipping | 40–60% more |
| Navi cost index (booked, Aug–Oct 2026) | typically 40–70% |
| Nexus 181 city pages | ×1.56 average (×1.43–×1.86) |

**Recommendation (owner decision):** state **"usually 40–60% more than open"** site-wide, and use one enclosed price table on the pillar, cost page and compare page. The current 30–50% under-promises against what carriers charge, and the enclosed page's open prices contradict the cost page. Also fix "Under 500 miles: VA to FL" (VA→FL ≈ 900+ miles).

---

## 7. Location & route strategy

- **No mass enclosed state/city/route pages.** GSC shows only single-digit impressions per state/city enclosed query, and no volume data exists yet.
- **Do now:** an "Enclosed transport in [state]" section (real prices, local reasons — salt-belt winters in NY/MI/IL, hurricanes in FL, heat/sun in TX/AZ, Hawaii/Alaska ports) on the strongest existing state pages: **New York** (~30 enclosed impr), **Texas** (~15), **Florida** (7), **California** (3). Add an enclosed price row to existing open route pages.
- **Validate later** (needs volume): FL↔NY, CA↔TX (page exists), CA↔NY, CA↔FL, NY↔FL snowbird enclosed, and collector markets (Scottsdale, Monterey/Pebble Beach, Palm Beach) around auction/show calendars.

---

## 8. Technical / on-page checklist (developer-ready)

1. Pillar: new title/H1/meta; one H1 (currently in hero `nx-ihero-title` — keep only one); Quick Answer block; enclosed default on the quote form; dateModified.
2. Homepage: one contextual link "enclosed car transport" → pillar in the services section (protected page — single small change).
3. Compare page: remove `AggregateRating`/`Offer`/`GovernmentOrganization`/`EducationalOccupationalCredential` JSON-LD.
4. Price consistency script: grep all pages for enclosed premium wording and open price tables; align to the chosen numbers.
5. New pages: canonical self, in `sitemap.xml` with lastmod, `.md` copy (site convention), breadcrumb, internal links from pillar and services hub, IndexNow + GSC "Request indexing".
6. Schema per page: Service (pillar, classic, luxury), Article (cost, compare, best-companies), BreadcrumbList everywhere, FAQPage only for visible FAQs (note: Google shows FAQ rich results only for authoritative government/health sites, but the markup is still valid for understanding).
7. No `LocalBusiness` on service pages (Neon's Woodbridge/Live Oak offices are for their own pages only).
8. Images: real equipment photos only if licensed; descriptive alt text; width/height set (site already does this).

---

## 9. Semantic SEO & E-E-A-T

- **Entities to cover accurately:** enclosed car carrier (hard-sided, soft-sided/curtain), hydraulic liftgate, single-car vs multi-car enclosed trailer, ground clearance/low-clearance loading, Bill of Lading and condition inspection, cargo insurance vs carrier liability, declared/agreed value, broker vs motor carrier, FMCSA registration, USDOT & MC numbers, carrier vetting (SAFER), salt-belt winter routes.
- **Broker vs carrier — say it plainly:** Neon (MC 1703787, USDOT 4355879) is a **licensed broker**: it books a vetted motor carrier; the carrier physically moves the car and carries the cargo insurance. Never imply Neon owns trucks or a fleet.
- **Do not claim:** fleet size, years in business (founded 2025), partnerships with auction houses/brands, guaranteed dates, reviews not on Google, insurance amounts beyond what each carrier actually carries.
- **Experience signals Neon can genuinely show:** real enclosed shipments (photos with permission, route, car type, days), the owner/dispatcher's name on the pillar ("Reviewed by"), how carriers are checked, published price methodology.

---

## 10. Off-page & authority

- **Comparison/review sites that rank for "best enclosed":** Move.org, CarTalk, U.S. News, CarHaulDirect, TransportVibe — request inclusion/review (they list brokers); getting cited there also feeds AI answers.
- **Collector & classic community:** Hemmings (ranks for classic transport), American Collectors Insurance (guide ranks), Hagerty (autocomplete "hagerty classic car transport"), club newsletters, Cars & Coffee/show organisers in VA/DC — sponsorship or useful guides, not paid links.
- **Reddit:** r/AutoTransport and r/classiccars rank top-3 on most enclosed SERPs. Answer questions as Neon staff with disclosure; never astroturf.
- **Linkable assets:** (1) Enclosed vs open price study from Neon's own quotes (once there are enough), (2) Classic car shipping checklist PDF, (3) Winter salt-route guide for enclosed shipping.
- Existing plan: `seo/BACKLINK-PLAN.md` — add these targets there.

---

## 11. AI search (Google AI Overviews, ChatGPT, Perplexity, Copilot)

- All 12 enclosed SERPs show an AI Overview; Neon's GSC Generative-AI report (3 Dec) shows AI clicks convert ~10× better than normal results.
- **Do:** 50–70-word Quick Answers with numbers on pillar, cost, compare and classic pages; one consistent premium figure site-wide; visible "Last updated"; tables with distance/price/transit; FAQ wording that matches PAA questions exactly (§3).
- **Already in place:** robots.txt allows Googlebot, Google-Extended, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot; `llms.txt` live; IndexNow for Bing/Copilot/ChatGPT search.
- **Add:** the new enclosed pages to `llms.txt`; brand mentions on review/comparison sites and Reddit (AI systems cite those heavily for "best company" questions).
- No ranking promises — AI citation follows the organic and mention signals above.

---

## 12. Priority list (proxy-scored) & roadmap

**Scoring (until volume/KD exist):** Opportunity = Commercial intent (1–3) × Feasibility from current GSC position (pos ≤20 = 3, 21–40 = 2, >40 or none = 1) × Demand proxy (GSC impr ≥100 = 3, 20–99 = 2, <20 = 1) × Page fit (exists 1.0 / needs new 0.8). Re-score with real volume when §0 is resolved.

| Rank | Keyword / cluster | Target URL | Score inputs (intent·feas·demand) | Action |
|---|---|---|---|---|
| 1 | enclosed car transport | pillar | 3·3·3 | Rework pillar + homepage link |
| 2 | enclosed auto transport | pillar | 3·2·3 | same |
| 3 | enclosed car shipping | pillar | 3·1·2 | same |
| 4 | enclosed vehicle transport(ation) | pillar | 3·3·2 | same |
| 5 | enclosed car shipping services / companies | pillar | 3·2·2 | same |
| 6 | enclosed car transport cost / rates / prices | new cost page | 3·1·3 | build |
| 7 | how much cheaper is open vs enclosed / is enclosed worth it | compare | 2·3·1 | expand |
| 8 | enclosed classic car transport | new classic page | 3·2·1 | build |
| 9 | best enclosed car shipping companies | new best page | 3·2·2 | build last |
| 10 | nationwide enclosed auto transport | pillar | 3·3·1 | on-page |
| 11 | enclosed car delivery service | pillar | 3·2·1 | on-page |
| 12 | enclosed car transport texas (variants) | Texas page section | 3·3·1 | section |
| 13 | enclosed car transport florida | Florida page section | 3·2·1 | section |
| 14 | enclosed car shipping new york | NY page section | 3·2·2 | section |
| 15 | luxury / exotic enclosed transport | luxury page | 3·2·1 | expand |

*(A full Top-50 with volume/KD needs §0 data; Appendix A lists the candidates.)*

**Stage 1 — first 30 days (quick wins)**
1. Owner decision on enclosed premium (§6) → align numbers site-wide.
2. Pillar rework (title/H1/Quick Answer/cost table/form default/FAQs) + homepage link.
3. Compare page expansion + schema cleanup.
4. Request indexing, IndexNow; baseline in PAGE-TRACKER; check at 14 and 28 days.

**Stage 2 — days 31–60**
5. New enclosed cost page.
6. New classic car shipping page.
7. Enclosed sections on NY, TX, FL, CA state pages.

**Stage 3 — days 61–90**
8. Luxury & exotic page expansion.
9. Best-enclosed-companies guide (honest format).
10. Validate route demand (with volume data) before any new enclosed route page.

**Stage 4 — 3–6 months**
11. Off-page: comparison-site inclusion, collector publications, Reddit presence.
12. Original data: enclosed vs open price study from Neon quotes.
13. Re-score with volume/KD; expand only clusters with proven demand.

---

## Appendix A — keyword list to send for metrics (US)

enclosed car transport · enclosed auto transport · enclosed car shipping · enclosed vehicle transport · enclosed vehicle shipping · enclosed vehicle transportation · enclosed automobile transport · enclosed auto shipping · enclosed car transportation · enclosed car haulers · enclosed car carrier · enclosed auto transport services · enclosed car shipping services · enclosed car transport service · enclosed car delivery service · covered car transport · covered auto transport · nationwide enclosed auto transport · enclosed car transport near me · enclosed auto transport near me · enclosed car shipping near me · enclosed car transport companies · enclosed auto transport companies · enclosed car shipping companies · enclosed vehicle transport companies · enclosed car hauling companies · best enclosed car transport companies · best enclosed auto transport companies · best enclosed car shipping companies · best enclosed car shipping company · top rated enclosed auto transport · enclosed car transport reviews · enclosed car transport cost · enclosed auto transport cost · enclosed car shipping cost · enclosed vehicle transport cost · enclosed car shipping rates · enclosed car transport rates · enclosed car shipping prices · enclosed car transport price · enclosed car transport cost per mile · enclosed car shipping cost per mile · enclosed car shipping cost calculator · enclosed car shipping estimate · how much does enclosed car shipping cost · how much does enclosed car transport cost · enclosed car shipping quotes · enclosed auto transport quote · enclosed vehicle transport quotes · open vs enclosed car transport · enclosed vs open auto transport · open vs enclosed car shipping · open or enclosed car transport · is enclosed car shipping worth it · single car enclosed transport · hard sided enclosed car transport · soft sided enclosed car transport · enclosed car transport liftgate · door to door enclosed car transport · expedited enclosed car shipping · enclosed car transport cross country · enclosed car shipping usa · enclosed car transport florida · enclosed auto transport florida · enclosed car transport texas · enclosed car shipping texas · enclosed car transport new york · enclosed car shipping new york · enclosed car transport california · enclosed car transport los angeles · classic car transport · classic car shipping · classic car enclosed transport · classic car transport cost · classic car transport companies · best classic car transport companies · antique car transport · antique car transport companies · vintage car shipping · collector car transport · collector car transport companies · classic and muscle car transport · exotic car transport · exotic car transport companies · best exotic car transport companies · exotic car transport cost · enclosed exotic car transport · luxury car transport · luxury car transport cost · enclosed luxury car transport · luxury car enclosed transport · sports car transport · supercar transport · high value vehicle transport · race car transport · show car transport · porsche transport · ferrari transport · lamborghini transport · corvette transport · tesla enclosed transport · motorcycle enclosed transport

## Appendix B — raw evidence

- GSC exports: queries containing "enclosed" (90 days), pages for those queries, page split for "enclosed car transport" — pulled 4 Dec 2026 from Search Console UI.
- SERP snapshots: 12 queries, 4 Dec 2026 (§3).
- Autocomplete: 557 strings for seeds enclosed car transport / auto transport / car shipping / vehicle transport, covered car transport, exotic/classic/luxury car transport (a–z).
- Competitor page facts: §3.1 (fetched 4 Dec 2026).
