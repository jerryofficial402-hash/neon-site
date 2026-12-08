# Calculator page plan — Neon's own version (8 Dec 2026)

Input: the sister-site learnings the owner pasted (method only, **no text, tables or FAQ wording from americacartransport.com**).
Page: `/cost-calculator/` (protected page → needs the owner's OK before any bigger change).

## Baseline (Search Console, 3 months to 6 Dec 2026)

| Metric | /cost-calculator/ |
|---|---|
| Clicks | 2 |
| Impressions | 1,674 |
| Avg position | 52.3 |
| Queries | 265 |

Top queries (impressions, position):
- car shipping cost: 129, 24.2 (the page's best rank)
- car shipping calculator no personal information: 78, 70.0
- car shipping calculator: 30, 70.2
- auto shipping rates calculator: 28, 53.1
- enclosed car shipping cost: 28, 76.6
- car shipping cost calculator: 26, 67.6
- auto transport calculator: 23, 61.6

No conversational / AI Mode style queries yet (no "total price", car model + year, etc.).

Page today:
- 2,077 words, 3 tables, 7 FAQs. Schema: FAQPage, Service, Breadcrumb, Organization.
- The price range **already shows before the contact form**, so "no email needed to see your price" is a true claim.
- Distance = straight line × 1.2 (not real road miles).
- Formula gives $600–1,300 for 1,085 mi, but the cost page says $600–1,100 for 1,000–1,500 mi. These need to match.

## Neon's local signal (Search Console, 3 months)

| Query group | Impressions | Avg position |
|---|---|---|
| "… near me" | 223 | **12.5** (car shipping near me 84, auto shipping near me 47) |
| "woodbridge" | 41 | **15.1** (woodbridge auto transport 32) |
| "virginia" | 932 | 47 (auto transport virginia 67, virginia car shipping 52, texas→virginia 32+20, NY→virginia 28, VA→TX 26, VA→FL 24) |
| "maryland" | 52 | 34.9 (CA→MD, NY→MD) |

## Overlap with the sister site

Figures come from the owner's data; a live SERP check was not possible because OpenSEO had no credits left.
- **Sister site in the top 10:** conversational queries (car model + year, "total price please", "how much would it cost to transport my car to another state", "which vehicle shipping companies explain their pricing…"), Spanish pages (5–12), "interstate car transport" (9.9), SUV/truck page (12.1). **Neon should not target these.**
- **Sister site at 30–49 (not top 20):** car shipping cost (44), car shipping calculator (40), and the other calculator head terms. Neon already gets impressions for these, so they are allowed. Both sites are still far from page 1.

## Proposed batch: calculator page

Original wording; the tool stays at the top.
1. **Title/H1:** say what is true. "Car Shipping Cost Calculator: See Your Price Range Instantly — No Email Needed to See It". Description to match.
2. **Formula fix:** align the calculator ranges with the cost page and the 40–60% enclosed premium, so the two pages never disagree.
3. **"How Neon's estimate is built"** (short, honest): the distance method, vehicle, open/enclosed, season and flexibility, why it is a range, and what makes it a locked carrier price (the existing "online estimate vs locked quote" section is reworked into this).
4. **Worked examples from Neon's home lanes:** Woodbridge VA → Miami FL and Northern Virginia → Dallas TX (lanes with demand in Search Console). Each shows miles, vehicle and how the range is built, using Neon's own formula.
5. **Local block:** "Shipping a car from Northern Virginia, DC or Maryland". Woodbridge office (GBP name and address), the 4.9 ★ / 50 Google reviews, and links to the Virginia page and top VA routes.
6. **FAQ 7 → ~18:** questions from Neon's own Search Console data. Examples: cost per mile, cost to another state, enclosed cost, cross-country, VA→FL / VA→TX cost, "is the price binding", "do I pay upfront". Questions where the sister site is top 10 are skipped.
7. **Schema:** FAQPage updated; LocalBusiness link to the Woodbridge office.
8. **No duplication of the cost page:** big distance and vehicle-type tables stay on `/car-shipping-cost/`; the calculator links there. The calculator page is "tool + how your number is built + local lanes"; the cost page is the full price guide.
9. **Speed:** mobile Lighthouse before and after; no new scripts.
10. Target ~3,000 words total.

Not in this batch:
- Spanish (sister site already leads there; risk of the two sites competing).
- Real road miles. These would need a paid distance API (owner decision).
- California page (wait for the 17 Dec decision).

After deploy: Neon Test Lead 4 · Request indexing · IndexNow · tracker · measure on +14 and +28 days.
