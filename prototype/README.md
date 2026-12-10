# Phase 1 intake pipeline (prototype)

Runs every payload in the packet through the phase-1 plan (decision-log 029) and a silent-failure monitor (032).

    python3 -I run.py ~/Downloads/packet                      # writes out/report.html + out/decisions.json
    python3 -I tests/test_pipeline.py ~/Downloads/packet      # 19 tests

Python 3.9+, standard library only.

| File | What it does | Fix list |
| --- | --- | --- |
| `intake/adapters.py` | Raw payload → one standard lead. Simple partners are a field-alias **config** (`MAPPINGS`), not code; only NestQuote, MoveMate and Harbrook need logic | F9 (preview), F10 |
| `intake/normalize.py` | Phones (extensions, +1), emails, zips, prices ("$300,000", "400-450k", ranges), buy/sell wording | — |
| `intake/rules.py` | Identity: email, then phone; phone matches link and flag, never silently merge. Per-channel eligibility: our opt-outs always win | F1, F2, F8 (partial) |
| `intake/ledger.py` | Updates vs new leads, idempotent retries, duplicates **linked not dropped**, partner credit + fee recorded, one call per person | F4, F6, F7 (partial) |
| `intake/monitor.py` | Format drift vs each source's baseline, not-dialable share, pages without consent capture, capacity | F3 |
| `intake/report.py` | One HTML page: today's rules vs this pipeline, alerts, source health, every decision with reasons | — |

**Synthetic inputs (labeled):** two Harbrook events (`fixtures/harbrook_events_SYNTHETIC.json`, shaped on the spec's example) and one Harbrook referral retry (`run.py`). The packet has no events, and retries are in the spec.

**Assumptions: only the ones we had to make** (decision-log 034). Everything else follows a rule stated in the packet.

| Rule in the code | Basis |
| --- | --- |
| Implied consent (Brightside) → manual dial only | Packet §6 + Sep 15 incident |
| No consent field (e.g. landing pages) → not call-eligible | Packet §6: call-eligible needs consent Yes or Implied |
| A partner consent certificate counts for texting | Packet §7: "consent to text, or a consent certificate" |
| Duplicates aren't paid | Packet §6 fee rule; Harbrook flagged, since its terms don't say |
| Location match for duplicates = zip (or seller address) | Today's duplicate rule, minus the 180-day cutoff for *active* deals (the fix) |
| Partner credit on a cross-partner match | **Not decided.** Facts recorded (who sent first, whose deal is active); marked pending Partnerships' rule |
| Phone matches a different person | **Not decided.** Linked and flagged for review, including that person's opt-out status |
| A buyer with an active buy deal in another zip | **Not decided.** Flagged "same transaction?" for review |
| Explicit `text: false` beats a certificate | Reading of Harbrook's own per-channel data, not an assumption |
| `tcpa_consent: Y` / `tcpa: true` / `call_consent=yes` → consent Yes | **Assumption (reading):** a partner's TCPA flag means consent recorded as Yes |
| Resubmission window 24 h; one call per person within 10 min | **Tunable parameters**, not policy |

**Not built:** HTTP endpoints, a database, real alert delivery, the geocoder, MoveMate intent inference.
