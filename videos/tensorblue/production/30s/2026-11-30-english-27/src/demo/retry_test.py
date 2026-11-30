"""Tensorblue english-27 test: a retry storm after an outage - retry every second vs exponential backoff vs backoff + jitter.

Python 3 standard library only. OUR OWN model of the problem and fix described by Amazon:
  * AWS Builders' Library, "Timeouts, retries, and backoff with jitter" (Marc Brooker, 2019): "If all the failed calls back
    off to the same time, they cause contention or overload again when they are retried. Our solution is jitter."
  * AWS Architecture Blog, "Exponential Backoff and Jitter": "Full Jitter" sleeps a random time between 0 and the capped
    exponential backoff.
This is not Amazon's code. Server capacity, outage length, base delay and cap below are OUR illustrative choices.

Model: 1,000 phones all fail at t = 0 when the server goes down. The server is down until t = 5 s, then serves at most
CAPACITY requests per 100 ms tick; requests beyond that in a tick fail and are retried. Strategies:
  fixed   - retry 1 s after every failure
  backoff - capped exponential backoff, no jitter: wait min(cap, base * 2^attempt)
  jitter  - "full jitter": wait random(0, min(cap, base * 2^attempt))
Metrics: busiest 100 ms after recovery, total requests sent, time until every phone has been served (within 60 s).

usage: python3 retry_test.py <out_dir>   -> writes retry-test.json
"""
import json
import os
import random
import sys

N = 1000
TICK = 0.1
UP_AT = 5.0
CAPACITY = 40            # requests served per 100 ms once the server is back (400 per second)
BASE, CAP = 1.0, 16.0
HORIZON = 60.0
SEED = 20261130


def wait(strategy, attempt, rng):
    if strategy == 'fixed':
        return 1.0
    b = min(CAP, BASE * 2 ** attempt)
    return b if strategy == 'backoff' else rng.uniform(0, b)


def run(strategy):
    rng = random.Random(SEED)
    nxt = [0.0] * N                      # next attempt time per phone
    att = [0] * N
    done = [False] * N
    ticks = int(HORIZON / TICK)
    per_tick, served_at, total = [], None, 0
    for k in range(ticks):
        t0, t1 = k * TICK, (k + 1) * TICK
        arriving = [i for i in range(N) if not done[i] and t0 <= nxt[i] < t1]
        total += len(arriving)
        per_tick.append(len(arriving))
        ok = set()
        if t0 >= UP_AT and arriving:
            ok = set(rng.sample(arriving, min(CAPACITY, len(arriving))))
        for i in arriving:
            if i in ok:
                done[i] = True
            else:
                nxt[i] = t1 + wait(strategy, att[i], rng)
                att[i] += 1
        if served_at is None and all(done):
            served_at = round(t1, 1)
    after = per_tick[int(UP_AT / TICK):]
    return {
        'peak_per_100ms_after_recovery': max(after),
        'total_requests': total,
        'all_served_at_s': served_at,
        'served_by_horizon': sum(done),
        'per_100ms_first_30s': per_tick[:300],
    }


def main(out_dir):
    res = {
        'what': "Our own model of a retry storm (AWS Builders' Library / Architecture Blog problem and fix); capacity, outage, base and cap are our choices.",
        'phones': N, 'tick_s': TICK, 'server_back_at_s': UP_AT, 'capacity_per_100ms': CAPACITY, 'base_s': BASE, 'cap_s': CAP, 'seed': SEED,
        'fixed': run('fixed'), 'backoff': run('backoff'), 'jitter': run('jitter'),
    }
    os.makedirs(out_dir, exist_ok=True)
    json.dump(res, open(os.path.join(out_dir, 'retry-test.json'), 'w'), indent=1)
    for k in ('fixed', 'backoff', 'jitter'):
        r = res[k]; print(k, {a: b for a, b in r.items() if a != 'per_100ms_first_30s'})


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'out')
