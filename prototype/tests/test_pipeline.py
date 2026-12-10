"""Tests for the phase-1 pipeline. Run: python3 -I tests/test_pipeline.py /path/to/packet"""
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))
PACKET = Path(sys.argv.pop(1)) if len(sys.argv) > 1 else HERE.parent.parent / "packet"

from intake import normalize as norm  # noqa: E402
from intake.models import Consent, Person  # noqa: E402
from intake.rules import Customer, eligibility, identify  # noqa: E402
import run  # noqa: E402


class Normalize(unittest.TestCase):
    def test_phone_formats(self):
        for raw in ["(314) 555-0142", "314.555.0142", "+1 314 555 0142", "3145550142", "+13145550142"]:
            self.assertEqual(norm.phone(raw)[0], "3145550142")

    def test_phone_extension_dropped_and_empty(self):
        self.assertEqual(norm.phone("(314) 555-0199 x3")[0], "3145550199")
        self.assertIsNone(norm.phone("")[0])

    def test_zip_validation(self):
        self.assertIsNone(norm.zipcode("6313")[0])
        self.assertIsNone(norm.zipcode("631222")[0])
        self.assertEqual(norm.zipcode("63109")[0], "63109")

    def test_price_shapes(self):
        self.assertEqual(norm.price("$300,000"), (300000, 300000))
        self.assertEqual(norm.price("400-450k"), (400000, 450000))
        self.assertEqual(norm.price({"min": 1, "max": 2}), (1, 2))
        self.assertEqual(norm.price(None), (None, None))

    def test_two_people_in_one_name(self):
        self.assertTrue(norm.split_name("Bea and Carl Novak")[2])


def _person(first, last, email=None, phone=None, consent=None):
    return Person(first, last, "primary", (email,) if email else (), (phone,) if phone else (),
                  consent or Consent(True, True, True, "test"))


class Rules(unittest.TestCase):
    owen = Customer("C-1", "Owen Pruitt", ("owen.pruitt@example.com",), ("6025550159",), "Yes", "All")
    marcus = Customer("C-2", "Marcus Okafor", ("m@example.com",), ("3145550166",), "Yes", "No")

    def test_opt_out_found_by_phone_when_email_differs(self):
        ident = identify(_person("Owen", "Pruitt", "o.pruitt@example.com", "6025550159"), (self.owen,))
        self.assertEqual(ident.customer_id, "C-1")
        elig = eligibility(_person("Owen", "Pruitt", phone="6025550159"), ident)
        self.assertFalse(elig.call or elig.text or elig.autodial)

    def test_household_phone_links_but_does_not_merge(self):
        ident = identify(_person("Jen", "Okafor", "jen@example.com", "3145550166"), (self.marcus,))
        self.assertIsNone(ident.customer_id)
        self.assertTrue(any("household" in f for f in ident.flags))

    def test_implied_consent_is_manual_only(self):
        implied = Consent(None, False, None, "membership", implied=True)
        elig = eligibility(_person("A", "B", phone="3145550000", consent=implied), identify(
            _person("A", "B"), ()))
        self.assertTrue(elig.call)
        self.assertFalse(elig.autodial)

    def test_explicit_text_false_beats_certificate(self):
        c = Consent(True, True, False, "harbrook", certificate_url="https://cert")
        elig = eligibility(_person("J.", "Pike", phone="3145550191", consent=c), identify(_person("x", "y"), ()))
        self.assertFalse(elig.text)


class EndToEnd(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        _, cls.decisions, cls.rows, cls.alerts = run.run(PACKET)

    def by(self, person, source=None):
        return [d for d in self.decisions if d.person == person and (source is None or d.source == source)]

    def test_owen_pruitt_suppressed_no_fee(self):
        d = self.by("Owen Pruitt")[0]
        self.assertTrue(d.route.startswith("SUPPRESSED"))
        self.assertIn("none", d.fee)

    def test_keisha_grant_not_texted_despite_partner_consent(self):
        self.assertFalse(self.by("Keisha Grant")[0].text)

    def test_loan_officer_never_a_lead(self):
        self.assertFalse(any(d.person.startswith(("Marcus Ferris", "Alana Reed")) for d in self.decisions))

    def test_ruth_abernathy_linked_to_brightside_past_180_days(self):
        d = self.by("Ruth Abernathy")[0]
        self.assertIn("D-499004", d.route)
        self.assertIn("PENDING Partnerships rule", d.credit)
        self.assertIn("Brightside sent first", d.credit)
        self.assertIn("none", d.fee)

    def test_nestquote_status_updates_are_updates(self):
        updates = [d for d in self.decisions if d.source == "NestQuote" and d.role == "event"]
        self.assertEqual(len(updates), 2)
        self.assertTrue(any("high-intent" in d.route for d in updates))

    def test_harbrook_retries_are_idempotent(self):
        ignored = [d for d in self.decisions if d.source == "Harbrook" and d.route.startswith("ignored")]
        self.assertEqual(len(ignored), 2)   # one referral retry, one event retry

    def test_buyer_in_other_zip_flagged_not_decided(self):
        pike = self.by("J. Pike")[0]
        self.assertTrue(any("same transaction?" in f for f in pike.flags))
        self.assertTrue(pike.route.startswith("no new call"))   # his sale side is an active Brightside deal

    def test_iris_chen_one_call_two_deals(self):
        self.assertIn("same call", self.by("Iris Chen")[1].route)

    def test_derek_mills_resubmission_merged_without_second_fee(self):
        second = self.by("Derek Mills")[1]
        self.assertTrue(second.route.startswith("autodial"))
        self.assertIn("none", second.fee)

    def test_purchase_and_sale_referral_one_fee(self):
        theo = self.by("Theo Grant")[0]
        self.assertIn("once for the referral", theo.fee)

    def test_monitor_catches_known_incident_patterns(self):
        text = " ".join(a.message for a in self.alerts)
        self.assertIn("rename of 'phone'", text)          # HomeBase Sep 8
        self.assertIn("cash-offer-v3 has no consent", text)
        self.assertIn("MoveMate", " ".join(a.source for a in self.alerts))
        self.assertIn("exceed manual dial capacity", text)


if __name__ == "__main__":
    unittest.main(verbosity=1)
