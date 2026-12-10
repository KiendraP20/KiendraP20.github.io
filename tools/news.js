// Builds the site's news file: write-ups of calendar dates, their released figures and daily market wraps, encrypted with the news key.
// Usage: node tools/news.js <news key, base64> <existing news file, or -> <new records, a JSON array> <file to write>
// It opens the existing file, adds the new records (the newest of each date or day wins), drops anything older than
// 60 days and writes the result. The key is never stored here; the site reads it from the passphrase-locked desk copy.
const crypto = require('crypto'), fs = require('fs');
const [, , keyB64, oldPath, newPath, outPath] = process.argv;
if (!keyB64 || !oldPath || !newPath || !outPath) { console.error('usage: node tools/news.js <key> <old file or -> <new records json> <out file>'); process.exit(2); }
const key = Buffer.from(keyB64, 'base64'); if (key.length !== 32) { console.error('the key must be 32 bytes in base64'); process.exit(2); }
let recs = [];
if (oldPath !== '-' && fs.existsSync(oldPath)) {
  try {
    const f = JSON.parse(fs.readFileSync(oldPath, 'utf8')), buf = Buffer.from(f.data, 'base64'), d = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(f.iv, 'base64'));
    d.setAuthTag(buf.subarray(buf.length - 16));
    recs = JSON.parse(Buffer.concat([d.update(buf.subarray(0, buf.length - 16)), d.final()]).toString('utf8')).records || [];
  } catch (e) { console.log('the existing file could not be opened, starting afresh:', e.message); }
}
const add = JSON.parse(fs.readFileSync(newPath, 'utf8')); if (!Array.isArray(add)) { console.error('the new records must be a JSON array'); process.exit(2); }
const idOf = r => r && typeof r === 'object' && typeof r.at === 'number' && typeof r.rid === 'string' && /^[A-Za-z0-9]{4,32}$/.test(r.rid) ? (r.brief && r.brief.id ? 'b:' + r.brief.id : (r.daily && r.daily.day ? 'd:' + r.daily.day : (r.fig && r.fig.id ? 'g:' + r.fig.id : null))) : null;
const best = {}; let skipped = 0;
for (const r of recs.concat(add)) { const k = idOf(r); if (!k || r.at > Date.now()) { skipped++; continue; } if (!best[k] || r.at >= best[k].at) best[k] = r; }
const keep = Object.values(best).filter(r => r.at > Date.now() - 60 * 864e5).sort((a, b) => a.at - b.at);
const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key, iv);
const ct = Buffer.concat([c.update(Buffer.from(JSON.stringify({ claudia: 'news/1', records: keep }), 'utf8')), c.final(), c.getAuthTag()]);
fs.writeFileSync(outPath, JSON.stringify({ claudia: 'news-locked/1', at: new Date().toISOString(), iv: iv.toString('base64'), data: ct.toString('base64') }));
console.log('news file written:', keep.length, 'records (' + keep.filter(r => r.brief).length + ' write-ups, ' + keep.filter(r => r.daily).length + ' daily wraps, ' + keep.filter(r => r.fig).length + ' sets of figures);', skipped, 'skipped');
