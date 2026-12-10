# Lead Intake Systems — Product Management Case Study

**Live interactive submission:** [https://kmeyer4864.github.io/pm-case-study/](https://kmeyer4864.github.io/pm-case-study/)

> **Core position:** *Standardize everything we control. Translate only what we can't control and is worth it.* The constraint on doubling lead volume isn't how leads arrive — it's what happens after they arrive.

## What's in this repository

- **Interactive Microsite (repo root)** — The full deliverable organized for fast executive review with interactive drill-downs:
  - `index.html` — Overview, Loom walkthrough slot, track cards, and approach rail
  - `systems.html` — Full Lead Intake Systems proposal (one-page answer, interactive AI-native vs. typical pace explorer, 3-scenario timeline, trade-offs, scope cuts, and risks)
  - `pipeline.html` — Interactive explorer over all **45 audited decisions** from the 44-payload packet run, 9 live monitor alerts, and before/after diffs
  - `thinking.html` — 6 interactive data visualizations, live Harbrook per-referral simulator, 43-entry decision log, and 26-item adversarial scrutiny matrix
- **`prototype/`** — Zero-dependency Python 3.9+ reference pipeline that runs every payload in the packet through the proposed Phase 1 shared layer (identity, per-channel consent eligibility, update handling, idempotent retries, duplicate linking, and drift monitoring).

## Running the prototype locally

```bash
cd prototype
python3 -I run.py <path-to-packet>                  # writes out/report.html + out/decisions.json
python3 -I tests/test_pipeline.py <path-to-packet>  # 20 automated tests
```

See [`prototype/README.md`](prototype/README.md) for the module map and explicit rule basis.
