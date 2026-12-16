// Our own model of the wireless radio state machine described by Android Developers, "Optimize network access"
// (https://developer.android.com/develop/connectivity/network-ops/network-access-optimization): a typical 3G radio
// with AT&T's timings. Every new transfer puts the radio at full power; after the transfer it stays at full power for
// 5 s of "tail time", then 12 s at low power, then drops to standby. Returning to full power takes "around 1.5 seconds"
// from low and "over 2 seconds" from standby; the page's figures exclude that power-up latency, and so does this model
// unless `latency: true` (then 1.5 s / 2 s are used as the lower bounds the page gives).
// Educational demo only: real tail times vary by radio technology and carrier, as the page says. Node built-ins only.
export const DOC = { fullTail: 5, lowTail: 12, upFromLow: 1.5, upFromStandby: 2 };

// requests: [{ t, dur, label }] (seconds). Requests are sent in time order; one that arrives while a transfer is still
// running waits for it. Returns the radio's state segments and the number of wake-ups from standby.
export function simulate(requests, { latency = false, from = -Infinity } = {}) {
  const R = [...requests].sort((a, b) => a.t - b.t);
  const seg = [], push = (state, t0, t1, label) => { if (t1 > t0) seg.push({ state, t0, t1, ...(label ? { label } : {}) }); };
  let lastEnd = -Infinity, wakeups = 0, promotions = 0;
  for (const r of R) {
    let start = Math.max(r.t, lastEnd);
    const sinceEnd = start - lastEnd;
    if (lastEnd > -Infinity) {                       // the previous transfer's tail, cut short by this one if needed
      push('full', lastEnd, Math.min(start, lastEnd + DOC.fullTail));
      push('low', lastEnd + DOC.fullTail, Math.min(start, lastEnd + DOC.fullTail + DOC.lowTail));
      push('standby', lastEnd + DOC.fullTail + DOC.lowTail, start);
    } else push('standby', from, start);
    let up = 0;
    if (sinceEnd >= DOC.fullTail + DOC.lowTail) { wakeups++; up = latency ? DOC.upFromStandby : 0; }
    else if (sinceEnd >= DOC.fullTail) { promotions++; up = latency ? DOC.upFromLow : 0; }
    push('up', start, start + up);
    push('full', start + up, start + up + r.dur, 'data:' + r.label);
    lastEnd = start + up + r.dur;
  }
  push('full', lastEnd, lastEnd + DOC.fullTail);
  push('low', lastEnd + DOC.fullTail, lastEnd + DOC.fullTail + DOC.lowTail);
  push('standby', lastEnd + DOC.fullTail + DOC.lowTail, Infinity);
  return { seg, wakeups, promotions };
}

// seconds per state inside [t0, t1)
export function totals(seg, t0, t1) {
  const o = { data: 0, tailFull: 0, low: 0, standby: 0, up: 0 };
  for (const s of seg) {
    const d = Math.max(0, Math.min(t1, s.t1) - Math.max(t0, s.t0)); if (!d) continue;
    if (s.state === 'full') o[s.label ? 'data' : 'tailFull'] += d; else o[s.state] += d;
  }
  const r = (x) => Math.round(x * 1000) / 1000;
  for (const k in o) o[k] = r(o[k]);
  return { ...o, full: r(o.data + o.tailFull), awake: r(o.data + o.tailFull + o.low) };
}
// the same pattern repeated every `period` seconds, n times (to measure a steady-state middle minute)
export const repeat = (reqs, period, n) => Array.from({ length: n }, (_, k) => reqs.map((r) => ({ ...r, t: r.t + k * period }))).flat();
