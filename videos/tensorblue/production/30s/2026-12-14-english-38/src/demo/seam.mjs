// Seam carving, minimal educational model (Node built-ins only).
// After Avidan & Shamir, "Seam Carving for Content-Aware Image Resizing", SIGGRAPH 2007:
//   energy e1 = |dI/dx| + |dI/dy|; a vertical seam is an 8-connected top-to-bottom path,
//   one pixel per row; the cheapest seam is found with dynamic programming; carve, repeat.
// The picture is our own synthetic "photo" (a lighthouse and a boat at dusk), drawn here.
// Educational demo only: not intended for reuse in a product.

export const W0 = 80, H = 60;
// labels let us measure what was removed: 0 sky, 1 sea, 2 lighthouse, 3 boat, 4 rock
export const LABELS = ['sky', 'sea', 'lighthouse', 'boat', 'rock'];
export const HORIZON = 40;
export const LH = { x0: 20, x1: 28, top: 8, base: 46 };   // lighthouse tower columns [x0, x1)
export const BOAT = { x0: 54, x1: 66 };                   // hull columns [x0, x1)

const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mixc = (a, b, t) => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t));
// deterministic film grain (small, so it only breaks ties between equally flat areas)
function grain(x, y) {
  let h = (x * 374761393 + y * 668265263) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((h >>> 8) % 5) - 2; // -2..2
}

export function makeImage() {
  const rgb = new Uint8Array(W0 * H * 3);
  const lab = new Uint8Array(W0 * H);
  const SKY_T = hex('#0B1630'), SKY_B = hex('#2A4C86');
  const SEA_T = hex('#123A78'), SEA_B = hex('#061226');
  const ROCK = hex('#1A2236'), ROCK_L = hex('#2B3756');
  const WHITE = hex('#FFFFFF'), BLUE = hex('#3B82F6'), AMBER = hex('#FFB900'), NAVY = hex('#030610');
  const SAIL = hex('#D8E3F5'), HULL = hex('#B7C7DF');
  const put = (x, y, c, l) => { const i = y * W0 + x; rgb[i * 3] = c[0]; rgb[i * 3 + 1] = c[1]; rgb[i * 3 + 2] = c[2]; lab[i] = l; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W0; x++) {
    let c, l;
    if (y < HORIZON) { c = mixc(SKY_T, SKY_B, y / (HORIZON - 1)); l = 0; }
    else { c = mixc(SEA_T, SEA_B, (y - HORIZON) / (H - 1 - HORIZON)); l = 1; }
    const g = grain(x, y);
    put(x, y, c.map((v) => Math.max(0, Math.min(255, v + g))), l);
  }
  // rock under the lighthouse (a low mound on the water line)
  for (let y = 42; y < 52; y++) {
    const half = 3 + Math.round((y - 42) * 0.9);
    const cx = 24;
    for (let x = cx - half; x < cx + half; x++) if (x >= 0 && x < W0) put(x, y, (x + y) % 3 === 0 ? ROCK_L : ROCK, 4);
  }
  // lighthouse tower: white and blue bands, navy windows, amber lamp room and a navy cap
  for (let y = LH.top; y < LH.base; y++) for (let x = LH.x0; x < LH.x1; x++) {
    let c;
    if (y < LH.top + 2) c = NAVY;                    // cap
    else if (y < LH.top + 6) c = AMBER;              // lamp room
    else c = Math.floor((y - LH.top - 6) / 5) % 2 === 0 ? WHITE : BLUE;
    if (y >= LH.top + 6 && x === LH.x0 + 3 && (y - LH.top) % 10 === 8) c = NAVY;
    put(x, y, c, 2);
  }
  // gallery rail just under the lamp (one row wider)
  for (let x = LH.x0 - 1; x < LH.x1 + 1; x++) put(x, LH.top + 6, NAVY, 2);
  // boat: hull on the water, mast and a triangular sail
  for (let y = 44; y < 48; y++) {
    const inset = y - 44;
    for (let x = BOAT.x0 + inset; x < BOAT.x1 - inset; x++) put(x, y, HULL, 3);
  }
  for (let y = 26; y < 44; y++) put(59, y, NAVY, 3);
  for (let y = 27; y < 43; y++) {
    const w = Math.round((y - 27) * 0.42);
    for (let x = 60; x < 60 + w; x++) put(x, y, SAIL, 3);
  }
  return { w: W0, h: H, rgb, lab };
}

// e1 energy on the RGB image: |dI/dx| + |dI/dy| summed over channels (central differences,
// one-sided at the borders).
export function energy(img) {
  const { w, h, rgb } = img;
  const e = new Float64Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const xl = x > 0 ? x - 1 : x, xr = x < w - 1 ? x + 1 : x;
    const yu = y > 0 ? y - 1 : y, yd = y < h - 1 ? y + 1 : y;
    let s = 0;
    for (let c = 0; c < 3; c++) {
      s += Math.abs(rgb[(y * w + xr) * 3 + c] - rgb[(y * w + xl) * 3 + c]) / (xr - xl);
      s += Math.abs(rgb[(yd * w + x) * 3 + c] - rgb[(yu * w + x) * 3 + c]) / (yd - yu);
    }
    e[y * w + x] = s;
  }
  return e;
}

// Dynamic programming: M(x, y) = e(x, y) + min(M(x-1, y-1), M(x, y-1), M(x+1, y-1)).
// Returns the cheapest vertical seam (x for every row) and its total energy.
export function findSeam(img, e = energy(img)) {
  const { w, h } = img;
  const M = new Float64Array(w * h);
  const from = new Int8Array(w * h);
  for (let x = 0; x < w; x++) M[x] = e[x];
  for (let y = 1; y < h; y++) for (let x = 0; x < w; x++) {
    let best = M[(y - 1) * w + x], d = 0;
    if (x > 0 && M[(y - 1) * w + x - 1] < best) { best = M[(y - 1) * w + x - 1]; d = -1; }
    if (x < w - 1 && M[(y - 1) * w + x + 1] < best) { best = M[(y - 1) * w + x + 1]; d = 1; }
    M[y * w + x] = e[y * w + x] + best;
    from[y * w + x] = d;
  }
  let bx = 0;
  for (let x = 1; x < w; x++) if (M[(h - 1) * w + x] < M[(h - 1) * w + bx]) bx = x;
  const path = new Array(h);
  path[h - 1] = bx;
  for (let y = h - 1; y > 0; y--) path[y - 1] = path[y] + from[y * w + path[y]];
  return { path, cost: M[(h - 1) * w + bx] };
}

export function removeSeam(img, path) {
  const { w, h, rgb, lab } = img;
  const nw = w - 1;
  const nrgb = new Uint8Array(nw * h * 3), nlab = new Uint8Array(nw * h);
  for (let y = 0; y < h; y++) {
    let o = 0;
    for (let x = 0; x < w; x++) {
      if (x === path[y]) continue;
      const i = y * w + x, j = y * nw + o;
      nrgb[j * 3] = rgb[i * 3]; nrgb[j * 3 + 1] = rgb[i * 3 + 1]; nrgb[j * 3 + 2] = rgb[i * 3 + 2];
      nlab[j] = lab[i];
      o++;
    }
  }
  return { w: nw, h, rgb: nrgb, lab: nlab };
}

// Carve n vertical seams, recomputing the energy after each one (as in the paper).
// Returns every intermediate image and every seam (in the coordinates of the image it was cut from).
export function carve(img, n) {
  const steps = [img];
  const seams = [];
  let cur = img;
  for (let k = 0; k < n; k++) {
    const e = energy(cur);
    const s = findSeam(cur, e);
    const removedLabels = s.path.map((x, y) => cur.lab[y * cur.w + x]);
    seams.push({ ...s, removedLabels });
    cur = removeSeam(cur, s.path);
    steps.push(cur);
  }
  return { steps, seams };
}

// Plain resize for comparison: nearest-neighbour horizontal resample to the same width.
export function scaleWidth(img, nw) {
  const { w, h, rgb, lab } = img;
  const nrgb = new Uint8Array(nw * h * 3), nlab = new Uint8Array(nw * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < nw; x++) {
    const sx = Math.min(w - 1, Math.floor((x + 0.5) * w / nw));
    const i = y * w + sx, j = y * nw + x;
    nrgb[j * 3] = rgb[i * 3]; nrgb[j * 3 + 1] = rgb[i * 3 + 1]; nrgb[j * 3 + 2] = rgb[i * 3 + 2];
    nlab[j] = lab[i];
  }
  return { w: nw, h, rgb: nrgb, lab: nlab };
}

export function widthInRow(img, label, y) {
  let n = 0;
  for (let x = 0; x < img.w; x++) if (img.lab[y * img.w + x] === label) n++;
  return n;
}
export function countLabel(img, label) {
  let n = 0;
  for (let i = 0; i < img.lab.length; i++) if (img.lab[i] === label) n++;
  return n;
}
