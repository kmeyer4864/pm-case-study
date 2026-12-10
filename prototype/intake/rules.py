"""Who is this person, and how may we contact them? Pure functions over an existing-customer view."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, FrozenSet, List, Optional, Tuple

from . import normalize as norm
from .models import Person


@dataclass(frozen=True)
class Customer:
    customer_id: str
    name: str
    emails: Tuple[str, ...]
    phones: Tuple[str, ...]
    consent: str                  # "Yes" | "Implied" | ...
    opted_out: str                # "No" | "All" | "Calls" | "Texts"


@dataclass(frozen=True)
class Identity:
    kind: str                     # "new" | "email" | "email+phone" | "phone: same person" | "phone: review"
    customer_id: Optional[str]    # the customer this person *is* (None = create new)
    opt_outs: FrozenSet[str]      # "Calls"/"Texts" blocked, from the person or the phone number
    notes: Tuple[str, ...]
    flags: Tuple[str, ...]


def customer_from_row(row: Dict[str, str]) -> Customer:
    email, _ = norm.email(row["Email"])
    phone, _ = norm.phone(row["Phone"])
    return Customer(row["Customer ID"], row["Name"], (email,) if email else (),
                    (phone,) if phone else (), row["TCPA consent"], row["Opted out"])


def _blocked(opted_out: str) -> FrozenSet[str]:
    return {"All": frozenset({"Calls", "Texts"}), "Calls": frozenset({"Calls"}),
            "Texts": frozenset({"Texts"})}.get(opted_out, frozenset())


def _optout_note(customer: Customer) -> str:
    return f", who opted out of {customer.opted_out.lower()}" if customer.opted_out != "No" else ""


def _same_person(name: str, person: Person) -> str:
    """Compare a customer's full name with an incoming person: 'same', 'rename?', 'household', 'other'."""
    parts = name.lower().split()
    first, last = parts[0], parts[-1]
    p_first, p_last = person.first.lower().rstrip("."), person.last.lower()
    if last == p_last and first[:1] == p_first[:1]:
        return "same"
    if first == p_first:
        return "rename?"
    if last == p_last:
        return "household"
    return "other"


def identify(person: Person, customers: Tuple[Customer, ...]) -> Identity:
    """Match on email first, then phone. Phone matches link but never silently merge."""
    by_email = next((c for c in customers if set(c.emails) & set(person.emails)), None)
    by_phone = [c for c in customers if set(c.phones) & set(person.phones)]
    notes: List[str] = []
    flags: List[str] = []

    if by_email:
        blocks = _blocked(by_email.opted_out)
        kind = "email+phone" if by_email in by_phone else "email"
        if kind == "email" and person.phones and by_email.phones:
            notes.append(f"new phone {person.phones[0]} kept alongside {by_email.phones[0]} (not overwritten)")
        for other in by_phone:
            if other is not by_email:
                flags.append(f"phone also belongs to {other.name} ({other.customer_id}){_optout_note(other)}: review")
        return Identity(kind, by_email.customer_id, blocks, tuple(notes), tuple(flags))

    if by_phone:
        match = by_phone[0]
        relation = _same_person(match.name, person)
        if relation == "same":
            notes.append(f"email differs from file; matched {match.name} by phone")
            return Identity("phone: same person", match.customer_id, _blocked(match.opted_out), tuple(notes), ())
        label = {"rename?": "same first name, different last name (name change?)",
                 "household": "same last name: likely household member",
                 "other": "different name"}[relation]
        flags.append(f"phone matches {match.name} ({match.customer_id}){_optout_note(match)}, {label}: "
                     "linked for review, not merged")
        return Identity("phone: review", None, frozenset(), (), tuple(flags))

    return Identity("new", None, frozenset(), (), ())


@dataclass(frozen=True)
class Eligibility:
    call: bool
    autodial: bool
    text: bool
    reasons: Tuple[str, ...]


def eligibility(person: Person, identity: Identity) -> Eligibility:
    """Per-channel permission. Our opt-outs always beat a partner's consent."""
    c = person.consent
    reasons = [f"consent basis: {c.basis}"]
    has_phone = bool(person.phones)
    if not has_phone:
        reasons.append("no valid phone")
    call_ok = has_phone and (c.call is True or c.implied)
    if has_phone and not call_ok:
        reasons.append("no call consent captured")
    if "Calls" in identity.opt_outs:
        reasons.append("OPTED OUT of calls (on file): overrides partner consent")
        call_ok = False
    autodial = call_ok and c.autodial is True and not c.implied
    if call_ok and c.implied:
        reasons.append("implied consent: manual dial only, no autodial")
    text_consent = c.text is True or (c.text is None and bool(c.certificate_url))
    text = has_phone and text_consent
    if "Texts" in identity.opt_outs and text_consent:
        reasons.append("OPTED OUT of texts (on file): overrides partner's text consent")
        text = False
    elif has_phone and not text_consent:
        reasons.append("no text consent")
    return Eligibility(call_ok, autodial, text, tuple(reasons))
