"""Immutable records used throughout the pipeline."""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Optional, Tuple


@dataclass(frozen=True)
class Consent:
    call: Optional[bool]          # True = express consent, None = not stated
    autodial: Optional[bool]
    text: Optional[bool]
    basis: str                    # e.g. "certificate", "tcpa flag", "membership terms (implied)"
    certificate_url: Optional[str] = None
    implied: bool = False         # implied consent allows manual dialing only


@dataclass(frozen=True)
class Person:
    first: str
    last: str
    role: str                     # "primary" | "borrower" | "co_borrower"
    emails: Tuple[str, ...]
    phones: Tuple[str, ...]       # ranked, best first
    consent: Consent
    problems: Tuple[str, ...] = ()


@dataclass(frozen=True)
class Lead:
    """One standard lead record, whatever the source sent."""
    lead_id: str                  # ours
    source: str
    channel: str                  # "custom" | "standard JSON" | "standard form" | "own pages"
    source_ref: Optional[str]     # partner's ID
    received_at: str              # ISO UTC
    people: Tuple[Person, ...]
    intents: Tuple[Optional[str], ...]   # one entry per transaction; None = unknown
    zip: Optional[str]
    city: Optional[str]
    state: Optional[str]
    address: Optional[str]
    price_low: Optional[int]
    price_high: Optional[int]
    raw_file: str
    sale_zip: Optional[str] = None       # Harbrook purchase+sale: the home being sold
    sale_address: Optional[str] = None
    fee_unit: str = "lead"        # "lead" or "referral" (Harbrook)
    update_of: Optional[str] = None      # partner ref of the lead this updates
    update_kind: Optional[str] = None    # e.g. "status: pre_approved"
    page: Optional[str] = None
    attribution: Optional[str] = None
    problems: Tuple[str, ...] = ()
    extras: Tuple[Tuple[str, str], ...] = ()
    partner_contacts: Tuple[str, ...] = ()   # e.g. loan officer: stored, never dialed

    @property
    def primary(self) -> Person:
        return self.people[0]


@dataclass(frozen=True)
class Decision:
    """Everything decided about one person on one lead, with reasons."""
    lead_id: str
    source: str
    source_ref: Optional[str]
    person: str
    role: str
    match: str
    customer_id: Optional[str]
    call_eligible: bool
    autodial: bool
    text: bool
    route: str
    deals: Tuple[str, ...]
    credit: str
    fee: str
    reasons: Tuple[str, ...]
    flags: Tuple[str, ...] = ()
    concierge_ready: bool = False
    received_at: str = ""
    raw_file: str = ""
