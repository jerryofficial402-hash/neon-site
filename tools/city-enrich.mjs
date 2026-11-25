// Adds extra Wikidata facts to seo/data/cities.json: founded year, elevation (ft), rivers/lakes nearby,
// and whether the city is a state capital / county seat. Throttled for Wikimedia rate limits.
//   node tools/city-enrich.mjs
import fs from 'node:fs';
const UA = 'NeonAutoTransportSiteResearch/1.0 (site content research)';
const OUT = process.argv[2] || 'seo/data/cities.json';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const j = async (u) => { for (let t = 0; t < 4; t++) { await sleep(1200 * (t + 1)); try { const r = await fetch(u, { headers: { 'user-agent': UA } }); if (r.ok) return await r.json(); if (r.status === 429) await sleep(30000); } catch {} } return null; };
const db = JSON.parse(fs.readFileSync(OUT, 'utf8'));
let n = 0;
for (const rec of Object.values(db)) {
  if (!rec.wikidata || rec.enriched) continue;
  const wd = await j(`https://www.wikidata.org/wiki/Special:EntityData/${rec.wikidata}.json`);
  const e = wd && wd.entities && wd.entities[rec.wikidata]; if (!e) continue;
  const c = e.claims, val = (p) => (c[p] || []).map(x => (x.mainsnak.datavalue || {}).value).filter(Boolean);
  const el = val('P2044')[0];
  if (el) { const amt = +el.amount; rec.elevationFt = /Q3710$/.test(el.unit) ? Math.round(amt) : /Q11573$/.test(el.unit) ? Math.round(amt * 3.281) : undefined; }
  const inc = val('P571')[0]; if (inc && inc.time) { const y = +inc.time.slice(1, 5); if (y > 1500 && y < 2030) rec.founded = y; }
  const ids = [...val('P206').map(v => v.id).slice(0, 3), ...val('P1376').map(v => v.id).slice(0, 3)];
  if (ids.length) {
    const L = await j(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids.join('|')}&props=labels|descriptions&languages=en&format=json`);
    const lab = (id) => L && L.entities[id] && L.entities[id].labels.en ? L.entities[id].labels.en.value : null;
    rec.water = val('P206').map(v => lab(v.id)).filter(x => x && /River|Lake|Bay|Creek|Sound|Ocean|Harbor|Gulf|Strait|Channel/.test(x)).slice(0, 2);
    const caps = val('P1376').map(v => lab(v.id)).filter(Boolean);
    rec.stateCapital = caps.some(x => x === rec.state);
    rec.countySeat = caps.find(x => /County|Parish|Borough/.test(x)) || null;
  }
  rec.enriched = true; n++;
  if (n % 5 === 0) fs.writeFileSync(OUT, JSON.stringify(db, null, 1));
}
fs.writeFileSync(OUT, JSON.stringify(db, null, 1));
const v = Object.values(db);
console.log(JSON.stringify({ enrichedNow: n, total: v.length, founded: v.filter(x => x.founded).length, elev: v.filter(x => x.elevationFt).length, water: v.filter(x => x.water && x.water.length).length, capital: v.filter(x => x.stateCapital).length, seat: v.filter(x => x.countySeat).length }));
