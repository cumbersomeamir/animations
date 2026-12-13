// english-37 test: a 40,000,000-byte upload in 10 chunks of 4,000,000 bytes to our own local server
// (demo/upload_server.mjs, tus 1.0.0 core style). The connection is killed after 2,000,000 bytes of chunk 8.
// Then: (1) a client that resumes from its OWN byte counter, (2) a client that asks the server (HEAD) first.
// Node built-ins only; talks to 127.0.0.1 only. Writes demo/out/upload-test.json (no ports, no timings).
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { startServer } from './upload_server.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SIZE = 40_000_000;
const CHUNK = 4_000_000;
const DROP_CHUNK = 8;            // 1-based
const DROP_AFTER = 2_000_000;    // bytes of chunk 8 written before the link dies
const PIECE = 250_000;           // the client writes each chunk in 250,000-byte pieces

// deterministic file: SHA-256 in counter mode over a fixed phrase
function makeFile() {
  const buf = Buffer.alloc(SIZE);
  const seed = 'tensorblue english-37 demo upload file';
  for (let i = 0, o = 0; o < SIZE; i++, o += 32) {
    crypto.createHash('sha256').update(seed + ':' + i).digest().copy(buf, o);
  }
  return buf;
}
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

const srv = await startServer();
const base = { host: '127.0.0.1', port: srv.port, agent: false };
const once = (ev) => new Promise((r) => srv.events.once(ev, r));

function request(method, url, headers, body) {
  return new Promise((resolve, reject) => {
    const req = http.request({ ...base, method, path: url, headers: { 'Tus-Resumable': '1.0.0', ...headers } }, (res) => {
      res.resume();
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers }));
    });
    req.on('error', reject);
    req.end(body);
  });
}

const file = makeFile();
const fileSha = sha(file);
let written = 0;          // every byte the client handed to the network, all attempts
let appCounter = 0;       // the naive "bytes sent" counter an app's progress bar would show
const timeline = [];

// create the upload
const created = await request('POST', '/files', { 'Upload-Length': String(SIZE), 'Content-Length': '0' });
assert.equal(created.status, 201);
const url = created.headers.location;

async function patch(from, bytes) {
  const body = file.subarray(from, from + bytes);
  const r = await request('PATCH', url, {
    'Upload-Offset': String(from),
    'Content-Type': 'application/offset+octet-stream',
    'Content-Length': String(bytes),
  }, body);
  written += bytes;
  return r;
}

// chunks 1..7: each answered with a receipt (204 + new Upload-Offset)
const receipts = [];
for (let c = 1; c < DROP_CHUNK; c++) {
  const from = (c - 1) * CHUNK;
  const r = await patch(from, CHUNK);
  assert.equal(r.status, 204);
  appCounter += CHUNK;
  receipts.push({ chunk: c, status: r.status, uploadOffset: Number(r.headers['upload-offset']) });
  timeline.push({ step: `chunk ${c}`, status: 204, uploadOffset: Number(r.headers['upload-offset']) });
}

// chunk 8: the link dies after 2,000,000 bytes have been written to the socket
{
  const from = (DROP_CHUNK - 1) * CHUNK;
  const dropped = once('dropped');
  const req = http.request({ ...base, method: 'PATCH', path: url, headers: {
    'Tus-Resumable': '1.0.0', 'Upload-Offset': String(from),
    'Content-Type': 'application/offset+octet-stream', 'Content-Length': String(CHUNK) } });
  req.on('error', () => {}); // expected: we destroy it
  for (let o = 0; o < DROP_AFTER; o += PIECE) {
    await new Promise((r) => req.write(file.subarray(from + o, from + o + PIECE), r));
    written += PIECE;
    appCounter += PIECE;
  }
  await new Promise((r) => setTimeout(r, 150)); // let the server read some of it
  req.destroy();                                 // the connection drops mid-chunk
  const d = await dropped;
  assert.ok(d.arrived > 0 && d.arrived <= DROP_AFTER);
  timeline.push({ step: `chunk ${DROP_CHUNK}`, status: 'connection lost after the client wrote 2,000,000 of 4,000,000 bytes', serverKept: 0 });
}
assert.equal(appCounter, 30_000_000);

// (1) wrong resume: trust the app's own counter
const wrongFrom = appCounter;
const wrong = await patch(wrongFrom, CHUNK);
const headAfterWrong = await request('HEAD', url, {});
assert.equal(wrong.status, 409);
assert.equal(Number(headAfterWrong.headers['upload-offset']), 28_000_000);
timeline.push({ step: 'resume from the app counter', uploadOffsetSent: wrongFrom, status: 409, serverOffsetAfter: 28_000_000 });
const wrongBytes = CHUNK;
written -= wrongBytes; // keep the right-way total separate; the failed try is reported on its own

// (2) right resume: ask first
const head = await request('HEAD', url, {});
assert.equal(head.status, 200);
assert.equal(head.headers['cache-control'], 'no-store');
const serverOffset = Number(head.headers['upload-offset']);
assert.equal(serverOffset, 28_000_000);
timeline.push({ step: 'HEAD (ask the server)', status: 200, uploadOffset: serverOffset });
const resumed = [];
for (let from = serverOffset; from < SIZE; from += CHUNK) {
  const r = await patch(from, CHUNK);
  assert.equal(r.status, 204);
  resumed.push({ chunk: from / CHUNK + 1, status: r.status, uploadOffset: Number(r.headers['upload-offset']) });
  timeline.push({ step: `chunk ${from / CHUNK + 1}`, status: 204, uploadOffset: Number(r.headers['upload-offset']) });
}
const stored = srv.file(url.split('/').pop());
await srv.close();

assert.equal(stored.length, SIZE);
assert.equal(sha(stored), fileSha);
assert.equal(written, 42_000_000);

const out = {
  what: 'english-37 resumable upload test: our own tus-1.0.0-core-style server and client on 127.0.0.1, Node built-ins only',
  file: { bytes: SIZE, chunkBytes: CHUNK, chunks: SIZE / CHUNK, sha256: fileSha, seedPhrase: 'tensorblue english-37 demo upload file' },
  serverRule: 'a PATCH body is stored only when it arrives whole; 409 Conflict if Upload-Offset != current offset',
  receiptsBeforeDrop: receipts,
  drop: {
    chunk: DROP_CHUNK,
    clientWroteOfThisChunk: DROP_AFTER,
    appCounterBytes: appCounter,
    appCounterPercent: (appCounter / SIZE) * 100,
    serverConfirmedBytes: 28_000_000,
    serverConfirmedPercent: (28_000_000 / SIZE) * 100,
    serverKeptFromBrokenChunk: 0,
    note: 'bytes that reached the server before the cut vary by run (1..2,000,000); none are kept',
  },
  wrongResume: { uploadOffsetSent: wrongFrom, status: wrong.status, serverOffsetAfter: 28_000_000, bodyBytesSentAndIgnored: wrongBytes },
  rightResume: { headStatus: 200, headUploadOffset: serverOffset, cacheControl: 'no-store', patches: resumed },
  result: {
    serverFileBytes: stored.length,
    serverFileSha256: sha(stored),
    matchesOriginal: sha(stored) === fileSha,
    bytesWrittenRightWay: written,
    bytesSentTwice: written - SIZE,
    restartFromZeroWouldResend: appCounter,
    restartFromZeroTotal: appCounter + SIZE,
  },
  timeline,
};
fs.mkdirSync(path.join(HERE, 'out'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'out', 'upload-test.json'), JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out.result), 'wrong:', wrong.status, 'head:', serverOffset);
