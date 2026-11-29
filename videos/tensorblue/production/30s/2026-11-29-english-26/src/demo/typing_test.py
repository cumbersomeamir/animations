"""Tensorblue english-26 test: an expiring "typing" signal vs an on/off switch, when the phone dies mid-sentence.

Python 3 standard library only. OUR OWN model of the rule in Discord's API documentation:
  * "Trigger Typing Indicator ... Post a typing indicator for the specified channel, which expires after 10 seconds."
    (docs.discord.com/developers/resources/channel)
  * The gateway has a "Typing Start" event ("Sent when a user starts typing in a channel") and no stop event.
How often Discord's own app re-sends the signal is not documented, so RESEND_EVERY below is OUR choice (it only has
to be shorter than the 10-second expiry). This is not Discord's code and measures only our model.

Scenario: a friend types for 14 s, then their phone dies mid-sentence (nothing more is sent).
  A) expiring signal: shown until (last signal + 10 s); while typing, re-sent at most every RESEND_EVERY seconds.
  B) on/off switch: "start" when typing begins, "stop" when typing ends - but a dead phone never sends "stop".
We sample what the other person sees, every 0.1 s, for 60 s.

usage: python3 typing_test.py <out_dir>   -> writes typing-test.json
"""
import json
import os
import sys

EXPIRES_AFTER = 10.0      # Discord documentation
RESEND_EVERY = 8.0        # our choice (< 10 s)
TYPING_FROM, PHONE_DIES = 0.0, 14.0
HORIZON, STEP = 60.0, 0.1


def signals():
    """times a typing signal is sent while the friend types (at most one per RESEND_EVERY seconds)"""
    out, t = [], TYPING_FROM
    while t < PHONE_DIES:
        out.append(round(t, 3))
        t += RESEND_EVERY
    return out


def main(out_dir):
    sig = signals()
    shown_ttl, shown_flag = [], []
    n = int(HORIZON / STEP) + 1
    for i in range(n):
        t = round(i * STEP, 3)
        last = max([s for s in sig if s <= t], default=None)
        shown_ttl.append(last is not None and t < last + EXPIRES_AFTER)
        shown_flag.append(t >= TYPING_FROM)                       # the "stop" message never arrives
    cleared_at = next(round(i * STEP, 3) for i in range(n) if i * STEP > TYPING_FROM and not shown_ttl[i])
    res = {
        'what': "Our own model of an expiring typing signal (Discord docs: expires after 10 seconds; no stop event) vs an on/off switch; resend interval is our choice.",
        'expires_after_s': EXPIRES_AFTER, 'resend_every_s': RESEND_EVERY,
        'typing_from_s': TYPING_FROM, 'phone_dies_s': PHONE_DIES,
        'signals_sent_at_s': sig, 'signals_sent': len(sig),
        'expiring': {'last_signal_s': sig[-1], 'cleared_at_s': cleared_at, 'stale_after_phone_died_s': round(cleared_at - PHONE_DIES, 3)},
        'on_off_switch': {'still_showing_at_horizon': shown_flag[-1], 'stale_seconds_in_horizon': round(HORIZON - PHONE_DIES, 1), 'horizon_s': HORIZON},
        'worst_case_stale_s': EXPIRES_AFTER,                       # if the phone dies right after a signal
    }
    assert res['signals_sent'] == 2 and res['expiring']['stale_after_phone_died_s'] == 4.0 and res['on_off_switch']['still_showing_at_horizon']
    os.makedirs(out_dir, exist_ok=True)
    json.dump(res, open(os.path.join(out_dir, 'typing-test.json'), 'w'), indent=1)
    print(json.dumps(res, indent=1))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'out')
