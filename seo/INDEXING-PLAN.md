# Indexing plan — 26 Nov 2026

Source: Google Search Console → Pages, filtered to sitemap.xml (data up to ~22 Nov) + `node tools/similarity.mjs state|city`.

## 1. What Google says

| | Pages |
|---|---|
| **Indexed** | **121** |
| Not indexed | 314 |
| — Crawled – currently not indexed | 188 |
| — Page with redirect | 68 |
| — Discovered – currently not indexed | 51 |
| — Blocked by robots.txt (fixed, "Passed") | 6 |
| — noindex | 1 |

**Crawled – currently not indexed (188):** about 133 city pages (122 city + 11 city-to-city), **~39 of the 51 state pages** (including Texas, Florida, Ohio, Pennsylvania, Illinois, North Carolina, Michigan), 6 "cities" hubs, 5 state routes, /insurance/, /should-i-ship-or-drive-my-car/, a blog post and /compare/broker-vs-carrier/.
**178 of the 188 were last crawled before 12 Nov**, when the state pages were still copy-paste templates. Google hasn't been back since the rewrite.

**Page with redirect (68):** all /routes/city/ pages, last crawled 19–22 July 2026. Today they return 200 (the live audit confirmed it), so this is stale data.

## 2. Why

1. **Near-duplicate city pages.** 204 of the 226 city pages share 70–96% of their text with another city page (e.g. Charleston SC vs Charleston WV 79%). Google treats them as template/doorway pages and doesn't index them, and a large share of thin pages lowers Google's view of the whole site. Their combined value in 90 days: **2 clicks, 1,790 impressions** (one click from Fresno, which is unique).
2. **State pages still share 34–45% of their text** with other state pages (common template sections), and Google's last look at most was before the 12 Nov rewrite.
3. **Young domain, few links** (17 linking sites), so Google crawls less often and is pickier about what it indexes.

## 3. Plan

| # | Work | Effect | Risk |
|---|---|---|---|
| A | **204 duplicate city pages → `noindex` and out of the sitemap** (pages stay up for visitors and internal links). Keep the 22 unique ones. | Google focuses on pages worth indexing; better site-quality signal | ~0 traffic lost (2 clicks/90 days, both from kept pages). Reversible. |
| B | In Search Console, **"Validate fix"** on "Crawled – currently not indexed" and "Page with redirect" | Google recrawls the whole group and sees the new content | None |
| C | **Request indexing** (10/day) for the top state pages: Texas, Florida, Ohio, Pennsylvania, Illinois, North Carolina, Michigan… | Faster recrawl of the most valuable pages | None |
| D | **Make state pages more distinct, one at a time** (by demand): state-specific price table, real routes and interstates, DMV/registration rules, weather/season, local cities — cut the shared template text from ~40% to under 20% | Fixes the root cause for state pages | Normal page work, same as route pages |
| E | Keep building links (BACKLINK-PLAN.md) | More crawling and trust | — |

Unique city pages to keep indexed (shared text <50%): los-angeles-ca, fresno-ca, hammond-in, cary-nc, topeka-ks, scottsdale-az, flint-mi, sacramento-ca, glendale-az, fort-lauderdale-fl, corpus-christi-tx, canton-oh, long-beach-ca, el-paso-tx, ann-arbor-mi, gilbert-az, alexandria-va, tempe-az, fairfax-va, rockville-md, gaithersburg-md, ashburn-va.

## 4. Check

- 3 Dec and 10 Dec: Pages report (sitemap filter) — indexed count should rise from 121; validation progress.
- State pages indexed one by one after B + C.

## 5. Update 26 Nov 2026 — owner decision: make city pages unique (not noindex)

- 196 duplicate city pages rebuilt with `tools/city-gen.mjs` from verified data in `seo/data/cities.json`
  (coordinates: Zippopotam/Wikidata; population, county, founded, rivers, capital/county seat: Wikidata; interstates: Wikipedia article).
- Each page: 6-route price table (3 nearest hubs + 3 long routes; distance = straight line × 1.2, Lake Michigan/Erie detours; prices from route-page model),
  metro/size-based pickup notes, region weather, snowbird note, state registration office, university note, nearby city links, 5 FAQs with city numbers.
- Duplication: closest-page similarity avg **0.33** (old **~0.78**); 196/196 pass QA (`node tools/city-qa.mjs`).
- Not done: 8 Alaska/Hawaii city pages (need ocean-shipping research), still old template.
