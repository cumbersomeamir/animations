// Tensorblue english-32: our own procedural "night city" map, drawn as standard 256 x 256 web-map tiles.
// Everything is defined in global pixel coordinates at zoom 15, so every tile is seamless with its neighbours and the
// same function feeds both the real Leaflet test (demo/tile_test.mjs serves these tiles over HTTP) and the video.
// No third-party map data or style: streets, blocks, parks and the river are generated from a seeded hash.
// Colours are mixes of the tensorblue.com tokens only (navy, electric blue, pale blue, blue-gray, cyan-400).
import { createCanvas } from '@napi-rs/canvas';

export const Z = 15, TILE = 256;
export const CENTER_TILE = [16390, 16380];            // the tile under the test map's centre (made-up city)
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
const NAVY = '#030610', BLUE = '#3B82F6', PALE = '#D8E3F5', GRAY = '#B7C7DF', CYAN = '#00D3F2';
export const MAP_COL = {
  land: mix(NAVY, BLUE, 0.13), block: mix(NAVY, BLUE, 0.24), bldg: mix(NAVY, BLUE, 0.36), bldgHi: mix(NAVY, PALE, 0.34),
  park: mix(NAVY, CYAN, 0.22), tree: mix(NAVY, CYAN, 0.38), water: mix(NAVY, BLUE, 0.58), waterHi: mix(NAVY, BLUE, 0.72),
  street: mix(NAVY, GRAY, 0.58), avenue: PALE, curb: mix(NAVY, BLUE, 0.08),
};
const OX = CENTER_TILE[0] * TILE, OY = CENTER_TILE[1] * TILE;
function hash(a, b = 0) { let h = (a * 374761393 + b * 668265263) ^ 0x5bd1e995; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
const SX = 132, SY = 112;                              // street spacing (px at z15)
const xLine = (i) => i * SX + Math.round((hash(i, 11) - 0.5) * 22);
const yLine = (j) => j * SY + Math.round((hash(j, 23) - 0.5) * 18);
const xW = (i) => (((i % 3) + 3) % 3 === 0 ? 16 : 8), yW = (j) => (((j % 3) + 3) % 3 === 1 ? 16 : 8);
// river centre line (global y as a function of global x)
export const riverY = (gx) => OY + 330 + 120 * Math.sin((gx - OX) / 410) + 42 * Math.sin((gx - OX) / 150 + 1.3);
const RIVER_W = 84;
// diagonal boulevard through the centre
const diag = (gx) => OY - 420 + (gx - OX) * 0.62;

export function drawTile(ctx, tx, ty, size = TILE) {
  // all geometry is computed in global pixels (doubles) and drawn in tile-local pixels: canvas paths at
  // global coordinates (~4.2 million px at z15) lose float precision and break the seams between tiles
  const X0 = tx * TILE, Y0 = ty * TILE, s = size / TILE, lx = (x) => x - X0, ly = (y) => y - Y0;
  ctx.save(); ctx.scale(s, s);
  ctx.beginPath(); ctx.rect(0, 0, TILE, TILE); ctx.clip();   // features near the edge must not paint over a neighbouring tile
  ctx.fillStyle = MAP_COL.land; ctx.fillRect(0, 0, TILE, TILE);
  const i0 = Math.floor((X0 - 160) / SX), i1 = Math.ceil((X0 + TILE + 160) / SX);
  const j0 = Math.floor((Y0 - 160) / SY), j1 = Math.ceil((Y0 + TILE + 160) / SY);
  // blocks, buildings and parks
  for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) {
    const x0 = lx(xLine(i) + xW(i) / 2 + 4), x1 = lx(xLine(i + 1) - xW(i + 1) / 2 - 4);
    const y0 = ly(yLine(j) + yW(j) / 2 + 4), y1 = ly(yLine(j + 1) - yW(j + 1) / 2 - 4);
    const r = hash(i, j);
    rr(ctx, x0, y0, x1 - x0, y1 - y0, 8);
    if (r < 0.14) {                                     // park with trees
      ctx.fillStyle = MAP_COL.park; ctx.fill();
      ctx.fillStyle = MAP_COL.tree;
      for (let k = 0; k < 6; k++) { const a = hash(i * 7 + k, j * 13 + 5), b = hash(j * 5 + k, i * 3 + 9);
        ctx.beginPath(); ctx.arc(x0 + 14 + a * (x1 - x0 - 28), y0 + 14 + b * (y1 - y0 - 28), 6 + 4 * hash(k, i + j), 0, Math.PI * 2); ctx.fill(); }
    } else {
      ctx.fillStyle = MAP_COL.block; ctx.fill();
      const cols = 2, rows = r < 0.6 ? 1 : 2, gw = (x1 - x0 - 12) / cols, gh = (y1 - y0 - 12) / rows;
      for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) {
        const q = hash(i * 31 + a, j * 17 + b); if (q < 0.15) continue;
        ctx.fillStyle = q > 0.85 ? MAP_COL.bldgHi : MAP_COL.bldg;
        rr(ctx, x0 + 6 + a * gw + 4, y0 + 6 + b * gh + 4, gw - 8, gh - 8, 4); ctx.fill();
      }
    }
  }
  // minor streets
  ctx.lineCap = 'butt';
  for (let i = i0; i <= i1; i++) if (xW(i) < 10) line(ctx, lx(xLine(i)), -10, lx(xLine(i)), TILE + 10, xW(i), MAP_COL.street);
  for (let j = j0; j <= j1; j++) if (yW(j) < 10) line(ctx, -10, ly(yLine(j)), TILE + 10, ly(yLine(j)), yW(j), MAP_COL.street);
  // river (bridges = the avenues drawn after it)
  const river = (dy) => { ctx.beginPath(); for (let gx = X0 - 60; gx <= X0 + TILE + 60; gx += 4) { const x = lx(gx), y = ly(riverY(gx) + dy); gx === X0 - 60 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } };
  ctx.lineJoin = 'round';
  river(0); ctx.strokeStyle = MAP_COL.water; ctx.lineWidth = RIVER_W; ctx.stroke();
  river(-20); ctx.strokeStyle = MAP_COL.waterHi; ctx.lineWidth = 3; ctx.globalAlpha = 0.4; ctx.stroke(); ctx.globalAlpha = 1;
  // avenues and the diagonal boulevard
  for (let i = i0; i <= i1; i++) if (xW(i) > 10) line(ctx, lx(xLine(i)), -10, lx(xLine(i)), TILE + 10, xW(i), MAP_COL.avenue);
  for (let j = j0; j <= j1; j++) if (yW(j) > 10) line(ctx, -10, ly(yLine(j)), TILE + 10, ly(yLine(j)), yW(j), MAP_COL.avenue);
  line(ctx, -60, ly(diag(X0 - 60)), TILE + 60, ly(diag(X0 + TILE + 60)), 13, MAP_COL.avenue);
  ctx.restore();
}
function rr(ctx, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function line(ctx, x0, y0, x1, y1, w, c) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); }

// one tile as a canvas (and PNG for the tile server)
export function tileCanvas(tx, ty, size = TILE) { const cv = createCanvas(size, size); drawTile(cv.getContext('2d'), tx, ty, size); return cv; }
export const tilePNG = (tx, ty) => tileCanvas(tx, ty).encode('png');
