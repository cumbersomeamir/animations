// Tensorblue english-33 test: what one family emoji really is, measured with Node's built-ins only (no dependencies).
// The emoji is the RGI ZWJ sequence "family: man, woman, girl, boy" (Unicode emoji-zwj-sequences.txt):
// U+1F468 U+200D U+1F469 U+200D U+1F467 U+200D U+1F466.
// Records: String.length (UTF-16 code units), code points ([...s]), UTF-8 bytes, grapheme clusters (Intl.Segmenter),
// every code unit in hex, and what a naive cut at 10 code units leaves (s.slice(0, 10)): its graphemes, whether it is
// well formed, and its UTF-8 encoding (a lone surrogate encodes as U+FFFD, EF BF BD).
// usage: node demo/emoji_test.mjs demo/out   -> writes emoji-test.json
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2] || 'demo/out';
fs.mkdirSync(OUT, { recursive: true });
const NAMES = { 0x1f468: 'MAN', 0x1f469: 'WOMAN', 0x1f467: 'GIRL', 0x1f466: 'BOY', 0x200d: 'ZERO WIDTH JOINER' };   // Unicode character names
const CPS = [0x1f468, 0x200d, 0x1f469, 0x200d, 0x1f467, 0x200d, 0x1f466];
const s = String.fromCodePoint(...CPS);
const seg = new Intl.Segmenter('en', { granularity: 'grapheme' });
const graphemes = (x) => [...seg.segment(x)].map((g) => g.segment);
const hexUnits = (x) => Array.from({ length: x.length }, (_, i) => x.charCodeAt(i).toString(16).toUpperCase().padStart(4, '0'));
const hexBytes = (x) => [...Buffer.from(x, 'utf8')].map((b) => b.toString(16).toUpperCase().padStart(2, '0'));
const cps = [...s].map((c) => c.codePointAt(0));

const codePoints = cps.map((cp) => {
  const ch = String.fromCodePoint(cp);
  return { cp: 'U+' + cp.toString(16).toUpperCase().padStart(4, '0'), name: NAMES[cp], utf16: hexUnits(ch), utf8: hexBytes(ch) };
});
const cut = s.slice(0, 10);
const cutUtf8 = Buffer.from(cut, 'utf8');
const res = {
  what: 'One family emoji measured with Node built-ins: String.length, code points, UTF-8 bytes, Intl.Segmenter graphemes, and a naive cut at 10 code units.',
  node: process.version, icu: process.versions.icu, unicode: process.versions.unicode,
  emoji: s, sequence_name: 'family: man, woman, girl, boy',
  counts: { length_utf16_code_units: s.length, code_points: cps.length, utf8_bytes: Buffer.byteLength(s, 'utf8'), graphemes: graphemes(s).length },
  code_points: codePoints,
  utf16_code_units: hexUnits(s),
  utf8_bytes_hex: hexBytes(s),
  cut_at_10: {
    code: 's.slice(0, 10)', length: cut.length, utf16_code_units: hexUnits(cut), well_formed: cut.isWellFormed(),
    graphemes: graphemes(cut).map((g) => ({ code_units: hexUnits(g), well_formed: g.isWellFormed() })),
    utf8_bytes_hex: [...cutUtf8].map((b) => b.toString(16).toUpperCase().padStart(2, '0')),
    utf8_ends_with_replacement_character: cutUtf8.subarray(-3).equals(Buffer.from([0xef, 0xbf, 0xbd])),
    after_utf8_round_trip: [...cutUtf8.toString('utf8')].map((c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')),
  },
};
// grapheme-safe cut: keep whole graphemes while they fit in the limit
const safeCut = (x, limit) => { let o = ''; for (const g of graphemes(x)) { if (o.length + g.length > limit) break; o += g; } return o; };
res.safe_cut_at_10 = { code: 'keep whole graphemes while they fit', result_length: safeCut(s, 10).length, keeps_whole_emoji_or_nothing: safeCut(s, 10) === '' };
// guard rails: the numbers the video speaks
if (res.counts.length_utf16_code_units !== 11 || res.counts.code_points !== 7 || res.counts.graphemes !== 1 || res.counts.utf8_bytes !== 25) throw new Error('counts changed');
if (res.cut_at_10.graphemes.length !== 2 || res.cut_at_10.well_formed || !res.cut_at_10.utf8_ends_with_replacement_character) throw new Error('cut result changed');
fs.writeFileSync(path.join(OUT, 'emoji-test.json'), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res.counts), 'cut:', res.cut_at_10.utf16_code_units.join(' '), '->', res.cut_at_10.after_utf8_round_trip.join(' '));
