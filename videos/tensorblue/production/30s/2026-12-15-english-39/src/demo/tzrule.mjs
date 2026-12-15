// Tensorblue english-39 — our own minimal weekly-recurrence expander (educational demo only).
// A recurring event is stored as a rule anchored in a named time zone (RFC 5545 DTSTART;TZID + RRULE).
// Each instance keeps the same LOCAL wall-clock time; its UTC instant is worked out per date
// from the IANA time zone data bundled with Node (Intl / ICU). Node built-ins only.
// Not a full RFC 5545 implementation: FREQ=WEEKLY with COUNT or UNTIL only.

const DAY = 86400000, MIN = 60000;
const fmtCache = new Map();
function fmt(tz) {
  if (!fmtCache.has(tz)) fmtCache.set(tz, new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short', timeZoneName: 'short' }));
  return fmtCache.get(tz);
}

// wall-clock fields of a UTC instant in a zone
export function wall(tz, utcMs) {
  const p = Object.fromEntries(fmt(tz).formatToParts(new Date(utcMs)).map((x) => [x.type, x.value]));
  return { y: +p.year, mo: +p.month, d: +p.day, h: +p.hour, mi: +p.minute, s: +p.second, wd: p.weekday, abbr: p.timeZoneName };
}

// UTC offset (minutes) of a zone at a UTC instant
export function offsetMin(tz, utcMs) {
  const w = wall(tz, utcMs);
  return Math.round((Date.UTC(w.y, w.mo - 1, w.d, w.h, w.mi, w.s) - Math.floor(utcMs / 1000) * 1000) / MIN);
}

// local wall time → UTC instant, with RFC 5545 §3.3.5 rules:
// a repeated local time means its FIRST occurrence; a skipped local time uses the offset BEFORE the gap.
export function localToUtc(tz, y, mo, d, h, mi = 0) {
  const asUtc = Date.UTC(y, mo - 1, d, h, mi);
  const offs = [...new Set([offsetMin(tz, asUtc - DAY), offsetMin(tz, asUtc + DAY)])];
  const valid = offs.map((o) => asUtc - o * MIN).filter((t) => offsetMin(tz, t) === Math.round((asUtc - t) / MIN));
  if (valid.length) return { utc: Math.min(...valid), kind: valid.length > 1 ? 'repeated' : 'normal' };
  return { utc: asUtc - offsetMin(tz, asUtc - DAY) * MIN, kind: 'skipped' };
}

// parse "TZID=America/New_York:20270308T090000" style DTSTART
export function parseDtstart(s) {
  const m = /^TZID=([^:]+):(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})$/.exec(s);
  if (!m) throw new Error('bad DTSTART ' + s);
  return { tz: m[1], y: +m[2], mo: +m[3], d: +m[4], h: +m[5], mi: +m[6] };
}

// expand FREQ=WEEKLY;COUNT=n or FREQ=WEEKLY;UNTIL=yyyymmddThhmmssZ
export function expandWeekly(dtstart, rrule) {
  const st = parseDtstart(dtstart);
  const parts = Object.fromEntries(rrule.replace(/^RRULE:/, '').split(';').map((kv) => kv.split('=')));
  if (parts.FREQ !== 'WEEKLY') throw new Error('demo supports FREQ=WEEKLY only');
  let until = Infinity;
  if (parts.UNTIL) { const u = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/.exec(parts.UNTIL); until = Date.UTC(+u[1], +u[2] - 1, +u[3], +u[4], +u[5], +u[6]); }
  const count = parts.COUNT ? +parts.COUNT : Infinity;
  const out = [];
  for (let k = 0; out.length < count && k < 1000; k++) {
    const dd = new Date(Date.UTC(st.y, st.mo - 1, st.d + 7 * k)); // calendar date, local, +7 days
    const r = localToUtc(st.tz, dd.getUTCFullYear(), dd.getUTCMonth() + 1, dd.getUTCDate(), st.h, st.mi);
    if (r.utc > until) break;
    out.push({ date: dd.toISOString().slice(0, 10), utc: r.utc, kind: r.kind });
  }
  return out;
}

// the shortcut this video warns about: store the first instance as one UTC instant and add 7×24 h
export function fixedUtcWeekly(dtstart, n) {
  const st = parseDtstart(dtstart);
  const t0 = localToUtc(st.tz, st.y, st.mo, st.d, st.h, st.mi).utc;
  return Array.from({ length: n }, (_, k) => ({ utc: t0 + 7 * k * DAY }));
}

export const hhmm = (w) => `${String(w.h).padStart(2, '0')}:${String(w.mi).padStart(2, '0')}`;
export const isoZ = (ms) => new Date(ms).toISOString().replace('.000', '');
