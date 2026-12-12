// The english-36 test (Node built-ins only). Writes demo/out/totp-test.json.
//  1. RFC 4226 Appendix D: our HOTP gives the published HMAC and 6-digit values for counts 0-9.
//  2. RFC 6238 Appendix B: our TOTP gives all 18 published 8-digit values (SHA-1, SHA-256, SHA-512 seeds as in Appendix A).
//  3. Two programs that never talk: device.mjs runs twice as separate processes ("phone", "server") with only the
//     demo secret and the same clock readings; we compare what they print.
//  4. A server check per RFC 6238 §5.2: current step + at most one step back, and no code accepted twice.
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hotp, totp, step, base32, unbase32, makeVerifier } from './totp.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ok = (c, msg) => { if (!c) throw new Error('test failed: ' + msg); };

// ---- 1. RFC 4226 Appendix D ----
const RFC4226 = { hmac: ['cc93cf18508d94934c64b65d8ba7667fb7cde4b0', '75a48a19d4cbe100644e8ac1397eea747a2d33ab', '0bacb7fa082fef30782211938bc1c5e70416ff44',
  '66c28227d03a2d5529262ff016a1e6ef76557ece', 'a904c900a64b35909874b33e61c5938a8e15ed1c', 'a37e783d7b7233c083d4f62926c7a25f238d0316', 'bc9cd28561042c83f219324d3c607256c03272ae',
  'a4fb960c0bc06e1eabb804e5b397cdc4b45596fa', '1b3c89f65e6c9e883012052823443f048b4332db', '1637409809a679dc698207310c8c7fc07290d9e5'],
  hotp: ['755224', '287082', '359152', '969429', '338314', '254676', '287922', '162583', '399871', '520489'] };
const K20 = Buffer.from('12345678901234567890', 'ascii');
const r4226 = RFC4226.hotp.map((want, c) => { const h = hotp(K20, c); return { count: c, want, got: h.code, hmac_match: h.hmac === RFC4226.hmac[c], match: h.code === want && h.hmac === RFC4226.hmac[c] }; });

// ---- 2. RFC 6238 Appendix B (seeds from Appendix A: 20, 32 and 64 bytes) ----
const SEED = { sha1: K20, sha256: Buffer.from('12345678901234567890123456789012', 'ascii'), sha512: Buffer.from('1234567890123456789012345678901234567890123456789012345678901234', 'ascii') };
const RFC6238 = [[59, '94287082', '46119246', '90693936'], [1111111109, '07081804', '68084774', '25091201'], [1111111111, '14050471', '67062674', '99943326'],
  [1234567890, '89005924', '91819424', '93441116'], [2000000000, '69279037', '90698825', '38618901'], [20000000000, '65353130', '77737706', '47863826']];
const r6238 = [];
for (const [t, ...want] of RFC6238) ['sha1', 'sha256', 'sha512'].forEach((algo, i) => {
  const got = totp(SEED[algo], t, { digits: 8, algo }); r6238.push({ time: t, algo, step_hex: step(t).toString(16).toUpperCase().padStart(16, '0'), want: want[i], got, match: got === want[i] });
});

// ---- 3. two programs that never talk ----
// A demo secret (not any real account): 20 bytes derived from a fixed phrase, written in base32 as authenticator apps show it.
const SECRET = base32(crypto.createHash('sha1').update('tensorblue english-36 demo secret').digest());
const T_START = Date.UTC(2026, 11, 12, 9, 0, 0) / 1000;                   // 2026-12-12 09:00:00 UTC (demo clock)
const OFFS = [0, 5, 29, 30, 31, 59, 60, 61, 89, 90, 119];                  // readings inside and at the edges of four 30 s slots
const TIMES = OFFS.map((o) => T_START + o);
const run = (role) => JSON.parse(execFileSync(process.execPath, [path.join(HERE, 'device.mjs'), role, SECRET, TIMES.join(',')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }));
const phone = run('phone'), server = run('server');
const hhmmss = (u) => new Date(u * 1000).toISOString().slice(11, 19);
const rows = phone.rows.map((r, i) => ({ clock: hhmmss(r.unix), step: r.step, phone: r.code, server: server.rows[i].code, same: r.code === server.rows[i].code }));
const slots = [...new Set(rows.map((r) => r.step))].map((s) => ({ step: s, starts: hhmmss(s * 30), code: rows.find((r) => r.step === s).phone,
  readings: rows.filter((r) => r.step === s).map((r) => r.clock) }));

// ---- 4. the server check (RFC 6238 §5.2) at server clock 09:01:10, slot 3 of the demo ----
const KEY = unbase32(SECRET), NOW = T_START + 70, at = (o) => totp(KEY, T_START + o);
const checks = [];
{ const v = makeVerifier(KEY); checks.push({ case: 'code from this slot', typed_at: hhmmss(NOW), code: at(70), ...v(at(70), NOW) });
  checks.push({ case: 'the same code again', typed_at: hhmmss(NOW), code: at(70), ...v(at(70), NOW) }); }
{ const v = makeVerifier(KEY); checks.push({ case: 'code from one slot back (shown at 09:00:58, arrives 09:01:10)', typed_at: hhmmss(T_START + 58), code: at(58), ...v(at(58), NOW) });
  checks.push({ case: 'that late code again', typed_at: hhmmss(T_START + 58), code: at(58), ...v(at(58), NOW + 5) }); }
{ const v = makeVerifier(KEY); checks.push({ case: 'code from two slots back (shown at 09:00:20)', typed_at: hhmmss(T_START + 20), code: at(20), ...v(at(20), NOW) }); }
{ const v = makeVerifier(KEY); checks.push({ case: 'phone clock 2 minutes fast', typed_at: hhmmss(NOW + 120), code: at(190), ...v(at(190), NOW) }); }
{ const v = makeVerifier(KEY), other = totp(crypto.createHash('sha1').update('a different secret').digest(), NOW);
  checks.push({ case: 'a different secret', typed_at: hhmmss(NOW), code: other, ...v(other, NOW) }); }

// ---- assertions (the scene re-checks the ones it shows) ----
ok(r4226.every((r) => r.match), 'RFC 4226 values');
ok(r6238.length === 18 && r6238.every((r) => r.match), 'RFC 6238 values');
ok(phone.pid !== server.pid && rows.every((r) => r.same), 'phone and server agree');
ok(slots.length === 4 && new Set(slots.map((s) => s.code)).size === 4, 'four slots, four different codes');
ok(rows.filter((r) => r.step === slots[0].step).every((r) => r.phone === slots[0].code), 'one code per slot');
ok(checks.map((c) => c.ok).join() === 'true,false,true,false,false,false,false', 'server check results');

const out = {
  node: process.version, openssl: process.versions.openssl,
  rfc4226: { secret_ascii: '12345678901234567890', matched: r4226.filter((r) => r.match).length, of: r4226.length, rows: r4226 },
  rfc6238: { matched: r6238.filter((r) => r.match).length, of: r6238.length, rows: r6238 },
  demo: { note: 'demo secret derived from a fixed phrase; not a real account', secret_base32: SECRET, step_seconds: 30, digits: 6, algo: 'HMAC-SHA-1',
    clock_start_utc: hhmmss(T_START), processes: [phone.pid !== server.pid ? 'two separate processes' : 'same process'], slots, rows, all_same: rows.every((r) => r.same) },
  server_check: { server_clock: hhmmss(NOW), window: 'current step and one step back', checks },
};
fs.mkdirSync(path.join(HERE, 'out'), { recursive: true });
// pids differ per run: keep them out of the committed file so reruns are byte-identical
fs.writeFileSync(path.join(HERE, 'out/totp-test.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`RFC 4226 ${out.rfc4226.matched}/${out.rfc4226.of} · RFC 6238 ${out.rfc6238.matched}/${out.rfc6238.of} · phone = server on ${rows.length}/${rows.length} readings`);
for (const s of slots) console.log(' slot', s.starts, s.code, s.readings.join(' '));
for (const c of checks) console.log(' check', c.case.padEnd(64), c.code, c.ok ? 'ACCEPT' : 'REJECT (' + c.reason + ')');
