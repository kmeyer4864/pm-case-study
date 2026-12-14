# Lead Intake Systems · Product Management Case Study

**Live interactive submission:** [https://kmeyer4864.github.io/pm-case-study/](https://kmeyer4864.github.io/pm-case-study/)  
**3-minute Loom walkthrough:** [Watch on Loom](https://www.loom.com/share/c41e73315c6f417eb8bb08e67d73591c) *(best watched after skimming the proposal)*  
**Prioritized engineering tickets (`#1`–`#15`):** [View GitHub Issues](https://github.com/kmeyer4864/pm-case-study/issues)

> **Core position:** *Standardize everything we control. Translate high-value partners on our side into one shared intake layer.* Doubling lead volume on the same ingestion team isn't blocked by how partners format payloads; it's blocked by broken shared handling after leads arrive and silent maintenance bugs.

## What's in this repository

- **[`index.html`](index.html)** + **[`assets/`](assets/)** — Single-page interactive submission hosted via GitHub Pages:
  - Welcome hero with embedded 3-minute Loom walkthrough
  - **01 · The Problem & Reframe** — Original problem vs. core thesis, 4 expandable root problems, and bottom-up cost analysis with clickable inline evidence citations (`01`–`12`)
  - **02 · The Plan & Roadmap** — Before/After architecture, 4-phase expandable roadmap linked to all 15 engineer-ready GitHub Issues (`#1`–`#15`), cross-team impact summary, and success metrics
  - **03 · Trade-Offs & Sequencing** — Why Day-1 compliance blockers + Harbrook (~16–17d inside 19 weekdays) beats pure Harbrook first or fixing everything pre-launch
  - **04 · Working Prototype & Valuation Calculator** — Interactive 44-lead pipeline runner, 9 before/after cases, 45 auditable decisions, 9 live alerts, editable JSON payload sandbox, and Partner Valuation & Prioritization Calculator
  - **05 · Follow-On Opportunity** — Brightside manual-dial capacity strategy (~$84k–$168k/mo outside core ingestion scope)
- **[`prototype/`](prototype/)** — Zero-dependency Python 3.9+ reference implementation that runs all 44 payloads through the proposed shared intake layer (identity matching, per-channel consent rules where Clever opt-out always wins, idempotent retries, duplicate linking, partner credit attribution, and schema-drift monitoring).

## Running the prototype locally

```bash
cd prototype
python3 -I run.py <path-to-packet>                  # writes out/report.html + out/decisions.json
python3 -I tests/test_pipeline.py <path-to-packet>  # runs all 20 automated tests
```

See [`prototype/README.md`](prototype/README.md) for the module breakdown and explicit rule assumptions.
