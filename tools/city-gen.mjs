// Generates unique, data-driven city pages from seo/data/cities.json.
//   node tools/city-gen.mjs [slug ...]          (writes routes/city/<slug>.html)
//   node tools/city-gen.mjs --dry slug ...      (prints main HTML only)
// Every number comes from data: distances = straight-line × 1.2 (same as the site calculator),
// prices/transit from the price model used on our route pages.
import fs from 'node:fs';

const DRY = process.argv.includes('--dry');
const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const db = JSON.parse(fs.readFileSync('seo/data/cities.json', 'utf8'));
// enriched records prepared separately (while the main data job was running) take priority
// (the main data file now holds the enriched records for every city)

// ---------- reference data ----------
const HUBS = {
  'New York City, NY': [40.71, -74.01, '/new-york-car-shipping/'], 'Los Angeles, CA': [34.05, -118.24, '/routes/city/los-angeles-ca/'],
  'Chicago, IL': [41.88, -87.63, '/illinois-car-shipping/'], 'Houston, TX': [29.76, -95.37, '/texas-car-shipping/'],
  'Dallas, TX': [32.78, -96.80, '/texas-car-shipping/'], 'Miami, FL': [25.76, -80.19, '/florida-car-shipping/'],
  'Orlando, FL': [28.54, -81.38, '/florida-car-shipping/'], 'Tampa, FL': [27.95, -82.46, '/florida-car-shipping/'],
  'Atlanta, GA': [33.75, -84.39, '/georgia-car-shipping/'], 'Phoenix, AZ': [33.45, -112.07, '/arizona-car-shipping/'],
  'Seattle, WA': [47.61, -122.33, '/washington-car-shipping/'], 'Denver, CO': [39.74, -104.99, '/colorado-car-shipping/'],
  'Boston, MA': [42.36, -71.06, '/massachusetts-car-shipping/'], 'Washington, DC': [38.91, -77.04, '/washington-dc-car-shipping/'],
  'Philadelphia, PA': [39.95, -75.17, '/pennsylvania-car-shipping/'], 'San Francisco, CA': [37.77, -122.42, '/california-car-shipping/'],
  'Las Vegas, NV': [36.17, -115.14, '/nevada-car-shipping/'], 'Nashville, TN': [36.16, -86.78, '/tennessee-car-shipping/'],
  'Charlotte, NC': [35.23, -80.84, '/north-carolina-car-shipping/'], 'Minneapolis, MN': [44.98, -93.27, '/minnesota-car-shipping/'],
  'Detroit, MI': [42.33, -83.05, '/michigan-car-shipping/'], 'St. Louis, MO': [38.63, -90.20, '/missouri-car-shipping/'],
  'Kansas City, MO': [39.10, -94.58, '/missouri-car-shipping/'], 'Salt Lake City, UT': [40.76, -111.89, '/utah-car-shipping/'],
  'Portland, OR': [45.52, -122.68, '/oregon-car-shipping/'], 'San Antonio, TX': [29.42, -98.49, '/texas-car-shipping/'],
  'Austin, TX': [30.27, -97.74, '/texas-car-shipping/'], 'Jacksonville, FL': [30.33, -81.66, '/florida-car-shipping/'],
  'New Orleans, LA': [29.95, -90.07, '/louisiana-car-shipping/'], 'Columbus, OH': [39.96, -83.00, '/ohio-car-shipping/'],
  'Indianapolis, IN': [39.77, -86.16, '/indiana-car-shipping/'], 'San Diego, CA': [32.72, -117.16, '/california-car-shipping/'],
  'Sacramento, CA': [38.58, -121.49, '/routes/city/sacramento-ca/'], 'Albuquerque, NM': [35.08, -106.65, '/new-mexico-car-shipping/'],
  'Oklahoma City, OK': [35.47, -97.52, '/oklahoma-car-shipping/'], 'Raleigh, NC': [35.78, -78.64, '/north-carolina-car-shipping/'],
  'Richmond, VA': [37.54, -77.44, '/virginia-car-shipping/'], 'Pittsburgh, PA': [40.44, -79.99, '/pennsylvania-car-shipping/'],
  'Cleveland, OH': [41.50, -81.69, '/ohio-car-shipping/'], 'Memphis, TN': [35.15, -90.05, '/tennessee-car-shipping/'],
  'Louisville, KY': [38.25, -85.76, '/kentucky-car-shipping/'], 'Boise, ID': [43.62, -116.20, '/idaho-car-shipping/'],
  'Omaha, NE': [41.26, -95.93, '/nebraska-car-shipping/'], 'Milwaukee, WI': [43.04, -87.91, '/wisconsin-car-shipping/'],
};
// popular long-distance destinations by origin region (people move between these)
const LONG = { east: ['Orlando, FL', 'Dallas, TX', 'Los Angeles, CA', 'Phoenix, AZ'], south: ['New York City, NY', 'Los Angeles, CA', 'Chicago, IL', 'Denver, CO'],
  midwest: ['Orlando, FL', 'Phoenix, AZ', 'Los Angeles, CA', 'Dallas, TX'], west: ['Dallas, TX', 'New York City, NY', 'Orlando, FL', 'Chicago, IL'],
  mountain: ['Los Angeles, CA', 'Dallas, TX', 'Seattle, WA', 'Chicago, IL'] };
const REGION = { CT:'east',DE:'east',DC:'east',ME:'east',MD:'east',MA:'east',NH:'east',NJ:'east',NY:'east',PA:'east',RI:'east',VT:'east',VA:'east',WV:'east',NC:'south',SC:'south',
  AL:'south',AR:'south',FL:'south',GA:'south',KY:'south',LA:'south',MS:'south',TN:'south',TX:'south',OK:'south',IL:'midwest',IN:'midwest',IA:'midwest',KS:'midwest',MI:'midwest',MN:'midwest',
  MO:'midwest',NE:'midwest',ND:'midwest',OH:'midwest',SD:'midwest',WI:'midwest',AZ:'west',CA:'west',NV:'west',OR:'west',WA:'west',CO:'mountain',ID:'mountain',MT:'mountain',NM:'mountain',UT:'mountain',WY:'mountain',AK:'alaska',HI:'hawaii' };
// season / weather notes by climate (facts that are true for the area)
const CLIMATE = (r) => {
  const st = r.st, lat = r.lat || 0;
  if (['FL'].includes(st) || (['LA','MS','AL','TX','GA','SC','NC'].includes(st) && lat < 31.5)) return { key: 'gulf', text: `Hurricane season runs June through November. When a storm threatens the coast, carriers can pause pickups and deliveries around ${r.city} for a day or two, so leave some slack in your dates.`, best: 'late winter and spring, outside the snowbird rush' };
  if (['AZ','NV','NM'].includes(st) || (st === 'CA' && lat < 35) || (st === 'TX' && r.lon < -101)) return { key: 'desert', text: `Summer heat around ${r.city} regularly passes 100°F. That doesn't stop carriers, but leave tire pressure at normal levels and keep an electric vehicle's battery around 30–50% charged.`, best: 'fall through spring' };
  if (['WA','OR'].includes(st) && r.lon < -121) return { key: 'pnw', text: `Rain is common from October to May but rarely delays carriers on the interstates. Snow on mountain passes such as Snoqualmie or the Siskiyous can add a day in winter.`, best: 'late spring through early fall' };
  if (['AK'].includes(st)) return { key: 'alaska', text: `Winter brings short days, ice and snow, and some highway routes slow down from November to March.`, best: 'May through September' };
  if (['HI'].includes(st)) return { key: 'hawaii', text: `Weather rarely affects ocean car shipping to and from Hawaii, but sailing schedules fill up in summer and around the holidays.`, best: 'spring and fall' };
  if (lat >= 40.5 || ['MN','WI','MI','ND','SD','VT','NH','ME','MT','WY','ID','IA','NE'].includes(st)) return { key: 'snow', text: `Winters around ${r.city} bring snow and road salt. Storms can delay pickups by a day, and drivers may meet you on a plowed main road if side streets aren't cleared. Washing off salt before pickup makes the inspection more accurate.`, best: 'late spring through early fall' };
  return { key: 'mild', text: `The weather around ${r.city} rarely holds up a shipment; the occasional winter storm or summer thunderstorm can add a day.`, best: 'fall and early spring' };
};

// ---------- math ----------
const hav = (a, b, c, d) => { const R = 3958.8, r = Math.PI / 180; const x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
// Lake Michigan: a straight line between Michigan and Wisconsin/Minnesota-side points crosses the lake,
// so trucks drive around through Chicago.
const CHI = [41.88, -87.63];
const crossesLakeMichigan = (a1, o1, a2, o2) => {
  const east = (o) => o > -87.0, west = (o) => o < -87.6;
  const band = (a) => a > 41.9 && a < 46.5;
  return band(a1) && band(a2) && ((east(o1) && west(o2)) || (east(o2) && west(o1)));
};
// Lake Erie: Michigan (Detroit side) to points along the south shore east of Toledo goes around through Toledo.
const TOL = [41.65, -83.54];
const crossesLakeErie = (a1, o1, a2, o2) => {
  const mi = (a, o) => a > 41.95 && o < -82.4 && o > -86.5;          // SE Michigan
  const south = (a, o) => o > -83.0 && o < -78.8 && a > 41.0 && a < 42.6; // Ohio east of Toledo, NW Pennsylvania, western NY shore
  return (mi(a1, o1) && south(a2, o2)) || (mi(a2, o2) && south(a1, o1));
};
const miles = (a1, o1, a2, o2) => crossesLakeMichigan(a1, o1, a2, o2)
  ? (hav(a1, o1, CHI[0], CHI[1]) + hav(CHI[0], CHI[1], a2, o2)) * 1.2
  : crossesLakeErie(a1, o1, a2, o2)
    ? (hav(a1, o1, TOL[0], TOL[1]) + hav(TOL[0], TOL[1], a2, o2)) * 1.2
    : hav(a1, o1, a2, o2) * 1.2;
const road = (r, h) => Math.round(miles(r.lat, r.lon, h[0], h[1]) / 10) * 10;
const PTS = [[100, 200, 350], [300, 275, 475], [600, 400, 700], [1000, 650, 1000], [1400, 900, 1250], [2000, 1075, 1475], [2800, 1250, 1700], [3400, 1400, 1900]];
const r25 = (x) => Math.round(x / 25) * 25;
function price(d) {
  if (d <= PTS[0][0]) return [PTS[0][1], PTS[0][2]];
  for (let i = 1; i < PTS.length; i++) if (d <= PTS[i][0]) { const [d0, l0, h0] = PTS[i - 1], [d1, l1, h1] = PTS[i]; const t = (d - d0) / (d1 - d0); return [r25(l0 + t * (l1 - l0)), r25(h0 + t * (h1 - h0))]; }
  return [PTS.at(-1)[1], PTS.at(-1)[2]];
}
const days = (d) => d < 300 ? '1–2' : d < 700 ? '2–3' : d < 1100 ? '2–4' : d < 1600 ? '3–5' : d < 2200 ? '4–7' : d < 2800 ? '5–8' : '6–10';
const $f = (n) => '$' + n.toLocaleString('en-US');
const fmt = (n) => n.toLocaleString('en-US');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// all city pages with coordinates (for "nearby" links)
const keepPages = fs.existsSync('tools/out/unique-cities.json') ? Object.values(JSON.parse(fs.readFileSync('tools/out/unique-cities.json', 'utf8'))) : [];
const allCities = [...Object.values(db), ...keepPages].filter(c => c.lat && c.slug);
const stateSlug = (r) => r.st === 'DC' ? 'washington-dc' : r.state.toLowerCase().replace(/ /g, '-');
const exists = (p) => { const b = p.replace(/^\/|\/$/g, ''); return fs.existsSync(b + '/index.html') || fs.existsSync(b + '.html'); };

function build(r) {
  const C = r.city, ST = r.st, S = r.state, region = REGION[ST];
  const statePage = `/${stateSlug(r)}-car-shipping/`;
  const hasState = exists(statePage);
  const climate = CLIMATE(r);
  const pop = r.population || 0;
  const ints = (r.interstates || []).slice(0, 3);
  const intsTxt = ints.length ? ints.join(', ').replace(/, ([^,]*)$/, ' and $1') : '';
  // a hub within 30 miles means this city is part of that metro; the table then starts beyond it
  const allHubs = Object.entries(HUBS).map(([n, h]) => ({ n, h, d: road(r, h) }));
  const metroHub = allHubs.filter(x => x.d > 0 && x.d < 30 && !x.n.startsWith(C + ',')).sort((a, b) => a.d - b.d)[0];
  const tier = pop >= 300000 || metroHub ? 'big' : pop >= 75000 ? 'mid' : 'small';
  const metroLine = metroHub ? `${C} is part of the ${metroHub.n.split(',')[0]} metro area (about ${fmt(metroHub.d)} miles from ${metroHub.n.split(',')[0]}), so carriers serving ${metroHub.n.split(',')[0]} pick up here every week. ` : '';
  // destinations: 3 nearest hubs beyond the metro + long-haul for region
  const hubs = allHubs.filter(x => x.d >= 30);
  const near = [...hubs].sort((a, b) => a.d - b.d).slice(0, 3);
  const longs = (LONG[region] || LONG.midwest).map(n => hubs.find(x => x.n === n)).filter(x => x && !near.includes(x) && x.d > 500).slice(0, 3);
  const dests = [...near, ...longs];
  const rows = dests.map(x => { const [lo, hi] = price(x.d); return { ...x, lo, hi, elo: r25(lo * 1.45), ehi: r25(hi * 1.45), t: days(x.d) }; });
  const n0 = rows[0], far = rows.reduce((a, b) => (b.d > a.d ? b : a));
  const nearby = allCities.filter(c => c.slug !== r.slug && miles(r.lat, r.lon, c.lat, c.lon) < 110)
    .map(c => ({ c, d: Math.round(miles(r.lat, r.lon, c.lat, c.lon) / 5) * 5 })).sort((a, b) => a.d - b.d).slice(0, 6);
  const popTxt = pop ? `${fmt(pop)} people (${r.popYear} census)` : '';
  const county = r.county ? r.county : '';

  // deterministic choice of phrasing per city (same facts, different wording)
  const h = [...r.slug].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const pick = (arr, salt = 0) => arr[(h + salt * 7) % arr.length];
  const hubName = n0.n.split(',')[0];
  const mainRoad = ints[0] || 'the main highway';
  const pickupWindow = tier === 'big' ? '1–3' : tier === 'mid' ? '2–4' : '2–5';
  const pickup = tier === 'big' ? pick([
      `Carriers pass through ${C} every week, so pickup is usually set within ${pickupWindow} days of booking. Downtown blocks, apartment complexes and gated communities often can't fit a 75-foot car hauler; the driver will then meet you at a wide street or store parking lot nearby.`,
      `With a population of ${fmt(pop)}, ${C} is on the regular schedule of most long-haul car carriers, and a pickup date is usually confirmed within ${pickupWindow} days. If your street is narrow or gated, plan to meet the truck at a nearby lot.`,
      `Because so many carriers already run through ${C}${ints.length ? ` on ${intsTxt}` : ''}, getting a truck here is rarely the problem; expect pickup ${pickupWindow} days after you book. Tight downtown and apartment streets may mean a short meet-up nearby.`,
    ]) : tier === 'mid' ? pick([
      `${C} sees steady carrier traffic${ints.length ? ` thanks to ${intsTxt}` : ''}, and most pickups are scheduled ${pickupWindow} days after booking. Most residential streets in ${county || C} work for a carrier; cul-de-sacs may need a short meet-up at a main road.`,
      `Expect pickup ${pickupWindow} days after you book in ${C}. Drivers heading to or from ${hubName} (about ${fmt(n0.d)} miles away) often add a ${C} stop, and most neighborhoods are easy for a carrier to reach.`,
      `With about ${fmt(pop)} residents, ${C} gets regular visits from car carriers${ints.length ? ` on ${mainRoad}` : ''}; a pickup date is usually set within ${pickupWindow} days. If your street is too tight for a 75-foot truck, the driver will suggest a nearby spot.`,
    ]) : pick([
      `${C} is smaller than the big carrier hubs, so drivers usually combine a pickup here with stops around ${hubName} (about ${fmt(n0.d)} miles away). Allow ${pickupWindow} days to schedule pickup and stay flexible on the exact day.`,
      `Carriers reach ${C}${county ? ` in ${county}` : ''} on their way to or from larger metros, so pickup usually takes ${pickupWindow} days to schedule. Meeting the driver near ${mainRoad} can save a day.`,
      `A town the size of ${C} (about ${fmt(pop)} people) doesn't get a dedicated truck every day; most carriers fit it in between ${hubName} and other stops. Plan on ${pickupWindow} days for pickup${ints.length ? `, and a meeting point near ${mainRoad} helps` : ''}.`,
    ]);
  // about-the-city facts (all from Wikidata)
  const water = (r.water || []).join(' and ');
  const aboutBits = [
    r.stateCapital ? `the capital of ${S}` : null,
    r.countySeat ? `the county seat of ${r.countySeat}` : null,
    water ? `on the ${water}` : null,
  ].filter(Boolean);
  const about = (aboutBits.length >= 2 ? `${C} is ${aboutBits.slice(0, -1).join(', ')} and ${aboutBits.at(-1)}.` : aboutBits.length ? `${C} is ${aboutBits[0]}.` : '')
    + (r.founded ? ` It was founded in ${r.founded}.` : '')
    + (r.elevationFt >= 3000 ? ` It sits about ${fmt(r.elevationFt)} feet above sea level.` : '');
  const elevNote = r.elevationFt >= 4000 ? ` At ${fmt(r.elevationFt)} feet, winter mountain passes on the way in can slow trucks for a day.` : '';
  // registration office per state
  const AGENCY = { AL:'Alabama Department of Revenue (through your county)',AK:'Alaska DMV',AZ:'Arizona MVD',AR:'Arkansas Department of Finance and Administration',CA:'California DMV',CO:'Colorado DMV (through your county)',CT:'Connecticut DMV',DE:'Delaware DMV',DC:'DC DMV',FL:'Florida HSMV (through your county tax collector)',GA:'Georgia Department of Revenue (through your county tag office)',HI:'county DMV in Hawaii',ID:'Idaho Transportation Department (through your county)',IL:'Illinois Secretary of State',IN:'Indiana BMV',IA:'Iowa DOT (through your county treasurer)',KS:'Kansas Department of Revenue (through your county treasurer)',KY:'Kentucky Transportation Cabinet (through your county clerk)',LA:'Louisiana OMV',ME:'Maine BMV',MD:'Maryland MVA',MA:'Massachusetts RMV',MI:'Michigan Secretary of State',MN:'Minnesota DVS',MS:'Mississippi Department of Revenue (through your county tax collector)',MO:'Missouri Department of Revenue',MT:'Montana MVD (through your county treasurer)',NE:'Nebraska DMV (through your county treasurer)',NV:'Nevada DMV',NH:'New Hampshire DMV (after your town clerk)',NJ:'New Jersey MVC',NM:'New Mexico MVD',NY:'New York DMV',NC:'North Carolina DMV',ND:'North Dakota DOT',OH:'Ohio BMV',OK:'Service Oklahoma',OR:'Oregon DMV',PA:'PennDOT',RI:'Rhode Island DMV',SC:'South Carolina DMV',SD:'South Dakota Motor Vehicle Division (through your county treasurer)',TN:'county clerk in Tennessee',TX:'county tax assessor-collector in Texas',UT:'Utah DMV',VT:'Vermont DMV',VA:'Virginia DMV',WA:'Washington Department of Licensing',WV:'West Virginia DMV',WI:'Wisconsin DMV',WY:'county treasurer in Wyoming' };
  const regText = AGENCY[ST] ? pick([
      `Moving to ${C}? New ${S} residents title and register their car with the ${AGENCY[ST]}.`,
      `If ${C} is your new home, you'll register the car with the ${AGENCY[ST]} once it arrives.`,
      `Relocating to ${C}? Registration in ${S} goes through the ${AGENCY[ST]}.`,
    ], 3) : '';
  // snowbird lanes
  const SNOW_FROM = ['NY','NJ','PA','OH','MI','IL','MN','WI','MA','CT','RI','NH','VT','ME','IN','IA','MD','DE'];
  const SNOW_TO = ['FL','AZ'];
  const snowbird = SNOW_FROM.includes(ST)
    ? pick([`Snowbird season matters here: many ${S} drivers ship south to Florida or Arizona from October to December and back north from March to May, which pushes prices up on those lanes. Shipping against that flow is usually cheaper.`,
        `${C} is in snowbird country. Southbound trucks to Florida and Arizona fill up from October to December, and northbound ones from March to May; if your dates are flexible, avoid those windows.`], 5)
    : SNOW_TO.includes(ST)
      ? pick([`${C} is a snowbird destination: carriers bring cars in from the Northeast and Midwest from October to December and take them back north from March to May, so outbound prices rise in spring.`,
          `Snowbird traffic shapes prices in ${C}: inbound trucks are busiest in late fall, outbound trucks in spring.`], 5)
      : '';

  const title = `Car Shipping ${C}, ${ST}: Cost to Ship a Car & Routes | Neon`;
  const desc = `Ship a car to or from ${C}, ${ST}: ${n0.n.split(',')[0]} ${$f(n0.lo)}–${$f(n0.hi)}, ${far.n.split(',')[0]} ${$f(far.lo)}–${$f(far.hi)} on an open carrier. Door-to-door, $0 upfront.`.slice(0, 165);

  const faq = [
    [`How much does it cost to ship a car from ${C} to ${n0.n.split(',')[0]}?`, `About ${$f(n0.lo)}–${$f(n0.hi)} for a sedan on an open carrier for the roughly ${fmt(n0.d)}-mile trip, usually ${n0.t} days after pickup.`],
    [`How much does it cost to ship a car from ${C} to ${far.n.split(',')[0]}?`, `About ${$f(far.lo)}–${$f(far.hi)} on an open carrier and ${$f(far.elo)}–${$f(far.ehi)} enclosed for about ${fmt(far.d)} miles. Transit is usually ${far.t} days.`],
    [`How long does it take to get a car picked up in ${C}?`, tier === 'big' ? `Usually 1–3 days after you book, because carriers pass through ${C} every week.` : tier === 'mid' ? `Usually 2–4 days after you book.` : `Usually 2–5 days after you book; carriers often combine ${C} with nearby larger cities.`],
    [`Which highways do car carriers use to reach ${C}?`, ints.length ? `Mostly ${intsTxt}. The driver will call ahead to agree on a pickup spot the truck can reach.` : `Carriers use the nearest interstate and state highways; the driver will call ahead to agree on a pickup spot the truck can reach.`],
    metroHub
      ? [`Is ${C} part of a carrier hub?`, `Yes. ${C} is in the ${metroHub.n.split(',')[0]} metro area, about ${fmt(metroHub.d)} miles from ${metroHub.n.split(',')[0]}, so carriers pick up here every week. The next big hubs are ${n0.n} (${fmt(n0.d)} miles)${rows[1] ? ` and ${rows[1].n} (${fmt(rows[1].d)} miles)` : ''}.`]
      : [`What's the nearest big carrier hub to ${C}?`, `${n0.n}, about ${fmt(n0.d)} miles away.${rows[1] && rows[2] ? ` ${rows[1].n} (${fmt(rows[1].d)} miles) and ${rows[2].n} (${fmt(rows[2].d)} miles) are next,` : ''} so trucks serving those metros often pick up in ${C} on the same trip.`],
  ];

  const tr = (x, i, a) => `          <tr${i < a.length - 1 ? ' class="border-b border-[#e6e6e6]"' : ''}><td class="py-3.5 px-4 font-semibold text-[#0a2540]">${esc(C)} &harr; <a href="${x.h[2]}">${esc(x.n)}</a></td><td class="py-3.5 px-4">~${fmt(x.d)} mi</td><td class="py-3.5 px-4">${$f(x.lo)} &ndash; ${$f(x.hi)}</td><td class="py-3.5 px-4">${$f(x.elo)} &ndash; ${$f(x.ehi)}</td><td class="py-3.5 px-4">${x.t} days</td></tr>`;
  const main = `  <main class="nx-inner">
  <section class="nx-ihero nx-hero">
    <div class="nx-wrap nx-ihero-in">
      <div class="nx-ihero-copy">
        <nav aria-label="Breadcrumb" class="mb-4">
          <ol class="flex items-center gap-2 text-xs text-[#425466] font-semibold">
            <li><a href="/" class="hover:text-[#2563eb] transition">Home</a></li>
            <span class="text-slate-400">›</span>
            ${hasState ? `<li><a href="${statePage}" class="hover:text-[#2563eb] transition">${esc(S)}</a></li>` : `<li><a href="/locations/" class="hover:text-[#2563eb] transition">Locations</a></li>`}
            <span class="text-slate-400">›</span>
            <li><span class="text-[#0a2540] font-black">${esc(C)}, ${ST}</span></li>
          </ol>
        </nav>
        <h1 class="nx-ihero-title">${esc(C)}, ${ST} Car Shipping</h1>
        <p class="nx-ihero-lead">${pick([
          `Auto transport to and from ${esc(C)}${county ? ` and the rest of ${esc(county)}` : ''}. Shipping a car to ${esc(n0.n)} costs about ${$f(n0.lo)}&ndash;${$f(n0.hi)}, and a long move to ${esc(far.n)} about ${$f(far.lo)}&ndash;${$f(far.hi)} on an open carrier, with $0 upfront.`,
          `Door-to-door car shipping for ${esc(C)}, ${ST}: about ${$f(n0.lo)}&ndash;${$f(n0.hi)} to ${esc(hubName)} and ${$f(far.lo)}&ndash;${$f(far.hi)} to ${esc(far.n.split(',')[0])} on an open carrier. Nothing to pay until a carrier is assigned.`,
          `Moving a car in or out of ${esc(C)}? Open-carrier prices start around ${$f(n0.lo)} for the ${fmt(n0.d)}-mile run to ${esc(hubName)}, and run ${$f(far.lo)}&ndash;${$f(far.hi)} coast to coast to ${esc(far.n.split(',')[0])}, with $0 upfront.`,
        ], 8)}</p>
        <div class="nx-actions-row"><a href="/cost-calculator/" class="nx-btn">Get my ${esc(C)} price</a><a href="tel:+15715767711" class="nx-btn nx-btn-ghost">Call (571) 576-7711</a></div>
        <ul class="nx-ihero-facts"><li>FMCSA-licensed broker</li><li>$0 upfront deposit</li><li>$500,000 carrier cargo insurance</li><li>5.0 on Google</li></ul>
      </div>
      <form class="nx-mini-quote" action="/cost-calculator/" method="get">
        <p class="nx-mini-quote-h">Get your price in a minute</p>
        <p class="nx-mini-quote-p">Instant estimate. No deposit, no obligation.</p>
        <div class="nx-mini-quote-row">
          <label>Pickup ZIP<input name="from" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" placeholder="e.g. ${r.zip || '10001'}" autocomplete="postal-code" required></label>
          <label>Delivery ZIP<input name="to" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" placeholder="e.g. 90001" required></label>
        </div>
        <label>Vehicle<select name="vehicle"><option value="sedan">Car / sedan</option><option value="suv">SUV</option><option value="truck">Pickup truck</option><option value="motorcycle">Motorcycle</option><option value="classic">Classic / exotic</option></select></label>
        <button type="submit" class="nx-btn nx-btn-block">See my estimate</button>
      </form>
    </div>
  </section>

  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <section class="quick-answer bg-white rounded-xl border border-[#e6e6e6] p-6 mb-10" aria-label="Quick Answer">
    <h2 class="quick-answer-title text-xl font-bold text-[#0a2540] mb-2">Quick Answer: Car Shipping in ${esc(C)}, ${ST}</h2>
    <div class="quick-answer-content text-[#425466] text-base leading-relaxed">
      <p>${esc(metroLine)}${pick([
        `Shipping a sedan between ${esc(C)} and ${esc(n0.n)} (about ${fmt(n0.d)} miles) costs roughly <strong>${$f(n0.lo)}&ndash;${$f(n0.hi)}</strong> on an open carrier and takes ${n0.t} days. Longer moves, such as ${esc(C)} to ${esc(far.n)} (about ${fmt(far.d)} miles), run <strong>${$f(far.lo)}&ndash;${$f(far.hi)}</strong> and ${far.t} days.`,
        `From ${esc(C)}, the nearest major hub is ${esc(n0.n)}: about ${fmt(n0.d)} miles, <strong>${$f(n0.lo)}&ndash;${$f(n0.hi)}</strong> and ${n0.t} days on an open carrier. The longest common move, to ${esc(far.n)}, is about ${fmt(far.d)} miles, <strong>${$f(far.lo)}&ndash;${$f(far.hi)}</strong> and ${far.t} days.`,
      ], 9)}${ints.length ? ` Carriers reach ${esc(C)} on ${intsTxt}.` : ''} Neon Auto Transport books FMCSA-registered carriers door to door with $0 upfront; get an exact quote at neonautotransport.com/cost-calculator/ or call (571) 576-7711.</p>
    </div>
  </section>

  <article class="prose max-w-none text-[#425466] leading-relaxed text-base">
    <h2 class="text-2xl sm:text-3xl font-bold text-[#0a2540] mb-4">Cost to Ship a Car to or from ${esc(C)}</h2>
    <p class="mb-4">${r.desc && !/^(city|town|village|human settlement)/i.test(r.desc) ? `${esc(C)} is the ${esc(r.desc.replace(/, (US|United States)$/, '').replace(/^./, c => c.toLowerCase()))}. ` : ''}These are estimates for one running sedan, in either direction. ${n0.d < 200 ? `Short runs like ${esc(C)} to ${esc(hubName)} cost more per mile, because loading and city driving take the same time on any trip; the ${fmt(far.d)}-mile move to ${esc(far.n.split(',')[0])} works out to about $${(((far.lo + far.hi) / 2) / far.d).toFixed(2)} a mile.` : `From ${esc(C)} that works out to about $${(((n0.lo + n0.hi) / 2) / n0.d).toFixed(2)} a mile to ${esc(hubName)} and $${(((far.lo + far.hi) / 2) / far.d).toFixed(2)} a mile to ${esc(far.n.split(',')[0])}.`}</p>
    <div class="overflow-x-auto bg-white rounded-2xl border border-[#e6e6e6] mb-4">
      <table class="w-full text-left border-collapse min-w-[680px] text-sm">
        <caption class="sr-only">${esc(C)}, ${ST} car shipping prices by destination</caption>
        <thead><tr class="bg-[#0a2540] text-white text-[12px] font-bold uppercase tracking-wider nx-flip"><th scope="col" class="py-3.5 px-4">Route</th><th scope="col" class="py-3.5 px-4">Distance</th><th scope="col" class="py-3.5 px-4">Open carrier</th><th scope="col" class="py-3.5 px-4">Enclosed</th><th scope="col" class="py-3.5 px-4">Transit</th></tr></thead>
        <tbody>
${rows.map(tr).join('\n')}
        </tbody>
      </table>
    </div>
    <p class="mb-10">${tier === 'small' ? pick([`Because ${esc(C)} sits off the busiest carrier lanes, a quote here can run $50&ndash;$150 above the same distance between two large metros.`, `Expect a small premium for a town the size of ${esc(C)}: carriers charge a little more to leave ${mainRoad.startsWith('I-') ? mainRoad : 'the interstate'} for a pickup.`, `Rural addresses around ${esc(C)} can add $50&ndash;$150, since the driver has to detour from the main route.`], 1) : tier === 'big' ? pick([`Busy lanes in and out of ${esc(C)} keep prices competitive, so you'll usually pay less per mile than from a small town.`, `Competition among the many carriers serving ${esc(C)} keeps quotes close to the low end of these ranges when your dates are flexible.`, `Large metros like ${esc(C)} get the best per-mile rates, because a full truck is easy to fill here.`], 1) : pick([`Prices from ${esc(C)} sit close to the national per-mile average, because carriers pass through regularly.`, `Quotes for ${esc(C)} are usually mid-range: not a big hub, but busy enough that you won't pay a rural surcharge.`, `${esc(C)} is busy enough for normal per-mile rates; addresses far off ${mainRoad} can cost a little more.`], 1)} An SUV adds roughly $100&ndash;$250 and a pickup truck $150&ndash;$350 to any of these routes; see <a href="/car-shipping-cost/">how car shipping cost is calculated</a>.</p>

    <h2 class="text-2xl sm:text-3xl font-bold text-[#0a2540] mb-4">Car Carrier Pickup and Delivery in ${esc(C)}</h2>
    <p class="mb-4">${about ? esc(about) + ' ' : ''}${pickup}</p>
    ${popTxt || county || ints.length ? `<ul class="list-disc pl-6 space-y-2 mb-10">${popTxt ? `\n      <li><strong>Population:</strong> ${popTxt}${county ? `, in ${esc(county)}` : ''}.</li>` : county ? `\n      <li><strong>County:</strong> ${esc(county)}.</li>` : ''}${ints.length ? `\n      <li><strong>Interstates:</strong> ${intsTxt} &mdash; the ${ints.length > 1 ? 'routes' : 'route'} carriers use to reach ${esc(C)}.</li>` : ''}
      <li><strong>Nearest large hub:</strong> ${esc(n0.n)}, about ${fmt(n0.d)} miles away${n0.d < 150 ? ', so many carriers serving that metro also pick up here' : ''}.</li>${r.university ? `\n      <li><strong>Students:</strong> shipping a car to or from ${esc(r.university)}? Book 2&ndash;3 weeks before move-in or move-out week, when demand peaks. See <a href="/services/college-car-shipping/">college car shipping</a>.</li>` : ''}
    </ul>` : ''}

    <h2 class="text-2xl sm:text-3xl font-bold text-[#0a2540] mb-4">Best Time to Ship a Car in ${esc(C)}</h2>
    <p class="mb-4">${({
      gulf: [climate.text, `Between June and November, a tropical storm near the coast can pause pickups and deliveries in ${esc(C)} for a day or two; outside hurricane season, weather rarely matters.`],
      desert: [climate.text, `Carriers run through ${esc(C)} all year, even in 100&deg;F+ summers. Keep tires at normal pressure, and leave an EV's battery around 30&ndash;50% charged for the trip.`],
      pnw: [climate.text, `Wet winters around ${esc(C)} rarely slow trucks on the interstate, but snow on the mountain passes can add a day between November and March.`],
      snow: [climate.text, `From December to March, snow and road salt are the main things that slow shipments around ${esc(C)}. Clear the driveway or meet the truck on a plowed road, and rinse the salt off first so the inspection is accurate.`, `Lake-effect and winter storms can push a ${esc(C)} pickup back a day. Carriers keep running, but side streets may not be passable for a 75-foot truck until they're plowed.`],
      mild: [climate.text, `Weather is rarely a factor for car shipping in ${esc(C)}; an ice storm in winter or a strong summer thunderstorm might cost a day at most.`, `${esc(C)} has few weather delays. Plan around holidays and the summer moving rush instead, which affect timing far more than rain or snow here.`],
      alaska: [climate.text], hawaii: [climate.text],
    }[climate.key] || [climate.text])[(h >>> 3) % ({ snow: 3, mild: 3 }[climate.key] || (['gulf','desert','pnw'].includes(climate.key) ? 2 : 1))]}${elevNote}</p>
    ${snowbird ? `<p class="mb-4">${snowbird}</p>\n    ` : ''}<p class="mb-10">${pick([`For the best mix of price and reliable timing in ${esc(C)}, ship in <strong>${climate.best}</strong>.`, `The sweet spot for ${esc(C)} is usually <strong>${climate.best}</strong>.`, `If you can choose, <strong>${climate.best}</strong> tends to give ${esc(C)} shippers the easiest scheduling.`], 2)}</p>
${nearby.length ? `
    <h2 class="text-2xl sm:text-3xl font-bold text-[#0a2540] mb-4">Cities Near ${esc(C)} We Also Serve</h2>
    <ul class="grid sm:grid-cols-2 gap-2 mb-10 list-none pl-0">
${nearby.map(({ c, d }) => `      <li><a href="/routes/city/${c.slug}/">${esc(c.city)}, ${c.st} car shipping</a> <span class="text-sm">(~${d} mi)</span></li>`).join('\n')}
    </ul>` : ''}

    <h2 class="text-2xl sm:text-3xl font-bold text-[#0a2540] mb-4">${pick([`Moving to or from ${esc(C)}`, `Relocating to ${esc(C)}, ${ST}`, `New in ${esc(C)}?`], 4)}</h2>
    <p class="mb-10">${regText}${hasState ? ` Our <a href="${statePage}">${esc(S)} car shipping guide</a> covers the paperwork and statewide routes.` : ''} ${pick([`To book, enter your ${esc(C)} ZIP${r.zip ? ` (such as ${r.zip})` : ''} in the <a href="/cost-calculator/">quote calculator</a>; we offer the job to carriers already running ${ints.length ? ints[0] : 'near ' + esc(C)}, each carrying $500,000 in cargo insurance.`, `Booking takes a minute in our <a href="/cost-calculator/">quote calculator</a>${r.zip ? ` (start with ${esc(C)} ZIP ${r.zip})` : ''}; every carrier we assign carries $500,000 in cargo insurance.`, `Get a price for your exact ${esc(C)} address in the <a href="/cost-calculator/">quote calculator</a>; you pay nothing until a carrier with $500,000 cargo insurance is assigned.`], 6)}</p>
  </article>

  <section class="bg-white rounded-2xl border border-[#e6e6e6] p-6 sm:p-8 my-10 text-center">
    <h2 class="text-2xl font-bold text-[#0a2540] mb-3">Get Your ${esc(C)} Car Shipping Quote</h2>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-3"><a href="/cost-calculator/" class="nx-btn">Price my ${esc(C)} shipment</a><a href="tel:+15715767711" class="nx-btn nx-btn-ghost">Call (571) 576-7711</a></div>
  </section>

  <section class="faq-section my-10" aria-label="FAQ">
    <h2 class="text-2xl sm:text-3xl font-bold text-[#0a2540] mb-6">${esc(C)} Car Shipping FAQs</h2>
    <div class="space-y-5">
${faq.map(([q, a]) => `      <div><h3 class="text-lg font-semibold text-[#0a2540]">${esc(q)}</h3><p>${esc(a)}</p></div>`).join('\n')}
    </div>
  </section>
  </div>

<script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://neonautotransport.com/' },
      hasState ? { '@type': 'ListItem', position: 2, name: S, item: 'https://neonautotransport.com' + statePage } : { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://neonautotransport.com/locations/' },
      { '@type': 'ListItem', position: 3, name: `${C}, ${ST}`, item: `https://neonautotransport.com/routes/city/${r.slug}/` }] },
    { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] }, null, 2)}
</script>
  </main>`;
  let out = main;
  if (metroHub) {
    const m = metroHub.n.split(',')[0];
    out = out.replace('the nearest major hub is', `the next major hub beyond ${m} is`)
      .replace(/<li><strong>Nearest large hub:<\/strong>[^\n]*<\/li>/, `<li><strong>Metro area:</strong> ${esc(m)}, about ${fmt(metroHub.d)} miles away &mdash; one of the busiest car carrier hubs in the region.</li>`);
  }
  return { main: out, title, desc };
}

// ---------- write into page shell ----------
const SHELL = fs.readFileSync('michigan-to-california-car-shipping/index.html', 'utf8');
function writePage(r) {
  const { main, title, desc } = build(r);
  const url = `https://neonautotransport.com/routes/city/${r.slug}/`;
  let h = SHELL; const a = h.indexOf('<main'), b = h.indexOf('</main>') + 7;
  h = h.slice(0, a) + main + h.slice(b);
  const head = h.slice(0, h.indexOf('<main'));
  let nh = head.split('https://neonautotransport.com/michigan-to-california-car-shipping/').join(url)
    .replace('https://neonautotransport.com/michigan-to-california-car-shipping.md', `https://neonautotransport.com/routes/city/${r.slug}.md`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title.replace(/&/g, '&amp;')}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${desc}">`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, () => `<meta property="og:title" content="${title}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, () => `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, () => `<meta property="og:description" content="${desc}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, () => `<meta name="twitter:description" content="${desc}" />`);
  if (/michigan|Michigan/.test(nh)) throw new Error('shell leftover in head for ' + r.slug);
  h = nh + h.slice(head.length);
  const out = fs.existsSync(`routes/city/${r.slug}/index.html`) ? `routes/city/${r.slug}/index.html` : `routes/city/${r.slug}.html`;
  if (!DRY) fs.writeFileSync(out, h);
  return { out, words: main.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length };
}

const targets = args.length ? args : JSON.parse(fs.readFileSync('tools/out/dup-cities.json', 'utf8')).filter(s => !/-(ak|hi)$/.test(s));
const report = [];
for (const s of targets) {
  const r = db[s];
  if (!r || !r.lat) { report.push([s, 'NO DATA']); continue; }
  if (DRY) { console.log(build(r).main); continue; }
  try { const w = writePage(r); report.push([s, w.words, w.out]); } catch (e) { report.push([s, 'ERR ' + e.message]); }
}
if (!DRY) console.log(JSON.stringify(report));
