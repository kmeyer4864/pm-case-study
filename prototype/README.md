# Shared Lead Intake Pipeline (Reference Prototype)

Zero-dependency Python 3.9+ reference implementation that runs every payload in the case study packet through the proposed shared intake layer and silent-failure drift monitor.

```bash
python3 -I run.py <path-to-packet>                  # writes out/report.html + out/decisions.json
python3 -I tests/test_pipeline.py <path-to-packet>  # 20 automated tests
```

## Module map

| File | What it does | Related GitHub Issues |
| --- | --- | --- |
| `intake/adapters.py` | Normalizes raw partner and web payloads into one standard lead shape. Simple field-alias partners are config (`MAPPINGS`), while NestQuote, MoveMate, and Harbrook use dedicated adapters. | `#2`, `#5`, `#14` |
| `intake/normalize.py` | Normalizes phones (extensions, `+1`), emails, zip codes, price strings (`"$300,000"`, `"400-450k"`, ranges), and buy/sell intent wording. | `#1`, `#3` |
| `intake/rules.py` | Identity matching (email, then phone; household phone matches link without silently merging) and per-channel eligibility where Clever opt-outs always override partner consent flags. | `#3`, `#4`, `#10` |
| `intake/ledger.py` | Routes status updates vs. new leads, deduplicates retries idempotently, links duplicates instead of dropping them, logs partner credit/fee attribution, and enforces one call per person. | `#1`, `#6`, `#9` |
| `intake/monitor.py` | Detects schema drift on payload #1 against each source's baseline, flags high not-dialable shares, catches landing pages missing consent capture, and tracks manual-dial capacity. | `#11`, `#13` |
| `intake/report.py` | Generates a standalone HTML report (`out/report.html`) comparing today's rules vs. the proposed pipeline, plus all alerts, source health, and auditable decisions with reasons. | `#1`, `#11` |

## Synthetic test fixtures (explicitly labeled)

- `fixtures/harbrook_events_SYNTHETIC.json` — Two synthetic Harbrook follow-up events shaped on Harbrook's API v3 spec, plus one synthetic referral retry in `run.py` (since the raw packet includes Harbrook's 3 initial referrals but no follow-up event or retry payloads).

## Explicit rule assumptions

Everything else follows a rule directly stated in the packet; only the boundary conditions below required explicit product judgment:

| Rule in prototype | Basis |
| --- | --- |
| Implied consent (Brightside) → manual dial only | Packet §6 + Sep 15 compliance incident |
| No consent field (e.g. `cash-offer-v3`) → not call-eligible | Packet §6: call-eligible requires consent recorded as Yes or Implied |
| Partner consent certificate satisfies texting consent | Packet §7: "consent to text, or a consent certificate" |
| Explicit `text: false` overrides a certificate | Direct reading of Harbrook's per-channel consent schema |
| Duplicates are not paid a second $150 fee | Packet §6 fee rule (Harbrook flagged for confirmation where terms are silent) |
| Duplicate location match = zip (or seller address) | Existing duplicate rule, removing the 180-day cutoff for *active* deals |
| Partner credit on cross-partner match | **Logged for policy:** records who sent first and whose deal is active |
| Phone match to a different household person | **Linked, never auto-merged:** preserves separate people and checks opt-out status |
| Buyer with active buy deal in another zip | Flagged for context rather than silently dropped |
| `tcpa_consent: Y` / `tcpa: true` / `call_consent=yes` → Yes | Partner TCPA consent flag treated as recorded express consent |
| Resubmission merge window `24h`; rapid multi-submit `10m` | Tunable operational parameters |

## Intentionally out of scope for the prototype

Live HTTP/webhook servers, persistent database migrations, alert delivery integrations (Slack/PagerDuty), geocoding service calls, and NLP intent inference on free-text MoveMate notes.
