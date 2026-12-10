"""Deals, duplicates, partner credit and routing.

`process(lead, ledger)` returns (decisions, new_ledger). The ledger is never mutated;
each step returns a new one, so every decision can be replayed from the inputs.
"""
from __future__ import annotations

from dataclasses import dataclass, replace
from datetime import datetime, timedelta
from typing import Dict, List, Optional, Tuple

from .models import Decision, Lead, Person
from .rules import Customer, Identity, eligibility, identify

LEAD_FEE = 150
# Tunable parameters (not policy): how close two submissions must be to count as one.
RESUBMIT_WINDOW = timedelta(hours=24)
SAME_CALL_WINDOW = timedelta(minutes=10)
PARTNER_NAMES = {"Brightside Credit Union": "Brightside", "HomeBase Network": "HomeBase",
                 "Keyrock Lending": "Keyrock", "Clever website": "Clever web"}


@dataclass(frozen=True)
class Deal:
    deal_id: str
    customer_id: str
    partner: str                  # "" = created internally, no source
    partner_ref: str
    side: Optional[str]           # "buy" | "sell" | None (unknown yet)
    zip: str
    address: str
    created: datetime
    stage: str                    # "Active" | "Lost" | "Closed won"


@dataclass(frozen=True)
class Ledger:
    customers: Tuple[Customer, ...]
    deals: Tuple[Deal, ...]
    seen: Tuple[str, ...] = ()            # delivery keys already processed (idempotency)
    last_call: Tuple[Tuple[str, datetime, str], ...] = ()   # (customer, time, lead_id)
    next_id: int = 900001


def deal_from_row(row: Dict[str, str]) -> Deal:
    side = {"Buyer": "buy", "Seller": "sell"}.get(row["Side"])
    return Deal(row["Deal ID"], row["Customer ID"], PARTNER_NAMES.get(row["Partner"], row["Partner"]),
                row["Partner lead ID"], side, row["Zipcode"], row["Location"],
                datetime.fromisoformat(row["Created"]), row["Stage"])


def _when(lead: Lead) -> datetime:
    return datetime.fromisoformat(lead.received_at.replace("Z", "")) if lead.received_at else datetime.min


def _open_match(deals, customer_id, side, zip_code, address, source, at) -> Optional[Deal]:
    """An active deal this lead is really part of, if any."""
    for d in deals:
        if d.customer_id != customer_id or d.stage != "Active":
            continue
        if side is None or d.side is None:
            if d.partner == source and at - d.created <= RESUBMIT_WINDOW:
                return d
            continue
        if d.side != side:
            continue
        if side == "sell" and (d.zip == zip_code or (address and d.address and address.split(",")[0] in d.address)):
            return d
        if side == "buy" and zip_code and d.zip == zip_code:   # today's location rule, without the 180-day cutoff
            return d
    return None


def _past_deal(deals, customer_id, side) -> Optional[Deal]:
    """Any finished deal for this customer (repeat customers convert ~2x, whatever the side)."""
    same_side = [d for d in deals if d.customer_id == customer_id and d.stage in ("Lost", "Closed won")]
    return next((d for d in same_side if d.side == side), same_side[0] if same_side else None)


# ---------------------------------------------------------------------------------------
def _handle_update(lead: Lead, ledger: Ledger) -> Tuple[List[Decision], Ledger]:
    key = f"{lead.source}:{lead.source_ref}:{lead.update_kind}"
    target = next((d for d in ledger.deals if d.partner_ref == lead.update_of), None)
    if key in ledger.seen:
        route, reasons = "ignored: repeat delivery (idempotent; same response returned)", \
                         (f"{lead.source_ref} already processed",)
    elif target is None:
        route, reasons = "EXCEPTION: update for a lead we don't have", (f"no deal for {lead.update_of}",)
    else:
        high_intent = "pre_approved" in (lead.update_kind or "")
        route = ("concierge alert: high-intent signal on existing deal" if high_intent
                 else "attached to existing deal (no new lead, no call)")
        reasons = (f"{lead.update_kind} for {lead.update_of} → {target.deal_id}",
                   "today this arrives as lead.created and is flagged a duplicate, then dropped")
        if lead.zip:
            reasons += (f"zip now {lead.zip}: concierge flow can start",)
    decision = Decision(lead.lead_id, lead.source, lead.source_ref, "(update)", "event",
                        "update", target.customer_id if target else None, False, False, False, route,
                        (target.deal_id,) if target else (), "unchanged", "none (update, not a new referral)",
                        reasons, received_at=lead.received_at, raw_file=lead.raw_file)
    return [decision], replace(ledger, seen=ledger.seen + (key,))


def _new_customer(person: Person, ledger: Ledger) -> Tuple[str, Ledger]:
    cid = f"C-NEW{ledger.next_id}"
    cust = Customer(cid, f"{person.first} {person.last}", person.emails, person.phones,
                    "Yes" if person.consent.call else ("Implied" if person.consent.implied else "None"), "No")
    return cid, replace(ledger, customers=ledger.customers + (cust,), next_id=ledger.next_id + 1)


def _deals_for(lead, cid, ident, ledger, at):
    """Return (deal labels, credit text, fee text, route override, reasons, new ledger)."""
    labels, reasons, any_new, linked, flags = [], [], False, [], []
    credit_parts, fee_parts = [], []
    sides = lead.intents or (None,)
    for side in sides:
        zip_code = lead.sale_zip if side == "sell" and lead.sale_zip else lead.zip
        address = lead.sale_address if side == "sell" and lead.sale_address else lead.address
        hit = _open_match(ledger.deals, cid, side, zip_code, address, lead.source, at) if cid else None
        side_txt = side or "intent unknown"
        if hit and hit.partner == lead.source:
            labels.append(f"{hit.deal_id} ({side_txt}, merged: resubmission)")
            reasons.append(f"{side_txt}: same partner sent this person {int((at - hit.created).total_seconds() // 60)} min earlier → merged into {hit.deal_id}, new contact details added, no second deal or fee")
            continue
        if hit:
            owner = hit.partner or "internal concierge deal (no source)"
            labels.append(f"{hit.deal_id} ({side_txt}, linked)")
            reasons.append(f"{side_txt}: already an active deal {hit.deal_id} from {owner}, created {hit.created.date()} "
                           f"({(at - hit.created).days} days ago) → linked, not dropped")
            if hit.partner:
                credit_parts.append(f"{side_txt}: PENDING Partnerships rule. {owner} sent first "
                                    f"({hit.created.date()}, deal active); {lead.source} sent {at.date()}")
            else:
                credit_parts.append(f"{side_txt}: source {lead.source} recorded on deal that had none")
            linked.append(hit.deal_id)
            continue
        other = next((d for d in ledger.deals if cid and d.customer_id == cid and d.stage == "Active"
                      and d.side == side and side), None)
        if other:
            flags.append(f"review: same person already has an active {side} deal {other.deal_id} "
                         f"from {other.partner or 'internal'} in zip {other.zip or 'unknown'}; same transaction?")
        past = _past_deal(ledger.deals, cid, side) if cid else None
        deal_id = f"D-NEW{ledger.next_id}"
        new = Deal(deal_id, cid or "", lead.source, lead.source_ref or "", side, zip_code or "", address or "",
                   at, "Active")
        ledger = replace(ledger, deals=ledger.deals + (new,), next_id=ledger.next_id + 1)
        any_new = True
        tag = f", returning customer: previous {past.stage.lower()} deal {past.deal_id} (repeat customers convert ~2×)" if past else ""
        labels.append(f"{deal_id} ({side_txt}, new{tag})")
        credit_parts.append(f"{side_txt}: {lead.source}" + (f" (earlier {past.partner or 'internal'} deal "
                            f"{past.deal_id} was {past.stage.lower()})" if past and past.partner != lead.source else ""))
    if any_new and lead.source not in ("Clever web",):
        fee_parts.append("$150 once for the referral" + (f" ({len(sides)} deals)" if len(sides) > 1 else "")
                         if lead.fee_unit == "referral" else "$150 if worked")
    elif lead.source == "Clever web":
        fee_parts.append("none (own pages)")
    elif lead.fee_unit == "referral":
        fee_parts.append("POLICY QUESTION: Harbrook terms have no duplicate exclusion; $150 may still be owed")
    else:
        fee_parts.append("none: duplicate (current fee rule)")
    override = f"no new call: owner of {', '.join(linked)} notified" if linked else None
    return labels, "; ".join(credit_parts) or "n/a (merged)", "; ".join(fee_parts), override, reasons, flags, ledger


def _route(lead, person, elig, ident, override, ledger, cid, at) -> Tuple[str, Optional[str]]:
    if ident.opt_outs >= {"Calls", "Texts"}:
        return "SUPPRESSED: opted out of all contact", None
    if override:
        return override, None
    if cid:
        for c_id, t, lead_id in ledger.last_call:
            if c_id == cid and timedelta(0) <= at - t <= SAME_CALL_WINDOW:
                return f"same call as {lead_id} (one call, several deals)", None
    if elig.autodial:
        return f"autodial list: {lead.source}", cid
    if elig.call:
        return f"manual dial queue: {lead.source}", cid
    if person.emails:
        return "digital concierge + email (not call-eligible)", None
    return "EXCEPTION: no usable contact path (ops queue)", None


def process(lead: Lead, ledger: Ledger) -> Tuple[List[Decision], Ledger]:
    if lead.update_of:
        return _handle_update(lead, ledger)
    key = f"{lead.source}:{lead.source_ref}:new"
    if lead.source_ref and key in ledger.seen:
        d = Decision(lead.lead_id + "-retry", lead.source, lead.source_ref, "(retry)", "delivery", "n/a", None,
                     False, False, False, "ignored: repeat delivery (idempotent; same response returned)", (),
                     "unchanged", "none", (f"{lead.source_ref} already received",),
                     received_at=lead.received_at, raw_file=lead.raw_file)
        return [d], ledger
    at, decisions = _when(lead), []
    primary_cid = None
    deal_flags: List[str] = []
    for index, person in enumerate(lead.people):
        ident = identify(person, ledger.customers)
        cid = ident.customer_id
        if cid is None:
            cid, ledger = _new_customer(person, ledger)
        elig = eligibility(person, ident)
        if index == 0 and ident.opt_outs >= {"Calls", "Texts"}:
            labels, credit, fee = ["no deal created: lead recorded only"], "none", "none: lead can't be worked (opted out)"
            deal_reasons, route = ["opted out of all contact: lead stored for the record, nothing sent to dialer or texting"], \
                "SUPPRESSED: opted out of all contact"
        elif index == 0:
            primary_cid = cid
            labels, credit, fee, override, deal_reasons, deal_flags, ledger = _deals_for(lead, cid, ident, ledger, at)
            route, call_key = _route(lead, person, elig, ident, override, ledger, cid, at)
            if call_key:
                ledger = replace(ledger, last_call=ledger.last_call + ((call_key, at, lead.lead_id),))
        else:
            labels, credit = [f"on {lead.lead_id}'s deal(s)"], "included in referral"
            fee, deal_reasons = "included in referral fee", []
            route = "linked to borrower's deal: call only if borrower unreachable" if elig.call else \
                    "linked to borrower's deal: no contact permitted"
            if ident.opt_outs >= {"Calls", "Texts"}:
                route = "SUPPRESSED: opted out of all contact"
        ready = bool(person.emails) and bool(lead.zip or lead.sale_zip)
        flags = list(ident.flags) + list(person.problems) + list(lead.problems) + (deal_flags if index == 0 else [])
        if not ready and index == 0:
            flags.append("concierge flow can't start: needs email + zip")
        if lead.partner_contacts and index == 0:
            flags.append(f"stored, never dialed: {', '.join(lead.partner_contacts)}")
        decisions.append(Decision(
            lead.lead_id, lead.source, lead.source_ref, f"{person.first} {person.last}", person.role,
            ident.kind, cid, elig.call, elig.autodial, elig.text, route, tuple(labels), credit, fee,
            tuple(ident.notes) + tuple(deal_reasons) + elig.reasons, tuple(flags), ready,
            lead.received_at, lead.raw_file))
    seen = ledger.seen + ((key,) if lead.source_ref else ())
    return decisions, replace(ledger, seen=seen)
