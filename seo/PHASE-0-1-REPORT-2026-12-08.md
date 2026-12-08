# Neon Auto Transport — Phase 0 + Phase 1 report (8 Dec 2026)

Read-only. Nothing was changed on the site for this report. Sources: repo files, live site, Google Search Console (US filter where noted), Google SERP, local Lighthouse 13 (mobile).

---

## PHASE 0 — Inventory

### Stack, code, deploys
- Static HTML site (Tailwind CSS + small vanilla JS), **no CMS / no framework**. Repo: GitHub `jerryofficial402-hash/neon-site` (local `…/scratch/neon-site`).
- Hosting: **Vercel** project `neon-site`, auto-deploys on push to `main` (~30 s). Serverless: `api/leads.js`, `api/chat.js`, `api/gone` (410 for spam URLs).
- Accounts are Neon's own (GitHub, Vercel, Google `neonautotransport@gmail.com`). America Car Transport is a different site and account — not touched.

### Pages (sitemap.xml) — full list: `seo/data/page-inventory-2026-12-08.tsv`
| Check | Result |
|---|---|
| URLs in sitemap | **434** (all files exist, all 200) |
| Sections | 245 `/routes/…`, 141 state/route/guide pages at root, 24 services, 11 blog, 8 compare, 3 Spanish |
| H1 | every page has exactly 1 |
| noindex pages in sitemap | 0 |
| Canonical / description | present on all (5 flagged were attribute-order false positives) |
| Duplicate titles | 0 |
| **Broken titles** | **8** city-pair pages: "Car Shipping from Chicago, IL to \| Neon…" (Chicago→Atlanta, Las Vegas→Denver, LA→Las Vegas, NYC→LA, Philadelphia→Orlando, San Diego→Seattle, DC→Miami) + `/colorado-car-shipping-cities/` "Denver to \|" |
| Titles over 60 chars | 167 (cut off in Google) |
| Descriptions over 160 chars | 45 |
| Word count | 108 pages 1,000+ · 258 pages 600–1,000 · 61 pages 300–600 · 7 under 300 |
| Schema | FAQPage on 409 pages; Organization/Service on most; LocalBusiness/MovingCompany with the real Woodbridge / Live Oak addresses; **AggregateRating 5.0 / 47 on 9 pages** (see GBP below) |

### robots.txt, sitemap, indexing, redirects
- robots.txt allows everything (incl. CSS/JS); only `/routes/route-template.html` disallowed. AI bots allowed. Sitemap listed. ✅
- Sitemap has `<lastmod>` on every URL. ✅
- **Search Console › Pages (last update 4 Dec): 306 indexed, 35,344 not indexed.**

| Reason | Pages | What it is | Status |
|---|---|---|---|
| Server error (5xx) | 17,081 | Spam URLs from the domain's previous owner: `/products/2076923`, `/detail/815389106`… last crawled **Aug 2026** | Already fixed — they now return **410 Gone** (`vercel.json` → `/api/gone`). Needs "Validate fix" in GSC |
| Not found (404) | 12,001 | Same spam URLs (Oct crawls) + old `/og-images/og-*/` paths from an old sitemap | Correct response; no action except Validate fix |
| Blocked by robots.txt | 5,553 | Old blocked spam paths | "Passed" |
| Page with redirect | 338 | Old URL variants (`//`, `.html`, no slash) | Normal |
| **Crawled – currently not indexed** | **267** | **153 city pages + 64 state pages** + 12 route + others, mostly crawled Sep–Nov (before the 30 Nov city rebuild) | Real issue — see Phase 2 |
| Discovered – not indexed | 39 | | |
| Excluded by noindex | 45 | Thin pages noindexed on 12 Nov (on purpose) | |

### Mobile Lighthouse (local, Lighthouse 13, 8 Dec)
| Page | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Homepage | 74 | 100 | 100 | 100 | 1.6 s | 0 | **1,130 ms** |
| /california-car-shipping/ | 74 | 93 | 100 | 100 | 1.6 s | 0 | **1,400 ms** |
| /car-shipping-cost/ | 82 | 100 | 100 | 100 | 1.6 s | 0 | 730 ms |
| /cost-calculator/ | 85 | 100 | 100 | 100 | 1.7 s | 0 | 550 ms |

LCP and CLS are good. The weak point is **Total Blocking Time**: homepage `js/journey.js` (WebGL 3D truck scene added 20 Nov) ≈ 1.1 s of script; California page inline script ≈ 1.8 s; GTM + GA ≈ 1.1 s on every page. (PageSpeed Insights API was over its daily anonymous quota, so Lighthouse ran locally.)
California a11y 93: breadcrumb `<ol>` holds non-`<li>` items; 2 small touch targets (video link, map card).

### Quote form and lead delivery
- Every page: mini form (Pickup ZIP, Delivery ZIP, vehicle) in the first screen on mobile and desktop → opens `/cost-calculator/` prefilled (`?from=&to=&vehicle=&transport=`).
- Calculator: **2 steps** — step 1 route, date, vehicle(s), open/enclosed → shows the price range → step 2 name, email, phone → submit.
- Delivery: `/api/leads/` (server) → **Neon CRM** webhook (`neon-crm-app.vercel.app/api/webhooks/leads`) + **Web3Forms email** + GA4 `generate_lead` (GTM) with lead form / source / landing page / lead page; the CRM note carries "Lead origin | First page | Sent from".
- Since the last test: on 4 Dec only the `?transport=` reading was added to `js/calculator.js`; the submit code was not touched. **No test lead has been sent since** → do one before/with the next deploy.
- **Phone in the header on mobile: NO** — the header shows logo, "Get a Quote" and the menu; the phone link is hidden inside the menu. (A "Call (571) 576-7711" button does show in the first screen on most pages.)

### Google Business Profile (from Google, 8 Dec)
- **Woodbridge:** "Neon Auto Transport LLC" · category *Vehicle shipping agent* · **4.9 ★, 50 Google reviews** · 2709 Neabsco Common Pl **Unit** 101, Woodbridge VA 22191 · (571) 576-7711 · website linked · managed by Neon.
- **Live Oak, CA:** own profile, **5.0 ★ (3)**.
- The pasted prompt mentions "two locations in Windsor" — that does not match Neon (Woodbridge VA + Live Oak CA); likely from another site's screenshots.
- **Mismatches with the site:** site says "5.0 on Google" (hero on most pages) and schema 5.0 / 47 reviews → real is 4.9 / 50. Site says "Suite 101", GBP says "Unit 101". GBP name has "LLC".

### Tracking
Already in place since 19 Nov: GA4 key event `generate_lead` with Landing page / Lead page / Traffic source dimensions, and lead origin in every CRM note. Leads per page = CRM notes or GA4 → Key events by Landing page.

---

## PHASE 1 — Search Console, last 3 months, **United States, Web**

Totals: **59 clicks · 50,015 impressions · CTR 0.1% · avg position 39.1** (376 pages, 1,000 query rows covering 34,930 impressions).

### 1. Top 20 pages by impressions
| # | Page | Clicks | Impr. | Pos |
|---|---|---|---|---|
| 1 | /california-car-shipping/ | 1 | **17,249** | 41.5 |
| 2 | / (homepage) | 15 | 3,984 | 29.4 |
| 3 | /car-shipping-quote/ | 0 | 2,225 | 41.2 |
| 4 | /services/open-auto-transport/ | 0 | 1,609 | 47.3 |
| 5 | /services/military-car-shipping/ | 0 | 1,381 | 52.0 |
| 6 | /cost-calculator/ | 0 | 1,355 | 58.8 |
| 7 | /how-to-ship-a-car-to-another-state/ | 0 | 1,036 | 54.8 |
| 8 | /delaware-car-shipping/ | 0 | 969 | 31.5 |
| 9 | /car-shipping-cost/ | 0 | 937 | 59.6 |
| 10 | /virginia-car-shipping/ | 0 | 854 | 50.0 |
| 11 | /florida-to-new-york-car-shipping/ | 0 | 784 | 70.8 |
| 12 | /services/snow-bird-car-shipping/ | 0 | 679 | 39.3 |
| 13 | /california-to-new-york-car-shipping/ | 0 | 608 | 57.1 |
| 14 | /new-york-car-shipping/ | 0 | 571 | 46.2 |
| 15 | /alabama-car-shipping/ | 0 | 511 | 37.6 |
| 16 | /services/terminal-to-terminal-car-shipping/ | 0 | 501 | 24.7 |
| 17 | /routes/city/milwaukee-wi/ | 0 | 420 | 40.2 |
| 18 | /washington-dc-car-shipping/ | 0 | 412 | 27.2 |
| 19 | /best-car-shipping-companies/ | 0 | 380 | 22.1 |
| 20 | /car-shipping-transit-times/ | 0 | 359 | 33.1 |

The California page alone has **34% of all US impressions**.

### 2. Keyword clusters (US, 3 months)
| Cluster | Queries | Impr. | Clicks | Avg pos | Biggest queries | Page Google uses now | Page that should own it |
|---|---|---|---|---|---|---|---|
| Cost / price | 175 | 8,955 | 0 | 44.3 | car shipping cost 1,835; how much does it cost to ship a car 1,111; car transport cost 301 | **California page (5,997)**, cost page 641, calculator 345 | **/car-shipping-cost/** |
| Generic service | 213 | 7,982 | 4 | 36.2 | auto transport 966; car shipping 877; ship car to another state 295; ship my car 251 | California 2,347, homepage 1,164 | **Homepage** (+ "another state" → its guide) |
| Route A→B | 267 | 6,577 | 0 | 44.2 | florida to new york 164; mississippi to texas 102; texas to california 94 | California 1,149, Delaware 253 | each **route page** |
| State / city | 139 | 3,549 | 0 | 42.4 | california car shipping 217; car delivery northeast texas 115; delaware 94 | California, Delaware | **state / city pages** |
| Calculator / quote | 88 | 3,037 | 0 | 42.2 | car shipping quotes 617; car transport quote 208; car shipping calculator no personal information 98 | /car-shipping-quote/ 1,491, California 700 | **/car-shipping-quote/** (quotes) + **/cost-calculator/** (calculator) |
| Open / enclosed | 56 | 2,577 | 1 | 42.3 | enclosed car transport 403; open car transport 302 | open service 1,260, homepage 896 | open → /services/open-auto-transport/, enclosed → enclosed pillar (live 4 Dec) |
| Military | 39 | 1,265 | 0 | 53.0 | military car shipping 262 | military page 1,198 | military page ✅ (rebuilt 30 Nov) |
| Snowbird | 12 | 585 | 0 | 40.0 | snowbird car shipping 221 | snowbird page | snowbird page |
| Brand | 6 | 207 | **13** | 18.0 | neon auto transport 95; neon transport 69 | homepage | homepage |
| Near me / local | 5 | 196 | 1 | 12.1 | car shipping near me 84; woodbridge auto transport 32 | homepage | homepage + /car-shipping-woodbridge-va/ |

### 3. Striking distance (position 8–20, 20+ impressions) — 34 queries, top ones
| Query | Impr. | Pos | Page |
|---|---|---|---|
| auto transport | 966 | 12.8 | homepage |
| enclosed car transport | 403 | 17.7 | homepage (enclosed pillar reworked 4 Dec to take it) |
| car shipping cost fresno ca | 86 | 11.4 | California page |
| car shipping near me | 84 | 10.5 | homepage |
| car shipping companies | 70 | 16.7 | homepage |
| nationwide car shipping company | 66 | 17.3 | homepage |
| auto transport wilmington de / auto transport services in delaware | 47 / 38 | 18.4 / 13.8 | Delaware page |
| birmingham / lexington / toledo / yonkers / chesapeake / fort wayne car shipping | 30–46 each | 13.6–18.9 | city pages exist |
| car shipping quotes washington dc | 38 | 13.6 | DC page |
| best car shipping suffolk va / quotes suffolk va | 38 / 29 | 17 / 19.8 | **no Suffolk page** |
| woodbridge auto transport | 32 | 18.5 | |
| bay area car shipping | 30 | 15.1 | California page |
| auto transport companies jackson ms | 26 | 13.4 | city page exists |

### 4. High-impression, zero-click pages
/car-shipping-quote/ 2,225 @41 · /services/open-auto-transport/ 1,609 @47 · military 1,381 @52 · /cost-calculator/ 1,355 @59 · how-to-ship-another-state 1,036 @55 · Delaware 969 @31.5 · /car-shipping-cost/ 937 @60 · Virginia 854 @50 · Florida→New York 784 @71 · snowbird 679 @39.
At positions 40–70 zero clicks is expected; the issue is position (and, for the cost/quote pages, that the California page takes their queries — see 5).

### 5. Cannibalization (same query, 2+ Neon pages)
| Query (US impr.) | Pages (impr @ pos) |
|---|---|
| car shipping cost (1,926) | **California 1,785 @37** · calculator 129 @24 · quote 6 @24 · cost page 6 @32 |
| how much does it cost to ship a car (1,144) | **California 858 @38** · cost page 267 @66 · calculator 19 @53 |
| car shipping (756) | California 741 @30 · homepage 15 @6 |
| car shipping quotes (620) | quote page 560 @29 · California 60 @37 |
| car transport cost (303) | California 295 @55 · calculator 5 @23 · cost page 3 @57 |
| ship car to another state (295) | California 190 @51 · guide 105 @60 |
| ship my car (243), how much to ship a car (199), car shipping rates (206) | mostly California |

**Main finding:** Google treats the **California page as Neon's national "car shipping cost" page** (its title starts "California Car Shipping Cost…"). The real cost page barely gets these queries. This is the biggest single fix — but the California page is also Neon's biggest impression source and is in a measurement window until 17 Dec, so it needs a careful, separate step.

### 6. Demand with no fitting (indexable) page
| Query group | Impr. | Now |
|---|---|---|
| Hawaii → California | 597 @37.6 | page exists but thin (464 words); California page section takes the queries |
| Mississippi → Texas | 102 @20.8 | page exists but **noindex** (228 words) |
| Texas → Virginia | 77 @33.8 | **noindex** (228 words) |
| Delaware → Texas | 73 @25.8 | **noindex** (228 words) |
| Florida → Illinois, New York → Delaware, New York → Washington, New York → Alabama, Florida → Delaware | 70–100 each | **no page** |
| Suffolk VA car shipping | 67 @17–20 | no page (Hampton Roads; Chesapeake page exists) |
| "car shipping calculator no personal information" | 98 | Neon's calculator already shows the price before asking for contact details — not said on the page |

### 7. Brand vs non-brand (US, 3 months)
Brand ("neon…"): 6 queries, **207 impressions (0.6%) but 13 clicks (68% of query-level clicks)**, avg pos 18. Non-brand: 99.4% of impressions, ~6 clicks. Non-brand rankings are the whole opportunity.

---

## Ranked opportunities (best first)
1. **Ratings + NAP accuracy (rule 7):** "5.0 on Google" and schema 5.0/47 → **4.9 / 50**; decide "Suite" vs "Unit" 101 so site and GBP match. Low effort, trust-critical.
2. **Cost-query cannibalization:** make /car-shipping-cost/ the owner of "car shipping cost / how much does it cost to ship a car" (8,955 impr cluster); California page title/links to point national cost intent there. *After the 17 Dec California check.*
3. **Homepage striking distance:** "auto transport" 12.8 (966), "car shipping companies" 16.7, "nationwide car shipping company" 17.3, "car shipping near me" 10.5 — internal links with these anchors to the homepage; homepage TBT fix.
4. **City pages at 13–19:** Birmingham, Lexington, Toledo, Yonkers, Chesapeake, Fort Wayne, Jackson MS, Wilmington DE, DC quotes — title/description to match the exact query ("{City} Car Shipping: Cost & Quotes").
5. **Re-crawl the 217 "crawled – not indexed" city/state pages** (most were crawled before the 30 Nov rebuild): sitemap lastmod is current; add internal links from state pages to their city pages; request indexing for the top ones (10/day limit).
6. **Mobile header phone number** (CSS only — the link already exists in the header markup).
7. **Fix 8 broken city-pair titles** + `/colorado-car-shipping-cities/`.
8. **Route pages with proven demand:** rebuild and index Mississippi→Texas (102 @20.8), Delaware→Texas, Texas→Virginia; strengthen Hawaii→California (597).
9. **Homepage + California TBT:** load the WebGL scene only on desktop / after interaction; trim the California inline script.
10. **GSC housekeeping:** "Validate fix" on the 5xx (now 410) and 404 groups.
