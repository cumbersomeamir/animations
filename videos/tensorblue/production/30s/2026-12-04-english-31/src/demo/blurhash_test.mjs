// Tensorblue english-31 test: what a photo app sends BEFORE the photo.
// Uses the official BlurHash TypeScript implementation (npm `blurhash` 2.0.5, woltapp/blurhash, MIT) on our own
// procedural photos (demo/photos.mjs):
//   * the photo as a feed would serve it: 1080x1350 JPEG (quality 85) -> its real byte size
//   * BlurHash: encode a 108x135 thumbnail with 4x3 components (the README: "scale your images down before
//     running BlurHash"; "We usually go with 4 by 3") -> the string and its length
//   * decode at 32x40 (the README: "We usually decode placeholders that are 32 or even 20 pixels wide")
//   * our own per-component decode (demo/bh.mjs, from Algorithm.md) must equal the official decoder pixel for pixel,
//     so the "colour waves" shown in the video are the real components of the real hash
// usage: node demo/blurhash_test.mjs demo/out   -> writes blurhash-test.json
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createCanvas } from '@napi-rs/canvas';
import { encode, decode, isBlurhashValid } from 'blurhash';
import { makePhoto, PHOTO_W, PHOTO_H } from './photos.mjs';
import { parse, decodeOwn } from './bh.mjs';

const OUT = process.argv[2] || 'demo/out';
const NX = 4, NY = 3, TW = 108, TH = 135, DW = 32, DH = 40, JPEG_Q = 85;
const pkg = JSON.parse(fs.readFileSync(new URL('../node_modules/blurhash/package.json', import.meta.url)));
const res = { what: 'Official npm blurhash encoder/decoder on our own procedural photos; JPEG sizes from @napi-rs/canvas at quality 85.',
  blurhash_package: `${pkg.name}@${pkg.version}`, components: [NX, NY], encode_size: [TW, TH], decode_size: [DW, DH], jpeg_quality: JPEG_Q, photos: {} };
fs.mkdirSync(OUT, { recursive: true });

for (const name of ['lake', 'city', 'beach']) {
  const cv = makePhoto(name);
  const jpeg = await cv.encode('jpeg', JPEG_Q);
  const th = createCanvas(TW, TH), tg = th.getContext('2d');
  tg.imageSmoothingEnabled = true; tg.imageSmoothingQuality = 'high'; tg.drawImage(cv, 0, 0, TW, TH);
  const hash = encode(tg.getImageData(0, 0, TW, TH).data, TW, TH, NX, NY);
  const valid = isBlurhashValid(hash);
  if (!valid.result) throw new Error(`invalid hash ${hash}: ${valid.errorReason}`);
  const lib = decode(hash, DW, DH), own = decodeOwn(hash, DW, DH);
  let maxDiff = 0; for (let i = 0; i < lib.length; i++) maxDiff = Math.max(maxDiff, Math.abs(lib[i] - own[i]));
  if (maxDiff !== 0) throw new Error(`our decode differs from the official decoder by ${maxDiff} for ${name}`);
  const p = parse(hash);
  res.photos[name] = {
    jpeg_bytes: jpeg.length, jpeg_sha256: crypto.createHash('sha256').update(jpeg).digest('hex'),
    jpeg_head_hex: jpeg.subarray(0, 512).toString('hex').toUpperCase(),
    blurhash: hash, blurhash_length: hash.length, blurhash_bytes: Buffer.byteLength(hash, 'utf8'),
    ratio: Math.round(jpeg.length / hash.length),
    parts: { components_digit: hash[0], max_ac_digit: hash[1], average_colour_digits: hash.slice(2, 6), ac_pairs: p.comps.slice(1).map((c) => c.chars) },
    average_colour: p.avgHex, max_ac: +p.maxAC.toFixed(4), own_decode_equals_official: true,
  };
  if (name === 'lake') fs.writeFileSync(path.join(OUT, 'lake.jpg'), jpeg);
}
// Mastodon's documented MediaAttachment example (docs.joinmastodon.org/entities/MediaAttachment/, "Image" example):
// validated and decoded with the official decoder; its "small" preview is 461x346, so it is decoded at 32x24
const MASTO = 'UFBWY:8_0Jxv4mx]t8t64.%M-:IUWGWAt6M}';
const mv = isBlurhashValid(MASTO); if (!mv.result) throw new Error('mastodon example invalid');
const mp = parse(MASTO), mlib = decode(MASTO, 32, 24), mown = decodeOwn(MASTO, 32, 24);
if (mlib.some((v, i) => v !== mown[i])) throw new Error('mastodon example: own decode differs');
res.mastodon_example = { source: 'https://docs.joinmastodon.org/entities/MediaAttachment/', hash: MASTO, length: MASTO.length, nx: mp.nx, ny: mp.ny,
  average_colour: mp.avgHex, small_size: '461x346', own_decode_equals_official: true };
// the documented example (Algorithm.md) parses with our reader: 4x3 components, 28 characters
const ex = parse('LlMF%n00%#MwS|WCWEM{R*bbWBbH');
if (ex.nx !== 4 || ex.ny !== 3) throw new Error('doc example parse');
res.doc_example = { hash: 'LlMF%n00%#MwS|WCWEM{R*bbWBbH', nx: ex.nx, ny: ex.ny, length: 28 };
fs.writeFileSync(path.join(OUT, 'blurhash-test.json'), JSON.stringify(res, null, 1));
for (const [k, v] of Object.entries(res.photos)) console.log(k, v.blurhash, v.blurhash_length, 'chars |', v.jpeg_bytes, 'JPEG bytes | ratio', v.ratio, '| avg', v.average_colour);
