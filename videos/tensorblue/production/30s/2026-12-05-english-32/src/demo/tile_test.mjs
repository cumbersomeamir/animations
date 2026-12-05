// Tensorblue english-32 test: what a map really downloads while you pan.
// Real Leaflet 1.9.4 (npm, BSD-2-Clause) runs in the pre-installed headless Chromium (Playwright). Its tiles come from
// a local HTTP server (127.0.0.1 only) that draws our own procedural city map (demo/citymap.mjs) as standard
// {z}/{x}/{y}.png tiles of 256 x 256 px. The server counts every tile request it actually receives.
// The same scripted pan path runs three times, each in a fresh browser context (empty cache):
//   cached:          Leaflet's default keepBuffer (2) and tiles sent with "Cache-Control: public, max-age=604800"
//                    (7 days, the minimum OpenStreetMap's tile policy asks apps to cache for)
//   http_cache_only: keepBuffer 0, same Cache-Control (only the browser's HTTP cache can help)
//   no_cache:        keepBuffer 0 and tiles sent with "Cache-Control: no-store"
// For every step it records the tiles Leaflet placed on screen (tileloadstart events) and the requests the server got.
// usage: node demo/tile_test.mjs demo/out   -> writes tile-test.json (+ a screenshot of the opening view)
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { tilePNG, Z, TILE, CENTER_TILE } from './citymap.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');            // pre-installed in the container (not a project dependency)
const OUT = process.argv[2] || 'demo/out';
fs.mkdirSync(OUT, { recursive: true });
const LEAFLET = path.dirname(require.resolve('leaflet/dist/leaflet.js'));
const VIEW = { width: 390, height: 844 };              // a phone-sized viewport (CSS px, scale 1 so 1 tile = 256 px)
// map centre: 100 px right and 60 px below the top-left corner of CENTER_TILE (not aligned to the tile grid)
const GX = CENTER_TILE[0] * TILE + 100, GY = CENTER_TILE[1] * TILE + 60, WORLD = TILE * 2 ** Z;
const LNG = (GX / WORLD) * 360 - 180, LAT = (Math.atan(Math.sinh(Math.PI * (1 - (2 * GY) / WORLD))) * 180) / Math.PI;
// the pan path, in whole tiles: one tile right and back, then twice around the block (2 right, 2 down, 2 left, 2 up)
const T = TILE, LOOP = [['right', T, 0], ['right', T, 0], ['down', 0, T], ['down', 0, T], ['left', -T, 0], ['left', -T, 0], ['up', 0, -T], ['up', 0, -T]];
const PATH = [['open', 0, 0], ['right', T, 0], ['back left', -T, 0], ...LOOP.map((s) => [`loop1 ${s[0]}`, s[1], s[2]]), ...LOOP.map((s) => [`loop2 ${s[0]}`, s[1], s[2]])];
// then a separate jump: 6 tiles right in one go and straight back (further than keepBuffer, so the starting tiles leave the page)
const JUMP = [['jump right 6', 6 * T, 0], ['jump back 6', -6 * T, 0]];

let mode = 'cached', cacheControl = '', step = 'open'; const hits = [];
const pngCache = new Map();
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  const m = u.pathname.match(/^\/tiles\/(\d+)\/(\d+)\/(\d+)\.png$/);
  if (m) {
    const [z, x, y] = m.slice(1).map(Number); hits.push({ mode, step, z, x, y });
    const key = `${x}/${y}`; if (!pngCache.has(key)) pngCache.set(key, await tilePNG(x, y));
    res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': cacheControl });
    return res.end(pngCache.get(key));
  }
  if (u.pathname.startsWith('/leaflet/')) {
    const f = path.join(LEAFLET, path.basename(u.pathname));
    res.writeHead(200, { 'Content-Type': f.endsWith('.css') ? 'text/css' : 'text/javascript', 'Cache-Control': 'no-store' });
    return res.end(fs.readFileSync(f));
  }
  if (u.pathname === '/') {
    const keep = u.searchParams.get('keep');
    res.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' });
    return res.end(`<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/leaflet/leaflet.css">
<style>html,body,#map{margin:0;height:100%;background:#030610}</style></head><body><div id="map"></div>
<script src="/leaflet/leaflet.js"></script><script>
window.__ev = [];
const map = L.map('map', { zoomControl: false, attributionControl: false, fadeAnimation: false, zoomAnimation: false, inertia: false })
  .setView([${LAT}, ${LNG}], ${Z});
const layer = L.tileLayer('/tiles/{z}/{x}/{y}.png', { keepBuffer: ${Number(keep)}, maxZoom: 19 });
layer.on('tileloadstart', (e) => __ev.push(e.coords.x + '/' + e.coords.y));   // before addTo, so the first screen counts
layer.addTo(map);
window.settle = () => new Promise((ok) => { const t0 = performance.now();
  (function poll() { if (!layer.isLoading() || performance.now() - t0 > 8000) setTimeout(ok, 150); else setTimeout(poll, 30); })(); });
window.pan = (dx, dy) => { map.panBy([dx, dy], { animate: false }); return settle(); };
window.domTiles = () => document.querySelectorAll('.leaflet-tile').length;
window.visibleRange = () => { const b = map.getPixelBounds(); return [Math.floor(b.min.x / 256), Math.floor(b.min.y / 256), Math.ceil(b.max.x / 256) - 1, Math.ceil(b.max.y / 256) - 1]; };
</script></body></html>`);
  }
  res.writeHead(404); res.end();
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const runs = {};
const CONFIGS = [['cached', 2, 'public, max-age=604800'], ['http_cache_only', 0, 'public, max-age=604800'], ['no_cache', 0, 'no-store']];
for (const [name, keep, cc] of CONFIGS) {
  mode = name; cacheControl = cc; step = 'open';
  const ctx = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(`${base}/?keep=${keep}`); await page.evaluate(() => settle());
  const steps = [];
  for (const [label, dx, dy] of [...PATH, ...JUMP]) {
    step = label; const h0 = hits.length; const e0 = await page.evaluate(() => __ev.length);
    if (label !== 'open') await page.evaluate(([a, b]) => pan(a, b), [dx, dy]);
    const ev = await page.evaluate((n) => __ev.slice(n), label === 'open' ? 0 : e0);
    const got = hits.slice(label === 'open' ? 0 : h0).filter((r) => r.mode === name).map((r) => `${r.x}/${r.y}`);
    steps.push({ step: label, part: label.startsWith('jump') ? 'jump' : 'pan', dx, dy, visible_range: await page.evaluate(() => visibleRange()), tiles_placed: ev.length, placed: ev,
      downloads: got.length, downloaded: got, tiles_in_page: await page.evaluate(() => domTiles()) });
    if (name === 'cached' && label === 'open') await page.screenshot({ path: path.join(OUT, 'leaflet-open.png') });
    if (name === 'cached' && label === 'right') await page.screenshot({ path: path.join(OUT, 'leaflet-right.png') });
  }
  const resources = await page.evaluate(() => performance.getEntriesByType('resource').filter((r) => r.name.includes('/tiles/'))
    .map((r) => ({ url: r.name.replace(/^.*\/tiles\//, ''), transferSize: r.transferSize })));
  const sum = (part, k) => steps.filter((s) => s.part === part).reduce((a, s) => a + s[k], 0);
  runs[name] = { keepBuffer: keep, cache_control: cc, steps,
    pan_path: { placed: sum('pan', 'tiles_placed'), downloads: sum('pan', 'downloads') }, jump: { placed: sum('jump', 'tiles_placed'), downloads: sum('jump', 'downloads') },
    resource_entries: resources.length, served_from_browser_cache: resources.filter((r) => r.transferSize === 0).length };
  await ctx.close();
}
const chromiumVersion = browser.version();
await browser.close(); server.close();
const res = { what: 'Real Leaflet in headless Chromium; tiles from a local server drawing our own procedural map; the server counts real tile requests.',
  leaflet: require('leaflet/package.json').version, playwright: require('playwright/package.json').version, chromium: chromiumVersion,
  viewport_css_px: VIEW, zoom: Z, tile_px: TILE, center: { lat: LAT, lng: LNG, global_px: [GX, GY], tile: CENTER_TILE }, path: PATH.map((p) => p[0]), jump: JUMP.map((p) => p[0]), runs };
fs.writeFileSync(path.join(OUT, 'tile-test.json'), JSON.stringify(res, null, 1));
for (const [k, r] of Object.entries(runs)) {
  console.log(`${k}: pan path placed ${r.pan_path.placed} downloaded ${r.pan_path.downloads} | jump placed ${r.jump.placed} downloaded ${r.jump.downloads} | resource entries ${r.resource_entries}, transferSize 0: ${r.served_from_browser_cache}`);
  for (const s of r.steps) console.log(`   ${s.step.padEnd(14)} placed ${String(s.tiles_placed).padStart(2)}  downloads ${String(s.downloads).padStart(2)}  in page ${s.tiles_in_page}  range ${s.visible_range.join(',')}`);
}
