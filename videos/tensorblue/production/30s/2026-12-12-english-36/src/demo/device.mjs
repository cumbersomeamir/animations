// One "device" of the test: given only a base32 secret and a list of clock readings, print the TOTP code for each.
// Run twice as separate processes (role "phone" and role "server"); they share nothing but the secret and the time,
// and never open a socket or exchange a message. usage: node device.mjs <role> <base32 secret> <unix,unix,...>
import { totp, step, unbase32 } from './totp.mjs';

const [role, secret, times] = process.argv.slice(2);
const key = unbase32(secret);
const rows = times.split(',').map(Number).map((t) => ({ unix: t, step: step(t), code: totp(key, t) }));
process.stdout.write(JSON.stringify({ role, pid: process.pid, rows }));
