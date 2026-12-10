"""Run every packet payload through the phase-1 intake pipeline.

Usage: python3 -I run.py /path/to/packet
Writes out/decisions.json and out/report.html next to this file.
"""
from __future__ import annotations

import csv
import json
import sys
from dataclasses import asdict, replace
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from intake.adapters import load_packet  # noqa: E402
from intake.ledger import Ledger, deal_from_row, process  # noqa: E402
from intake.monitor import drift_alerts, health  # noqa: E402
from intake.rules import customer_from_row  # noqa: E402


def build_ledger(packet: Path) -> Ledger:
    folder = packet / "3_customers_and_deals"
    customers = tuple(customer_from_row(r) for r in csv.DictReader((folder / "customers.csv").read_text().splitlines()))
    deals = tuple(deal_from_row(r) for r in csv.DictReader((folder / "deals.csv").read_text().splitlines()))
    return Ledger(customers, deals)


def with_simulated_retry(pairs):
    """Harbrook retries a referral when it doesn't get a 2xx in 10s. Simulate one (labeled)."""
    original = next(((l, r) for l, r in pairs if l.source_ref == "HHL-R-000202"), None)
    if not original:
        return pairs
    lead, raw = original
    retry = replace(lead, lead_id=lead.lead_id + "-SYNTHETIC-RETRY",
                    received_at=lead.received_at.replace("16:22:48", "16:23:05"))
    return sorted(pairs + [(retry, raw)], key=lambda p: p[0].received_at)


def run(packet: Path):
    pairs = with_simulated_retry(load_packet(packet, (HERE / "fixtures" / "harbrook_events_SYNTHETIC.json",)))
    ledger, decisions = build_ledger(packet), []
    for lead, _raw in pairs:
        made, ledger = process(lead, ledger)
        decisions += made
    rows, alerts = health(pairs, decisions)
    return pairs, decisions, rows, drift_alerts(pairs) + alerts


def main() -> None:
    if len(sys.argv) != 2 or not Path(sys.argv[1]).is_dir():
        sys.exit("usage: python3 -I run.py /path/to/packet")
    pairs, decisions, rows, alerts = run(Path(sys.argv[1]))
    out = HERE / "out"
    out.mkdir(exist_ok=True)
    (out / "decisions.json").write_text(json.dumps(
        {"decisions": [asdict(d) for d in decisions], "health": [asdict(r) for r in rows],
         "alerts": [asdict(a) for a in alerts]}, indent=2))
    from intake.report import render
    (out / "report.html").write_text(render(decisions, rows, alerts, len(pairs)))
    print(f"{len(pairs)} payloads → {len(decisions)} decisions, {len(alerts)} alerts → {out}")


if __name__ == "__main__":
    main()
