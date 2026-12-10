"""Render the run as one self-contained HTML page."""
from __future__ import annotations

from html import escape
from typing import List

from .models import Decision
from .monitor import Alert, Health

# What the current system does with the same payload (from 6_numbers_and_current_state.md rules).
TODAY = {
    "Owen Pruitt": "Email doesn't match → treated as new → dialed and texted. He opted out of all contact (the Aug 12 incident, again).",
    "Keisha Grant": "Harbrook's text:true would be recorded as consent → texted, though she opted out of texts.",
    "(update)": "",
    "Ruth Abernathy": "Brightside's deal is 196 days old, past the 180-day window → not a duplicate → called again, HomeBase paid $150.",
    "Brian Tate": "Matches an active Keyrock deal on exactly day 180 of the window → flagged duplicate → dropped, and nobody tells the Keyrock deal owner. A day later it would be called again and NestQuote paid.",
    "J. Pike": "New email → no match → new customer, new deals, called. Brightside and Keyrock both already have him.",
    "Derek Mills": "First submission (no phone) never reaches the dialer and nobody is alerted; the second (no location or deal type, so the duplicate check can't fire) creates a second deal for the same person.",
    "Terrence Hall": "No email and no consent field → created, never dialed, nobody alerted. Marked ASAP.",
    "Iris Chen": "Two leads, both sent to the dialer → called twice in a minute.",
    "Monica Reyes": "Lost HomeBase deal 171 days ago → flagged duplicate → dropped, though returning customers convert ~2×.",
}
SPOTLIGHT = ["Owen Pruitt", "Keisha Grant", "Ruth Abernathy", "Brian Tate", "J. Pike", "Derek Mills",
             "Iris Chen", "Monica Reyes", "Terrence Hall"]

CSS = """
.r{color-scheme:light;--bg:#f7f7f5;--card:#fff;--line:#e6e6e6;--ink:#191919;--ink2:#666;--accent:#257de0;
--good:#0aac23;--warn:#fbb315;--crit:#dc3c3d}
@media (prefers-color-scheme:dark){.r{color-scheme:dark;--bg:#111;--card:#191919;--line:#2c2c2c;--ink:#efefef;--ink2:#9c9c9c;--accent:#338ced}}
*{box-sizing:border-box}body{margin:0}
.r{background:var(--bg);color:var(--ink);font:14.5px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif;padding:40px 24px 80px;min-height:100vh}
main{max-width:1120px;margin:0 auto}h1{font-size:27px;margin:0 0 6px}h2{font-size:18px;margin:0 0 6px}
.lede,.sub{color:var(--ink2);max-width:820px}.sub{font-size:13.5px;margin:0 0 12px}
section{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px 26px;margin:0 0 20px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin:22px 0}
.tile{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px}
.tile b{display:block;font-size:24px;font-variant-numeric:tabular-nums}.tile span{color:var(--ink2);font-size:12.5px}
table{border-collapse:collapse;width:100%;font-size:13px}th,td{padding:7px 8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{color:var(--ink2);font-weight:500}td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.pill{display:inline-flex;gap:5px;align-items:center;font-size:12px;white-space:nowrap}.pill i{width:8px;height:8px;border-radius:50%;display:inline-block}
.crit i{background:var(--crit)}.warning i{background:var(--warn)}.info i{background:var(--accent)}.ok i{background:var(--good)}
.cmp{display:grid;grid-template-columns:150px 1fr 1fr;gap:0}.cmp>div{padding:9px 10px;border-bottom:1px solid var(--line);font-size:13px}
.cmp .h{color:var(--ink2);font-weight:500}.cmp .who{font-weight:600}
details summary{cursor:pointer}details[open] summary{margin-bottom:6px}ul{margin:4px 0 0;padding-left:18px}
.mono{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--ink2)}
.yn{font-variant-numeric:tabular-nums;white-space:nowrap}
"""


def _yn(flag: bool) -> str:
    return '<span class="pill ok"><i></i>yes</span>' if flag else '<span class="pill" style="color:var(--ink2)">no</span>'


def _level(level: str) -> str:
    label = {"critical": "Critical", "warning": "Warning", "info": "Info"}[level]
    cls = "crit" if level == "critical" else level
    return f'<span class="pill {cls}"><i></i>{label}</span>'


def _tiles(decisions: List[Decision], alerts: List[Alert], payloads: int) -> str:
    people = [d for d in decisions if d.role not in ("event", "delivery")]
    count = lambda prefix: sum(d.route.startswith(prefix) for d in decisions)
    synthetic = sum("fixtures" in d.raw_file or "SYNTHETIC" in d.lead_id for d in decisions)
    tiles = [(payloads, f"payloads in ({synthetic} synthetic)"), (len(people), "people decided"), (count("autodial"), "autodial"),
             (count("manual"), "manual dial"), (count("digital"), "digital / email"),
             (count("no new call") + sum("merged" in " ".join(d.deals) for d in decisions), "linked or merged, not dropped"),
             (sum(d.role == "event" for d in decisions), "updates & retries handled"),
             (count("SUPPRESSED"), "suppressed (opt-out)"), (count("EXCEPTION"), "exceptions to ops"),
             (len(alerts), "monitor alerts")]
    return '<div class="tiles">' + "".join(f'<div class="tile"><b>{n}</b><span>{escape(t)}</span></div>' for n, t in tiles) + "</div>"


def _spotlight(decisions: List[Decision]) -> str:
    rows = ['<div class="h">Person</div><div class="h">Today\'s rules</div><div class="h">This pipeline</div>']
    for name in SPOTLIGHT:
        ds = [d for d in decisions if d.person == name]
        if not ds:
            continue
        d = ds[-1]
        now = f"<b>{escape(d.route)}</b><br>{escape(d.credit)} · fee: {escape(d.fee)}"
        if d.person == "Keisha Grant":
            now = f"<b>Text blocked</b> (opted out of texts overrides Harbrook's consent) · {escape(d.route)}"
        rows.append(f'<div class="who">{escape(name)}<div class="mono">{escape(d.source)}</div></div>'
                    f"<div>{escape(TODAY[name])}</div><div>{now}</div>")
    return '<div class="cmp">' + "".join(rows) + "</div>"


def _alerts(alerts: List[Alert]) -> str:
    order = {"critical": 0, "warning": 1, "info": 2}
    body = "".join(f"<tr><td>{_level(a.level)}</td><td>{escape(a.source)}</td><td>{escape(a.message)}</td></tr>"
                   for a in sorted(alerts, key=lambda a: order[a.level]))
    return f"<table><tr><th>Level</th><th>Source</th><th>What the monitor saw</th></tr>{body}</table>"


def _health(rows: List[Health]) -> str:
    head = ("<tr><th>Source</th><th>Channel</th><th class=n>New leads</th><th class=n>Updates</th>"
            "<th class=n>Autodial</th><th class=n>Manual</th><th class=n>Not dialable</th>"
            "<th class=n>Linked / merged</th><th class=n>Suppressed</th><th class=n>Concierge-ready</th></tr>")
    body = "".join(f"<tr><td>{escape(r.source)}</td><td>{escape(r.channel)}</td><td class=n>{r.new_leads}</td>"
                   f"<td class=n>{r.updates}</td><td class=n>{r.autodial}</td><td class=n>{r.manual}</td>"
                   f"<td class=n>{r.not_dialable}</td><td class=n>{r.linked_dupes}</td><td class=n>{r.suppressed}</td>"
                   f"<td class=n>{r.concierge_ready}</td></tr>" for r in rows)
    return f"<table>{head}{body}</table>"


def _decisions(decisions: List[Decision]) -> str:
    head = ("<tr><th>Received (UTC)</th><th>Source</th><th>Person</th><th>Match</th><th>Call</th><th>Autodial</th>"
            "<th>Text</th><th>Route / why</th></tr>")
    rows = []
    for d in decisions:
        why = "".join(f"<li>{escape(r)}</li>" for r in d.reasons)
        flags = "".join(f"<li>⚑ {escape(f)}</li>" for f in d.flags)
        deals = "".join(f"<li>{escape(x)}</li>" for x in d.deals)
        rows.append(
            f"<tr><td class=mono>{escape(d.received_at.replace('T', ' ').replace('Z', ''))}</td><td>{escape(d.source)}"
            f"<div class=mono>{escape(d.source_ref or '')}</div></td><td>{escape(d.person)}<div class=mono>{escape(d.role)}</div></td>"
            f"<td>{escape(d.match)}<div class=mono>{escape(d.customer_id or '')}</div></td>"
            f"<td class=yn>{_yn(d.call_eligible)}</td><td class=yn>{_yn(d.autodial)}</td><td class=yn>{_yn(d.text)}</td>"
            f"<td><details><summary>{escape(d.route)}</summary><b>Deals</b><ul>{deals}</ul>"
            f"<b>Credit:</b> {escape(d.credit)}<br><b>Fee:</b> {escape(d.fee)}"
            f"<br><b>Reasons</b><ul>{why}</ul>{'<b>Flags</b><ul>' + flags + '</ul>' if flags else ''}"
            f"<div class=mono>raw payload kept: {escape(d.raw_file)}</div></details></td></tr>")
    return f"<table>{head}{''.join(rows)}</table>"


def render(decisions: List[Decision], rows: List[Health], alerts: List[Alert], payloads: int) -> str:
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Phase 1 intake: run on the packet</title>
<style>{CSS}</style></head><body class="r"><main>
<h1>Phase 1 intake pipeline: every packet payload, decided and explained</h1>
<p class="lede">All 41 sample payloads (5 partners, our own pages, Harbrook's test batch) go through one pipeline:
per-source adapters → one standard lead → identity (email, then phone) → per-channel eligibility (our opt-outs win) →
updates vs new leads → duplicates linked, not dropped, with partner credit recorded → a route. Two Harbrook events and one
referral retry are <b>synthetic</b> (labeled) to exercise update handling and idempotency.</p>
{_tiles(decisions, alerts, payloads)}
<section><h2>Same payloads, two outcomes</h2><p class="sub">The cases from the incident log and the packet,
under today's rules vs. this pipeline.</p>{_spotlight(decisions)}</section>
<section><h2>Silent-failure monitor</h2><p class="sub">Computed from the same run. Each alert maps to an incident in the log
that was found by accident, days or weeks late.</p>{_alerts(alerts)}</section>
<section><h2>Source health</h2>{_health(rows)}</section>
<section><h2>Every decision</h2><p class="sub">Open a row for its deals, partner credit, fee, reasons and flags.
Every decision can be explained from the lead's record (ops requirement, <code>7_what_happens_next_to_a_lead.md</code>).</p>
{_decisions(decisions)}</section>
</main></body></html>"""
