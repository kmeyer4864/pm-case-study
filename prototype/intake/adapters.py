"""Source adapters: raw payload -> standard Lead records.

Simple sources are described by MAPPINGS (field aliases), not code: adding a partner like
Keyrock or Brightside means adding a config entry. Only sources whose payloads *mean*
something different (events, several people, two transactions) get their own function.
"""
from __future__ import annotations

import json
import urllib.parse
from pathlib import Path
from typing import Dict, List, Optional, Tuple

from . import normalize as norm
from .models import Consent, Lead, Person

# ---- mapping config: canonical field -> candidate paths in the payload, in order ----------
MAPPINGS: Dict[str, Dict[str, List[str]]] = {
    "Keyrock": {
        "ref": ["lead_id"], "at": ["application_date"],
        "first": ["borrower.first_name"], "last": ["borrower.last_name"],
        "email": ["borrower.email"], "phone": ["borrower.phone"],
        "intent": ["loan_purpose"], "zip": ["property_zip"], "price": ["preapproval_amount"],
    },
    "Brightside": {
        "ref": ["partner_ref"], "at": ["submitted_at"],
        "first": ["first_name"], "last": ["last_name"], "email": ["email"], "phone": ["phone"],
        "intent": ["intent"], "zip": ["zip"], "city": ["city"], "state": ["state"],
        "address": ["address"], "price": ["price"],
    },
    "HomeBase": {  # v1 and v2 at once; 'phone_number' is the Sep 8 rename
        "ref": ["id", "lead_id"], "at": ["created_at", "created"],
        "first": ["client.first_name", "first_name"], "last": ["client.last_name", "last_name"],
        "email": ["client.email", "email"],
        "phone": ["client.phone", "phone", "phone_number"],
        "intent": ["transaction.type", "transaction"],
        "zip": ["transaction.zip", "zip"],
        "address": ["transaction.address", "property_address"],
        "price": ["transaction.price_range", "price"],
        "consent": ["consent.tcpa", "tcpa_consent"],
    },
    "Clever web": {  # main site keys first, then names landing pages have invented
        "at": ["submitted_at"],
        "first": ["first_name", "fname"], "last": ["last_name", "lname"],
        "email": ["email"], "phone": ["phone", "tel"],
        "intent": ["intent", "looking_to"], "zip": ["zip"],
        "address": ["address", "property_address"], "city": ["property_city"],
        "state": ["property_state"], "price": ["price", "budget"],
    },
}
KNOWN_FORM_PARTNERS = {"movemate": "MoveMate"}
CHANNEL = {"NestQuote": "custom", "Keyrock": "custom", "HomeBase": "custom",
           "Brightside": "standard JSON", "MoveMate": "standard form",
           "Clever web": "own pages", "Harbrook": "custom"}


def _get(payload: dict, path: str):
    node = payload
    for key in path.split("."):
        if not isinstance(node, dict) or key not in node:
            return None
        node = node[key]
    return node


def pick(payload: dict, paths: List[str]) -> Tuple[Optional[object], Optional[str]]:
    """First non-empty value among paths, plus the path that supplied it."""
    for path in paths:
        value = _get(payload, path)
        if value not in (None, "", {}):
            return value, path
    return None, None


def _contact(payload: dict, cfg: Dict[str, List[str]]):
    email, email_problem = norm.email(pick(payload, cfg["email"])[0])
    raw_phone, phone_path = pick(payload, cfg["phone"])
    phone, phone_problem = norm.phone(raw_phone)
    problems = tuple(p for p in (email_problem, phone_problem) if p)
    alias = () if phone_path in (None, cfg["phone"][0]) else (("alias:phone", phone_path),)
    return email, phone, problems, alias


def _mapped(source: str, payload: dict, consent: Consent, raw_file: str, **extra) -> Lead:
    cfg = MAPPINGS[source]
    get = lambda key: pick(payload, cfg.get(key, []))[0]
    email, phone, contact_problems, alias = _contact(payload, cfg)
    zip_value, zip_problem = norm.zipcode(get("zip"))
    address = get("address")
    if zip_value is None and address:
        zip_value = norm.zip_from_text(address)
    low, high = norm.price(get("price"))
    person = Person(first=str(get("first") or ""), last=str(get("last") or ""), role="primary",
                    emails=(email,) if email else (), phones=(phone,) if phone else (),
                    consent=consent, problems=contact_problems)
    problems = tuple(p for p in (zip_problem if zip_value is None else None,) if p)
    stem = Path(raw_file).stem
    return Lead(lead_id=f"L-{stem}", source=source, channel=CHANNEL[source],
                source_ref=extra.pop("ref", None) or get("ref"),
                received_at=str(get("at")), people=(person,),
                intents=(norm.intent(get("intent")),), zip=zip_value, city=get("city"),
                state=get("state"), address=address, price_low=low, price_high=high,
                raw_file=raw_file, problems=problems, extras=alias, **extra)


# ---- consent rules per source ------------------------------------------------------------
def _flag_consent(flag, basis: str) -> Consent:
    yes = flag in (True, "Y", "y", "yes", "Yes")
    return Consent(call=yes or None, autodial=yes or None, text=None, basis=basis)


IMPLIED = Consent(call=None, autodial=False, text=None,
                  basis="membership terms (implied: manual dial only)", implied=True)
NONE = Consent(call=None, autodial=None, text=None, basis="none captured")


# ---- adapters ----------------------------------------------------------------------------
def keyrock(payload: dict, raw_file: str) -> List[Lead]:
    return [_mapped("Keyrock", payload, _flag_consent(payload.get("tcpa_consent"), "TCPA flag"), raw_file)]


def brightside(payload: dict, raw_file: str) -> List[Lead]:
    return [_mapped("Brightside", payload, IMPLIED, raw_file)]


def homebase(payload: dict, raw_file: str) -> List[Lead]:
    flag = pick(payload, MAPPINGS["HomeBase"]["consent"])[0]
    lead = _mapped("HomeBase", payload, _flag_consent(flag, "TCPA flag"), raw_file)
    version = (("api_version", str(payload.get("api_version"))),)
    return [_replace(lead, extras=lead.extras + version)]


def clever_web(payload: dict, raw_file: str) -> List[Lead]:
    checked = payload.get("consent_checked") is True
    wording = str(payload.get("consent_text", "")).lower()
    consent = Consent(call=True, autodial=True, text="text" in wording,
                      basis="checkbox on page") if checked else NONE
    utm = payload.get("utm") or {}
    source_tag = utm.get("source") or payload.get("utm_medium") or payload.get("referrer") or "direct"
    lead = _mapped("Clever web", payload, consent, raw_file, page=payload.get("page"),
                   attribution=f"{payload.get('page')} via {source_tag}")
    if payload.get("area") and not lead.zip:
        lead = _replace(lead, problems=lead.problems + (f"area given as text: '{payload['area']}'",))
    return [lead]


def nestquote(payload: dict, raw_file: str) -> List[Lead]:
    contact, prop, meta = payload["contact"], payload["property"], payload.get("meta", {})
    email, email_problem = norm.email(contact.get("email"))
    phone, phone_problem = norm.phone((contact.get("phone") or {}).get("number"))
    cert = payload.get("consent", {}).get("certificate_url")
    consent = Consent(call=bool(cert) or None, autodial=bool(cert) or None, text=bool(cert) or None,
                      basis="consent certificate" if cert else "none captured", certificate_url=cert)
    person = Person(contact["name"]["first"], contact["name"]["last"], "primary",
                    (email,) if email else (), (phone,) if phone else (), consent,
                    tuple(p for p in (email_problem, phone_problem) if p))
    is_update = payload.get("status") != "new" or meta.get("related_lead_id")
    low, high = norm.price(prop.get("estimated_value"))
    zip_value, _ = norm.zipcode(prop.get("zip"))
    return [Lead(lead_id=f"L-{Path(raw_file).stem}", source="NestQuote", channel="custom",
                 source_ref=payload["lead_id"], received_at=payload["sent_at"], people=(person,),
                 intents=(norm.intent(prop.get("intent")),), zip=zip_value, city=None, state=None,
                 address=prop.get("address"), price_low=low, price_high=high, raw_file=raw_file,
                 update_of=meta.get("related_lead_id") if is_update else None,
                 update_kind=f"status: {payload.get('status')}" if is_update else None,
                 attribution=meta.get("source_page"))]


def movemate(text: str, raw_file: str) -> List[Lead]:
    head, body = text.strip().split("\n\n", 1)
    headers = dict(line.split(": ", 1) for line in head.splitlines()[1:] if ": " in line)
    form = dict(urllib.parse.parse_qsl(body, keep_blank_values=True))
    first, last, two_people = norm.split_name(form.get("name"))
    email, email_problem = norm.email(form.get("email"))
    phone, phone_problem = norm.phone(form.get("phone"))
    yes = form.get("call_consent", "").lower() == "yes"
    consent = Consent(call=yes or None, autodial=yes or None, text=None,
                      basis="call_consent=yes on form" if yes else "none captured")
    problems = tuple(p for p in (email_problem, phone_problem) if p)
    person = Person(first, last, "primary", (email,) if email else (), (phone,) if phone else (),
                    consent, problems)
    lead_problems = ("buy/sell not stated (moving quote)",)
    if two_people:
        lead_problems += (f"name field holds two people: '{form.get('name')}'",)
    origin = form.get("moving_from", "")
    return [Lead(lead_id=f"L-{Path(raw_file).stem}", source=KNOWN_FORM_PARTNERS.get(headers.get("X-Partner", "").lower(), "Unidentified partner"),
                 channel="standard form", source_ref=headers.get("X-Partner-Ref"),
                 received_at=headers.get("X-Received-At", ""), people=(person,), intents=(None,),
                 zip=norm.zip_from_text(origin), city=origin, state=None, address=None,
                 price_low=None, price_high=None, raw_file=raw_file, problems=lead_problems,
                 extras=tuple((k, v) for k, v in form.items()
                              if k in ("moving_from", "moving_to", "move_date", "quote_type")))]


def _harbrook_person(contact: dict) -> Person:
    points = sorted(contact.get("contactPoints", []), key=lambda p: p.get("rank", 99))
    emails, phones, problems = [], [], []
    for point in points:
        if point["system"] == "email":
            value, problem = norm.email(point["value"])
            emails.append(value) if value else problems.append(problem)
        elif point["system"] == "phone":
            value, problem = norm.phone(point["value"])
            if value and value not in phones:
                phones.append(value)
            elif problem:
                problems.append(problem)
    c = contact.get("consent") or {}
    consent = Consent(call=c.get("call"), autodial=c.get("call"), text=c.get("text"),
                      basis="per-person consent with certificate",
                      certificate_url=c.get("certificate_url"))
    return Person(contact["firstname"], contact["lastname"], contact["role"], tuple(emails),
                  tuple(phones), consent, tuple(problems))


def harbrook(payload: dict, raw_file: str) -> List[Lead]:
    if "event_id" in payload:
        return [Lead(lead_id=f"L-{payload['event_id']}", source="Harbrook", channel="custom",
                     source_ref=payload["event_id"], received_at=payload["occurred_at"], people=(),
                     intents=(), zip=(payload.get("changes", {}).get("target_area") or {}).get("postalCode"),
                     city=None, state=None, address=None, price_low=None, price_high=None,
                     raw_file=raw_file, update_of=payload["referral_id"], update_kind=payload["type"],
                     fee_unit="referral")]
    people = tuple(_harbrook_person(c) for c in payload["contacts"] if c["role"] != "loan_officer")
    officers = tuple(f"{c['firstname']} {c['lastname']} (loan officer)"
                     for c in payload["contacts"] if c["role"] == "loan_officer")
    loan, target, home = payload["loan"], payload.get("target_area") or {}, payload.get("current_home")
    intents = ("buy", "sell") if loan["purpose"] == "purchase_and_sale" else ("buy",)
    zip_value, zip_problem = norm.zipcode(target.get("postalCode"))
    sale_addr = home["address"] if home else None
    problems = (f"target area zip missing ({target.get('city')}, {target.get('state')})",) if zip_problem else ()
    return [Lead(lead_id=f"L-{payload['referral_id']}", source="Harbrook", channel="custom",
                 source_ref=payload["referral_id"], received_at=payload["created_at"], people=people,
                 intents=intents, zip=zip_value, city=target.get("city"), state=target.get("state"),
                 address=None, price_low=loan.get("preapproval_amount"),
                 price_high=loan.get("preapproval_amount"), raw_file=raw_file,
                 sale_zip=sale_addr.get("postalCode") if sale_addr else None,
                 sale_address=", ".join(str(sale_addr[k]) for k in ("line1", "city", "state", "postalCode"))
                 if sale_addr else None,
                 fee_unit="referral", problems=problems, partner_contacts=officers)]


def _replace(lead: Lead, **changes) -> Lead:
    from dataclasses import replace
    return replace(lead, **changes)


# ---- loading ------------------------------------------------------------------------------
def load_packet(packet: Path, extra_files: Tuple[Path, ...] = ()) -> List[Tuple[Lead, dict]]:
    """Every payload in the packet -> (Lead, raw payload). Sorted by received time."""
    partners = packet / "1_partner_payloads"
    jobs = [(f, nestquote) for f in sorted((partners / "nestquote").glob("*.json"))]
    jobs += [(f, keyrock) for f in sorted((partners / "keyrock").glob("*.json"))]
    jobs += [(f, brightside) for f in sorted((partners / "brightside").glob("*.json"))]
    jobs += [(f, homebase) for f in sorted((partners / "homebase").glob("*.json"))]
    jobs += [(f, clever_web) for f in sorted((packet / "2_clever_website_payloads").glob("*.json"))]
    jobs += [(f, harbrook) for f in sorted((packet / "8_new_partner_spec" / "test_batch").glob("*.json"))]
    out: List[Tuple[Lead, dict]] = []
    for path, adapter in jobs:
        raw = json.loads(path.read_text())
        out += [(lead, raw) for lead in adapter(raw, str(path.relative_to(packet)))]
    for path in sorted((partners / "movemate").glob("*.txt")):
        text = path.read_text()
        out += [(lead, {"_form": text}) for lead in movemate(text, str(path.relative_to(packet)))]
    for path in extra_files:
        for raw in json.loads(path.read_text()):
            out += [(lead, raw) for lead in harbrook(raw, f"prototype/fixtures/{path.name}")]
    return sorted(out, key=lambda pair: pair[0].received_at)
