// Weekly SEO / traffic report for ConvertOcean (local only — reads your
// read-only Google token; never writes analytics data into the public repo).
//
// Usage:
//   node scripts/research/weekly-report.mjs            # last 7 complete GSC days
//   node scripts/research/weekly-report.mjs --index    # also inspect index coverage (slower)
//   node scripts/research/weekly-report.mjs --end 2026-12-29 --days 7
//
// Token: $CO_GOOGLE_TOKEN or ~/.convertocean/google-token.json
// Output: scratch/reports/weekly-<end-date>.md and .json (gitignored scratch/)
//
// GSC data lags ~2 days, so the default window ends two days ago. GA4 uses the
// same dates so the two sources are directly comparable. GA4 totals are
// bot-polluted (Singapore/Direct); the headline GA4 number is Organic Search
// only, plus the tool_used / file_converted events it produced.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const GA4_PROPERTY = process.env.CO_GA4_PROPERTY || '541536407';
const GSC_SITE = process.env.CO_GSC_SITE || 'sc-domain:convertocean.com';
const ORIGIN = (process.env.CO_ORIGIN || 'https://convertocean.com').replace(/\/$/, '');

const args = process.argv.slice(2);
function arg(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}
const wantIndex = args.includes('--index');
const days = Number(arg('--days', '7'));
if (!Number.isInteger(days) || days < 1) throw new Error('--days must be a positive integer');

const iso = d => d.toISOString().slice(0, 10);
const utcToday = new Date();
const defaultEnd = new Date(Date.UTC(utcToday.getUTCFullYear(), utcToday.getUTCMonth(), utcToday.getUTCDate() - 2));
const end = arg('--end', iso(defaultEnd));
if (!/^\d{4}-\d{2}-\d{2}$/.test(end)) throw new Error('--end must be YYYY-MM-DD');
function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
}
if (addDays(end, 0) !== end) throw new Error('--end is not a real calendar date');
const periods = {
  cur: { start: addDays(end, -(days - 1)), end },
  prev: { start: addDays(end, -(days * 2 - 1)), end: addDays(end, -days) },
  cur28: { start: addDays(end, -27), end },
  prev28: { start: addDays(end, -55), end: addDays(end, -28) },
};

// ---------- auth ----------
const tokenPath = process.env.CO_GOOGLE_TOKEN || path.join(os.homedir(), '.convertocean', 'google-token.json');
if (!fs.existsSync(tokenPath)) {
  console.error(`No Google token at ${tokenPath}.\nRun scratch/google-login.mjs first, or set CO_GOOGLE_TOKEN.`);
  process.exit(1);
}
const tokenFile = JSON.parse(fs.readFileSync(tokenPath, 'utf8'));
let refreshPromise = null;
async function getToken(force = false) {
  if (!force && tokenFile.access_token && tokenFile.expiry > Date.now() + 60000) return tokenFile.access_token;
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const res = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: tokenFile.client_id,
          client_secret: tokenFile.client_secret,
          refresh_token: tokenFile.refresh_token,
          grant_type: 'refresh_token',
        }),
      });
      const t = await res.json();
      if (!res.ok) throw new Error('Google token refresh failed: ' + JSON.stringify(t));
      tokenFile.access_token = t.access_token;
      tokenFile.expiry = Date.now() + (t.expires_in || 3600) * 1000;
      fs.writeFileSync(tokenPath, JSON.stringify(tokenFile, null, 2), { mode: 0o600 });
      return t.access_token;
    })().finally(() => { refreshPromise = null; });
  }
  return refreshPromise;
}
function authHeaders() {
  return { Authorization: `Bearer ${tokenFile.access_token}`, 'Content-Type': 'application/json' };
}
async function authedFetch(url, init = {}) {
  const used = await getToken();
  let res = await fetch(url, { ...init, headers: { ...(init.headers || {}), ...authHeaders() } });
  if (res.status === 401) {
    if (tokenFile.access_token === used) await getToken(true);
    res = await fetch(url, { ...init, headers: { ...(init.headers || {}), ...authHeaders() } });
  }
  return res;
}

async function ga4(body) {
  const res = await authedFetch(`https://analyticsdata.googleapis.com/v1beta/properties/${GA4_PROPERTY}:runReport`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  const j = await res.json();
  if (!res.ok) throw new Error('GA4 error: ' + JSON.stringify(j));
  const dims = (j.dimensionHeaders || []).map(h => h.name);
  const mets = (j.metricHeaders || []).map(h => h.name);
  return (j.rows || []).map(r => {
    const o = {};
    dims.forEach((d, i) => { o[d] = r.dimensionValues[i].value; });
    mets.forEach((m, i) => { o[m] = Number(r.metricValues[i].value || 0); });
    return o;
  });
}

async function gsc(body) {
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/searchAnalytics/query`;
  const init = { method: 'POST', body: JSON.stringify(body) };
  let res = await authedFetch(url, init);
  if (res.status === 429) {
    await new Promise(r => setTimeout(r, 3000));
    res = await authedFetch(url, init);
  }
  const j = await res.json();
  if (!res.ok) throw new Error('GSC error: ' + JSON.stringify(j));
  return j.rows || [];
}

// ---------- fetch ----------
const out = { generated: new Date().toISOString(), ranges: periods, gsc: {}, ga4: {} };

for (const key of ['cur', 'prev', 'cur28', 'prev28']) {
  const p = periods[key];
  const rows = await gsc({ startDate: p.start, endDate: p.end, rowLimit: 1 });
  out.gsc[key] = rows[0] || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
}
const dailyStart = addDays(end, -13);
out.gsc.daily = await gsc({ startDate: dailyStart, endDate: end, dimensions: ['date'], rowLimit: 100 });
out.gsc.queries = {
  cur: await gsc({ startDate: periods.cur.start, endDate: periods.cur.end, dimensions: ['query'], rowLimit: 1000 }),
  prev: await gsc({ startDate: periods.prev.start, endDate: periods.prev.end, dimensions: ['query'], rowLimit: 1000 }),
};
out.gsc.pages = {
  cur: await gsc({ startDate: periods.cur.start, endDate: periods.cur.end, dimensions: ['page'], rowLimit: 1000 }),
  prev: await gsc({ startDate: periods.prev.start, endDate: periods.prev.end, dimensions: ['page'], rowLimit: 1000 }),
};
out.gsc.countries = await gsc({ startDate: periods.cur.start, endDate: periods.cur.end, dimensions: ['country'], rowLimit: 25 });

const channelMetrics = [{ name: 'sessions' }, { name: 'activeUsers' }, { name: 'screenPageViews' }];
const channelBody = range => ({
  dateRanges: [{ startDate: range.start, endDate: range.end }],
  dimensions: [{ name: 'sessionDefaultChannelGroup' }],
  metrics: channelMetrics,
  orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
  limit: 15,
});
out.ga4.channels = {};
for (const key of ['cur', 'prev', 'cur28', 'prev28']) out.ga4.channels[key] = await ga4(channelBody(periods[key]));

const organicFilter = {
  filter: {
    fieldName: 'sessionDefaultChannelGroup',
    stringFilter: { value: 'Organic Search', matchType: 'EXACT' },
  },
};
out.ga4.organicEvents = {};
try {
  for (const key of ['cur', 'prev']) {
    out.ga4.organicEvents[key] = await ga4({
      dateRanges: [{ startDate: periods[key].start, endDate: periods[key].end }],
      dimensions: [{ name: 'eventName' }],
      metrics: [{ name: 'eventCount' }, { name: 'activeUsers' }],
      dimensionFilter: organicFilter,
      orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
      limit: 30,
    });
  }
} catch (e) {
  out.ga4.organicEvents.error = String(e.message || e);
}

// ---------- optional: index coverage ----------
if (wantIndex) {
  const smRes = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!smRes.ok) throw new Error(`Sitemap fetch failed: ${smRes.status}`);
  const sm = await smRes.text();
  const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).sort();
  const results = [];
  let i = 0;
  async function inspect(u) {
    for (let attempt = 0; attempt < 4; attempt++) {
      let res;
      try {
        res = await authedFetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
          method: 'POST',
          body: JSON.stringify({ inspectionUrl: u, siteUrl: GSC_SITE }),
          signal: AbortSignal.timeout(20000),
        });
      } catch (e) {
        await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
        continue;
      }
      if (res.status === 401) {
        throw new Error('Google authentication failed during index inspection (401). Re-run scratch/google-login.mjs if the token was revoked.');
      }
      if (res.status === 429 || res.status >= 500) {
        const retryAfter = Number(res.headers.get('retry-after'));
        const wait = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 2000 * (attempt + 1);
        await new Promise(r => setTimeout(r, Math.min(wait, 15000)));
        continue;
      }
      const j = await res.json();
      const r = j.inspectionResult?.indexStatusResult || {};
      return { url: u, coverage: r.coverageState || null, verdict: r.verdict || null, lastCrawl: r.lastCrawlTime || null, error: j.error?.message || null };
    }
    return { url: u, coverage: null, verdict: null, lastCrawl: null, error: 'rate limited / server error' };
  }
  const concurrency = Math.max(1, Number(process.env.CO_INDEX_CONCURRENCY) || 8);
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (i < urls.length) {
      const u = urls[i++];
      results.push(await inspect(u));
      if (results.length % 50 === 0) console.error(`index inspected ${results.length}/${urls.length}`);
    }
  }));
  results.sort((a, b) => a.url.localeCompare(b.url));

  const prevPath = path.join(ROOT, 'scratch', 'reports', 'index-status.json');
  const legacyPrevPath = path.join(ROOT, 'scratch', 'index-status.json');
  let prevResults = [];
  let prevSource = null;
  const readSnapshot = p => {
    const j = JSON.parse(fs.readFileSync(p, 'utf8'));
    return Array.isArray(j) ? j : (j.results || []);
  };
  if (fs.existsSync(prevPath)) {
    prevResults = readSnapshot(prevPath);
    prevSource = 'scratch/reports/index-status.json';
  } else if (fs.existsSync(legacyPrevPath)) {
    prevResults = readSnapshot(legacyPrevPath);
    prevSource = 'scratch/index-status.json';
  }
  out.index = { sitemapUrls: urls.length, results, prevSource, prevResults };
}

// ---------- assemble markdown ----------
const n = v => Number(v || 0);
const pct = (a, b) => (b === 0 ? (a === 0 ? '0%' : 'new') : `${a >= b ? '+' : ''}${Math.round(((a - b) / b) * 100)}%`);
const signed = v => `${v >= 0 ? '+' : ''}${v}`;
const pos = v => (v ? Number(v).toFixed(1) : '—');
const deltaPos = (a, b) => (b ? signed(Number((n(a) - n(b)).toFixed(1))) : 'new');
const esc = s => String(s).replace(/\|/g, '\\|');

function gscTotalsRow(label, a, b) {
  return `| ${label} | ${n(a.impressions).toLocaleString()} | ${n(b.impressions).toLocaleString()} | ${pct(n(a.impressions), n(b.impressions))} | ${n(a.clicks)} | ${n(b.clicks)} | ${pos(a.position)} | ${b.position ? pos(b.position) : '—'} |`;
}

function compareRows(curRows, prevRows, keyFn) {
  const cur = new Map(curRows.map(r => [keyFn(r), r]));
  const prev = new Map(prevRows.map(r => [keyFn(r), r]));
  const keys = [...new Set([...cur.keys(), ...prev.keys()])];
  return keys.map(k => ({
    key: k,
    cur: cur.get(k) || { clicks: 0, impressions: 0, position: null },
    prev: prev.get(k) || { clicks: 0, impressions: 0, position: null },
  }));
}

const L = [];
L.push(`# ConvertOcean weekly report — ${end} (generated ${iso(new Date())})`);
L.push('');
L.push(`Data window: **${periods.cur.start} → ${periods.cur.end}** (${days}d) vs **${periods.prev.start} → ${periods.prev.end}**; 28d rolling **${periods.cur28.start} → ${periods.cur28.end}** vs prior 28d. GSC finalizes ~2 days late, so the default window ends two days ago; GA4 uses the same dates.`);
L.push('');
L.push('## TL;DR');
const g = out.gsc;
L.push(`- **Search Console (${days}d):** ${n(g.cur.clicks)} clicks, ${n(g.cur.impressions)} impressions, avg position ${pos(g.cur.position)} — vs ${n(g.prev.clicks)} clicks, ${n(g.prev.impressions)} impressions, position ${pos(g.prev.position)} last period (imp ${pct(n(g.cur.impressions), n(g.prev.impressions))}).`);
L.push(`- **Search Console (28d):** ${n(g.cur28.clicks)} clicks, ${n(g.cur28.impressions)} impressions, position ${pos(g.cur28.position)} — vs ${n(g.prev28.clicks)} clicks, ${n(g.prev28.impressions)} impressions, position ${pos(g.prev28.position)}.`);
function channelRow(rows, name) {
  return rows.find(r => r.sessionDefaultChannelGroup === name) || { sessions: 0, activeUsers: 0, screenPageViews: 0 };
}
for (const label of ['cur', 'prev', 'cur28', 'prev28']) out.ga4.channels[label].forEach(r => { r.sessions = n(r.sessions); r.activeUsers = n(r.activeUsers); r.screenPageViews = n(r.screenPageViews); });
const orgCur = channelRow(out.ga4.channels.cur, 'Organic Search');
const orgPrev = channelRow(out.ga4.channels.prev, 'Organic Search');
const orgCur28 = channelRow(out.ga4.channels.cur28, 'Organic Search');
const orgPrev28 = channelRow(out.ga4.channels.prev28, 'Organic Search');
const aiCur = channelRow(out.ga4.channels.cur, 'AI Assistant');
const aiPrev = channelRow(out.ga4.channels.prev, 'AI Assistant');
L.push(`- **GA4 Organic Search (${days}d):** ${orgCur.sessions} sessions, ${orgCur.activeUsers} users, ${orgCur.screenPageViews} views — prior ${orgPrev.sessions} sessions (${pct(orgCur.sessions, orgPrev.sessions)}). 28d: ${orgCur28.sessions} sessions vs ${orgPrev28.sessions} prior.`);
L.push(`- **GA4 AI Assistant referrals (${days}d):** ${aiCur.sessions} sessions vs ${aiPrev.sessions} prior.`);
if (out.ga4.organicEvents.error) L.push(`- **GA4 organic events:** not available (${out.ga4.organicEvents.error}).`);
else {
  const flat = rows => Object.fromEntries(rows.map(r => [r.eventName, r.eventCount]));
  const eCur = flat(out.ga4.organicEvents.cur || []);
  const ePrev = flat(out.ga4.organicEvents.prev || []);
  const eventBits = ['tool_used', 'file_converted'].map(e => `${e} ${eCur[e] || 0} (prev ${ePrev[e] || 0})`);
  L.push(`- **Organic tool use (GA4, ${days}d):** ${eventBits.join(', ')}.`);
}
if (out.index) {
  const inspected = out.index.results.filter(r => r.coverage !== null);
  const indexed = inspected.filter(r => r.coverage === 'Submitted and indexed').length;
  const failed = out.index.results.length - inspected.length;
  L.push(`- **Index coverage:** ${indexed}/${inspected.length} inspected sitemap URLs indexed${failed ? ` (${failed} inspections failed, excluded)` : ''}.`);
}
L.push('');

L.push('## Search Console');
L.push('');
L.push('| Period | Impressions | Prev | Δ | Clicks | Prev clicks | Avg pos | Prev pos |');
L.push('|---|---:|---:|---:|---:|---:|---:|---:|');
L.push(gscTotalsRow(`${days}d`, g.cur, g.prev));
L.push(gscTotalsRow('28d', g.cur28, g.prev28));
L.push('');

L.push(`### Daily (${dailyStart} → ${end})`);
L.push('');
const dayMap = new Map(g.daily.map(r => [r.keys[0], r]));
const dayRows = [];
for (let d = dailyStart; d <= end; d = addDays(d, 1)) {
  const r = dayMap.get(d);
  dayRows.push(`| ${d} | ${n(r?.clicks)} | ${n(r?.impressions)} | ${pos(r?.position)} |`);
}
if (dayRows.length) {
  L.push('| Date | Clicks | Impressions | Avg pos |');
  L.push('|---|---:|---:|---:|');
  L.push(...dayRows);
  L.push('');
}

function topTable(title, curRows, prevRows, keyFn, label, limit = 10) {
  const rows = compareRows(curRows, prevRows, keyFn)
    .sort((a, b) => n(b.cur.impressions) - n(a.cur.impressions) || n(b.prev.impressions) - n(a.prev.impressions))
    .slice(0, limit);
  L.push(`### ${title}`);
  L.push('');
  if (!rows.length) { L.push('_No impressions in either period._'); L.push(''); return; }
  L.push(`| ${label} | Imp | Δ | Clicks | Pos (prev) |`);
  L.push('|---|---:|---:|---:|---:|');
  for (const r of rows) {
    const name = label === 'Page' ? (() => { try { return new URL(r.key).pathname; } catch { return r.key; } })() : r.key;
    L.push(`| ${esc(name)} | ${n(r.cur.impressions)} | ${signed(n(r.cur.impressions) - n(r.prev.impressions))} | ${n(r.cur.clicks)} | ${pos(r.cur.position)} (${pos(r.prev.position)}) |`);
  }
  L.push('');
}
topTable(`Top queries (${days}d)`, g.queries.cur, g.queries.prev, r => r.keys[0], 'Query');
topTable(`Top pages (${days}d)`, g.pages.cur, g.pages.prev, r => r.keys[0], 'Page');

const newQueries = compareRows(g.queries.cur, g.queries.prev, r => r.keys[0])
  .filter(r => n(r.cur.impressions) > 0 && n(r.prev.impressions) === 0)
  .sort((a, b) => n(b.cur.impressions) - n(a.cur.impressions))
  .slice(0, 8);
L.push(`### New queries (${days}d)`);
L.push('');
if (newQueries.length) {
  L.push('| Query | Imp | Pos |');
  L.push('|---|---:|---:|');
  for (const r of newQueries) L.push(`| ${esc(r.key)} | ${n(r.cur.impressions)} | ${pos(r.cur.position)} |`);
} else L.push('_None new in this window._');
L.push('');

L.push(`### Countries (${days}d)`);
L.push('');
if (g.countries.length) {
  L.push('| Country | Imp | Clicks | Avg pos |');
  L.push('|---|---:|---:|---:|');
  for (const r of g.countries.slice(0, 10)) L.push(`| ${String(r.keys[0]).toUpperCase()} | ${n(r.impressions)} | ${n(r.clicks)} | ${pos(r.position)} |`);
} else L.push('_No impressions._');
L.push('');

L.push('## GA4 (Organic Search only — total GA4 is bot-polluted)');
L.push('');
L.push(`| Channel | ${days}d sessions | Prev | Δ | 28d sessions | Prev 28d |`);
L.push('|---|---:|---:|---:|---:|---:|');
const names = [...new Set(['Organic Search', 'AI Assistant', 'Referral', ...out.ga4.channels.cur.map(r => r.sessionDefaultChannelGroup), ...out.ga4.channels.prev.map(r => r.sessionDefaultChannelGroup)])];
for (const name of names) {
  if (!name || name === 'Direct' || name === 'Unassigned') continue;
  const c = channelRow(out.ga4.channels.cur, name);
  const p = channelRow(out.ga4.channels.prev, name);
  const c28 = channelRow(out.ga4.channels.cur28, name);
  const p28 = channelRow(out.ga4.channels.prev28, name);
  L.push(`| ${esc(name)} | ${c.sessions} | ${p.sessions} | ${pct(c.sessions, p.sessions)} | ${c28.sessions} | ${p28.sessions} |`);
}
L.push('');
L.push(`_Direct (${channelRow(out.ga4.channels.cur, 'Direct').sessions} sessions) and Unassigned (${channelRow(out.ga4.channels.cur, 'Unassigned').sessions}) are dominated by bots and omitted; do not judge SEO by total GA4 users._`);
L.push('');

if (out.ga4.organicEvents.error) {
  L.push(`_Organic event breakdown unavailable: ${out.ga4.organicEvents.error}_`);
  L.push('');
} else {
  L.push(`### GA4 events from Organic Search (${days}d)`);
  L.push('');
  const curE = out.ga4.organicEvents.cur || [];
  const prevE = new Map((out.ga4.organicEvents.prev || []).map(r => [r.eventName, r.eventCount]));
  if (!curE.length) L.push('_No organic events in this window._');
  else {
    L.push('| Event | Count | Prev | Users |');
    L.push('|---|---:|---:|---:|');
    for (const r of curE.slice(0, 15)) L.push(`| ${r.eventName} | ${r.eventCount} | ${prevE.get(r.eventName) || 0} | ${r.activeUsers} |`);
  }
  L.push('');
}

if (out.index) {
  const inspected = out.index.results.filter(r => r.coverage !== null);
  const failed = out.index.results.length - inspected.length;
  const counts = {};
  for (const r of inspected) {
    const k = r.coverage || 'unknown';
    counts[k] = (counts[k] || 0) + 1;
  }
  const indexedNow = inspected.filter(r => r.coverage === 'Submitted and indexed');
  const prevAll = out.index.prevResults || [];
  const prevOk = prevAll.filter(r => r.coverage);
  const prevMap = new Map(prevOk.map(r => [r.url, r]));
  const newlyIndexed = out.index.prevSource ? indexedNow.filter(r => prevMap.has(r.url) && prevMap.get(r.url).coverage !== 'Submitted and indexed') : [];
  const lost = out.index.prevSource ? inspected.filter(r => r.coverage !== 'Submitted and indexed' && prevMap.get(r.url)?.coverage === 'Submitted and indexed') : [];
  const prevIndexedCount = out.index.prevSource ? prevOk.filter(r => r.coverage === 'Submitted and indexed').length : null;
  L.push('## Index coverage (URL Inspection API)');
  L.push('');
  L.push(`${indexedNow.length}/${inspected.length} inspected sitemap URLs show "Submitted and indexed"${failed ? `; ${failed} inspection(s) failed and are excluded` : ''}.`);
  if (prevIndexedCount !== null) L.push(`Previous snapshot (${out.index.prevSource}): ${prevIndexedCount} indexed → ${signed(indexedNow.length - prevIndexedCount)}.`);
  L.push('');
  L.push('| Coverage state | Count |');
  L.push('|---|---:|');
  for (const [k, v] of Object.entries(counts).sort((a, b) => b[1] - a[1])) L.push(`| ${esc(k)} | ${v} |`);
  if (failed) L.push(`| Inspection failed (excluded) | ${failed} |`);
  L.push('');
  if (out.index.prevSource) {
    L.push(`- Newly indexed: ${newlyIndexed.length}`);
    for (const r of newlyIndexed.slice(0, 25)) L.push(`  - ${r.url}`);
    L.push(`- Lost indexing: ${lost.length}`);
    for (const r of lost.slice(0, 25)) L.push(`  - ${r.url} (${r.coverage})`);
    L.push('');
  }
}

const md = L.join('\n');
const outDir = path.join(ROOT, 'scratch', 'reports');
const rawOut = arg('--out', path.join(outDir, `weekly-${end}.md`));
const outPath = path.resolve(ROOT, rawOut.endsWith('.md') ? rawOut : `${rawOut}.md`);
if (!outPath.startsWith(path.join(ROOT, 'scratch') + path.sep)) {
  throw new Error('--out must be inside scratch/ (analytics data stays out of the public repo)');
}
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, md);
fs.writeFileSync(outPath.replace(/\.md$/, '.json'), JSON.stringify(out, null, 2));
if (out.index) {
  const failed = out.index.results.filter(r => r.coverage === null).length;
  if (failed > out.index.results.length * 0.2) {
    console.error(`\nWARNING: ${failed}/${out.index.results.length} index inspections failed — NOT overwriting scratch/reports/index-status.json`);
  } else {
    const currentUrls = new Set(out.index.results.map(r => r.url));
    const merged = new Map((out.index.prevResults || []).filter(r => r.coverage && currentUrls.has(r.url)).map(r => [r.url, r]));
    for (const r of out.index.results) if (r.coverage !== null) merged.set(r.url, r);
    const results = [...merged.values()].sort((a, b) => a.url.localeCompare(b.url));
    fs.writeFileSync(path.join(outDir, 'index-status.json'), JSON.stringify({ generated: out.generated, results }, null, 2));
    if (failed) console.error(`\n${failed} inspection(s) failed; their previous states were kept in scratch/reports/index-status.json`);
  }
}
console.log(md);
console.error(`\nWrote ${path.relative(ROOT, outPath)} and .json`);
