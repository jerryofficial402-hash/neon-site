// How similar are pages of one type to each other? (main-content word 5-gram Jaccard)
//   node tools/similarity.mjs state|city
import fs from 'node:fs';
import * as cheerio from 'cheerio';
const kind = process.argv[2] || 'state';
const sm = fs.readFileSync('sitemap.xml', 'utf8');
let urls = [...sm.matchAll(/<loc>https:\/\/neonautotransport\.com([^<]+)<\/loc>/g)].map(m => m[1]);
urls = kind === 'state' ? urls.filter(u => /^\/[a-z-]+-car-shipping\/$/.test(u) && !/-to-|-(ca|va)-car-shipping/.test(u))
  : urls.filter(u => /^\/routes\/city\/[^/]+\/$/.test(u) && !/-to-/.test(u));
const file = (u) => { const p = u.replace(/^\/|\/$/g, ''); for (const f of [p + '/index.html', p + '.html']) if (fs.existsSync(f)) return f; };
const shingles = (t) => { const w = t.toLowerCase().replace(/[^a-z0-9$ ]+/g, ' ').split(/\s+/).filter(Boolean); const s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return [s, w.length]; };
const data = [];
for (const u of urls) {
  const f = file(u); if (!f) continue;
  const $ = cheerio.load(fs.readFileSync(f, 'utf8'));
  $('script,style,nav,header,footer,form').remove();
  const [s, n] = shingles($('main').text() || $('body').text());
  data.push({ u, s, n });
}
const res = data.map(a => {
  let best = 0, bu = '';
  for (const b of data) { if (a === b) continue; let inter = 0; for (const x of a.s) if (b.s.has(x)) inter++; const j = inter / (a.s.size + b.s.size - inter); if (j > best) { best = j; bu = b.u; } }
  // share of this page's text that also appears on ANY other page of the type
  let shared = 0; for (const x of a.s) if (data.some(b => b !== a && b.s.has(x))) shared++;
  return { u: a.u, words: a.n, maxSim: +best.toFixed(2), closest: bu, sharedPct: Math.round(100 * shared / Math.max(1, a.s.size)) };
});
res.sort((a, b) => b.sharedPct - a.sharedPct);
const avg = (k) => Math.round(res.reduce((s, r) => s + r[k], 0) / res.length);
console.log(JSON.stringify({ kind, pages: res.length, avgWords: avg('words'), avgSharedPct: avg('sharedPct'), top: res.slice(0, 12), bottom: res.slice(-5), all: res.map(r => [r.u, r.words, r.sharedPct]) }, null, 1));
