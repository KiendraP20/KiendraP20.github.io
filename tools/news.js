// Builds the site's public news file, news.json: write-ups of market-wide calendar dates, their released figures, and daily
// market wraps. Everything in it is general market news. Nothing about the fund, its holdings or its members belongs here,
// and this script refuses anything else: it keeps only records written by the news task, and only for market-wide dates.
// Usage: node tools/news.js <existing news.json, or -> <new records, a JSON array> <file to write>
// It adds the new records to the existing ones (the newest of each date or day wins) and drops anything older than 60 days.
const fs = require('fs');
const [, , oldPath, newPath, outPath] = process.argv;
if (!oldPath || !newPath || !outPath) { console.error('usage: node tools/news.js <old file or -> <new records json> <out file>'); process.exit(2); }
const WIDE = /^(fed|boe|ecb|us-cpi|us-jobs|us-pce|us-gdp|uk-cpi|ez-cpi)-[a-z0-9-]{1,40}$/, WHO = { 'News desk': 1, 'Calendar': 1 };
const idOf = r => {
  if (!r || typeof r !== 'object' || typeof r.at !== 'number' || !isFinite(r.at) || r.at > Date.now() || typeof r.rid !== 'string' || !/^[A-Za-z0-9]{4,32}$/.test(r.rid) || !WHO[r.who]) return null;
  if (r.brief && typeof r.brief.id === 'string' && WIDE.test(r.brief.id)) return 'b:' + r.brief.id;
  if (r.fig && typeof r.fig.id === 'string' && WIDE.test(r.fig.id)) return 'g:' + r.fig.id;
  if (r.daily && typeof r.daily.day === 'string' && /^20\d\d-\d\d-\d\d$/.test(r.daily.day)) return 'd:' + r.daily.day;
  return null;
};
const pick = r => { const o = { who: r.who, at: r.at, rid: r.rid }; if (r.brief) o.brief = r.brief; else if (r.fig) o.fig = r.fig; else o.daily = r.daily; return o; }; // nothing but the record itself
let recs = [];
if (oldPath !== '-' && fs.existsSync(oldPath)) { try { recs = JSON.parse(fs.readFileSync(oldPath, 'utf8')).records || []; } catch (e) { console.log('the existing file could not be read, starting afresh:', e.message); } }
const add = JSON.parse(fs.readFileSync(newPath, 'utf8')); if (!Array.isArray(add)) { console.error('the new records must be a JSON array'); process.exit(2); }
const best = {}, refused = [];
for (const r of recs.concat(add)) { const k = idOf(r); if (!k) { refused.push(r && (r.rid || (r.brief && r.brief.id) || (r.fig && r.fig.id)) || '?'); continue; } if (!best[k] || r.at >= best[k].at) best[k] = pick(r); }
const keep = Object.values(best).filter(r => r.at > Date.now() - 60 * 864e5).sort((a, b) => a.at - b.at);
const text = JSON.stringify({ claudia: 'news/1', at: new Date().toISOString(), records: keep });
if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) { console.error('refused: the text holds an email address'); process.exit(3); }
fs.writeFileSync(outPath, text);
console.log('news.json written:', keep.length, 'records (' + keep.filter(r => r.brief).length + ' write-ups, ' + keep.filter(r => r.daily).length + ' daily wraps, ' + keep.filter(r => r.fig).length + ' sets of figures).', refused.length ? 'Left out, because not market-wide or not written by the news task: ' + refused.join(', ') : 'Nothing left out.');
