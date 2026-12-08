# Neon — Page Tracker (SEO / GEO)

Har page jis par kaam hota hai, yahan darj hota hai: **pehle ke numbers → kya badla → index request → 2 aur 4 hafte baad nateeja.**
Aakhri update: **19 Nov 2026**. Search Console data 16 Nov tak ka hai (Google ~2-3 din peeche chalta hai).

Numbers ka matlab: **Clicks / Impressions / Position** (Google Search Console, pichle 90 din: 18 Aug – 16 Nov 2026).
Position 1–10 = Google ka page 1, 11–20 = page 2, 50 = page 5.

---

## 1. Kaam karne ka tareeqa (har page ke liye yahi steps)

1. **Baseline:** page ke 90-din aur 28-din ke clicks, impressions, position yahan likhna. Lead tracking (19 Nov se) se us page ki leads bhi.
2. **Kaam:** sirf ek page. Asli maloomat add karna, title/description behtar karna. URL **kabhi nahi** badalna.
3. **Aap ki manzoori** ke baad deploy.
4. **Index:** Search Console mein "Request indexing" + Bing ke liye IndexNow. Tareekh yahan likhna.
5. **Nateeja:** 14 din baad pehla check, 28 din baad faisla:
   - ✅ behtar hua → rakhein
   - ➖ farq nahi → aur maloomat / internal links
   - ❌ bura hua → git se purana version wapas (minton ka kaam)
6. **Ek waqt mein ek bara page**, taake pata rahe kis change ka kya asar hua.

---

## 2. Mehfooz pages (jo abhi clicks/leads la rahe hain) — sirf chhote, soche samjhe kaam

| Page | 90 din | Kyun mehfooz |
|---|---|---|
| `/` (homepage) | 60 / 3,339 / 24.8 | Sab se zyada clicks (zyada tar "Neon" naam se search) |
| `/reviews/` | 6 / 607 / 4.7 | Page 1 par |
| `/services/` | 4 / 706 / 8.5 | Page 1 par |
| `/car-shipping-woodbridge-va/` | 4 / 225 / 14.6 | Local office page |
| `/contact/` | 2 / 678 / 8.0 | Lead form |
| `/why-neon/` | 2 / 522 / 4.7 | Page 1 par |
| `/how-it-works/` | 2 / 276 / 10.3 | Page 1–2 |
| `/cost-calculator/` | 2 / 1,326 / 54.9 | Main quote form — design/URL nahi badlega |

Rule: in pages ka URL, form aur design nahi badlega. Sirf maloomat barhegi, woh bhi ek ek kar ke.

**Mehfooz pages par kiye gaye badlav (nazar rakhni hai):**

| Tareekh | Page | Badlav | Kya dekhna hai | Wapas kaise |
|---|---|---|---|---|
| 19 Nov 2026 | `/` homepage | Hero ke peeche car-carrier photo + white fade (owner ki farmaish). Text, form, buttons same. Photo 147KB desktop / 60KB mobile | Homepage se leads (CRM "Lead origin" / GA4 generate_lead by landing page) aur homepage clicks — pehle 2 hafte | Commit a2a55f5 revert, ya `nx-hero-photo` class `index.html` se hatana |
| 20 Nov 2026 | `/` homepage | Dhundli photo ki jagah HD photo (Unsplash, Cooper White, 3912px original; truck par doosri company ka naam/USDOT/MC mitaya). 130KB desktop / 46KB mobile; Image Credits par credit | Wahi — homepage leads aur clicks | Commit 9bc2a39 revert (purani photo wapas) |
| 20 Nov 2026 | `/` homepage | **LIVE (f6b9513)**: hero waisa hi (light photo + poora quote form, owner ki pasand). Naya: 6 bare HD photo service cards (Unsplash, credits) aur "How it works" 5 saade step cards. Tesla dark hero, 3D/WebGL animation aur Flow AI videos owner ne reject kiye, hata diye. Purana 8-card services grid hataya (links neeche "Also" line mein) | Homepage leads (CRM "Lead origin" / GA4 generate_lead), clicks, page speed — 4 Dec aur 18 Dec ko dekhna | `git revert` f6b9513..aad6499 range |

Note: 20 Nov se hero photo HD hai (`tools/make-hero-bg2.mjs`, original file `C:/Users/DYNABOOK/neon-downloads/unsplash-q36Yp9RpHa0/`). Owner ki apni asli photo mile to usi script se badal sakte hain.

---

## 3. Jin pages par kaam ho chuka hai → nateeje ka intezar

Index request: **19 Nov 2026**. Pehla check: **3 Dec 2026**. Faisla: **17 Dec 2026**.

| Page | Kya kiya (tareekh) | Pehle: 90 din | Google ne aakhri baar parha | Index status (19 Nov) | 3 Dec | 17 Dec |
|---|---|---|---|---|---|---|
| `/car-shipping-cost/` | Distances theek, Florida–Michigan season price, "season ke hisaab se cost", "quote se pehle kya poochhein", quote form (17 Nov) | 1 / 603 / 52.9 | 26 Oct | Indexed → request bheji | | |
| `/services/terminal-to-terminal-car-shipping/` | Route prices, nuqsanaat, "worth it?" check, terminal kaise dhoondein, naya title (17 Nov) | 2 / 618 / 24.9 | 15 Nov | Indexed (Merchant listing issue) → request bheji | | |
| `/services/open-auto-transport/` | Price table 5 tiers, naya title/description (17 Nov) | 0 / 1,739 / 43.9 | 26 Oct | Indexed → request bheji | | |
| `/services/military-car-shipping/` | PCS kaun pay karta hai, NoVA price table, bases, checklist (17 Nov) | 0 / 1,483 / 48.5 | **10 Oct** | Indexed (issue) → request bheji | | |
| `/services/snow-bird-car-shipping/` | Calendar, ship vs drive vs Auto Train, round-trip tips (17 Nov) | 0 / 705 / 33.9 | 25 Oct | Indexed → request bheji | | |
| `/services/car-shipping-to-another-state/` | Distance price/time table, registration deadlines (17 Nov) | — (Google mein nahi) | **Kabhi nahi** | ❌ "Discovered – currently not indexed" → request bheji | | |
| `/virginia-car-shipping/` | NoVA, Richmond, Hampton Roads section (17 Nov) | 0 / 792 / 49.6 | **23 Sep** | Indexed → request bheji | | |

### 3a. `/car-shipping-transit-times/` — page #1 (detail)

**Baseline (pehle):**
- 90 din: 1 click / 951 impressions / position 16.3
- 28 din (22 Sep–19 Oct → 20 Oct–16 Nov): 371 → 131 impressions, position 12.2 → 35.1
- Google ne aakhri baar parha: 25 Oct 2026 (indexed, "URL is on Google")

**Log kya search kar rahe thay (90 din):**
- "fmcsa auto transport delivery dates estimate(s) not guaranteed" aur milte-julte: ~85 impressions, position ~9 (page 1!), 0 clicks — page par is ka jawab hi nahi tha
- "how long does car transport/shipping take": ~90 impressions, position 38–85
- "car shipping timeframes / time estimate / timeline": ~65 impressions, position 22–26

**Kya badla (19 Nov, commit neeche):**
- Naya section: **"Are Car Shipping Delivery Dates Guaranteed? What FMCSA Rules Say"** — FMCSA kya karta hai aur kya nahi, Neon ke terms, guaranteed date wali company se kya poochhein, estimate ke hisaab se planning
- Naya section: **booking se delivery tak timeline** (4 steps) + **9 popular routes** ki table (3 Northern Virginia routes)
- Naya section: **saal ke kaunse mahine shipping slow hoti hai** + **car jaldi kaise pohnche**
- Din ki ranges site ke baaqi 100+ pages (cost page) ke mutabiq: 1–2 / 2–3 / 3–5 / 4–7 / 5–9 / 7–10 din (pehle 1–4 … 7–14 likha tha — contradiction tha)
- Nayi FAQ: "Are car shipping delivery dates guaranteed?" (FAQ schema mein bhi)
- Title: "How Long Does Car Shipping Take? Transit Times & Delivery Dates | Neon"; nayi description; "Last updated" Nov 2026
- URL, quote form, design: koi badlav nahi
- Content ~1,130 → ~1,900 words

**Status:** ✅ Live 19 Nov 2026 (commit b8759d7) · Google "Request indexing" ✅ 19 Nov · IndexNow (Bing) ✅ 19 Nov
**Check:** pehla **3 Dec 2026**, faisla **17 Dec 2026**

| Check | Clicks | Impressions | Position | "FMCSA… not guaranteed" position | Note |
|---|---|---|---|---|---|
| Baseline (90 din) | 1 | 951 | 16.3 | ~9 | |
| 3 Dec | | | | | |
| 17 Dec | | | | | |

### 3b. `/california-car-shipping/` — page #2 (detail)

**Baseline (pehle):**
- 90 din: 3 clicks / 8,990 impressions / position 58.5
- 28 din: 3,660 → 3,529 impressions, position 53 → 69.3
- Google ne aakhri baar parha: 9 Nov 2026 (indexed, "URL is on Google")

**Log kya search kar rahe thay (929 searches, 90 din):**
- ~4,650 impressions generic ("car shipping cost", "car shipping") — yeh asal mein cost page ke liye hain, California page ke nahi
- ~2,900 impressions California wali ("california car shipping", "auto transport california", "car shipping to and from california") — position ~57
- **Hawaii → California: 451 impressions** ("cost/how long to ship car from hawaii to california") — page par is ka koi section nahi tha
- Cities ~600 (San Francisco, Los Angeles, Napa, San Diego, Bay Area, Fresno); "best car shipping companies in california" ~200

**Kya badla (19 Nov):**
- Naya section: **Shipping a Car Within California** — 6 in-state routes (LA–SD, LA–Fresno, SF–LA, Sacramento–LA, SD–Sacramento, SD–Redding) qeemat + din
- Naya section: **Our Northern California Office in Live Oak** — address, phone, Sutter/Yuba/Butte counties, rural pickup, CA-99/I-5/I-80 routes (pehle page par Live Oak office ka zikr hi nahi tha)
- Naya section: **Shipping a Car from Hawaii to California** — Matson/Pasha, ports, $1,200–$2,500, 2–3 hafte, port drop-off checklist
- 3 nayi FAQs (Hawaii cost, Hawaii time, California office) — schema + page par dikhti hain
- **Qeematein theek:** CA↔TX $950–1,300 / 3–6 din, CA↔FL $1,200–1,650, CA↔NY $1,250–1,700, CA↔WA $700–1,100, CA↔AZ $300–550 / 1–2 din, in-state $250–500 — ab dedicated route pages se milti hain (pehle CA→TX $1,075–1,450 tha, route page par $950–1,300)
- City cost table: har city ke liye $25–50 ka farq hata diya (asal data par mabni nahi tha)
- **Smog claim theek:** "4 saal se nayi cars exempt" hataya (yeh rule California ke andar transfer ka hai, doosri state se aane wali car ka nahi)
- Title: "California Car Shipping Cost, Routes & Times | Neon Auto Transport"; nayi description (Hawaii + Live Oak)
- URL, quote form, design: koi badlav nahi

**Status:** ✅ Live 19 Nov 2026 (commit 036b1b5) · Google "Request indexing" ✅ 19 Nov · IndexNow (Bing) ✅ 19 Nov
**Check:** pehla **3 Dec 2026**, faisla **17 Dec 2026**

| Check | Clicks | Impressions | Position | Hawaii→CA searches | Note |
|---|---|---|---|---|---|
| Baseline (90 din) | 3 | 8,990 | 58.5 | 451 impr, pos ~58 | |
| 3 Dec (12 din baad vs 12 din pehle) | 0 → 3 | 3.15K → 6.49K | 42 → 29.4 | pos ~18–35 → ~13–17 | Nov core update bhi isi dauran (10–24 Nov) |
| 17 Dec | | | | | |

**3 Dec ki tafseel (7–18 Nov vs 20 Nov–1 Dec):** "california car shipping" 47.6 → 41.2 (abhi bhi kamzor) · "los angeles car shipping" 50.5 → 12.3 · "bay area car shipping" 21.7 → 11.5 · Fresno 14.5, San Francisco 11.8 · route queries 11–18 par (TX→CA 11.3, LA→CA 11.4, NJ→CA 15.5, NV→CA 16.2, NC→CA 17.6) · Ahrefs (Dec): "vehicle shipping california" pos 10 (GSC 22). **Masla:** generic "car shipping cost" 1,109 impr (pos 32.6) aur "how much does it cost to ship a car" 498 isi page par aa rahe hain — /car-shipping-cost/ se takraav. City aur route queries bhi yahin aa rahi hain halan ke un ke apne pages maujood hain (routes/city/los-angeles-ca, north-carolina-to-california, louisiana-to-california, hawaii-to-california) — wo pages kamzor hain.

### 3c. `/florida-to-california-car-shipping/` — page #3, audit ka pehla thin page (detail)

**Kyun yeh page:** 21 Nov audit mein 27 thin pages. Keyword data (OpenSEO): "florida to california car shipping" **320 searches/mahina, KD 0, commercial** — thin route pages mein sab se zyada demand. Page sirf 298 words ka template tha.

**Baseline (pehle):**
- 90 din (GSC 16 Nov export): **0 impressions** — page Google mein dikh hi nahi raha tha
- Content: 298 words; qeemat $1,000–1,800 / 7–10 din (site ke baaqi pages se alag); table aur CTA box mein safed text safed background par

**Kya badla (21 Nov):**
- Naya layout: hero + mini quote form (California page jaisa), breadcrumb
- City-pair table: Miami/Orlando/Jacksonville → LA, Tampa → San Diego ($1,200–1,650 / 6–10 din), Fort Lauderdale → Bay Area aur Miami → Sacramento ($1,250–1,700 / 7–10 din) — **qeematein California page ke mutabiq**
- Naye sections: I-10 route kaise chalta hai (hours-of-service, 400–500 mi/din), saal ka behtar waqt (spring snowbird mehnga, Oct–Jan sasta, hurricane season), Florida pickup checklist (SunPass, HOA/75 ft truck), California arrival (20 din registration, VIN verification, smog — CA page jaisa), open vs enclosed, 3 steps
- Sam ka asli Florida → California video review (VideoObject schema)
- 6 FAQs (schema ke saath), related routes/guides links, chatbot + video script add
- Title: "Florida to California Car Shipping: Cost & Transit | Neon" (57); nayi description (148); .md copies aur sitemap lastmod update
- Content 298 → ~1,430 words. URL same

**Status:** ✅ Live 21 Nov 2026 (commit c19639d) · Google "Request indexing" ✅ 21 Nov · IndexNow (Bing) ✅ 21 Nov
**Index status (21 Nov):** ❌ "Discovered – currently not indexed", Google ne **kabhi crawl nahi kiya**, referring page "None detected" (jabke ab 8 pages link karte hain: homepage, California, Florida, CA→FL waghera). Baqi 14 thin `.html` route pages ka bhi shayad yahi haal hai — un par kaam karte waqt check karna.
**Check:** 5 Dec 2026 (+14 din), 19 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | 0 | 0 | — | |
| 5 Dec | | | | |
| 19 Dec | | | | |

### 3d. `/insurance/` — page #4, thin page (detail)

**Kyun:** "car shipping insurance" 210 searches/mahina, KD 10, commercial. `/insurance/` (246 words) aur `/blog/car-shipping-insurance-explained/` (304 words) dono ek hi topic par — dono ke 90 din mein **0 impressions**.

**Owner se confirm kiye facts (22 Nov):** $500,000 **carrier ki** cargo insurance hai (Neon ki apni policy nahi); damage par deductible **carrier** deta hai; claim = delivery par BOL par damage likhna + photos + info@neonautotransport.com email, Neon carrier ke saath claim file karta hai.

**Kya badla (22 Nov):**
- `/insurance/` naya: hero + quote form, insurance kaise kaam karti hai (broker vs carrier, federal $750K liability vs cargo ki koi federal minimum nahi), covered / not covered, deductible kaun deta hai, apni insurance rakhein ya nahi, pickup se pehle claim kaise mehfooz karein, damage par 5 steps, open vs enclosed, 6 FAQs
- Purana galat FAQ schema (menu text paste hua tha) aur "Locations" breadcrumb hataya; nayi BreadcrumbList + FAQPage
- Title: "Car Shipping Insurance: What's Covered & Claims | Neon" (54); description (152). 246 → ~1,250 words
- Blog post `/blog/car-shipping-insurance-explained/` → **301 redirect** `/insurance/` (vercel.json), files hataye, sitemap + llms.txt update
- **Site-wide sach:** 63 files / 144 jagah "Neon maintains $500,000 … in addition to the carrier policy" aur "$500,000 Secondary Policy" likha tha — ghalat (Neon ki apni policy nahi). Sab jagah: "Every carrier Neon Auto Transport books must carry $500,000 in cargo insurance…"

**Status:** ✅ Live 22 Nov 2026 (commit 1993053) · Google "Request indexing" ✅ 22 Nov · IndexNow ✅ 22 Nov · blog URL 308 → /insurance/ live
**Index status (22 Nov, pehle):** ❌ "Crawled – currently not indexed" (aakhri crawl 31 Aug — Google ne patla page parh kar chhod diya tha)
**Check:** 6 Dec 2026 (+14 din), 20 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | 0 | 0 | — | dono insurance pages |
| 6 Dec | | | | |
| 20 Dec | | | | |

### 3e. `/compare/neon-vs-montway/` — page #5, thin page (detail)

**Kyun:** "montway auto transport reviews" **5,400 searches/mahina, KD 4** (OpenSEO). Page sirf ~150 words; 90 din: 0 clicks / 15 impressions / position 38.

**Purane page ke masle:** Montway ke baare mein bina saboot ke claims — "driver contact nahi, dispatch ke through", "booking fee leta hai", "price carrier bidding par" (teeno ghalat: Montway bhi carrier assign hone par charge karta hai, 30-din TruePrice Guarantee hai, carrier ka contact deta hai); Neon "top 10% carriers" (saboot nahi). og/twitter title "About Neon…" aur AboutPage schema copy-paste; do H1.

**Kya badla (22 Nov):** imaandar, sourced comparison — table (since, offices, payment, guarantee, insurance, driver contact, BBB, reviews), "Montway reviews" section (BBB A+ accredited 2007, 893 reviews, 288 complaints/3 saal; Trustpilot 3.2/5, 2,132 reviews — Nov 2026), payment/cancellation ($249 broker fee — U.S. News), price guarantees, kaun Montway chune / kaun Neon, quotes compare karne ka tareeqa, 5 FAQs, sources section. Neon facts: 2025, Google 5.0 (47), BBB A- not accredited, 2 offices. ~1,160 words; title "Neon vs Montway Auto Transport: Reviews & Comparison (2026)".

**Dhyan:** baaqi compare pages (AmeriFreight, Easy Auto Ship, Nexus, RoadRunner, SGT, Sherpa) mein bhi shayad yahi unverified claims hain — ek ek kar ke isi tarah sourced banana.

**Status:** ✅ Live 22 Nov 2026 (commit 2d89d51) · Google "Request indexing" ✅ 22 Nov (page pehle se indexed thi — recrawl) · IndexNow ✅ 22 Nov
**Check:** 6 Dec 2026 (+14 din), 20 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | 0 | 15 | 38.3 | |
| 6 Dec | | | | |
| 20 Dec | | | | |

### 3f. `/compare/neon-vs-nexus/` — page #6, thin page (detail)

**Kyun:** "nexus auto transport reviews" **3,600 searches/mahina, KD 10** (OpenSEO) — baaqi compare pages mein sab se zyada (RoadRunner/SGT reviews 2,400 agle).

**Purane page ke masle:** "Nexus booking par 25% deposit leta hai" (ghalat — deposit driver assign hone par), Nexus ke USDOT/MC numbers doosre sources se nahi milte, "secondary $500,000 insurance" (ghalat).

**Kya badla (22 Nov):** sourced comparison — table (2015, Schaumburg IL, BBB A accredited 2016, Trustpilot 4.2 / 2,355, BBB 1,270 reviews, 163 complaints/3 saal; deposit driver assign par, customers ~20–30% batate hain), reviews section, deposits, kaun Nexus / kaun Neon, broker se poochhne wale 5 sawal, 5 FAQs, sources. Nexus ke USDOT/MC hataye (confirm nahi). ~1,030 words.

**Saath mein:** 21 files / 27 jagah aur "secondary $500,000" wording variants theek (compare pages + `/car-shipping-cost/`).

**Status:** ✅ Live 22 Nov 2026 (commit 9824dab) · Google "Request indexing" ✅ 22 Nov · IndexNow ✅ 22 Nov (Nexus + cost page + 5 compare pages)
**Index status (22 Nov, pehle):** ❌ "Discovered – currently not indexed" — Google ne kabhi crawl nahi kiya
**Check:** 6 Dec 2026 (+14 din), 20 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | — | — | — | GSC export mein nahi |
| 6 Dec | | | | |
| 20 Dec | | | | |

### 3g. `/new-york-to-california-car-shipping/` — page #7, route page (pehla "route priority" page)

**Kyun:** owner ka faisla (22 Nov): leads ke liye route pages. 164 route keywords mein sab se zyada demand — "new york to california car shipping" **1,300/mahina** + "ship car from new york to california" **1,300**, transactional, **KD 0**, CPC $14. Saath: "how much to ship…" 140, "cost to ship…" 70, "driving from nyc/ny to la" **590 + 590**.

**Baseline:** 90 din **0 impressions**; Google: ❌ "Discovered – currently not indexed" (kabhi crawl nahi). Page 1,550 words lekin template (har route jaisa), 4 cities sab "~2,794 mi". NY state page par NY→CA $1,350–1,850 / 6–8 din (contradiction).

**Competitors (Google top 10, 22 Nov):** MoveBuddha & FreightWaves (city-pair price pages, e.g. NYC→Long Beach $1,683–2,615), Montway, AmeriFreight ($1,300–1,500 open), Nexus, uShip (avg $1,900), Corsia, Execuship, Reddit/Facebook threads (California emissions worry). Jeetne wali cheezein: city pairs + miles + din, ship vs drive, NYC pickup, emissions.

**Kya badla (22 Nov):** naya page ~1,700 words — 6 city pairs alag distance (NYC→LA 2,790, →SD 2,770, Long Island→OC 2,820, NYC→Bay Area 2,900, Albany→Sacramento 2,830, Buffalo→LA 2,550), vehicle/option price table, transit + I-80 / I-70-I-15 / I-40 routes + winter Donner Pass, **NYC pickup** (75 ft truck, parkways ban, alternate-side, E-ZPass), **ship vs drive table** (590+590 searches), best time, California arrival (20 din, VIN, smog, NY = California emission standards, 10 din license), open vs enclosed, 3 steps, 7 FAQs (schema), related links. Title "New York to California Car Shipping: Cost & Time | Neon"; nayi description. Qeemat $1,250–1,700 (CA page jaisi); NY state page ki row bhi $1,250–1,700 / 6–10 din / 2,790 mi + link.

**Status:** ✅ Live 22 Nov 2026 (commit 424e4e3) · Google "Request indexing" ✅ 22 Nov · IndexNow ✅ 22 Nov (+ /new-york-car-shipping/)
**Check:** 6 Dec 2026 (+14 din), 20 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | 0 | 0 | — | crawl hi nahi hua |
| 6 Dec | | | | |
| 20 Dec | | | | |

### 3h. `/texas-to-california-car-shipping/` — page #8, route page

**Keywords:** "ship car from texas to california" **720**, "texas to california car shipping" **590**, "how much to ship a car from texas to california" 140, "cost to…" 20 — sab KD 0.

**Baseline (90 din):** 0 clicks / **255 impressions / position 57.5** (indexed). Queries: "texas to california car shipping" 52 (64), "auto transport" 22, "ship car from texas…" 18, "ship car from houston to los angeles" 11, **"buy a new car from texas to california" 8**. Page template, 4 cities sab "~1,618 mi". Texas state page par TX↔CA ki teen alag qeematein ($1,100–1,500, $1,050–1,425, $740–1,000).

**Competitors (22 Nov):** kamzor SERP — Reddit/Facebook 5–6 jagah; MileAutoTransport, Wave, FreightWaves (Dallas→LA $1,082–1,642, Houston→Sacramento $1,308–2,006), MoveBuddha (Houston→SF $1,346–2,127), HomeMovingNow ($850–1,250).

**Kya badla (22 Nov):** ~1,720 words — 7 city pairs asli distance (Houston→LA 1,550, DFW→LA 1,440, San Antonio→SD 1,280, Austin→OC 1,380, Houston→Bay Area 1,930, DFW→Sacramento 1,750, El Paso→LA 800), price factors, I-10 / I-20 / I-40 routes, **Texas car California mein register — emissions (Texas CARB state nahi, 7,500 miles rule, 50-state label)**, Texas pickup (toll tags, hail season, Houston hurricanes), **imaandar ship vs drive (yahan drive sasta)**, best time, California arrival, open vs enclosed, 6 FAQs. Texas state page ki teeno qeematein $950–1,300 / 3–6 din + link.

**Status:** ✅ Live 22 Nov 2026 (commit d66b0ba) · Google "Request indexing" ✅ 22 Nov (pehle se indexed — recrawl) · IndexNow ✅ 22 Nov (+ /texas-car-shipping/)
**Check:** 6 Dec 2026 (+14 din), 20 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | 0 | 255 | 57.5 | indexed |
| 6 Dec | | | | |
| 20 Dec | | | | |

### 3i. `/florida-to-new-york-car-shipping/` — page #9, route page (thin template tha)

**Keywords:** "florida to new york car shipping" **480**, "ship car from florida to new york" 110 (KD 0). GSC queries: "car transport from florida to ny", "transporting a car…", "auto transport", "fl to ny" variants.

**Baseline (90 din):** 0 clicks / **685 impressions / position 77.9** (52 queries). Page 313 words thin template ($650–1,200 / 3–5 din). Site par is route ki 5 alag qeematein ($650–1,200, $800–1,100, $850–1,150, $780–1,300, snowbird page $650–1,200).

**Competitors (22 Nov):** LongDistanceTowing (266 moves: typical $1,150, beech ke 50% $900–1,370), Montway (~$1,148, 4–6 din), Sherpa ($900–1,600; Miami→NY $1,075–1,550), MoveBuddha/FreightWaves Orlando→NYC ($789–1,327), Cross Auto ("northbound $749 vs southbound $1,049" — season ka asar). Yelp/Facebook/TikTok bhi.

**Kya badla (22 Nov):** ~1,620 words — 8 city pairs (Miami, Ft Lauderdale, WPB, Naples, Tampa, Orlando, Jacksonville → NYC/LI/Westchester, Miami→Buffalo/Rochester), **season price table** (Oct–Jan sasta $800–1,000, Mar–May peak $1,000–1,450), I-95 / I-75 route, Florida pickup (condo garage, HOA, SunPass, storage battery), NYC/LI/upstate delivery, **New York registration** (30 din, NY insurance, 10 din inspection; snowbirds Florida registration rakhte hain), **drive vs ship vs Auto Train** (Sanford–Lorton), 7 FAQs. Headline $800–1,150 / 2–5 din. NY page "New York ← Florida" row ab is page se linked.

**Status:** ✅ Live 22 Nov 2026 (commit 3393683) · Google "Request indexing" ✅ 22 Nov (pehle se indexed — recrawl) · IndexNow ✅ 22 Nov (+ /new-york-car-shipping/)
**Check:** 6 Dec 2026 (+14 din), 20 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | 0 | 685 | 77.9 | |
| 6 Dec | | | | |
| 20 Dec | | | | |

### 3j. `/new-york-to-florida-car-shipping/` — page #10, route page

**Keywords (23 Nov):** "auto/car transport new york to florida" **320**, "new york to florida car shipping" 140, "car shipping ny to fl" 140, "ship car from ny to florida" 90 (KD 0); saath **"drive from new york to florida" 880** aur **"auto train new york to florida" 720**.

**Baseline (90 din):** **0 impressions** (template page 1,555 words, 4 cities sab "~1,281 mi").

**Competitors:** Reddit/Facebook upar; Montway ($1,100, 4–6 din), Cross Auto ("$1,049 today, $1,150–1,500 by December"), RoadRunner avg $904, TransportVibe $750–1,200, TransportReviews avg $902. Auto Train SERP: Lorton VA ↔ Sanford FL, ~4 PM–9 AM, check-in 11:30–2:30, "$800+".

**Kya badla:** ~1,600 words — 7 city pairs, **season table (Oct–Jan peak $1,050–1,450, Mar–May sasta $750–1,000)** — FL→NY page ka ulta, NYC/LI/upstate pickup, **driving vs Auto Train vs shipping** (1,600 searches ke liye), **Florida registration** (10 din, VIN verification, PIP insurance, 30 din license), open vs enclosed, 7 FAQs. Headline $850–1,150 / 2–5 din. Snowbird page NY→FL row $650–1,200 / 1,090 mi → $850–1,450 / ~1,250 mi; NY page regional row $650–900 → $850–1,150 + link.

**Status:** ✅ Live 23 Nov 2026 (commit 75a30d6) · Google "Request indexing" ✅ 23 Nov · IndexNow ✅ 23 Nov (+ NY page, snowbird page)
**Index status (23 Nov, pehle):** ❌ "URL is unknown to Google" (sitemap 22 Nov ko parha gaya, 434 pages — Google crawl budget kam de raha hai; naya domain, kam backlinks)
**Check:** 7 Dec 2026 (+14 din), 21 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | 0 | 0 | — | |
| 7 Dec | | | | |
| 21 Dec | | | | |

### 3k. `/michigan-to-california-car-shipping/` — page #11, route page

**Keywords (24 Nov):** **"ship car from michigan to california" 590** (KD 0, CPC $11.48), "michigan to california car shipping" 140; saath "detroit to california" 590, "driving from michigan to california" 110, "michigan to california drive" 110, "detroit to los angeles drive" 40.

**Baseline (90 din):** **0 impressions** (purana page 412 words, koi qeemat nahi).

**Competitors:** MoveBuddha $1,664–2,781 (Ann Arbor→SF), RoadRunner avg $1,205 ($800–1,900), Sherpa $1,175–1,650, TransportVibe $1,175–1,625, Montway $1,486 (6–8 din), Rapid $1,150–1,800, Baier Detroit→LA $1,600–2,275, Whipshipper Detroit→Sacramento $1,307. Reddit bhi top 3 mein.

**Kya badla:** ~1,600 words — 6 city pairs (Detroit/Grand Rapids/Ann Arbor/Lansing → LA/SD/OC/Bay Area/Sacramento), headline **$1,150–1,600 open / $1,650–2,300 enclosed, 5–9 din**, 3 routes (I-80, I-70/I-15, I-40) + winter delays, **Michigan mein car khareed kar California le jana (7,500-mile emissions rule)**, road salt / snow / classic cars, driving vs shipping table, best time, California arrival (20 din registration, VIN, smog, 10 din license), open vs enclosed, 7 FAQs, related links. Michigan state page ki California row $1025–1400 / 2,336 mi → $1,150–1,600 / ~2,300 mi / 5–9 din + link.

**Status:** ✅ Live 25 Nov 2026 (commit ac995b1) · Google "Request indexing" ✅ 25 Nov · IndexNow ✅ 25 Nov (+ Michigan page)
**Index status (25 Nov, pehle):** ✅ Indexed, lekin aakhri crawl 31 Aug (purana content) — recrawl request kiya
**Check:** 9 Dec 2026 (+14 din), 23 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline (90 din) | 0 | 0 | — | |
| 9 Dec | | | | |
| 23 Dec | | | | |

### 3l. `/car-shipping-cost-report/` — page #12, naya page (backlinks ke liye)

**Kyun:** backlinks sirf 17 domains se (BACKLINK-PLAN.md). Data wala report journalists/bloggers ke cite karne ke liye — links route pages tak bhi jaate hain.

**Kya hai:** ~1,450 words — 8 most-searched routes (search volume), 6 routes ki qeematein (route pages se), cost per mile by distance ($1.30 → $0.53), 5 routes par doosri companies ki published qeematein (sab se kam / zyada), NY↔FL season, open vs enclosed (1.4–1.5x), methodology, "Use this data" (credit + link). Article + FAQ schema.

**Saath mein:** `/car-shipping-cost/` ki purani qeematein route pages ke mutabiq (NY→Miami $650–1,200 → $850–1,150, LA→Houston, LA→NY; enclosed premium 30–40% → 40–50%) + report ka link. Michigan→CA page ka og/twitter description theek (script bug: "$1" regex placeholder ban gaya tha).

**Status:** ✅ Live 25 Nov 2026 (commit 5b8ac05) · Google "Request indexing" ✅ 25 Nov (report + cost page) · IndexNow ✅ 25 Nov (3 URLs)
**Index status (25 Nov, pehle):** report ❌ "URL is unknown to Google" (naya page); cost page ✅ indexed
**Check:** 9 Dec 2026 (+14 din), 23 Dec 2026 (+28 din) — impressions ke saath **backlinks** bhi dekhna (GSC → Links → report page)

| Check | Clicks | Impressions | Position | Links | Note |
|---|---|---|---|---|---|
| Baseline | 0 | 0 | — | 0 | naya page |
| 9 Dec | | | | | |
| 23 Dec | | | | | |

### 3m. `/` homepage — title / H1 / H2 tuning (protected page — chhota change)

**Kyun:** Ship A1 analysis (seo/COMPETITOR-SHIPA1.md) — unke homepage headings mein seedhe search terms. GSC (28 din) mein hamara homepage **"auto transport" 805 impressions, position 12.5** (page 1 ke kinare), "nationwide car shipping company" 16.2, "car shipping companies" 17.2, "auto transport company" 23.7.

**Baseline (28 din, ~21 Nov tak):** 20 clicks · 2.77K impressions · CTR 0.7% · avg position 26.6

| Query | Impr. | Position |
|---|---|---|
| auto transport | 805 | 12.5 |
| enclosed auto transport | 84 | 31.7 |
| nationwide car shipping | 65 | 21.7 |
| nationwide car shipping company | 63 | 16.2 |
| car shipping companies | 62 | 17.2 |
| auto transport company | 31 | 23.7 |
| neon auto transport | 73 | 1.6 |

**Kya badla:**
- Title: "Car Shipping Company | Nationwide Auto Transport Quotes | Neon" → **"Nationwide Auto Transport & Car Shipping Company | Neon"**
- Meta description: 270 chars → 155 chars, "auto transport", "car shipping", "all 50 states" pehle
- H1: "Nationwide Car Shipping With Fast, Transparent Quotes" → **"Nationwide Auto Transport & Car Shipping With Fast, Transparent Quotes"**
- 5 H2: "How car shipping works: from quote to driveway", "Auto transport services for every vehicle and route", "Why choose Neon as your auto transport company", "Popular Car Shipping Routes Across the USA", "Auto transport FAQs"
- Design, content, form, schema — koi aur badlav nahi.

**Status:** ✅ Live 25 Nov 2026 (commit 1dce660) · Google "Request indexing" ✅ 25 Nov · IndexNow ✅ 25 Nov
**Check:** 9 Dec 2026 (+14 din), 23 Dec 2026 (+28 din) — "auto transport" position + homepage clicks. Agar position/clicks gire to purana title wapas.

### 3n. `/roadrunner-auto-transport-reviews/` — page #13, competitor reviews page (naya)

**Kyun:** Ship A1 analysis — "X reviews" format. Keywords (25 Nov, OpenSEO): **"roadrunner auto transport reviews" 1,900** (KD 15), "is roadrunner auto transport legit" 140, "roadrunner auto transport bbb" 70. Purana `/compare/neon-vs-roadrunner/` 344 words, **90 din mein 0 impressions** → 301 redirect naye page par, purani files hata di.

**SERP (25 Nov):** Reddit, Trustpilot, BBB, U.S. News, Move.org, Yelp, ConsumerAffairs, opelgt forum, RoadRunner ka apna page. BBB, Trustpilot, RoadRunner site aur FMCSA SAFER ne automated visits block kiye — facts U.S. News aur Move.org se, BBB par dono sources ka ikhtilaf likha.

**Kya hai:** ~1,500 words — Quick Answer, competitor note (hum competitor hain), at-a-glance table, customers ki pasand/shikayatein, sample quotes table (U.S. News + Move.org), legit? + 4 checks, RoadRunner vs Neon table (imaandari: Houston→LA RoadRunner $925 vs Neon $950–1,300), kis ko RoadRunner chunna chahiye, doosre comparisons, 6 FAQs, sources. WebPage + Breadcrumb + FAQ schema.

**Saath mein:** `/compare/` hub par sab 9 comparison pages ki list (pehle sirf 3 link the).

**Status:** ✅ Live 25 Nov 2026 (commit 5a5f659) · Google "Request indexing" ✅ 25 Nov · IndexNow ✅ 25 Nov (page, /compare/, purana URL) · purane URLs 308 → naya page
**Index status (25 Nov, pehle):** ❌ "URL is unknown to Google" (naya page)
**Check:** 9 Dec 2026 (+14 din), 23 Dec 2026 (+28 din)

| Check | Clicks | Impressions | Position | Note |
|---|---|---|---|---|
| Baseline | 0 | 0 | — | naya page |
| 9 Dec | | | | |
| 23 Dec | | | | |

### 3o. `/california-to-texas-car-shipping/` — page #14, route page

**Keywords:** "ship car from california to texas" ~140 + 20 (22 Nov research; OpenSEO credits 25 Nov ko khatam). GSC queries: "ship car from california to texas", "california to texas car shipping", "auto transport california to texas", "cost to ship a car from california to texas" (pos 32–49).

**Baseline (90 din):** **0 clicks · 388 impressions · position 63.1** (purana template: har city pair "~1,618 mi", generic text).

**Competitors (25 Nov):** Nexus #1 (city table $1,095–1,255, 3–4 din), Reddit, Montway (~$1,339, 5–7 din), Orange ($695–1,195 open LA→Dallas/Houston), Premium Auto ($840–1,090 LA→Houston, 3–5 din), State 2 State, RoadRunner calculator, Safeeds LinkedIn ($800–1,300).

**Kya badla:** ~1,590 words — 6 city pairs (asli distances: LA→Houston 1,550, LA→Dallas 1,440, OC→Austin 1,380, SD→San Antonio 1,280, Bay Area→Dallas 1,730, Sacramento→Houston 1,930), headline $950–1,300 / 3–6 din (NorCal $1,050–1,400), I-10/I-20/I-40, **Texas registration 2026** (30 din, safety inspection Jan 2025 se khatam, $7.50 fee, metro counties mein emissions, 30/60/25, license 90 din — Texas DPS), FasTrak tip, EV, drive vs ship (imaandari: drive sasta), best time, 7 FAQs. Naya template + og tags.

**Saath mein:** California page — CA→TX card/tables "1,618 mi" → "~1,550 mi", SF aur Sacramento "To Texas" $1,050–1,400; dono CA md copies HTML se dobara (purani .md mein $1075–1450 jaisi purani qeematein thin).

**Status:** ✅ Live 26 Nov 2026 (commit 5f6a314) · Google live test pass + indexing requested ✅ 26 Nov · IndexNow ✅
**Check:** 10 Dec 2026 (+14 din), 24 Dec 2026 (+28 din)

Pehle ke kaam (12 Nov): 38 state pages ka copy-paste text hata kar har state ka apna content; 20 city pages aur 20 route pages par local content; 226 patle (thin) city/route pages `noindex`. In mein se jin pages ko impressions mil rahe thay unhein check kiya: noindex wale pages ko sirf 20–60 impressions aur 0 clicks milte thay, is liye koi nuqsan nahi.

Site-wide (har page): naya layout, footer mein dono offices, sahi founding year / reviews / BBB, business hours, lead tracking + GTM (19 Nov).

---

## 4. Agla kaam — priority list (ek ek kar ke)

**Route pages (owner ka faisla 22 Nov — leads ke liye pehle):** har page = GSC baseline + keyword research + Google top 10 competitor analysis → detailed content → OK → live → indexing. Ho chuke: NY→CA, TX→CA, FL→NY, FL→CA, NY→FL, Michigan→CA (25 Nov). **Agla:** California→Florida (110+10). Baaqi ~150 route keywords ki demand <10/mahina — un par kaam nahi. Comparison pages (RoadRunner 2,400, SGT 2,400 reviews) baad mein.


| # | Page | 90 din | Kyun | Kya add karna hai |
|---|---|---|---|---|
| ~~1~~ | `/car-shipping-transit-times/` | 1 / 951 / 16.3 | **Kaam ho gaya 19 Nov — neeche section 3a dekhein** | |
| ~~2~~ | `/california-car-shipping/` | 3 / 8,990 / 58.5 | **Kaam ho gaya 19 Nov — section 3b** | |
| **3** | `/how-to-ship-a-car-to-another-state/` + `/services/car-shipping-to-another-state/` | 0 / 1,929 / 49.2 | Do pages ek hi topic par — Google confuse. Services wala index hi nahi | Dono ko ek mazboot page banana (faisla us waqt) |
| **4** | `/car-shipping-quote/` | 1 / 1,264 / 53.2 | Quote search karne wale = leads | Quote mein kya hota hai, qeemat kaise banti hai, jaldi quote |
| **5** | `/best-car-shipping-companies/` | 0 / 368 / **17.9** | Page 2; AI tools "best company" lists se jawab dete hain | Sach-mutch comparison, criteria, Neon ki jagah imaandari se |
| **6** | `/delaware-car-shipping/` | 1 / 738 / 34.5 | Achhi impressions, page 3–4 | Delaware routes, ports, local notes |
| **7** | `/new-york-car-shipping/` | 0 / 489 / 40.1 | 351 → 37 impressions gira | NY state content |

Baad mein: `/services/enclosed-auto-transport/` (206 / 36), `/washington-dc-car-shipping/` (190 / 28.6), `/florida-to-new-york-car-shipping/` (670 / 78), `/california-to-new-york-car-shipping/` (541 / 54).

---

## 4b. GSC snapshot — 23 Nov 2026 (data ~21 Nov tak)

| Period | Clicks | Impressions | Avg position |
|---|---|---|---|
| 7 din vs pichle 7 | 10 → 10 | **3.14K → 7.78K (+148%)** | **54.9 → 29.1** |
| 28 din vs pichle 28 | 32 → 30 | 12.3K → 16.1K (+31%) | 42.1 → 43.3 |

Pages (7 din): `/california-car-shipping/` 927 → 3,126 impr, **pos 72.8 → 27.4**; homepage 371 → 1,708, pos 42.3 → 21.8; `/car-shipping-quote/` 213 → 504, pos 59 → 31; `/virginia-car-shipping/` 95 → 304; `/delaware-car-shipping/` 86 → 214, pos 30 → 21.5; `/washington-dc-car-shipping/` 26 → 173; `/new-york-car-shipping/` pos 55 → 27; `/car-shipping-cost/` pos 69 → 47. Neeche: `/services/open-auto-transport/` pos 39.5 → 60; `/services/snow-bird-car-shipping/` 85 → 30 impr; `/services/terminal-to-terminal-car-shipping/` pos 23 → 34.

**Masla:** impressions barhe lekin clicks flat (CTR 0.1%) — zyada pages abhi position 20–35 (page 2–4) par; clicks page 1 (top 10) par aate hain.

**Indexing:** 406 indexed. Not indexed 208K — zyada tar purane domain/spam URLs (`/products/…`, `/detail/…`, gambling) jo July se **410 Gone** dete hain (`api/gone.js`; Aug 25 tak bug ki wajah se 17K "5xx"). Google dheere dheere hata dega — kuch nahi karna. Asli pages bhi "Crawled – currently not indexed" mein (Vermont, Iowa, Alaska, Oregon state pages) — content/authority ka masla.

## 4c. GSC snapshot — 30 Nov 2026 (data till 28 Nov)

| | Last 28 days | Previous 28 | Change |
|---|---|---|---|
| Clicks | 36 | 33 | +9% |
| Impressions | 20.4K | 12K | **+70%** |
| Avg position | 37.8 | 47.3 | **9.5 better** |
| Last 7 days clicks | 14 | 10 | +40% |
| Indexed (sitemap) | 138 | 121 (26 Nov) | +17 |

**Keywords up (28d):** car shipping 41 → 17.7 · car shipping quotes 70 → 38.9 · car transport quote 85 → 45 · car shipping estimate 96 → 28.8 · how to ship a car 78 → 42 · car shipping rates 71 → 38 · car shipping cost 51.6 → 40.8 · auto transport 900 impr, pos 12.5 · brand "neon auto transport" homepage pos 1–1.6 daily (theek).
**Pages up:** homepage impr 1,089 → 2,590; California 4,251 → 8,061 impr, pos 59.7 → 37, 3 clicks; car-shipping-quote pos 57 → 42; Virginia 58 → 41; Delaware 38 → 28; Mississippi, Indiana, Connecticut, DC state pages naye impressions.
**Neeche aaye (dekhna hai):** military car shipping 42.7 → 69.8, snowbird car shipping 40.6 → 57.6, open auto transport 41 → 62, transit-times page 16.4 → 38.3. Wajah check karni hai (naye pages se takraav / Google update / schema change).
**Abhi bohat jaldi:** 25–30 Nov ke kaam (MI→CA, cost report, RoadRunner, homepage, city pages, Texas, Florida) — data sirf 28 Nov tak.

### 4d. Girte pages ki tafteesh — 30 Nov 2026

**Google official (status.search.google.com):** September 2026 spam update 24 Sep–8 Oct · **November 2026 core update 10–24 Nov** · **December 2026 core update announced 24 Nov (December mein aayega)**. October 2026 mein volatility thi, confirmed update nahi.

| Page | Achha waqt | Girna shuru | Ab (week 22 Nov) | Wajah |
|---|---|---|---|---|
| /car-shipping-transit-times/ | pos ~10–15 (Sep) | 18–25 Oct → 51 | **28.9 (wapas aa raha)** | 19 Nov rewrite ke baad recovery |
| /services/military-car-shipping/ | pos 33 (4 Oct) | mid-Oct → 61 | 64 | Oct volatility + **blog/military-car-shipping-pcs se takraav** (dono "military car shipping" par) |
| /services/snow-bird-car-shipping/ | pos 25–32 (Sep) | 18 Oct → 64 | 62.5 | Oct volatility + snowbird season mein competitors ka naya content; takraav nahi |
| /services/open-auto-transport/ | pos 31–39 (Oct) | 15 Nov → 62 → 72 | 72.4 | November core update ke dauran |

**Natija:** girawat hamare November ke kaam se pehle shuru hui (mid-Oct) aur Google ke update/volatility ke sath. Jis page ko humne research ke sath dobara likha (transit times) wo wapas aa raha hai. Ye teen service pages purane template ke hain — inhein bhi research ke sath likhna. Military: blog aur service page mein se ek ko main banana (blog → service ko link, alag keyword).

## 5. Girne wale pages (watch list) — 28 din vs pichle 28 din

(22 Sep–19 Oct vs 20 Oct–16 Nov. Poori site: 38 → 29 clicks, 13.8K → 12.2K impressions.)

| Page | Impressions | Position | Note |
|---|---|---|---|
| `/car-shipping-transit-times/` | 371 → 131 | 12.2 → 35.1 | Priority #1 |
| `/services/military-car-shipping/` | 695 → 430 | 38.9 → 59.4 | Kaam ho chuka, Google ne abhi nahi parha |
| `/how-to-ship-a-car-to-another-state/` | 347 → 193 | 40 → 72 | Priority #3 |
| `/new-york-car-shipping/` | 351 → 37 | 43 → 40 | Priority #7 |
| `/routes/city/fresno-ca/` | 351 → 13 | 9.9 → 11.4 | Check karna hai |
| `/services/snow-bird-car-shipping/` | 305 → 177 | 30 → 47 | Kaam ho chuka (season shuru — wapas aana chahiye) |
| `/contact/` | 241 → 136 | 6.4 → 12.7 | Mehfooz page — nazar rakhni hai |
| `/california-car-shipping/` | 3,660 → 3,529 | 53 → 69 | Priority #2 |

Yeh girawat 12 Nov ke changes se **pehle** shuru hui thi (data Oct tak ka hai), is liye yeh hamare kaam ki wajah se nahi.
Google ne bhi alert diya: "how much does it cost to ship a car" search par impressions 88% kam.

Barhne wale: homepage (698 → 1,510 impressions), `/car-shipping-quote/` (227 → 702), `/cost-calculator/` (449 → 667).

---

## 6. Technical masle (alag se theek karne hain)

| Masla | Asar | Status |
|---|---|---|
| Service pages par "Product" schema → Google unhein "Merchant listing" samajhta hai (21 invalid, terminal + military mein dikha) | Search Console mein errors; service ko product batana ghalat | Theek karna hai |
| `/services/car-shipping-to-another-state/` index nahi + `/how-to-ship-a-car-to-another-state/` same topic | Do pages ek doosre se muqabla | Priority #3 mein |
| Google kai URLs `//` aur `.html` ke saath bhi dikhata hai (redirect 308 hota hai) | Halka — redirect sahi hai | Nazar |
| `/routes/route-template/` Google mein (1 impression) | Template page — ab 404 deta hai, Google khud hata dega | ✅ Theek (deploy se bahar) |
| `?rwg_token=…` URLs | Google Business Profile ke links — normal | Kuch nahi karna |
| **Qeematein site par ek jaisi nahi** — e.g. WA→CA page $550–950 / 2–4 din, CA→WA page $750–1,300 / 3–6 din; `/hawaii-car-shipping/` Hawaii→CA "6–10 din" (asal 2–3 hafte) | Google/AI ko contradiction dikhta hai | Alag "price consistency" kaam — route pages ek ek kar ke |
| Route pages par har city pair ki distance same (e.g. CA→TX table: LA–Houston aur SF–Houston dono "~1,618 mi") | Ghalat lagta hai | Route pages ke kaam ke saath |
| `/florida-car-shipping/` par Florida → California ke do alag ranges ($1,225–1,650 / 6–10 din aur $1,175–1,700 / 4–9 din, distance 2,550–2,735) jabke CA page aur naya FL→CA page $1,200–1,650 / 6–10 din | Contradiction | Florida page ke kaam ke saath |
| Florida ↔ New York ki qeematein: `/services/snow-bird-car-shipping/` ($650–1,200, 1,090 mi), `/florida-car-shipping/` ($780–1,300), `/new-york-to-florida-car-shipping/` ($850–1,150) — naya FL→NY page $800–1,150 + spring peak $1,000–1,450 | Contradiction | NY→FL aur snowbird page ke kaam ke saath |
| "4 saal se nayi cars smog se exempt" wala claim `/routes/city/los-angeles-ca/` aur `/routes/city/fresno-ca/` par bhi | Ghalat maloomat | Un pages ke kaam ke saath theek karna |

---

### 6b. Technical SEO audit — 26 Nov 2026 (`node tools/tech-audit.mjs`, data: seo/data/tech-audit-2026-11-26.json)

**Pehle se theek tha:** robots.txt (Google, GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Perplexity sab Allow), http→https aur www→apex ek domain par, 435 sitemap pages sab 200, koi internal link 404 nahi, galat URLs 404 / spam URLs 410, content raw HTML mein, hero image lazy nahi, Vercel deployment URLs login + noindex se protected, mobile par route data tables mein maujood.

**Theek kiya (local commit, live ka intezar):**
- Sitemap se /privacy/ aur /terms/ (noindex) nikale → 433 URLs; badle hue pages ka lastmod 2026-11-26
- 4 Arkansas city pages par 2 canonical → 1
- 136 files mein links `/routes/` aur `/author/` (redirect) → seedha `/locations/`, `/author/shazil-ali/`
- Author page ka markdown alternate link (404) theek
- `/sacramento-ca-car-shipping/` (`/routes/city/sacramento-ca/` ki copy) → 301, files hata di
- 18 orphan pages ko links: blog index par "More Car Shipping Guides" (7 posts), state/city hubs par route links, services hub, cheapest-way page
- 348 images par width/height (322 pages; author photo 400×400)
- Schema: 652 files se bina naam ka microdata Question hata; 16 pages ka FAQ schema dikhne wale FAQ se dobara bana; 12 pages se FAQ schema hata (page par FAQ nahi); 291 pages se nakli "$500.00" offer, 20 pages se "Product" type, 292 Service nodes se aggregateRating hata; schema address 2700 → **2709** Neabsco (294 pages)
- Content: "$250,000 cargo insurance" (34+ jagah) → owner-confirmed $500,000; "9 years / thousands of customers / 9+ Yrs" (why-neon, how-it-works, author, compare) → founded 2025, 5.0 on Google

**Platform ki hadd:** `http://www.` → 2 hops (Vercel pehle https, phir apex). Code se nahi badal sakta; Google isay theek follow karta hai.

**Live:** 26 Nov 2026 (commit 291bf50, saath CA→TX 5f6a314). Live audit (seo/data/tech-audit-2026-11-26-after.json): 433/433 pages 200, 0 broken links, 0 redirect links, 0 orphans, 0 canonical masle, 0 FAQ schema mismatch, 0 images bina size. IndexNow 420 URLs ✅. Sitemap GSC mein dobara submit ✅ (26 Nov).

**Google ne kya kaha (26 Nov, URL Inspection live test):**
- /california-to-texas-car-shipping/ — "URL is available to Google", page can be indexed, Breadcrumbs valid, 0 errors · indexing requested ✅
- /michigan-car-shipping/ — live test pass (Breadcrumbs valid, Product/Merchant schema ab nahi) · **Google index: "Crawled – currently not indexed"** → technical nahi, content/authority masla; indexing requested ✅

**Abhi Google ki taraf se baaqi (hafton mein):** GSC Enhancements — Product snippets (13) aur Merchant listings (21) 0 par aane chahiye; Review snippets kam honge (sirf homepage/reviews); Pages report mein naye pages index. **Check: 3 Dec, 9 Dec.** Tab tak "done" nahi.
**Agla content kaam:** state pages "Crawled – currently not indexed" — kitne state pages is haal mein hain, sample check karke unka content behtar karna.

### 3p. 196 city pages (/routes/city/…) — rebuilt unique from data (owner: "sab unique karo")

**Kyun:** GSC (sitemap filter): sirf 121/435 indexed; 204 city pages 70–96% ek doosre ki copy (Charleston SC vs WV 0.79), aur purane pages mein ghalat data (Florida→Charleston WV "2,464 mi"). 90 din: city pages 2 clicks / 1.79K impressions.

**Kya kiya:** `tools/city-data.mjs` + `tools/city-enrich.mjs` (204 shehar: coords, population, county, interstates, founded, rivers, capital/county seat) → `tools/city-gen.mjs` → 196 pages (~1,030 words). Similarity avg 0.33 (pehle ~0.78). QA: 0 errors. Texas page ki purani "annual safety inspection" line theek.
**Baaqi:** Alaska/Hawaii ke 8 city pages (alag research).

**Status:** ✅ Live 30 Nov 2026 (commit da87cd7 / be4609b) · IndexNow 197 URLs ✅ · GSC: "Crawled – currently not indexed" validation shuru (182 pending), "Page with redirect" validation shuru (66 pending) · Texas indexing requested ✅
**GSC 30 Nov (sitemap filter):** indexed **138** (26 Nov: 121) · not indexed 295
**Check:** 7 Dec, 14 Dec, 28 Dec — indexed count, validation progress, Texas + city impressions

### 3q. `/texas-car-shipping/` — page #15, state page (research-based rewrite)

**Kyun:** GSC: "Crawled – currently not indexed" (aakhri crawl 31 Aug). 90 din: 0 impressions. Purane page par ek hi route ki 3 alag qeematein (Houston→LA $800–1,000 / $950–1,300 / $1,050–1,450), "Fort Hood" (2023 se Fort Cavazos), H2 H1 se pehle, FAQ section bina FAQs ke.

**Research (30 Nov):** OpenSEO credits khatam → Google SERP/PAA se cluster. Top 10: Montway, Onyx, New World (Houston), TransportVibe ($400–1,425), MoveCars, Rivalane, Acertus, Forbes "best in Texas". PAA: "How much does it cost to ship a car to Texas?", "How can I ship my car from Texas?". Onyx inbound vs outbound qeematein (CA→TX $944–1,511 vs TX→CA $712–1,139).

**Kya badla:** ~1,950 words, saaf structure (H1 pehle). 11 interstate routes + 11 in-state routes (ek hi price model, city pages ke mutabiq), "into vs out of Texas" qeemat ka farq (unique, sourced), 2026 registration rules (DPS), 6 shehron ke cards (city pages ke links), mausam (hail/hurricane/heat/ice), military (Fort Cavazos, Fort Bliss, JBSA), open vs enclosed, company chunne ke 4 qadam, 7 FAQs, sources.

**Status:** ✅ Live 30 Nov 2026 (commit da87cd7 / be4609b) · IndexNow 197 URLs ✅ · GSC: "Crawled – currently not indexed" validation shuru (182 pending), "Page with redirect" validation shuru (66 pending) · Texas indexing requested ✅
**GSC 30 Nov (sitemap filter):** indexed **138** (26 Nov: 121) · not indexed 295
**Check:** 7 Dec, 14 Dec, 28 Dec — indexed count, validation progress, Texas + city impressions

### 3r. `/florida-car-shipping/` — page #16, state page (research-based rewrite)

**Kyun:** GSC: "Crawled – currently not indexed" (aakhri crawl 18 Aug). 90 din: 2 impressions. Purane page par FL→TX $750–1,025 aur $1,150–1,650 dono, "$100,000+ cargo insurance", enclosed "40–70%", "city pages coming soon" (ab maujood), towing filler.

**Research (30 Nov):** SERP: Montway, Onyx, Vanta (3,700 words: weather by month, military/university, registration), Crestline, Cars.com best-in-Florida, MoveAuto, Reddit, RunBuggy. PAA: "How much does it cost to ship a car to Florida?", "How can I ship my car from Florida?". Onyx: NY→FL $1,064–1,703 vs FL→NY $659–1,055.

**Kya badla:** ~2,000 words + video testimonials. 11 routes (ek price model, route pages ke mutabiq), snowbird season table (south/north × 3 mausam), Florida ke andar 8 routes (Keys, Panhandle), registration (10 din, VIN verification, PIP, no inspection, license 30 din), 6 shehron ke cards (city pages linked), hurricane season, drive vs Auto Train vs ship, military + college, open vs enclosed, 4 qadam, 7 FAQs, sources.

**Status:** ✅ Live 30 Nov 2026 (commit c302b63) · Google "Request indexing" ✅ · IndexNow ✅
**Check:** 14 Dec 2026 (+14 din), 28 Dec 2026 (+28 din)

### 3s. `/services/military-car-shipping/` — page #17, service page (research-based rewrite) + blog merge

**Kyun:** position 33 (4 Oct) → 64 (Nov); "military car shipping" par blog/military-car-shipping-pcs (303 words) se takraav. Meta mein bina confirm "discounted car shipping" claim. Purani qeematein model se alag; generic template sections.

**Research (30 Nov):** SERP: PCSmyPOV, Reddit, Military OneSource, Move.org (best military shippers + discounts: AmeriFreight $35, Montway $50, Sherpa $100), Baier, Montway, Sherpa, PPA.mil. PAA: will the military ship your car / what company / free? Official facts PPA.mil: CONUS = drive + MALT (shipping khud karne par bhi aam tor par milta hai), OCONUS incl. AK/HI = 1 POV via IAL (PCSmyPOV), VPC turn-in rules.

**Kya badla:** ~1,600 words: entitlements table (CONUS/OCONUS/AK-HI), ship vs drive, Northern Virginia → 12 bases (model prices), VPC process, local bases + gate access, checklist, company chunne ke tips, 7 FAQs, sources. Blog post 301 → service page (blog index, sitemap, llms se hataya). Meta/schema se discount claim hataya.
**Saath mein:** 2025 base name restore (army.mil): Fort Cavazos→Fort Hood, Fort Moore→Fort Benning, Fort Eisenhower→Fort Gordon — Texas, Georgia, Alabama, es/Georgia (52 jagah). Texas page par maine "Fort Cavazos" likha tha — ghalat tha, theek kiya.
**Owner se poochna:** kya Neon military discount deta hai? (competitors $35–$100 dete hain)

**Status:** ✅ Live 30 Nov 2026 (commit 3e201eb) · Google "Request indexing" ✅ (pehle: "on Google, but has issues" — purana Product schema) · IndexNow ✅ · blog URL 301 ✅
**Check:** 14 Dec 2026, 28 Dec 2026 — "military car shipping" position (pehle 64)

### 3t. `/routes/city/los-angeles-ca/` — page #18, city page (haath se bana, city-gen.mjs ki list mein nahi)

**Kyun:** 3 Dec California check: LA queries California page par aa rahi hain ("los angeles car shipping" pos 12.3, "car shipping los angeles", "ship car to los angeles", "vehicle shipping los angeles"), apne LA page par nahi. Owner ka faisla (3 Dec): pehle LA page.

**Baseline (3 Dec):** **90 din 0 impressions** · URL Inspection: **"URL is not on Google — Page with redirect"**, aakhri crawl **21 Jul 2026** (us waqt redirect tha, ab 200), referring page "None detected" (halan ke 188 pages link karte hain). Yani asal masla index ka hai.

**Kya badla (3 Dec):**
- Qeematein California / route pages ke mutabiq: LA→NY $1,250–1,700 / 6–10 din (pehle $1,325–1,750 / 7–10), LA→Texas $950–1,300 / 3–6 (pehle $975–1,400), LA→Seattle $700–1,100 / 3–6, LA→Florida $1,200–1,650, LA→Phoenix $300–550, LA→Las Vegas $250–450 / 1–2 din; hero, "at a glance", cost FAQ bhi
- Naya section **Shipping a Car to Los Angeles**: 7 inbound routes (NYC, Miami/Orlando, Detroit, Houston/Dallas, Seattle, Phoenix, Las Vegas → LA) route pages ke links ke saath + **After Your Car Arrives in LA** (20 din registration, VIN verification, smog — 1975 se purani gasoline / electric exempt, 7,500-mile rule, 75 ft truck delivery spot)
- Naya section **Short Trips Around Southern California**: LA ↔ San Diego, Fresno, Las Vegas, Phoenix, Bay Area, Sacramento (California page ki qeematein) + Long Beach link
- **Smog FAQ theek** ("4 saal se nayi exempt" hataya — doosri state se aane wali car par lagu nahi)
- Bina saboot claims naram: "same-day pickup", "port handles major share of nation's imports", "regularly handle production vehicles"
- 2 nayi FAQs (LA mein registration kitne din, LA aana sasta ya jana) — page + schema
- Title "Los Angeles Car Shipping: Cost, Routes & Times | Neon"; nayi description; "Last updated: December 2026"; .md copies; sitemap lastmod 2026-12-03
- URL, quote form, design: koi badlav nahi

**Status:** ✅ Live 3 Dec 2026 (commit cd09c22, owner ki ijazat se) · Local preview check ✅ (27 internal links OK, mobile overflow nahi, console errors nahi) · Google "Request indexing" ✅ 3 Dec · IndexNow (Bing) ✅ 3 Dec
**Check:** **17 Dec 2026** aur **31 Dec 2026** — impressions (pehle 0), "los angeles car shipping" kis page par aur kis position par

**Saath mein mila (baad ka kaam):** do NYC→LA pages ek doosre se takra rahe hain — `/routes/city/new-york-city-ny-to-los-angeles-ca/` (48 impr, pos 37.9) aur `/california-car-shipping/new-york-city-ny-to-los-angeles/` (46 impr, pos 42.5), aur `/new-york-to-california-car-shipping/` bhi. City-pair template pages ke titles toote hue hain ("Car Shipping from New York City, NY to | Neon").

### 3u. AI visibility — Google "Generative AI" report (AI Overviews / AI Mode) — shuru 3 Dec 2026

**Report:** Search Console → Performance → **Generative AI** (Beta): `search-console/performance/search-analytics/ai?resource_id=…` — sirf pages, countries, devices, days (queries nahi dikhata).

**Baseline (3 Dec):**
- 3 mahine: **23 clicks / 1,100 impressions / CTR 2.1%** (poori site ka aam CTR ~0.2% — AI se aane wale 10x zyada click karte hain). 106 pages AI jawabon mein aaye.
- 28 din vs pichle 28: **6 → 8 clicks se kam; 360 → 250 impressions (−30%)**, jab ke aam search +83%. Sab se bari girawat: `/car-shipping-cost/` 43 → 8, `/delaware-car-shipping/` 22 → 5.
- 3 mahine top pages (impr): homepage 290 (8 clicks) · California 117 · **terminal-to-terminal 72** · cost 58 · cost-calculator 54 · transit-times 54 · blog "best auto transport company" 39 · military 39 · contact 37 · Delaware 33 · reviews 29 (3 clicks, CTR 10%).
- Site ki taraf se theek: robots.txt sab AI bots allow (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended); llms.txt live; `//` aur `.html` wale purane URLs 308 se sahi page par jate hain.

**Kya badla (3 Dec, live 4 Dec — commit 85b807f):**
- `/car-shipping-cost/`: **Quick Answer answer-first** (under 500 mi $250–500 · 1,000–1,500 mi $600–1,100 · coast to coast $1,200–1,800 · per-mile · enclosed 30–50% · SUV/pickup/inop · season) — pehle "$500–$2,000 average" jo usi page ki table se takrata tha; enclosed premium ek jaisa **30–50%** (pehle 40–50%, 30–60% aur "$0.64–2.20/mi" teen alag); LA→NY 2,790 mi $1,250–1,700; LA→Houston 3–6 din; cheapest-months FAQ season table ke mutabiq (Jan–Feb); 2 nayi FAQs ("1,000 miles", "per mile") page + schema; visible "Last updated: December 2026" + dateModified; answer-first meta description; .md copies; sitemap lastmod
- `vercel.json`: `/services/terminal-to-terminal-shipping/` (AI ne cite kiya, 404 tha) → 301 `/services/terminal-to-terminal-car-shipping/`

**Check:** 17 Dec aur 31 Dec — Generative AI report: total impressions (baseline 250/28 din), `/car-shipping-cost/` (baseline 8/28 din)

**Agle AI qadam (ek ek kar ke):** (1) transit-times, Delaware aur cost-calculator ke Quick Answers usi tarah answer-first; (2) homepage Quick Answer (protected — chhoti tabdeeli); (3) bahar ke zikr: reviews/listings (AI apne jawab ke liye doosri sites par bhi bharosa karta hai).

### 3v. Enclosed strategy (4 Dec 2026) + site-wide enclosed premium 40–60%

**Research:** `seo/ENCLOSED-STRATEGY-2026-12.md` — GSC enclosed queries (90d), 12 live SERPs, 557 autocomplete strings, competitor pages, clusters, architecture, 30/60/90 roadmap. Volume/KD nahi (OpenSEO 3 credits) — Appendix A list tayyar.
**Bari baat:** "enclosed car transport" pos **17.2** (401 impr) — lekin **homepage** se (393), enclosed page se nahi (49 impr, pos 43.6).

**Owner ka faisla (4 Dec):** enclosed premium site par **40–60%** (market: Montway ~40%, Easy Car Shipping 40–60%, Navi 40–70%, Nexus ×1.56). Calculator (`js/calculator.js`) pehle se ×1.4–1.6.

**Kya badla (4 Dec, live — commit 85b807f):**
- ~265 jumle, 160 files: "enclosed 30–50% / 30–60% / 30–40% more" → **40–60%**; "open saves 30–60% / 40–60% less" → **30–40%** (40–60% ka sahi ulta). 512 city template pages ka FAQ ("typically costs 30-40% more") bhi. Expedited "20–40%" aur soft-side "+20–35%" nahi chhere. Texas "inbound 30–45% more" (enclosed nahi) nahi chhera.
- `/car-shipping-cost/` dono tables ka enclosed column = open low ×1.4 – open high ×1.6 ($50 round): coast to coast $1,700–2,900 (pehle 2,500), 1,000–1,500 mi $850–1,750 waghera; FAQ + "1,000 miles" FAQ; .md copies
- `/services/luxury-car-shipping/`: coast-to-coast enclosed $1,700–2,900
- `llms-full.txt`: cost section cost page ke mutabiq (purani NY→Miami $650–1,200 waghera theek; enclosed tiers naye)
- JSON-LD har badli hui page par valid (local check)

**Status:** ✅ Live 4 Dec 2026 (commit 85b807f, owner ki ijazat se) — saath mein 3u ka cost page AI kaam + terminal-to-terminal 301 bhi live (308 → sahi page). Live check ✅ (cost Quick Answer, compare 40–60%, Fresno city page, llms-full, redirect). Google "Request indexing" ✅: /car-shipping-cost/, /compare/open-vs-enclosed/, /services/enclosed-auto-transport/, /services/luxury-car-shipping/. IndexNow ✅ 50 URLs.
**Check:** 18 Dec aur 1 Jan — GSC "enclosed" queries (baseline 1,377 impr / pos 35.4 / 90 din; "enclosed car transport" 401 @ 17.2 homepage se) + Generative AI report (baseline 250 impr / 28 din)

**Abhi baqi (pillar kaam mein):** `/services/enclosed-auto-transport/` ki apni table (row-wise "~40%…~55% more", open prices cost page se mukhtalif, "Under 500 miles: VA to FL") — Stage 1 pillar rework mein theek hogi. Route/state pages ke enclosed dollar columns zyada tar ×1.4 par hain (40–60% ki neeche wali had ke andar) — har page ke kaam ke waqt dekhna.

### 3w. `/services/enclosed-auto-transport/` — page #19, enclosed PILLAR (Stage 1 of enclosed strategy)

**Kyun:** "enclosed car transport" pos 17.2 (401 impr) homepage se aa raha tha; enclosed page core searches par nahi tha. SERP: "enclosed car/auto transport" aur "enclosed car shipping" ek hi intent → ek page.
**Baseline (90 din, 4 Dec):** **0 clicks / 155 impr / pos 30.6** — top queries "sealed vehicle transport" 13 @65, "enclosed car movers" 9 @78, "enclosed car transport florida" 7 @25; core terms is page par nahi.

**Kya badla (4 Dec):**
- Title "Enclosed Car Transport: Cost, Trailers & Quotes | Neon"; H1 "Enclosed Car Transport: Covered Auto Shipping"; nayi description (40–60%, $350–800, $1,700–2,900); breadcrumb + schema "Enclosed Car Transport" (breadcrumb URL `.html` → `/`); Service schema alternateName (enclosed auto transport / car shipping / covered car transport)
- Quick Answer answer-first (40–60%, distance prices, transit, broker vs carrier) + "Last updated: December 2026"
- Cost table cost page ke mutabiq (6 tiers, open + enclosed, "40–60% more"); **"Under 500 miles: VA to FL" ghalti hataayi**; per-mile ($0.60–1.00 coast, $1.50+ short)
- "Near Me — Cost by City" (LA→Phoenix $1,100–1,900 jaisi ghaltiyan) → **"Near Me: Popular Routes & Prices"** — 7 routes cost page ke open/enclosed ke saath, route pages ke links
- Insurance section sahi: liability FMCSA-required, cargo federally required nahi → Neon ki shart $500K; cargo policy load par shared (enclosed par kam cars); "dedicated per vehicle" aur "$250K–500K+" contradiction hataya; /insurance/ link
- Bina saboot claims hataye: "10,000+ carrier network", "most competitors charge $200–500 deposits", "roughly 10% of fleet", "minimum FMCSA-required coverage plus cargo"; image alt/caption "Neon enclosed carrier" → generic (Neon broker hai)
- Comparison table: short trip $350–800 vs $250–500; per mile theek; FAQs (cost, worth-it $500–1,100 farq, deposit, non-running $150–300) + **2 nayi FAQs** ("Is open or enclosed cheaper?", "Does Neon own the enclosed trucks?") — page + schema = 10
- **Quote form enclosed par:** mini form `transport=enclosed`, hero + CTA links `?transport=enclosed`; `js/calculator.js` ab `?transport=` padhta hai (version `?v=20261204` 12 pages par)
- Homepage: services paragraph ka anchor "Enclosed Car Shipping" → "Enclosed car transport" (protected page, ek chhoti tabdeeli) + index.md
- .md copies `tools/html-to-md.mjs` se dobara + H1/Quick Answer/front matter; sitemap lastmod 2026-12-04; dates "December 2026"

**Local check ✅:** 1 H1, 10 FAQ (page = schema), 56 links OK, JSON-LD valid, console clean, no overflow; form → `/cost-calculator/?from=22191&to=33101&transport=enclosed` → Carrier Method "enclosed".
**Status:** ✅ Live 4 Dec 2026 (commit 26a365d, owner ki ijazat se) · live check ✅ (title, enclosed form, calculator.js v=20261204 with transportParam, homepage anchor) · Google "Request indexing" ✅ enclosed page + homepage · IndexNow ✅ (3 URLs)
**Check:** **18 Dec** aur **1 Jan** — "enclosed car transport" kis page par / position (pehle homepage 17.2); page impr (pehle 155/90d)

### 3x. `/compare/open-vs-enclosed/` — page #20, enclosed cluster (Stage 1, aakhri)

**Kyun:** SERP "enclosed vs open car transport" informational (Reddit, Passport, Move.org, forums) + AI Overview; page 434 words; schema aur og/twitter **About page se copy** (AboutPage + Organization with AggregateRating 5.0/47, Offers, GovernmentOrganization, breadcrumb "About") — Google ko About page lagta.
**Baseline (90 din, 4 Dec):** 0 clicks / **66 impr / pos 11.1** — "open transport" 10 @15.7, "how much cheaper is open transport compared to enclosed?" 6 @10.2.

**Kya badla (4 Dec):**
- Title "Open vs Enclosed Car Transport: Cost & Which to Choose | Neon"; H1 "Open vs Enclosed Car Transport: Cost, Risk & Which to Choose"; nayi description; og/twitter sahi (pehle "About Neon")
- **Schema:** About-page wale 2 blocks hataye → ek `@graph`: Article (dateModified 2026-12-04, author/publisher Organization), BreadcrumbList (Home › Services › Open vs Enclosed), FAQPage (6 visible FAQs). AggregateRating/Offer/GovernmentOrganization ab nahi
- Quick Answer answer-first + "Last updated: December 2026"
- Naya content (~1,360 words): at-a-glance table (9 rows), cost-by-distance table with "you pay extra" (cost page ke mutabiq) + NYC→Miami worked example, open trailer ke asal khatre (grime, rock chips, salt, drips, ramp scrapes — bina mubalgha), decision checklist, 3 examples (CR-V NY→FL open; '67 Mustang Chicago→Miami January enclosed; 911 GT3 LA→Houston lift gate), top-deck / soft / hard / single-car options, 6 FAQs (PAA wording), CTA open + enclosed calculator
- Hataye: "90% of carriers are open", "up to $500,000 per vehicle", "VA to FL under 500 miles", purani price table
- .md copies (html-to-md + H1/Quick Answer/front matter); sitemap lastmod 2026-12-04

**Local check ✅:** 1 H1, schema Article/Breadcrumb/FAQ (6 = 6 visible), 47 links OK, console clean, no overflow.
**Status:** ✅ Live 4 Dec 2026 (commit c3fcb0a, owner ki ijazat se) · live check ✅ (AboutPage 0, Article 1, og "About" 0, naya content) · Google "Request indexing" ✅ · IndexNow ✅
**Stage 1 (enclosed strategy) mukammal:** 40–60% site-wide, pillar, compare. Agla: Stage 2 — enclosed cost page, classic car page, state pages par enclosed sections.
**Check:** **18 Dec** aur **1 Jan** — impr (pehle 66/90d), "enclosed vs open" queries, Generative AI report mein yeh page

### 3y. `/enclosed-car-shipping-cost/` — page #21, NAYA page (enclosed Stage 2, pehla)

**Kyun:** enclosed cost queries (GSC 90d, 4 Dec) ~170 impr par pos 55–75: "enclosed car shipping cost" 40 @67.9, "enclosed auto transport cost" 32 @63, "enclosed car shipping rates" 27 @54.7, "enclosed car transport cost" 27 @73.9, "… cost per mile" 8 @56.6. SERP (4 Dec) mein dedicated cost articles (Passport, move.org, transportvibe) + calculators → alag page (pillar ka short cost table isko link karta hai).
**Baseline:** naya page, 0.

**Kya hai (4 Dec):** ~1,240 words — Quick Answer; cost by distance (enclosed + open + transit, cost page ke mutabiq, enclosed = open ×1.4–1.6); per mile (<500 mi $1.00+, 1,000–1,500 $0.70–1.40, coast $0.60–1.00); 6 price factors (trailer type, size/clearance, running, route, season, dates); 7 routes table (route pages links); "why quotes differ" (trailer, dates, below-market prices, deposits); lower-cost tips; 6 FAQs (PAA wording); CTA `?transport=enclosed`. Schema Article (datePublished 2026-12-04) + BreadcrumbList (Home › Enclosed Car Transport › Cost) + FAQPage. Title "Enclosed Car Shipping Cost (2026): Per Mile & Routes | Neon" (59).
**Links in:** pillar cost note, `/car-shipping-cost/` enclosed bullet, `/compare/open-vs-enclosed/` table note (anchor "enclosed car shipping cost") + .md copies; sitemap.xml, sitemap.md, llms.txt (compare page bhi llms.txt mein add).
**Saath mein:** pillar per-mile "rising past $1.50 under 500 mi" → "$1.00 or more" (500 mi par $0.70 se shuru hota hai).
**Local check ✅:** 1 H1, schema Article/Breadcrumb/FAQ (6 = 6), 51 links OK, inbound 3/3, console clean, mobile no overflow.
**Status:** ✅ Live 4 Dec 2026 (commit c42b00a, owner ki ijazat se) · live check ✅ (200, no-slash 308 → /, .md 200, sitemap + llms.txt + pillar link) · Google: pehle "URL is unknown to Google" → "Request indexing" ✅ · IndexNow ✅ (4 URLs)
**Check:** **18 Dec** aur **1 Jan** — index hua? enclosed cost queries kis page par / position (pehle 55–75)

### 3z. `/services/classic-car-shipping/` — page #22, NAYA page (enclosed Stage 2, doosra)

**Kyun:** Neon ka koi classic page nahi tha. GSC 90d (4 Dec): "classic" queries 59 impr @36.7 — "enclosed classic car transport" 14 @24.4, "classic car shipping" 12 @55, "classic car transport" 4 @25.8, "interstate classic car transport" 4 @20.2. SERP "classic car shipping" (4 Dec): hemmings, reddit r/classiccars, US News best classic, uShip classic, Passport classic cost, Reliable Carriers, Forbes Advisor, Gateway Classic Cars, Montway classic + AI Overview; PAA: cost, best way, "how many years to be classic".
**Baseline:** naya page, 0.

**Kya hai (4 Dec):** ~1,280 words — Quick Answer; best way (enclosed door-to-door, soft straps, lift gate; open top-deck for sturdy drivers); cost table (enclosed + open + transit, enclosed cost page ke mutabiq) + classic extras (non-runner $150–300, hard-sided/single-car, large classics, rural/fixed dates); insurance in transit (carrier $500K shared, per-vehicle limit, agreed-value collector policy, BOL); prep checklist (photos, leaks, fuel/battery, loose parts, convertible tops, clearance, paperwork); auctions/shows/restoration shops (Scottsdale + Kissimmee January, Monterey Car Week August; release forms; paint cure); winter salt belt; 6 FAQs (PAA wording); CTA `?transport=enclosed`. Schema Service (alternateName classic/collector/antique/vintage) + BreadcrumbList + FAQPage. Title "Classic Car Shipping: Enclosed Transport & Cost | Neon".
**Links in:** pillar "Always ship enclosed" classic bullet, enclosed cost page classic FAQ, services hub card (protected — ek chhota link), luxury page "classic cars" + .md copies; sitemap.xml, sitemap.md, llms.txt.
**Local check ✅:** 1 H1, schema Service/Breadcrumb/FAQ (6 = 6), 48 links OK, inbound 4/4, console clean, mobile no overflow.
**Status:** ✅ Live 4 Dec 2026 (commit 94c6f4e, owner ki ijazat se) · live check ✅ (200, .md 200, services hub link, sitemap, llms.txt) · Google: "URL is unknown to Google" → "Request indexing" ✅ · IndexNow ✅ (5 URLs)
**Check:** **18 Dec** aur **1 Jan** — index hua? classic queries kis page par / position (pehle 36.7 avg)

### 3aa. Enclosed on state pages — NY, TX, FL (enclosed Stage 2, teesra) — California 17 Dec ke baad

**Kyun:** GSC "enclosed + state" (90d): NY ~30 impr @38, TX ~15 @13–24, FL 7 @25. Teeno pages par enclosed section pehle se tha, lekin kamzor/ghalat. **California page 17 Dec faisle tak nahi chhua** (3b measurement).

**Kya badla (4 Dec):**
- **New York:** enclosed paragraph "NYC enclosed $1,300–1,900 to West Coast, $900–1,300 to Florida" (open ke barabar — ghalat) → "40–60% more than open: ~$1,200–1,850 to Florida, $1,350–2,150 to Texas, $1,750–2,700 to California" (page ki apni open table × 1.4–1.6); "Insurance up to $500,000 per vehicle" → "$500,000 cargo insurance required of every carrier we book" (html + index.md); links enclosed cost + classic
- **Texas / Florida:** "1.4–1.5×" → "1.4–1.6× (40–60% more)" (quick answer, card, FAQ + JSON-LD); route table enclosed column dobara (open low ×1.4 – high ×1.6, $50 round) — 11 + 11 rows, e.g. LA↔Houston $1,350–2,100 (cost/pillar/classic se match), NYC↔Miami $1,200–1,850; enclosed card par enclosed cost + classic links; .md copies
- **Bug fix (July se):** `</script>ipt>` → stray "ipt>" text page ke top par dikhta tha — texas-car-shipping aur california-car-shipping-cities se hataya
**Local check ✅:** JSON-LD valid (3 pages), 77/68/60 links OK, purane numbers 0, naye links 3/3.
**Status:** ✅ Live 4 Dec 2026 (commit 7832e2f, owner ki ijazat se) · live check ✅ (NY naya paragraph, TX 1.4–1.6, FL classic link, "ipt>" 0) · Google "Request indexing" ✅ NY, ✅ TX, ❌ **FL — "Quota Exceeded" (aaj 11 requests); 5 Dec ko karna** · IndexNow ✅ (4 URLs) · sitemap lastmod 2026-12-04
**Baqi:** California page enclosed section — 17 Dec ke baad (3b faisla ke saath).

### 3ab. Phase 2 — Batch 1 (8 Dec 2026) — after Phase 0/1 audit (`seo/PHASE-0-1-REPORT-2026-12-08.md`)

**Before (GSC, US, last 3 months to ~6 Dec):** site 59 clicks / 50,015 impr / CTR 0.1% / pos 39.1 · 28d 14 / 28.2K / pos 34 · 7d 3 / 9.81K / pos 30.6. Broken-title pages (US 90d): NYC→LA city-pair 88 impr @34.5, DC→Miami 10 @18.9, Philadelphia→Orlando 5 @34.4, San Diego→Seattle 2 @46, others 0; `/colorado-car-shipping-cities/` 266 @32.3. City queries ranking via old `.html` URLs (not the new city URLs): birmingham 46 @18.9, lexington 33 @18.8, toledo 32 @18.8, yonkers 31 @17.6, chesapeake 30 @13.6, fort wayne 30 @15.3, jackson ms 26 @13.4, wilmington de 47 @18.4.

**Test leads (8 Dec, live, before changes):**
- "Neon Test Lead 1" (email @example.com) → Web3Forms email ✅; CRM **intentionally skipped** by `api/leads.js` FAKE_EMAIL filter (example.com/test domains) — not a bug. Use a real-domain test address.
- "Neon Test Lead 2" (neonautotransport+testlead2@gmail.com, 5555550100, 22191→33101 2020 Toyota Camry) → CRM ✅ (leads row 4e2bb003…, source "Quote Calculator", notes with estimate $600–$1,300 + lead origin) + Web3Forms ✅.
- Note: calculator formula shows $600–1,300 for 1,085 mi; cost page open 1,000–1,500 mi = $600–1,100 → align later.

**Kya badla (8 Dec) — ✅ LIVE 8 Dec, commit 81add2b:**
- **Rating accuracy (rule 7):** GBP now 4.9 ★ / 50 reviews → every "5.0 on Google", "5.0 / 5…", "5.0 / 5.0 Rating based on verified Google Reviews", "5.0 Google rating from 47 reviews", "46/47 reviews" → **4.9 / 50** (≈1,400 phrases, html + .md + txt); schema `aggregateRating` (20 blocks) → ratingValue 4.9, reviewCount 50. Individual review stars ("5 out of 5 stars") and "Authentic 5.0-star reviews…" (about the shown reviews) left as is.
- **Mobile header call button:** CSS only (`css/theme.min.css`): ≤1040px the existing header phone link shows as a 42×42 phone-icon button (text kept for screen readers); theme CSS version `?v=20261123` → `?v=20261208` on 675 pages.
- **Broken titles:** 20 city-pair pages "Car Shipping from X to | Neon Auto Transport" → "Car Shipping from X to Y | Neon"; `/colorado-car-shipping-cities/` → "Colorado Car Shipping: Denver, Colorado Springs & Top Cities | Neon"; template text "for Ship Your CarFrom" / button "Get Ship Your CarFrom X to Y Quote" → "from" / "Get Your X to Y Quote" (60 files incl. .md).
- **City page titles:** NOT changed — they are already "Car Shipping {City}, ST: Cost to Ship a Car & Routes | Neon"; the issue is indexing (old `.html` URLs hold the rankings; new URLs "crawled – not indexed"). Action instead: request indexing after deploy.
**Local check ✅:** mobile header call visible 42×42, no overflow; rating 4.9 on home/reviews/Virginia/city pages; aggregateRating 4.9/50; titles fixed; JSON-LD valid.
**After deploy (done 8 Dec):** Live check ✅ (home 4.9, CSS v=20261208, Chicago→Atlanta title, reviews aggregate 4.9, calculator 200) · **Neon Test Lead 3** ✅ — CRM row `12f125d4…` (11:15 UTC), Web3Forms `success: true`, thank-you message shown · IndexNow 434 URLs → 200 · GSC **Request indexing** ✅ 9: Florida (already indexed, refresh) + city pages Birmingham, Chesapeake, Fort Wayne, Toledo, Lexington, Jackson MS, Wilmington DE (all "Crawled – currently not indexed") + Yonkers (already indexed) · GSC **Validate fix: Server error (5xx)** started 8 Dec (spam `/products/*`, `/detail/*` now 308 → 410) · **404 group NOT validated on purpose:** it holds spam URLs + old `/og-images/*` (removed in an earlier cleanup, no links left), which should stay gone, so validation would only fail.
**Not in this batch (owner decision / later):** NAP "Suite 101" (site) vs "Unit 101" (GBP); California cost-query cannibalization (after 17 Dec); homepage WebGL TBT; route pages with demand (MS→TX, DE→TX, TX→VA, Hawaii→CA).

### 3ac. Calculator page — Neon's own version (9 Dec 2026, ✅ LIVE) — plan `seo/CALCULATOR-PLAN-2026-12-08.md`
**Baseline (GSC 3 months to 6 Dec):** /cost-calculator/ 2 clicks · 1,674 impr · pos 52.3 · 265 queries. Top: car shipping cost 129 @24.2 · car shipping calculator no personal information 78 @70 · car shipping calculator 30 @70 · auto shipping rates calculator 28 @53 · car shipping cost calculator 26 @68. No AI Mode / conversational queries yet. Lighthouse mobile live 85 (LCP 1.7 s, TBT 550 ms).
**Local signal:** "near me" 223 impr @12.5 · "woodbridge" 41 @15.1 · "virginia" 932 @47 · "maryland" 52 @34.9.
**Sister site rule:** method only, no text. Sister site top 10 = conversational queries, Spanish, "interstate car transport" → not targeted. Calculator head terms (sister site 30–49) → OK.
**Kya badla:**
- `js/calculator.js` formula = cost page distance table (straight lines between tiers 0/500/1,000/1,500/2,000/2,500/3,000 mi; low 250/400/600/800/1,000/1,200/1,350, high 480/500/800/1,100/1,300/1,500/1,800), vehicle surcharges = cost page vehicle table (SUV +50–200, truck +150–300, oversized +200–500, inop +150–300), enclosed ×1.4–1.6, flexible −5% low, exact date +10%/+30% (was: no charge). 1,085 mi sedan: $600–1,300 → **$600–850**. Version `?v=20261209` (12 pages).
- Title "Car Shipping Cost Calculator: Instant Price, No Email Needed | Neon"; H1 + line "See your price range instantly. No email needed to see it." (true: range shows before the contact form); description/OG/Twitter.
- Quick Answer, per-mile table, route table = calculator output; hero badge "★★★★★ 5.0 Verified Reviews" → "4.9 / 50 Google Reviews" (missed in batch 1).
- New: "How Neon's Calculator Builds Your Estimate" (7 steps) + "Is the calculator price binding?"; worked examples Woodbridge→Miami (Camry) and Woodbridge→Dallas (SUV); "Quick Ranges From Woodbridge, VA" table (NY, Orlando, Miami, Dallas, Houston, LA); local block NoVA/DC/Maryland (office, 4.9/50, links Woodbridge/VA/DC/MD + VA route pages).
- FAQ 7 → 18 (own GSC questions; numbers updated); schema FAQPage 18, WebPage dateModified, MovingCompany (Woodbridge) node. 2,077 → 3,379 words.
- .md copies (html-to-md), sitemap lastmod 2026-12-09, llms.txt, sitemap.md.
**Local check ✅:** Woodbridge 22191 → Miami 33101 Camry open flexible = $600 – $850 (same as page); no console errors; mobile no overflow; JSON-LD valid. Lighthouse mobile local: before 84 (TBT 560 ms) → after 86 / 91 (TBT 510 / 280 ms).
**Sister-site comparison (9 Dec, owner asked):** sister calculator asks name/email/phone before any price although its H1 says "No Email Required" (Neon shows the range first). Improvements added to this batch: (1) mobile: calculator now right after the H1 (first input 1,500 px → 526 px; sister site 959 px), Quick Answer/checklist/badges below it; desktop unchanged; (2) `WebApplication` schema (#calculator); (3) "How Long Will Shipping Take for the Miles You Entered?" transit table (same tiers as `/car-shipping-transit-times/`) + link. Woodbridge→Orlando transit 2–4 → 2–3 days. Lighthouse mobile local after: 80 / 89 (TBT 780 / 340 ms, CLS 0).
**After deploy (8 Dec, commit d5bbb9b):** live check ✅ (title, WebApplication, transit, Woodbridge section, calculator.js v=20261209 with new formula) · live calculator 22191→33101 Camry = $600 – $850 shown before the contact form · **Neon Test Lead 4** ✅ CRM row `ad497fad…` (15:27 UTC), Web3Forms 200, thank-you shown · IndexNow 10 URLs → 200 · GSC Request indexing /cost-calculator/ ✅. Measure on +14 days (22 Dec) and +28 days (5 Jan) against the baseline above.
**Later:** Virginia state page route prices (VA→TX $950–1,200, VA→FL $825–1,025) are higher than the calculator → align in a later batch. Real road miles need a paid API (owner).

## 7. Change log

| Tareekh | Kya hua | Commit |
|---|---|---|
| 12 Nov 2026 | 38 state pages unique content; 20 city + 20 route pages content; 226 thin pages noindex; naya layout | a595302, c2c6a46, 96e0aff, 07b6e10 |
| 17 Nov 2026 | Quick wins (42 pages), cost page form, trust fixes, military/snowbird/another-state/Virginia content, footer addresses, hours | d4c46b0 … c4143ff |
| 19 Nov 2026 | Lead tracking (har lead ka source/page), GTM 39 pages par, GA4 key event | 71370a8 |
| 8 Dec 2026 | Calculator page: Neon's own version (formula = cost tables, no-email H1, Woodbridge examples, transit, FAQ 18, WebApplication, mobile tool first) | d5bbb9b |
| 19 Nov 2026 | 7 worked pages ke liye Google "Request indexing" | — |
| 19 Nov 2026 | Page #1 transit times: guarantee/FMCSA section, timeline + routes, seasons, din ki ranges theek; live + index request | b8759d7 |
| 19 Nov 2026 | Page #2 California: in-state routes, Live Oak office, Hawaii→CA, qeematein route pages ke mutabiq, smog claim theek; live + index request | 036b1b5 |
| 19 Nov 2026 | Homepage hero: car-carrier photo background (protected page — nazar) | a2a55f5 |
| 20 Nov 2026 | Homepage hero: HD Unsplash photo (lettering removed), asset version 20261120 | 9bc2a39, 6d08ac4 |
| 20 Nov 2026 | Homepage: service photo cards + 5 step cards live; asset version 20261121; IndexNow / and /image-credits/ | aad6499..f6b9513 |
| 20 Nov 2026 | Site-wide hover effects (buttons lift/glow/shine, cards lift + blue top line) + homepage scroll reveal; asset version 20261122. Content/URLs unchanged | de8cdf8 |
| 21 Nov 2026 | SEO audit (OpenSEO + full scan, `seo/AUDIT-2026-11-21.md`). Quick fixes live: descriptive "Learn more" links on homepage, blog/author WebP thumbnails + lazy loading, 1280px hero for 1x desktops, h4→h3 on Woodbridge, Arlington, cheapest-way, Woodbridge blog; asset version 20261123; IndexNow 7 URLs | 5102575 |
| 21 Nov 2026 | `/florida-to-california-car-shipping/` thin page rebuild live (298 → ~1,430 words); request indexing + IndexNow | c19639d |
| 22 Nov 2026 | `/insurance/` rebuild live (246 → ~1,250 words), insurance blog 301 → /insurance/, site-wide "$500K secondary policy" claim theek (63 files); request indexing + IndexNow | 1993053 |
| 22 Nov 2026 | `/compare/neon-vs-montway/` honest sourced comparison live (~150 → ~1,160 words); request indexing + IndexNow | 2d89d51 |
| 22 Nov 2026 | `/compare/neon-vs-nexus/` sourced comparison live (~1,030 words) + 21 files "secondary $500K" wording theek; request indexing + IndexNow 7 URLs | 9824dab |
| 22 Nov 2026 | `/new-york-to-california-car-shipping/` research-based rebuild live (~1,700 words) + NY state page row aligned/linked; request indexing + IndexNow | 424e4e3 |
| 22 Nov 2026 | `/texas-to-california-car-shipping/` research-based rebuild live (~1,720 words) + Texas state page prices aligned/linked; recrawl request + IndexNow | d66b0ba |
| 22 Nov 2026 | `/florida-to-new-york-car-shipping/` thin → research-based rebuild live (~1,620 words, season price table) + NY page link; recrawl + IndexNow | 3393683 |
| 23 Nov 2026 | `/new-york-to-florida-car-shipping/` research-based rebuild live (~1,600 words) + snowbird & NY page prices aligned; request indexing + IndexNow 3 URLs | 75a30d6 |
| 25 Nov 2026 | Page #11 Michigan→California route page (~1,600 words, prices, emissions, drive vs ship); Michigan page row aligned; live + index request + IndexNow | ac995b1 |
| 25 Nov 2026 | Page #12 Car Shipping Cost Report 2026 (naya, backlinks ke liye); cost page qeematein route pages ke mutabiq + report link; MI→CA og description fix; live + index request + IndexNow | 5b8ac05 |
| 25 Nov 2026 | Homepage title/meta/H1/5 H2 tuning ("auto transport" pos 12.5 → page 1 target); live + index request + IndexNow | 1dce660 |
| 25 Nov 2026 | Page #13 RoadRunner Auto Transport reviews (naya, 1,900 searches); neon-vs-roadrunner 301; compare hub par 9 comparisons; live + index request + IndexNow | 5a5f659 |
| 26 Nov 2026 | Technical SEO audit + fixes (sitemap, canonicals, redirect links, orphans, image sizes, schema accuracy, $500k insurance, founded 2025, Sacramento 301) + CA→TX page; live, IndexNow 420, sitemap resubmit, live tests | 291bf50, 5f6a314 |
| 30 Nov 2026 | 196 city pages unique (data-driven) + Texas state page rewrite; live, IndexNow 197, GSC validations started (182 + 66), Texas index request | be4609b, da87cd7 |
| 30 Nov 2026 | Florida state page rewrite (snowbird table, registration, cities, hurricane, Auto Train, video reviews kept); live + index request + IndexNow | c302b63 |
| 30 Nov 2026 | Military service page rewrite (PPA.mil facts) + blog 301 merge; Army base names restored (Fort Hood/Benning/Gordon) site-wide; live + index request + IndexNow | 3e201eb |
| 3 Dec 2026 | California page pehla check (pos 42 → 29.4, impr dugne); Page #18 Los Angeles city page: qeematein aligned, "Shipping a Car to LA" + DMV steps, SoCal short trips, smog FAQ theek, 2 FAQs, naya title (page July se index nahi tha); live + index request + IndexNow | cd09c22 |
| 4 Dec 2026 | Cost page AI Quick Answer + 2 FAQs; enclosed premium 40–60% site-wide (160 files, open savings 30–40%); cost page enclosed columns ×1.4–1.6; llms-full + luxury prices; terminal-to-terminal 301; `seo/ENCLOSED-STRATEGY-2026-12.md`; live + index request (4 pages) + IndexNow (50) | 85b807f |
| 4 Dec 2026 | Page #19 enclosed pillar: title/H1 "Enclosed Car Transport", Quick Answer, cost + route tables (40–60%), insurance facts, unverified claims out, 2 FAQs, enclosed-default quote form (calculator.js ?transport=), homepage anchor; live + index request (2) + IndexNow | 26a365d |
| 4 Dec 2026 | Page #20 open vs enclosed: decision guide ~1,360 words, own Article/Breadcrumb/FAQ schema (copied About-page schema + og removed), cost-difference table, 3 examples, 6 FAQs; live + index request + IndexNow | c3fcb0a |
| 4 Dec 2026 | Page #21 NEW /enclosed-car-shipping-cost/ (~1,240 words, per mile, factors, routes, 6 FAQs, Article/Breadcrumb/FAQ); links from pillar, cost, compare; sitemaps + llms.txt; live + index request + IndexNow | c42b00a |
| 4 Dec 2026 | Page #22 NEW /services/classic-car-shipping/ (~1,280 words, cost + extras, insurance, prep, auctions, salt belt, 6 FAQs, Service/Breadcrumb/FAQ); links from enclosed, enclosed cost, services hub, luxury; sitemaps + llms.txt; live + index request + IndexNow | 94c6f4e |
| 4 Dec 2026 | Enclosed on NY/TX/FL: NY enclosed prices + insurance wording fixed, TX/FL 1.4–1.6× + route-table enclosed columns, cost/classic links; stray "ipt>" removed (TX, CA cities); live + index request NY, TX (FL quota → 5 Dec) + IndexNow | 7832e2f |

Data files: `seo/data/` (Search Console exports). Har check par nayi file add hogi.
Yeh poora `seo/` folder sirf hamare liye hai — `.vercelignore` ki wajah se website par public nahi hota.
Tools: `node tools/page-status.mjs <gsc.tsv>` (har page ka noindex/sitemap/aakhri change), `node tools/gsc-save.mjs` (Search Console table ko TSV banana).
