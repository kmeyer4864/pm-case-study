"""Silent-failure monitor: per-source health and alerts, computed from the same run.

Catches the incident patterns in the packet: format drift (HomeBase rename), leads that
arrive but can't be dialed (MoveMate, missing phone), pages shipped without consent capture
(cash-offer-v3), update events arriving as new leads (NestQuote), implied-consent volume
beyond manual capacity (Brightside).
"""
from __future__ import annotations

import urllib.parse
from collections import defaultdict
from dataclasses import dataclass
from typing import Dict, List, Set, Tuple

from .models import Decision, Lead

NOT_DIALABLE_ALERT = 0.20
MANUAL_DIAL_CAPACITY_PER_DAY = 60          # 6_numbers_and_current_state.md
SOURCE_DAILY_VOLUME = {"Brightside": 90}   # partner README: ~90 a business day

# Baseline shapes: the fields each source sent when its mapping was last confirmed.
BASELINE: Dict[str, Set[str]] = {
    "NestQuote": {"event", "lead_id", "sent_at", "status", "contact.name.first", "contact.name.last",
                  "contact.email", "contact.phone.number", "contact.phone.type", "property.intent",
                  "property.zip", "property.estimated_value", "property.address", "consent.certificate_url",
                  "consent.captured_at", "consent.language_version", "meta.source_page", "meta.related_lead_id"},
    "Keyrock": {"lead_id", "application_date", "borrower.first_name", "borrower.last_name", "borrower.email",
                "borrower.phone", "tcpa_consent", "loan_purpose", "loan_officer", "property_zip",
                "preapproval_amount"},
    "Brightside": {"partner", "partner_ref", "submitted_at", "first_name", "last_name", "email", "phone",
                   "intent", "address", "city", "state", "zip", "price"},
    "HomeBase": {"api_version", "lead_id", "created", "first_name", "last_name", "email", "phone",
                 "tcpa_consent", "transaction", "property_address", "zip", "price", "referral_note",
                 "id", "created_at", "client.first_name", "client.last_name", "client.email", "client.phone",
                 "transaction.type", "transaction.zip", "transaction.address", "transaction.price_range",
                 "transaction.price_range.min", "transaction.price_range.max", "referring_agent.name",
                 "referring_agent.brokerage", "referring_agent.phone", "consent.tcpa"},
    "MoveMate": {"name", "email", "phone", "moving_from", "moving_to", "move_date", "quote_type", "call_consent"},
    "Clever web": {"source", "page", "submitted_at", "first_name", "last_name", "email", "phone", "intent",
                   "address", "zip", "consent_text", "consent_checked", "utm.source", "utm.medium",
                   "utm.campaign", "referrer"},
    "Harbrook": {"referral_id", "created_at", "contacts", "loan.purpose", "loan.preapproval_amount",
                 "current_home", "current_home.address.line1", "current_home.address.city",
                 "current_home.address.state", "current_home.address.postalCode", "current_home.estimated_value",
                 "target_area.city", "target_area.state", "target_area.postalCode",
                 "event_id", "type", "occurred_at", "changes.target_area.city", "changes.target_area.state",
                 "changes.target_area.postalCode"},
}
DEPRECATED = {("HomeBase", "v1"): "HomeBase v1 still sending (v2 exists): two mappings to keep alive"}


@dataclass(frozen=True)
class Alert:
    level: str        # "critical" | "warning" | "info"
    source: str
    message: str


def _flatten(node, prefix="") -> Set[str]:
    keys: Set[str] = set()
    if isinstance(node, dict):
        for k, v in node.items():
            if k.startswith("_"):
                continue
            path = f"{prefix}{k}"
            if isinstance(v, dict) and v:
                keys |= _flatten(v, path + ".")
            else:
                keys.add(path)   # leaves only
    return keys


def _raw_keys(raw: dict) -> Set[str]:
    if "_form" in raw:
        body = raw["_form"].strip().split("\n\n", 1)[1]
        return {k for k, _ in urllib.parse.parse_qsl(body, keep_blank_values=True)}
    return _flatten(raw)


def drift_alerts(pairs: List[Tuple[Lead, dict]]) -> List[Alert]:
    alerts: List[Alert] = []
    seen_pages: Set[str] = set()
    for lead, raw in pairs:
        if lead.source == "Clever web" and lead.page and lead.page.startswith("/lp/"):
            if lead.page not in seen_pages:
                seen_pages.add(lead.page)
                if not {"consent_checked", "consent_text"} & set(raw):
                    alerts.append(Alert("critical", "Clever web",
                                        f"page {lead.page} has no consent capture: its leads can't be called"))
            continue
        baseline = BASELINE.get(lead.source)
        if not baseline:
            continue
        unknown = sorted(_raw_keys(raw) - baseline)
        for key in unknown:
            hint = next((b for b in baseline if "." not in b and b in key and b != key), None)
            msg = f"unexpected field '{key}' in {lead.raw_file}"
            if hint:
                msg += f": looks like a rename of '{hint}' (mapped via alias, check the partner's changelog)"
            alerts.append(Alert("warning", lead.source, msg))
        version = dict(lead.extras).get("api_version")
        if (lead.source, version) in DEPRECATED:
            alerts.append(Alert("info", lead.source, DEPRECATED[(lead.source, version)]))
    return _dedupe(alerts)


def _dedupe(alerts: List[Alert]) -> List[Alert]:
    out, keys = [], set()
    for a in alerts:
        key = (a.source, a.message.split(" in ")[0])
        if key not in keys:
            keys.add(key)
            out.append(a)
    return out


@dataclass(frozen=True)
class Health:
    source: str
    channel: str
    new_leads: int
    updates: int
    autodial: int
    manual: int
    not_dialable: int
    suppressed: int
    linked_dupes: int
    exceptions: int
    concierge_ready: int


def health(pairs: List[Tuple[Lead, dict]], decisions: List[Decision]) -> Tuple[List[Health], List[Alert]]:
    channel = {lead.source: lead.channel for lead, _ in pairs}
    by_source: Dict[str, List[Decision]] = defaultdict(list)
    for d in decisions:
        by_source[d.source].append(d)
    rows, alerts = [], []
    for source, ds in sorted(by_source.items()):
        primary = [d for d in ds if d.role in ("primary", "borrower")]
        updates = [d for d in ds if d.role == "event"]
        row = Health(
            source, channel.get(source, "?"), len(primary), len(updates),
            sum(d.route.startswith("autodial") for d in primary),
            sum(d.route.startswith("manual") for d in primary),
            sum(not d.call_eligible and not d.route.startswith(("SUPPRESSED", "no new call", "same call"))
                for d in primary),
            sum(d.route.startswith("SUPPRESSED") for d in primary),
            sum(d.route.startswith("no new call") or "merged" in d.route for d in primary),
            sum(d.route.startswith("EXCEPTION") for d in ds),
            sum(d.concierge_ready for d in primary))
        rows.append(row)
        if row.new_leads and row.not_dialable / row.new_leads > NOT_DIALABLE_ALERT:
            alerts.append(Alert("critical", source, f"{row.not_dialable} of {row.new_leads} new leads can't reach "
                                f"the dialer (threshold {int(NOT_DIALABLE_ALERT * 100)}%): routed to digital/email instead of vanishing"))
        if row.exceptions:
            alerts.append(Alert("critical", source, f"{row.exceptions} lead(s) with no usable contact path: in ops queue"))
        if row.updates and source == "NestQuote":
            alerts.append(Alert("info", source, f"{row.updates} of {row.new_leads + row.updates} payloads were status "
                                "updates sent as lead.created: handled as updates, not duplicates"))
        if row.manual and source in SOURCE_DAILY_VOLUME:
            daily = SOURCE_DAILY_VOLUME[source]
            if daily > MANUAL_DIAL_CAPACITY_PER_DAY:
                alerts.append(Alert("warning", source, f"implied-consent leads (~{daily}/business day) exceed manual "
                                    f"dial capacity ({MANUAL_DIAL_CAPACITY_PER_DAY}/day): needs an overflow rule"))
    return rows, alerts
