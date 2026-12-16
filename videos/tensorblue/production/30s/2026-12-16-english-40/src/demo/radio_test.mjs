// The test behind english-40: three small background requests a minute sent one by one vs queued and sent together,
// on the radio state machine Android Developers describes (demo/radio.mjs). Checks the model against every figure the
// page states, then writes demo/out/radio-test.json (deterministic). Node built-ins only; no network.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOC, simulate, totals, repeat } from './radio.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
let fails = 0;
const check = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fails++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${JSON.stringify(got)}${ok ? '' : ' (want ' + JSON.stringify(want) + ')'}`); };
// wake-ups whose power-up starts inside [t0, t1): a standby segment followed by activity
const wakeIn = (seg, t0, t1) => seg.filter((s, i) => i > 0 && seg[i - 1].state === 'standby' && s.state !== 'standby' && s.t0 >= t0 && s.t0 < t1).length;
const runs = (seg, t0, t1) => seg.filter((s) => s.t1 > t0 && s.t0 < t1).map((s) => ({ state: s.state, t0: Math.max(t0, s.t0) - t0, t1: Math.min(t1, s.t1) - t0, ...(s.label ? { label: s.label } : {}) }));

// 1) one transfer of 1 s: "every data transfer session will cause the radio to draw energy for at least 18 seconds"
const one = simulate([{ t: 0, dur: 1, label: 'analytics' }], { from: 0 });
const oneT = totals(one.seg, 0, 60);
check('one 1 s transfer: seconds awake', oneT.awake, 18);
check('one 1 s transfer: full / low', [oneT.full, oneT.low], [6, 12]);

// 2) the page's two patterns, repeated every minute for 3 minutes; the middle minute is measured (steady state)
const SEPARATE = [{ t: 0, dur: 1, label: 'analytics' }, { t: 20, dur: 1, label: 'logs' }, { t: 40, dur: 1, label: 'headlines' }];
const BATCHED = [{ t: 0, dur: 3, label: 'analytics+logs+headlines' }];
const M0 = 60, M1 = 120;
const result = {};
for (const [name, reqs] of [['separate', SEPARATE], ['batched', BATCHED]]) {
  for (const latency of [false, true]) {
    const sim = simulate(repeat(reqs, 60, 3), { latency });
    result[`${name}${latency ? 'WithPowerUp' : ''}`] = { ...totals(sim.seg, M0, M1), wakeups: wakeIn(sim.seg, M0, M1), ...(latency ? {} : { timeline: runs(sim.seg, M0, M1) }) };
  }
}
const S = result.separate, B = result.batched, SL = result.separateWithPowerUp, BL = result.batchedWithPowerUp;
// "an app which makes a one second data transfer, three times a minute, will keep the wireless radio perpetually active,
//  moving it back to high power just as it is entering standby mode" (figure excludes power-up latency)
check('separate: wake-ups per minute', S.wakeups, 3);
check('separate: awake / standby (no power-up, as the figure)', [S.awake, S.standby], [54, 6]);
check('separate: data / full tail / low', [S.data, S.tailFull, S.low], [3, 15, 36]);
check('separate with power-up latency: standby seconds (perpetually active)', SL.standby, 0);
// "a single three-second transfer every minute, this would keep the radio in the high-power state for a total of only
//  20 seconds each minute. This would allow the radio to be on standby for 40 seconds of every minute"
check('batched: wake-ups per minute', B.wakeups, 1);
check('batched: awake / standby', [B.awake, B.standby], [20, 40]);
check('batched: data / full tail / low', [B.data, B.tailFull, B.low], [3, 5, 12]);
check('batched with power-up latency: standby', BL.standby, 38);
check('same data either way (seconds of transfer)', S.data, B.data);
// a fresh start (no previous minute) gives the same minute: the pattern's gaps already reach standby
const fresh = totals(simulate(SEPARATE, { from: 0 }).seg, 0, 60);
check('separate, fresh start = steady state', [fresh.awake, fresh.standby], [S.awake, S.standby]);

const out = {
  model: { source: 'Android Developers, Optimize network access (typical 3G radio, AT&T timings)', ...DOC, powerUpLatencyInMainFigures: false },
  oneTransfer: { dataSeconds: 1, awakeSeconds: oneT.awake, full: oneT.full, low: oneT.low },
  requests: { separate: SEPARATE, batched: BATCHED },
  perMinute: result,
};
fs.mkdirSync(path.join(HERE, 'out'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'out/radio-test.json'), JSON.stringify(out, null, 1) + '\n');
if (fails) { console.log(`${fails} CHECK(S) FAILED`); process.exit(1); }
console.log('ALL CHECKS PASSED');
