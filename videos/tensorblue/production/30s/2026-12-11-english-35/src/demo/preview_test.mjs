// english-35 test (our own code; no foreign scripts). One shared note, served two ways by a local server:
//   /a/note  page A: the Open Graph tags are in the HTML the server sends
//   /b/note  page B: a client-rendered app shell; /b/app.js adds the same tags (and the title) in the browser
// Then two readers look at both pages:
//   1. a plain GET of the page (as a preview fetcher does), parsed by open-graph-scraper 6.13.0 (npm), a real link-preview library
//   2. Chromium (the pre-installed Playwright build): loads the page, runs its JavaScript, reads the DOM
// The server logs every request (path + User-Agent), so we can see who downloaded app.js.
// Writes out/preview-test.json, out/browser-a.png, out/browser-b.png, out/og.png.
import http from 'node:http';
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import { createHash } from 'node:crypto';
import ogs from 'open-graph-scraper';
import { drawOgImage } from './ogimage.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const OUT = new URL('./out/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const NOTE = { title: 'Weekend hike: packing list', description: 'A shared note with 8 items.', site: 'Notes' };
const ogTags = (base) => [
  ['og:title', NOTE.title], ['og:type', 'article'], ['og:url', `${base}/note`], ['og:image', `${base.replace(/\/[ab]$/, '')}/og.png`],
  ['og:description', NOTE.description], ['og:site_name', NOTE.site],
];
const metaHtml = (tags) => tags.map(([p, c]) => `<meta property="${p}" content="${c}">`).join('\n');
const body = `<h1>${NOTE.title}</h1><ul>${['Water', 'Map', 'Snacks', 'Rain jacket', 'Sun hat', 'First-aid kit', 'Torch', 'Phone charger'].map((x) => `<li>${x}</li>`).join('')}</ul>`;
const style = '<style>body{font:20px system-ui;margin:24px;background:#fff;color:#030610}img{width:100%;border-radius:12px}h1{font-size:30px}</style>';

const ogPng = Buffer.from(await (() => { const c = createCanvas(1200, 630); drawOgImage(c.getContext('2d'), 1200, 630); return c.encode('png'); })());
writeFileSync(new URL('og.png', OUT), ogPng);

const log = [];
let phase = 'none';
const server = http.createServer((req, res) => {
  const base = `http://${req.headers.host}`;
  log.push({ phase, path: req.url, ua: req.headers['user-agent'] || '' });
  if (req.url === '/a/note') {                                     // page A: tags in the server's HTML
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html><head><meta charset="utf-8"><title>${NOTE.title}</title>\n${metaHtml(ogTags(base + '/a'))}\n${style}</head>` +
      `<body><img src="/og.png" alt="">${body}</body></html>`);
  } else if (req.url === '/b/note') {                              // page B: an app shell; JavaScript adds the tags
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html><head><meta charset="utf-8"><title>Notes</title>${style}</head>` +
      `<body><div id="root"></div><script src="/b/app.js"></script></body></html>`);
  } else if (req.url === '/b/app.js') {
    res.writeHead(200, { 'content-type': 'text/javascript' });
    res.end(`const tags = ${JSON.stringify(ogTags(base + '/b'))};
for (const [p, c] of tags) { const m = document.createElement('meta'); m.setAttribute('property', p); m.setAttribute('content', c); document.head.appendChild(m); }
document.title = ${JSON.stringify(NOTE.title)};
document.getElementById('root').innerHTML = ${JSON.stringify('<img src="/og.png" alt="">' + body)};`);
  } else if (req.url === '/og.png') {
    res.writeHead(200, { 'content-type': 'image/png' }); res.end(ogPng);
  } else { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const rawOg = (html) => (html.match(/<meta[^>]+property="og:[^"]+"/g) || []).length;

const rec = { note: NOTE, pages: { a: '/a/note', b: '/b/note' }, raw: {}, scraper: {}, browser: {}, requests: {} };
// 0. what the server sends (bytes as served)
for (const k of ['a', 'b']) {
  const html = await (await fetch(`${BASE}/${k}/note`, { headers: { 'user-agent': 'raw-check' } })).text();
  rec.raw[k] = { bytes: Buffer.byteLength(html), og_tags_in_html: rawOg(html), title_tag: html.match(/<title>([^<]*)<\/title>/)[1], has_script: html.includes('<script') };
}
// 1. the link-preview library (open-graph-scraper's own parser, given the HTML as served)
phase = 'scraper';
const ver = JSON.parse(readFileSync(new URL('../node_modules/open-graph-scraper/package.json', import.meta.url), 'utf8')).version;
for (const k of ['a', 'b']) {
  // the library refuses loopback URLs (SSRF protection, no override), so we fetch the page the way a preview
  // fetcher does (one plain GET, no JavaScript) and hand the HTML, as served, to the library to parse
  const html = await (await fetch(`${BASE}/${k}/note`, { headers: { 'user-agent': 'preview-fetcher (english-35 test)' } })).text();
  const strict = await ogs({ html, onlyGetOpenGraphInfo: true }).then((r) => r, (e) => e);
  const dflt = await ogs({ html }).then((r) => r, (e) => e);
  const pick = (r) => ({ error: !!r.error, ogTitle: r.result?.ogTitle ?? null, ogImage: r.result?.ogImage?.[0]?.url ?? null, ogDescription: r.result?.ogDescription ?? null,
    ogSiteName: r.result?.ogSiteName ?? null, errorDetails: r.result?.error ?? null,
    og_fields: Object.keys(r.result || {}).filter((f) => /^og[A-Z]/.test(f)).sort() });
  rec.scraper[k] = { only_open_graph: pick(strict), with_fallbacks: pick(dflt) };
}
rec.scraper.version = `open-graph-scraper ${ver}`;
// 2. the browser
phase = 'browser';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 640 }, deviceScaleFactor: 2 });
for (const k of ['a', 'b']) {
  await page.goto(`${BASE}/${k}/note`, { waitUntil: 'networkidle' });
  rec.browser[k] = await page.evaluate(() => ({
    title: document.title,
    og: Object.fromEntries([...document.querySelectorAll('meta[property^="og:"]')].map((m) => [m.getAttribute('property'), m.getAttribute('content')])),
    image_loaded: [...document.images].every((i) => i.complete && i.naturalWidth > 0) && document.images.length === 1,
  }));
  rec.browser[k].og_tags_in_dom = Object.keys(rec.browser[k].og).length;
  const png = await page.screenshot();
  writeFileSync(new URL(`browser-${k}.png`, OUT), png);
  rec.browser[k].screenshot_sha256 = createHash('sha256').update(png).digest('hex');
}
rec.browser.screenshots_identical = rec.browser.a.screenshot_sha256 === rec.browser.b.screenshot_sha256;
rec.browser.version = `Chromium ${browser.version()} (Playwright, headless)`;
await browser.close();
server.close();
// request log, summarised per reader (ports and the browser's full UA are dropped: they change per run)
for (const ph of ['scraper', 'browser']) {
  const L = log.filter((l) => l.phase === ph);
  rec.requests[ph] = { paths: [...new Set(L.map((l) => l.path))].sort(), app_js_downloads: L.filter((l) => l.path === '/b/app.js').length,
    og_png_downloads: L.filter((l) => l.path === '/og.png').length, user_agents: [...new Set(L.map((l) => l.ua.split(' ')[0]))] };
}
// facts the video speaks; stop if any changes
const S = rec.scraper, B = rec.browser;
if (rec.raw.a.og_tags_in_html !== 6 || rec.raw.b.og_tags_in_html !== 0) throw new Error('raw HTML changed');
if (S.a.only_open_graph.ogTitle !== NOTE.title || !S.a.only_open_graph.ogImage) throw new Error('scraper did not read page A');
if (S.b.only_open_graph.ogTitle || S.b.only_open_graph.ogImage || S.b.with_fallbacks.ogImage || S.b.only_open_graph.og_fields.length) throw new Error('scraper found tags on page B');
if (S.a.only_open_graph.og_fields.length !== 6) throw new Error('scraper field count changed');
if (B.a.og_tags_in_dom !== 6 || B.b.og_tags_in_dom !== 6 || B.b.title !== NOTE.title || !B.screenshots_identical) throw new Error('browser result changed');
if (rec.requests.scraper.app_js_downloads !== 0 || rec.requests.browser.app_js_downloads < 1) throw new Error('request log changed');
const json = JSON.stringify(rec, null, 2).split(BASE).join('http://test-server');   // the port changes per run
writeFileSync(new URL('preview-test.json', OUT), json + '\n');
console.log(json);
