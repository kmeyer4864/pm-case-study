"""Pure helpers that turn messy partner values into one canonical form.

Every function returns (value, problem) or just a value; none mutate inputs.
"""
from __future__ import annotations

import re
from typing import Optional, Tuple

US_STATES = {
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN",
    "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH",
    "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT",
    "VT", "VA", "WA", "WV", "WI", "WY",
}


def phone(raw: Optional[str]) -> Tuple[Optional[str], Optional[str]]:
    """Return (10-digit US phone, problem). Extensions are dropped (not dialable)."""
    if raw is None or str(raw).strip() == "":
        return None, "no phone"
    text = re.split(r"\s*(?:x|ext\.?)\s*\d+\s*$", str(raw), flags=re.I)[0]
    digits = re.sub(r"\D", "", text)
    if len(digits) == 11 and digits.startswith("1"):
        digits = digits[1:]
    if len(digits) != 10:
        return None, f"phone '{raw}' fails format check"
    return digits, None


def email(raw: Optional[str]) -> Tuple[Optional[str], Optional[str]]:
    if raw is None or str(raw).strip() == "":
        return None, "no email"
    value = str(raw).strip().lower()
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", value):
        return None, f"email '{raw}' is malformed"
    return value, None


def zipcode(raw) -> Tuple[Optional[str], Optional[str]]:
    if raw is None or str(raw).strip() == "":
        return None, "no zip"
    value = str(raw).strip()
    if not re.fullmatch(r"\d{5}", value):
        return None, f"zip '{raw}' is invalid"
    return value, None


def zip_from_text(text: Optional[str]) -> Optional[str]:
    """Pull a trailing 5-digit zip out of a free-text address."""
    if not text:
        return None
    found = re.findall(r"\b(\d{5})\b", text)
    return found[-1] if found else None


def price(raw) -> Tuple[Optional[int], Optional[int]]:
    """Return (low, high) in dollars from '$300,000', 260000, '400-450k', {min,max}."""
    if raw is None or raw == "":
        return None, None
    if isinstance(raw, dict):
        return raw.get("min"), raw.get("max")
    if isinstance(raw, (int, float)):
        return int(raw), int(raw)
    text = str(raw).lower().replace(",", "").replace("$", "").strip()
    match = re.fullmatch(r"(\d+(?:\.\d+)?)(k)?\s*-\s*(\d+(?:\.\d+)?)(k)?", text)
    if match:
        unit = 1000 if (match.group(2) or match.group(4)) else 1
        return int(float(match.group(1)) * unit), int(float(match.group(3)) * unit)
    match = re.fullmatch(r"(\d+(?:\.\d+)?)(k)?", text)
    if match:
        value = int(float(match.group(1)) * (1000 if match.group(2) else 1))
        return value, value
    return None, None


def intent(raw: Optional[str]) -> Optional[str]:
    """Map partner wording onto 'buy' / 'sell'; None when it can't be told."""
    if not raw:
        return None
    value = str(raw).strip().lower()
    if value in {"buy", "buyer", "purchase"}:
        return "buy"
    if value in {"sell", "seller", "sale"}:
        return "sell"
    return None


def split_name(full: Optional[str]) -> Tuple[str, str, bool]:
    """Split a single name field. Returns (first, last, looks_like_two_people)."""
    if not full:
        return "", "", False
    text = full.strip()
    multiple = bool(re.search(r"\s(and|&)\s", text, flags=re.I))
    parts = text.split()
    return parts[0], parts[-1], multiple
