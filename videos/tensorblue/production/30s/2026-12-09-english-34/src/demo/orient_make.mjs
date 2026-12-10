// english-34 test, step 1 (our own code, no foreign scripts):
// draw an upright portrait "photo" (600x800), store its pixels rotated 90° counter-clockwise
// (800x600, the way Apple documents an iPhone portrait capture), encode JPEG, then write
//   tagged.jpg   = JPEG + an Exif APP1 segment whose IFD0 holds Orientation (274) = 6
//   stripped.jpg = the very same JPEG bytes with that APP1 segment removed ("metadata stripped")
// and record the byte facts in out/make.json. Pillow (step 2) and Chromium (step 3) check them.
import { createCanvas } from '@napi-rs/canvas';
import { writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { drawPhoto } from './photo.mjs';

const OUT = new URL('./out/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const sha = (b) => createHash('sha256').update(b).digest('hex');

const W = 600, H = 800;                       // intended display: portrait
const up = createCanvas(W, H); drawPhoto(up.getContext('2d'), W, H);
// stored pixels: rotated 90° counter-clockwise (display top -> stored left column)
const st = createCanvas(H, W); const sc = st.getContext('2d');
sc.translate(0, W); sc.rotate(-Math.PI / 2); sc.drawImage(up, 0, 0);
const jpeg = Buffer.from(await st.encode('jpeg', 92));
if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8) throw new Error('not a JPEG');

// --- the Exif APP1 segment: "Exif\0\0" + big-endian TIFF header + IFD0 with one entry ---
const tiff = Buffer.alloc(8 + 2 + 12 + 4);
tiff.write('MM', 0, 'latin1'); tiff.writeUInt16BE(42, 2); tiff.writeUInt32BE(8, 4);
tiff.writeUInt16BE(1, 8);                     // 1 entry
tiff.writeUInt16BE(0x0112, 10);               // tag 274 Orientation
tiff.writeUInt16BE(3, 12);                    // type SHORT
tiff.writeUInt32BE(1, 14);                    // count 1
tiff.writeUInt16BE(6, 18);                    // value 6 (+2 pad bytes)
tiff.writeUInt32BE(0, 22);                    // no next IFD
const payload = Buffer.concat([Buffer.from('Exif\0\0', 'latin1'), tiff]);
const app1 = Buffer.concat([Buffer.from([0xff, 0xe1]), Buffer.alloc(2), payload]);
app1.writeUInt16BE(payload.length + 2, 2);

const tagged = Buffer.concat([jpeg.subarray(0, 2), app1, jpeg.subarray(2)]);
// "strip the metadata": remove every APP1 segment from the tagged file, keep everything else byte for byte
function stripApp1(buf) {
  const parts = [buf.subarray(0, 2)]; let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) throw new Error('bad marker at ' + i);
    const m = buf[i + 1];
    if (m === 0xda) { parts.push(buf.subarray(i)); break; }          // start of scan: rest is image data
    const len = buf.readUInt16BE(i + 2);
    if (m !== 0xe1) parts.push(buf.subarray(i, i + 2 + len));
    i += 2 + len;
  }
  return Buffer.concat(parts);
}
const stripped = stripApp1(tagged);
const scan = (b) => b.subarray(b.indexOf(Buffer.from([0xff, 0xda])));
if (!stripped.equals(jpeg)) throw new Error('strip did not restore the original JPEG');
if (!scan(stripped).equals(scan(tagged))) throw new Error('pixel data changed');

writeFileSync(new URL('tagged.jpg', OUT), tagged);
writeFileSync(new URL('stripped.jpg', OUT), stripped);
writeFileSync(new URL('upright-reference.png', OUT), await up.encode('png'));
const rec = {
  tool: `Node ${process.version} + @napi-rs/canvas (JPEG q92); Exif segment written by this script`,
  intended_display_px: [W, H],
  stored_px: [H, W],
  orientation_tag: { id: 274, hex: '0x0112', type: 'SHORT', value: 6 },
  app1_bytes: app1.length,
  tagged: { bytes: tagged.length, sha256: sha(tagged) },
  stripped: { bytes: stripped.length, sha256: sha(stripped), removed_bytes: tagged.length - stripped.length },
  scan_data_identical: true,
  scan_sha256: sha(scan(tagged)),
};
writeFileSync(new URL('make.json', OUT), JSON.stringify(rec, null, 2) + '\n');
console.log(JSON.stringify(rec, null, 2));
