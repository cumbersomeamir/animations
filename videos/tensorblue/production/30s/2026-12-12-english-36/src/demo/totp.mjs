// Our own TOTP implementation, written from RFC 4226 (HOTP) and RFC 6238 (TOTP). Node built-ins only.
//   HOTP(K, C) = Truncate(HMAC-SHA-1(K, C)) mod 10^Digit                       (RFC 4226 §5.3)
//   TOTP = HOTP(K, T),  T = floor((unix time - T0) / X),  T0 = 0, X = 30 s      (RFC 6238 §4)
import crypto from 'node:crypto';

export function hotp(key, counter, digits = 6, algo = 'sha1') {
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(counter));                                  // 8-byte big-endian counter (T may exceed 32 bits)
  const mac = crypto.createHmac(algo, key).update(msg).digest();
  const off = mac[mac.length - 1] & 0x0f;                                 // dynamic truncation: low 4 bits of the last byte
  const bin = ((mac[off] & 0x7f) << 24) | (mac[off + 1] << 16) | (mac[off + 2] << 8) | mac[off + 3];
  return { code: String(bin % 10 ** digits).padStart(digits, '0'), hmac: mac.toString('hex'), truncated: bin };
}
export const step = (unixSec, X = 30, T0 = 0) => Math.floor((unixSec - T0) / X);
export const totp = (key, unixSec, o = {}) => hotp(key, step(unixSec, o.X ?? 30, o.T0 ?? 0), o.digits ?? 6, o.algo ?? 'sha1').code;

// RFC 4648 base32 (how authenticator secrets are usually written down)
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function base32(buf) {
  let bits = 0, v = 0, out = '';
  for (const b of buf) { v = (v << 8) | b; bits += 8; while (bits >= 5) { out += B32[(v >>> (bits - 5)) & 31]; bits -= 5; } }
  if (bits > 0) out += B32[(v << (5 - bits)) & 31];
  return out;
}
export function unbase32(s) {
  let bits = 0, v = 0; const out = [];
  for (const ch of s.replace(/=+$/, '').toUpperCase()) { const i = B32.indexOf(ch); if (i < 0) throw new Error('bad base32'); v = (v << 5) | i; bits += 5; if (bits >= 8) { out.push((v >>> (bits - 8)) & 255); bits -= 8; } }
  return Buffer.from(out);
}

// a server-side check, following RFC 6238 §5.2: compare with the current step and at most one step back
// ("We RECOMMEND that at most one time step is allowed as the network delay"), and never accept a code twice
// ("The verifier MUST NOT accept the second attempt of the OTP after the successful validation has been issued").
export function makeVerifier(key, o = {}) {
  const back = o.back ?? 1; let lastStep = -1;
  return function verify(code, unixSec) {
    const now = step(unixSec);
    for (let d = 0; d <= back; d++) {
      const s = now - d;
      if (hotp(key, s).code === code) {
        if (s <= lastStep) return { ok: false, reason: 'already used', step: s, delta: -d };
        lastStep = s; return { ok: true, step: s, delta: -d };
      }
    }
    return { ok: false, reason: 'no match in window', delta: null };
  };
}
