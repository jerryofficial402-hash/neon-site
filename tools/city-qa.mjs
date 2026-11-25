// QA for generated city pages. node tools/city-qa.mjs [slug ...]
import fs from 'node:fs';
import * as cheerio from 'cheerio';
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : JSON.parse(fs.readFileSync('tools/out/dup-cities.json', 'utf8')).filter(s => !/-(ak|hi)$/.test(s));
const file = (s) => fs.existsSync(`routes/city/${s}/index.html`) ? `routes/city/${s}/index.html` : `routes/city/${s}.html`;
const problems = []; const stats = { pages: 0, noNearby: 0, noInterstate: 0, words: [] };
for (const s of slugs) {
  const h = fs.readFileSync(file(s), 'utf8'); const $ = cheerio.load(h);
  const p = (m) => problems.push([s, m]);
  stats.pages++;
  const main = $('main'); const text = main.text().replace(/\s+/g, ' ');
  if (/\bundefined\b|\bNaN\b|\bnull\b|\[object/.test(text)) p('bad token: ' + (text.match(/.{40}(undefined|NaN|null|\[object).{40}/) || [''])[0]);
  if (!/neonautotransport\.com\/routes\/city\//.test(($('link[rel=canonical]').attr('href') || ''))) p('canonical ' + $('link[rel=canonical]').attr('href'));
  if ($('h1').length !== 1) p('h1 count ' + $('h1').length);
  const title = $('title').text(); if (title.length > 75 || title.length < 30) p('title len ' + title.length);
  const desc = $('meta[name=description]').attr('content') || ''; if (desc.length < 90 || desc.length > 170) p('desc len ' + desc.length);
  $('script[type="application/ld+json"]').each((_, e) => { try { JSON.parse($(e).text()); } catch { p('json-ld invalid'); } });
  const rows = $('tbody tr').map((_, tr) => $(tr).find('td').map((_, td) => $(td).text().trim()).get()).get();
  const trs = $('tbody tr'); if (trs.length < 5) p('table rows ' + trs.length);
  let prevD = 0;
  trs.each((i, tr) => {
    const td = $(tr).find('td').map((_, x) => $(x).text().trim()).get();
    const d = +td[1].replace(/[^0-9]/g, ''); const [lo, hi] = td[2].replace(/[$,]/g, '').split('–').map(x => +x.trim());
    if (!(d > 30 && d < 3600)) p(`row ${i} distance ${td[1]}`);
    if (!(lo > 0 && hi > lo)) p(`row ${i} price ${td[2]}`);
    if (i < 3 && d < prevD) p(`near rows not sorted`);
    if (i < 3) prevD = d;
    if (i === 0 && d > 450) p(`nearest hub far: ${td[0]} ${td[1]}`);
  });
  if ($('h3').filter((_, e) => /\?$/.test($(e).text().trim())).length !== 5) p('faq count');
  if (!/Cities Near/.test(text)) stats.noNearby++;
  if (!/Interstates:/.test(text)) stats.noInterstate++;
  stats.words.push(text.split(' ').length);
}
stats.avgWords = Math.round(stats.words.reduce((a, b) => a + b, 0) / stats.words.length); stats.minWords = Math.min(...stats.words); delete stats.words;
console.log(JSON.stringify({ ...stats, problems: problems.length, list: problems.slice(0, 40) }, null, 1));
