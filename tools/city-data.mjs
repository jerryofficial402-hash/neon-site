// Builds seo/data/cities.json: verified facts per city page, from public sources.
//   - coordinates: api.zippopotam.us (same source the site's calculator uses)
//   - population, county: Wikidata (via the city's Wikipedia article)
//   - interstates: counted from the Wikipedia article text (Transportation / highways)
//   node tools/city-data.mjs [slug ...]   (no args = all slugs in tools/out/dup-cities.json)
import fs from 'node:fs';
const UA = 'NeonAutoTransportSiteResearch/1.0 (site content research)';
const STATES = { AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'District of Columbia',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming' };
const OUT = 'seo/data/cities.json';
const db = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : JSON.parse(fs.readFileSync('tools/out/dup-cities.json', 'utf8'));

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const j = async (u) => { for (let t = 0; t < 4; t++) { if (/wiki/.test(u)) await sleep(1500 * (t + 1)); try { const r = await fetch(u, { headers: { 'user-agent': UA } }); if (r.ok) return await r.json(); if (r.status === 404) return null; if (r.status === 429) await sleep(30000); } catch {} await new Promise(r => setTimeout(r, 800)); } return null; };
const nameFromPage = (slug) => {
  // prefer the H1 on the existing page: "Car Shipping in Charleston, WV"
  for (const f of [`routes/city/${slug}.html`, `routes/city/${slug}/index.html`]) if (fs.existsSync(f)) {
    const m = fs.readFileSync(f, 'utf8').match(/<h1[^>]*>[^<]*?(?:in|to)\s+([^<,]+),\s*([A-Z]{2})\s*</);
    if (m) return [m[1].trim(), m[2]];
  }
  const st = slug.slice(-2).toUpperCase();
  return [slug.slice(0, -3).split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' '), st];
};

async function one(slug) {
  const [city, st] = nameFromPage(slug);
  const stateName = STATES[st];
  const rec = { slug, city, st, state: stateName };
  // coordinates
  const z = await j(`https://api.zippopotam.us/us/${st.toLowerCase()}/${encodeURIComponent(city.toLowerCase())}`);
  if (z && z.places && z.places.length) {
    const ps = z.places; rec.lat = +(ps.reduce((s, p) => s + +p.latitude, 0) / ps.length).toFixed(4); rec.lon = +(ps.reduce((s, p) => s + +p.longitude, 0) / ps.length).toFixed(4);
    rec.zip = ps[0]['post code']; rec.zipCount = ps.length;
  }
  // wikipedia article
  const titles = st === 'DC' ? ['Washington, D.C.'] : [`${city}, ${stateName}`, `${city} (city), ${stateName}`, city];
  let page = null;
  for (const t of titles) { const s = await j(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(t.replace(/ /g, '_'))}`); if (s && s.type === 'standard' && (s.description || '').match(/city|town|village|county seat|capital|borough|CDP|census|community/i)) { page = s; break; } }
  if (page) {
    rec.wiki = page.titles.canonical; rec.wikidata = page.wikibase_item; rec.desc = page.description;
    // wikidata facts
    const wd = await j(`https://www.wikidata.org/wiki/Special:EntityData/${page.wikibase_item}.json`);
    const ent = wd && wd.entities && wd.entities[page.wikibase_item];
    if (ent) {
      const pops = (ent.claims.P1082 || []).map(c => ({ v: +((c.mainsnak.datavalue || {}).value || {}).amount, y: ((((c.qualifiers || {}).P585 || [])[0] || {}).datavalue?.value?.time || '+0000').slice(1, 5) })).filter(p => p.v);
      if (pops.length) { pops.sort((a, b) => b.y - a.y); rec.population = pops[0].v; rec.popYear = pops[0].y; }
      if (ent.claims.P625) { const c = ent.claims.P625[0].mainsnak.datavalue?.value || {}; rec.lat = +c.latitude.toFixed(4); rec.lon = +c.longitude.toFixed(4); }
      const countyIds = (ent.claims.P131 || []).map(c => c.mainsnak.datavalue && c.mainsnak.datavalue.value.id).filter(Boolean).slice(0, 2);
      if (countyIds.length) {
        const cj = await j(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${countyIds.join('|')}&props=labels&languages=en&format=json`);
        rec.county = countyIds.map(id => cj && cj.entities[id] && cj.entities[id].labels.en && cj.entities[id].labels.en.value).filter(x => x && /County|Parish|Borough|Municipality/i.test(x))[0];
      }
    }
    // interstates from article wikitext
    const wt = await j(`https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(page.titles.canonical)}&prop=wikitext&format=json&formatversion=2`);
    const text = wt && wt.parse ? wt.parse.wikitext : '';
    const cnt = {};
    for (const m of text.matchAll(/\{\{\s*(?:jct|jcon|ushwy|interstate|Jct)[^}]*?\|\s*I\s*\|\s*(\d{1,3})|Interstate\s+(\d{1,3})\b|\bI-(\d{1,3})\b|\{\{I-(\d{1,3})\}\}/gi)) {
      const n = m[1] || m[2] || m[3] || m[4]; if (n) cnt[n] = (cnt[n] || 0) + 1;
    }
    rec.interstates = Object.entries(cnt).filter(([n, c]) => c >= 2 || Object.keys(cnt).length <= 3).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([n]) => 'I-' + n);
    // airport / port / university / base mentions (names only, from the article)
    const grab = (re) => [...new Set([...text.matchAll(re)].map(m => m[1].replace(/\[\[|\]\]|\|.*$/g, '').trim()))].slice(0, 3);
    rec.university = grab(/\[\[((?:University of [^\]|]+|[^\]|]+ (?:University|College)))(?:\|[^\]]*)?\]\]/g).filter(u => u.length < 60)[0];
  }
  return rec;
}

let i = 0; const todo = slugs.filter(s => !(db[s] && db[s].lat && db[s].wiki));
await Promise.all(Array.from({ length: 1 }, async () => { while (i < todo.length) { const s = todo[i++]; try { db[s] = await one(s); fs.writeFileSync(OUT, JSON.stringify(db, null, 1)); } catch (e) { db[s] = { slug: s, error: e.message }; } } }));
fs.writeFileSync(OUT, JSON.stringify(db, null, 1));
const v = Object.values(db);
console.log(JSON.stringify({ total: v.length, withCoords: v.filter(x => x.lat).length, withWiki: v.filter(x => x.wiki).length, withPop: v.filter(x => x.population).length, withI: v.filter(x => x.interstates && x.interstates.length).length, missing: v.filter(x => !x.lat || !x.wiki).map(x => x.slug) }));
