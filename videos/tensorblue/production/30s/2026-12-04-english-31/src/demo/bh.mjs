// Our own reading of the documented BlurHash format (woltapp/blurhash Algorithm.md), used to show each
// "colour wave" separately. blurhash_test.mjs asserts that the sum of these waves equals the official
// `blurhash` npm decoder's output, so the on-screen waves are the real components of the real hash.
export const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~';
export const decode83 = (s) => [...s].reduce((v, c) => v * 83 + CHARS.indexOf(c), 0);
export const sRGBToLinear = (v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
export const linearTosRGB = (v) => { const x = Math.max(0, Math.min(1, v)); return x <= 0.0031308 ? Math.trunc(x * 12.92 * 255 + 0.5) : Math.trunc((1.055 * Math.pow(x, 1 / 2.4) - 0.055) * 255 + 0.5); };
const signPow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);

// parse a hash into its documented parts and component colours (linear RGB)
export function parse(hash) {
  const size = decode83(hash[0]), nx = (size % 9) + 1, ny = Math.floor(size / 9) + 1;
  if (hash.length !== 4 + 2 * nx * ny) throw new Error(`bad length ${hash.length} for ${nx}x${ny}`);
  const maxAC = (decode83(hash[1]) + 1) / 166;
  const dc = decode83(hash.slice(2, 6));
  const comps = [{ i: 0, j: 0, rgb: [sRGBToLinear(dc >> 16), sRGBToLinear((dc >> 8) & 255), sRGBToLinear(dc & 255)], chars: hash.slice(2, 6) }];
  for (let k = 1; k < nx * ny; k++) {
    const v = decode83(hash.slice(4 + k * 2, 6 + k * 2));
    const q = [Math.floor(v / 361), Math.floor(v / 19) % 19, v % 19];
    comps.push({ i: k % nx, j: Math.floor(k / nx), rgb: q.map((x) => signPow((x - 9) / 9, 2) * maxAC), chars: hash.slice(4 + k * 2, 6 + k * 2) });
  }
  return { nx, ny, maxAC, avgHex: '#' + dc.toString(16).padStart(6, '0').toUpperCase(), comps, header: hash.slice(0, 2) };
}
// one component's linear-RGB contribution at normalised (x, y), ranges 0..1 (as in the algorithm description)
export const basis = (c, x, y) => Math.cos(Math.PI * c.i * x) * Math.cos(Math.PI * c.j * y);
// decode with our own loop (same formula as the reference decoder; punch 1); returns RGBA bytes
export function decodeOwn(hash, w, h, use = null) {
  const p = parse(hash), out = new Uint8ClampedArray(w * h * 4);
  const comps = use ? p.comps.filter((_, k) => use.includes(k)) : p.comps;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let r = 0, g = 0, b = 0;
    for (const c of comps) { const f = Math.cos((Math.PI * x * c.i) / w) * Math.cos((Math.PI * y * c.j) / h); r += c.rgb[0] * f; g += c.rgb[1] * f; b += c.rgb[2] * f; }
    const o = 4 * (x + y * w); out[o] = linearTosRGB(r); out[o + 1] = linearTosRGB(g); out[o + 2] = linearTosRGB(b); out[o + 3] = 255;
  }
  return out;
}
