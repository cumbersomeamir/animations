// Tensorblue english-39 test: a weekly New York meeting across the March 2027 clock changes.
// 1) our expander must reproduce RFC 5545's own examples (§3.3.5 and §3.8.5.3 "Weekly until December 24, 1997");
// 2) the episode's case: DTSTART;TZID=America/New_York:20270308T090000, RRULE:FREQ=WEEKLY;COUNT=4,
//    seen from New York and London, vs the fixed-UTC shortcut. Node built-ins only.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { wall, offsetMin, localToUtc, expandWeekly, fixedUtcWeekly, hhmm, isoZ } from './tzrule.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const NY = 'America/New_York', LON = 'Europe/London';

// --- 1a. RFC 5545 §3.3.5 FORM #3 examples
const rep = localToUtc(NY, 2007, 11, 4, 1, 30);   // "November 4, 2007 at 1:30 A.M. EDT (UTC-04:00)"
assert.equal(isoZ(rep.utc), '2007-11-04T05:30:00Z'); assert.equal(rep.kind, 'repeated');
const gap = localToUtc(NY, 2007, 3, 11, 2, 30);   // "March 11, 2007 at 3:30 A.M. EDT (UTC-04:00)"
assert.equal(isoZ(gap.utc), '2007-03-11T07:30:00Z'); assert.equal(gap.kind, 'skipped');
assert.equal(hhmm(wall(NY, gap.utc)), '03:30');

// --- 1b. RFC 5545 §3.8.5.3 "Weekly until December 24, 1997"
const rfc = expandWeekly('TZID=America/New_York:19970902T090000', 'RRULE:FREQ=WEEKLY;UNTIL=19971224T000000Z');
const want = { EDT: ['09-02', '09-09', '09-16', '09-23', '09-30', '10-07', '10-14', '10-21'],
  EST: ['10-28', '11-04', '11-11', '11-18', '11-25', '12-02', '12-09', '12-16', '12-23'] };
assert.equal(rfc.length, 17);
for (const r of rfc) {
  const w = wall(NY, r.utc);
  assert.equal(hhmm(w), '09:00');
  const tag = want.EDT.includes(r.date.slice(5)) ? 'EDT' : 'EST';
  assert.ok(want[tag].includes(r.date.slice(5)), r.date);
  assert.equal(w.abbr, tag, r.date);
}

// --- 2. the episode's case
const DT = 'TZID=America/New_York:20270308T090000', RR = 'RRULE:FREQ=WEEKLY;COUNT=4';
const inst = expandWeekly(DT, RR).map((r) => {
  const ny = wall(NY, r.utc), lo = wall(LON, r.utc);
  return { date: r.date, weekday: ny.wd, utc: isoZ(r.utc), newYork: hhmm(ny), newYorkAbbr: ny.abbr, newYorkOffsetMin: offsetMin(NY, r.utc),
    london: hhmm(lo), londonAbbr: lo.abbr, londonOffsetMin: offsetMin(LON, r.utc) };
});
const fixed = fixedUtcWeekly(DT, 4).map((r) => ({ utc: isoZ(r.utc), newYork: hhmm(wall(NY, r.utc)), london: hhmm(wall(LON, r.utc)) }));

assert.deepEqual(inst.map((r) => r.date), ['2027-03-08', '2027-03-15', '2027-03-22', '2027-03-29']);
assert.ok(inst.every((r) => r.weekday === 'Mon'));
assert.deepEqual(inst.map((r) => r.newYork), ['09:00', '09:00', '09:00', '09:00']);
assert.deepEqual(inst.map((r) => r.newYorkOffsetMin), [-300, -240, -240, -240]);
assert.deepEqual(inst.map((r) => r.utc.slice(11, 16)), ['14:00', '13:00', '13:00', '13:00']);
assert.deepEqual(inst.map((r) => r.london), ['14:00', '13:00', '13:00', '14:00']);
assert.deepEqual(inst.map((r) => r.londonAbbr), ['GMT', 'GMT', 'GMT', 'GMT+1']);
assert.deepEqual(fixed.map((r) => r.newYork), ['09:00', '10:00', '10:00', '10:00']);
assert.deepEqual(fixed.map((r) => r.london), ['14:00', '14:00', '14:00', '15:00']);

// clock-change instants per the zone data (local 02:00 → 03:00 in New York; 01:00 UTC in London)
function changeBetween(tz, a, b) { // binary search in whole minutes
  let lo = a / 60000, hi = b / 60000; const o = offsetMin(tz, a);
  while (hi - lo > 1) { const m = Math.floor((lo + hi) / 2); if (offsetMin(tz, m * 60000) === o) lo = m; else hi = m; }
  return isoZ(hi * 60000);
}
const usChange = changeBetween(NY, Date.parse('2027-03-08T14:00:00Z'), Date.parse('2027-03-15T13:00:00Z'));
const ukChange = changeBetween(LON, Date.parse('2027-03-22T13:00:00Z'), Date.parse('2027-03-29T13:00:00Z'));
assert.equal(usChange, '2027-03-14T07:00:00Z');   // 2:00 a.m. EST, Sunday 14 March
assert.equal(ukChange, '2027-03-28T01:00:00Z');   // 1:00 a.m. GMT, Sunday 28 March

const out = {
  engine: { node: process.version, icu: process.versions.icu, tzdata: process.versions.tz },
  rfc5545Checks: { repeatedLocalTime: isoZ(rep.utc), skippedLocalTime: isoZ(gap.utc), weeklyUntil19971224: { instances: rfc.length, allAt0900Local: true, edt: want.EDT.length, est: want.EST.length } },
  rule: { dtstart: DT, rrule: RR },
  clockChanges: { newYork: usChange, london: ukChange },
  instances: inst,
  fixedUtcShortcut: fixed,
  londonMondaysAt1300: inst.filter((r) => r.london === '13:00').length,
};
fs.mkdirSync(path.join(HERE, 'out'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'out', 'tz-test.json'), JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out, null, 1));
console.log('ALL CHECKS PASSED');
