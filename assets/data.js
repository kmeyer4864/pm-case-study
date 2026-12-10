// Auto-generated from prototype/out/decisions.json and analysis/data.json
window.TRIAL_DATA = {
  "prototype": {
    "decisions": [
      {
        "lead_id": "L-brightside_01",
        "source": "Brightside",
        "source_ref": "BCU-211971",
        "person": "Marisol Vega",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900001",
        "call_eligible": true,
        "autodial": false,
        "text": false,
        "route": "manual dial queue: Brightside",
        "deals": [
          "D-NEW900002 (buy, new)"
        ],
        "credit": "buy: Brightside",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: membership terms (implied: manual dial only)",
          "implied consent: manual dial only, no autodial",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T13:05:11Z",
        "raw_file": "1_partner_payloads/brightside/brightside_01.json"
      },
      {
        "lead_id": "L-nestquote_01",
        "source": "NestQuote",
        "source_ref": "NQ-128329",
        "person": "Jamie Rivera",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900003",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "autodial list: NestQuote",
        "deals": [
          "D-NEW900004 (buy, new)"
        ],
        "credit": "buy: NestQuote",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: consent certificate"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T14:10:22Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_01.json"
      },
      {
        "lead_id": "L-brightside_02",
        "source": "Brightside",
        "source_ref": "BCU-211974",
        "person": "Kevin Tran",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900005",
        "call_eligible": true,
        "autodial": false,
        "text": false,
        "route": "manual dial queue: Brightside",
        "deals": [
          "D-NEW900006 (sell, new)"
        ],
        "credit": "sell: Brightside",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: membership terms (implied: manual dial only)",
          "implied consent: manual dial only, no autodial",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T14:42:37Z",
        "raw_file": "1_partner_payloads/brightside/brightside_02.json"
      },
      {
        "lead_id": "L-movemate_01",
        "source": "MoveMate",
        "source_ref": "MM-40979",
        "person": "Hannah Ostrowski",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900007",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "digital concierge + email (not call-eligible)",
        "deals": [
          "D-NEW900008 (intent unknown, new)"
        ],
        "credit": "intent unknown: MoveMate",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: none captured",
          "no valid phone"
        ],
        "flags": [
          "no phone",
          "buy/sell not stated (moving quote)",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-09-30T15:02:37Z",
        "raw_file": "1_partner_payloads/movemate/movemate_01.txt"
      },
      {
        "lead_id": "L-keyrock_01",
        "source": "Keyrock",
        "source_ref": "KL-61172",
        "person": "Dana Whitfield",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-427929",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: Keyrock",
        "deals": [
          "D-NEW900009 (buy, new, returning customer: previous closed won deal D-492532 (repeat customers convert ~2\u00d7))"
        ],
        "credit": "buy: Keyrock",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T15:20:00Z",
        "raw_file": "1_partner_payloads/keyrock/keyrock_01.json"
      },
      {
        "lead_id": "L-keyrock_02",
        "source": "Keyrock",
        "source_ref": "KL-61174",
        "person": "Jen Okafor",
        "role": "primary",
        "match": "phone: review",
        "customer_id": "C-NEW900010",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: Keyrock",
        "deals": [
          "D-NEW900011 (buy, new)"
        ],
        "credit": "buy: Keyrock",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [
          "phone matches Marcus Okafor (C-452698), same last name: likely household member: linked for review, not merged"
        ],
        "concierge_ready": true,
        "received_at": "2026-09-30T15:48:00Z",
        "raw_file": "1_partner_payloads/keyrock/keyrock_02.json"
      },
      {
        "lead_id": "L-brightside_03",
        "source": "Brightside",
        "source_ref": "BCU-211979",
        "person": "Pete Lindgren",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900012",
        "call_eligible": true,
        "autodial": false,
        "text": false,
        "route": "manual dial queue: Brightside",
        "deals": [
          "D-NEW900013 (sell, new)"
        ],
        "credit": "sell: Brightside",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: membership terms (implied: manual dial only)",
          "implied consent: manual dial only, no autodial",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T16:18:02Z",
        "raw_file": "1_partner_payloads/brightside/brightside_03.json"
      },
      {
        "lead_id": "L-homebase_01",
        "source": "HomeBase",
        "source_ref": "HB-v1-51987",
        "person": "Glen Moody",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900014",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: HomeBase",
        "deals": [
          "D-NEW900015 (sell, new)"
        ],
        "credit": "sell: HomeBase",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [
          "no email",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-09-30T16:18:40Z",
        "raw_file": "1_partner_payloads/homebase/homebase_01.json"
      },
      {
        "lead_id": "L-homebase_02",
        "source": "HomeBase",
        "source_ref": "HB-v1-51989",
        "person": "Victor Nguyen",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-355937",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: HomeBase",
        "deals": [
          "D-NEW900016 (sell, new, returning customer: previous lost deal D-413337 (repeat customers convert ~2\u00d7))"
        ],
        "credit": "sell: HomeBase (earlier NestQuote deal D-413337 was lost)",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T17:02:44Z",
        "raw_file": "1_partner_payloads/homebase/homebase_02.json"
      },
      {
        "lead_id": "L-movemate_02",
        "source": "MoveMate",
        "source_ref": "MM-40984",
        "person": "Derek Mills",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900017",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "digital concierge + email (not call-eligible)",
        "deals": [
          "D-NEW900018 (intent unknown, new)"
        ],
        "credit": "intent unknown: MoveMate",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: none captured",
          "no valid phone"
        ],
        "flags": [
          "no phone",
          "buy/sell not stated (moving quote)",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-09-30T17:41:09Z",
        "raw_file": "1_partner_payloads/movemate/movemate_02.txt"
      },
      {
        "lead_id": "L-movemate_03",
        "source": "MoveMate",
        "source_ref": "MM-40985",
        "person": "Derek Mills",
        "role": "primary",
        "match": "email",
        "customer_id": "C-NEW900017",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: MoveMate",
        "deals": [
          "D-NEW900018 (intent unknown, merged: resubmission)"
        ],
        "credit": "n/a (merged)",
        "fee": "none: duplicate (current fee rule)",
        "reasons": [
          "intent unknown: same partner sent this person 11 min earlier \u2192 merged into D-NEW900018, new contact details added, no second deal or fee",
          "consent basis: call_consent=yes on form",
          "no text consent"
        ],
        "flags": [
          "buy/sell not stated (moving quote)",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-09-30T17:52:44Z",
        "raw_file": "1_partner_payloads/movemate/movemate_03.txt"
      },
      {
        "lead_id": "L-homebase_03",
        "source": "HomeBase",
        "source_ref": "HB-v2-51990",
        "person": "Ana Prado",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900019",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: HomeBase",
        "deals": [
          "D-NEW900020 (sell, new)"
        ],
        "credit": "sell: HomeBase",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T18:09:12Z",
        "raw_file": "1_partner_payloads/homebase/homebase_03.json"
      },
      {
        "lead_id": "L-web_01",
        "source": "Clever web",
        "source_ref": null,
        "person": "Megan Doyle",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-442353",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "no new call: owner of D-574411 notified",
        "deals": [
          "D-574411 (sell, linked)"
        ],
        "credit": "sell: source Clever web recorded on deal that had none",
        "fee": "none (own pages)",
        "reasons": [
          "sell: already an active deal D-574411 from internal concierge deal (no source), created 2026-09-02 (28 days ago) \u2192 linked, not dropped",
          "consent basis: checkbox on page"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T18:22:09Z",
        "raw_file": "2_clever_website_payloads/web_01.json"
      },
      {
        "lead_id": "L-movemate_04",
        "source": "MoveMate",
        "source_ref": "MM-40988",
        "person": "Yusuf Adeyemi",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900021",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "digital concierge + email (not call-eligible)",
        "deals": [
          "D-NEW900022 (intent unknown, new)"
        ],
        "credit": "intent unknown: MoveMate",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: none captured",
          "no valid phone"
        ],
        "flags": [
          "no phone",
          "buy/sell not stated (moving quote)",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-09-30T19:15:02Z",
        "raw_file": "1_partner_payloads/movemate/movemate_04.txt"
      },
      {
        "lead_id": "L-brightside_04",
        "source": "Brightside",
        "source_ref": "BCU-211989",
        "person": "Deb Haskins",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900023",
        "call_eligible": true,
        "autodial": false,
        "text": false,
        "route": "manual dial queue: Brightside",
        "deals": [
          "D-NEW900024 (buy, new)"
        ],
        "credit": "buy: Brightside",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: membership terms (implied: manual dial only)",
          "implied consent: manual dial only, no autodial",
          "no text consent"
        ],
        "flags": [
          "no zip",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-09-30T19:51:46Z",
        "raw_file": "1_partner_payloads/brightside/brightside_04.json"
      },
      {
        "lead_id": "L-nestquote_02",
        "source": "NestQuote",
        "source_ref": "NQ-128374",
        "person": "Caleb Ward",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900025",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "autodial list: NestQuote",
        "deals": [
          "D-NEW900026 (buy, new)"
        ],
        "credit": "buy: NestQuote",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: consent certificate"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T20:22:41Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_02.json"
      },
      {
        "lead_id": "L-nestquote_03",
        "source": "NestQuote",
        "source_ref": "NQ-128381",
        "person": "(update)",
        "role": "event",
        "match": "update",
        "customer_id": "C-503926",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "attached to existing deal (no new lead, no call)",
        "deals": [
          "D-576128"
        ],
        "credit": "unchanged",
        "fee": "none (update, not a new referral)",
        "reasons": [
          "status: touring for NQ-124769 \u2192 D-576128",
          "today this arrives as lead.created and is flagged a duplicate, then dropped",
          "zip now 37209: concierge flow can start"
        ],
        "flags": [],
        "concierge_ready": false,
        "received_at": "2026-09-30T21:05:13Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_03.json"
      },
      {
        "lead_id": "L-keyrock_03",
        "source": "Keyrock",
        "source_ref": "KL-61192",
        "person": "Ravi Menon",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900027",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: Keyrock",
        "deals": [
          "D-NEW900028 (buy, new)"
        ],
        "credit": "buy: Keyrock",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [
          "zip '6313' is invalid",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-09-30T21:37:00Z",
        "raw_file": "1_partner_payloads/keyrock/keyrock_03.json"
      },
      {
        "lead_id": "L-nestquote_04",
        "source": "NestQuote",
        "source_ref": "NQ-128386",
        "person": "Monica Reyes",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-443901",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "autodial list: NestQuote",
        "deals": [
          "D-NEW900029 (buy, new, returning customer: previous lost deal D-509918 (repeat customers convert ~2\u00d7))"
        ],
        "credit": "buy: NestQuote (earlier HomeBase deal D-509918 was lost)",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: consent certificate"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-09-30T21:40:12Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_04.json"
      },
      {
        "lead_id": "L-web_02",
        "source": "Clever web",
        "source_ref": null,
        "person": "Priyanka Shah",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900030",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "autodial list: Clever web",
        "deals": [
          "D-NEW900031 (buy, new)"
        ],
        "credit": "buy: Clever web",
        "fee": "none (own pages)",
        "reasons": [
          "consent basis: checkbox on page"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T01:14:51Z",
        "raw_file": "2_clever_website_payloads/web_02.json"
      },
      {
        "lead_id": "L-keyrock_04",
        "source": "Keyrock",
        "source_ref": "KL-61218",
        "person": "Jordan Pike",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-444315",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: Keyrock",
        "deals": [
          "D-NEW900032 (buy, new)"
        ],
        "credit": "buy: Keyrock",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T05:14:00Z",
        "raw_file": "1_partner_payloads/keyrock/keyrock_04.json"
      },
      {
        "lead_id": "L-movemate_05",
        "source": "MoveMate",
        "source_ref": "MM-41032",
        "person": "Bea Novak",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900033",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: MoveMate",
        "deals": [
          "D-NEW900034 (intent unknown, new)"
        ],
        "credit": "intent unknown: MoveMate",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: call_consent=yes on form",
          "no text consent"
        ],
        "flags": [
          "buy/sell not stated (moving quote)",
          "name field holds two people: 'Bea and Carl Novak'"
        ],
        "concierge_ready": true,
        "received_at": "2026-10-01T12:30:56Z",
        "raw_file": "1_partner_payloads/movemate/movemate_05.txt"
      },
      {
        "lead_id": "L-homebase_04",
        "source": "HomeBase",
        "source_ref": "HB-v2-52021",
        "person": "Robert Kim",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-451053",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: HomeBase",
        "deals": [
          "D-NEW900035 (buy, new, returning customer: previous lost deal D-517961 (repeat customers convert ~2\u00d7))"
        ],
        "credit": "buy: HomeBase",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T12:48:33Z",
        "raw_file": "1_partner_payloads/homebase/homebase_04.json"
      },
      {
        "lead_id": "L-nestquote_05",
        "source": "NestQuote",
        "source_ref": "NQ-128499",
        "person": "(update)",
        "role": "event",
        "match": "update",
        "customer_id": "C-475070",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "concierge alert: high-intent signal on existing deal",
        "deals": [
          "D-544380"
        ],
        "credit": "unchanged",
        "fee": "none (update, not a new referral)",
        "reasons": [
          "status: pre_approved for NQ-111782 \u2192 D-544380",
          "today this arrives as lead.created and is flagged a duplicate, then dropped",
          "zip now 64111: concierge flow can start"
        ],
        "flags": [],
        "concierge_ready": false,
        "received_at": "2026-10-01T13:12:07Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_05.json"
      },
      {
        "lead_id": "L-HHL-R-000201",
        "source": "Harbrook",
        "source_ref": "HHL-R-000201",
        "person": "Dana Whitfield",
        "role": "borrower",
        "match": "email+phone",
        "customer_id": "C-427929",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "no new call: owner of D-NEW900009 notified",
        "deals": [
          "D-NEW900009 (buy, linked)"
        ],
        "credit": "buy: PENDING Partnerships rule. Keyrock sent first (2026-09-30, deal active); Harbrook sent 2026-10-01",
        "fee": "POLICY QUESTION: Harbrook terms have no duplicate exclusion; $150 may still be owed",
        "reasons": [
          "buy: already an active deal D-NEW900009 from Keyrock, created 2026-09-30 (0 days ago) \u2192 linked, not dropped",
          "consent basis: per-person consent with certificate"
        ],
        "flags": [
          "stored, never dialed: Marcus Ferris (loan officer)"
        ],
        "concierge_ready": true,
        "received_at": "2026-10-01T14:05:12Z",
        "raw_file": "8_new_partner_spec/test_batch/harbrook_test_01.json"
      },
      {
        "lead_id": "L-brightside_05",
        "source": "Brightside",
        "source_ref": "BCU-212041",
        "person": "Leah Duarte",
        "role": "primary",
        "match": "phone: review",
        "customer_id": "C-NEW900036",
        "call_eligible": true,
        "autodial": false,
        "text": false,
        "route": "manual dial queue: Brightside",
        "deals": [
          "D-NEW900037 (buy, new)"
        ],
        "credit": "buy: Brightside",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: membership terms (implied: manual dial only)",
          "implied consent: manual dial only, no autodial",
          "no text consent"
        ],
        "flags": [
          "phone matches Leah Brooks (C-213865), same first name, different last name (name change?): linked for review, not merged"
        ],
        "concierge_ready": true,
        "received_at": "2026-10-01T14:09:30Z",
        "raw_file": "1_partner_payloads/brightside/brightside_05.json"
      },
      {
        "lead_id": "L-movemate_06",
        "source": "MoveMate",
        "source_ref": "MM-41038",
        "person": "Lena Fischer",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900038",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "digital concierge + email (not call-eligible)",
        "deals": [
          "D-NEW900039 (intent unknown, new)"
        ],
        "credit": "intent unknown: MoveMate",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: none captured",
          "no call consent captured",
          "no text consent"
        ],
        "flags": [
          "buy/sell not stated (moving quote)",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-10-01T14:48:20Z",
        "raw_file": "1_partner_payloads/movemate/movemate_06.txt"
      },
      {
        "lead_id": "L-web_03",
        "source": "Clever web",
        "source_ref": null,
        "person": "Terrence Hall",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900040",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "EXCEPTION: no usable contact path (ops queue)",
        "deals": [
          "D-NEW900041 (intent unknown, new)"
        ],
        "credit": "intent unknown: Clever web",
        "fee": "none (own pages)",
        "reasons": [
          "consent basis: none captured",
          "no call consent captured",
          "no text consent"
        ],
        "flags": [
          "no email",
          "no zip",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-10-01T15:03:27Z",
        "raw_file": "2_clever_website_payloads/web_03.json"
      },
      {
        "lead_id": "L-nestquote_06",
        "source": "NestQuote",
        "source_ref": "NQ-128516",
        "person": "Sam Cho",
        "role": "primary",
        "match": "email",
        "customer_id": "C-487868",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "autodial list: NestQuote",
        "deals": [
          "D-NEW900042 (sell, new)"
        ],
        "credit": "sell: NestQuote",
        "fee": "$150 if worked",
        "reasons": [
          "new phone 3145550109 kept alongside 3145550177 (not overwritten)",
          "consent basis: consent certificate"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T15:27:48Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_06.json"
      },
      {
        "lead_id": "L-homebase_05",
        "source": "HomeBase",
        "source_ref": "HB-v2-52027",
        "person": "Wes Garrity",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900043",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "autodial list: HomeBase",
        "deals": [
          "D-NEW900044 (buy, new)"
        ],
        "credit": "buy: HomeBase",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T15:55:47Z",
        "raw_file": "1_partner_payloads/homebase/homebase_05.json"
      },
      {
        "lead_id": "L-HHL-R-000202",
        "source": "Harbrook",
        "source_ref": "HHL-R-000202",
        "person": "Theo Grant",
        "role": "borrower",
        "match": "new",
        "customer_id": "C-NEW900045",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "autodial list: Harbrook",
        "deals": [
          "D-NEW900046 (buy, new)"
        ],
        "credit": "buy: Harbrook",
        "fee": "$150 once for the referral",
        "reasons": [
          "consent basis: per-person consent with certificate"
        ],
        "flags": [
          "target area zip missing (Charlotte, NC)",
          "concierge flow can't start: needs email + zip",
          "stored, never dialed: Alana Reed (loan officer)"
        ],
        "concierge_ready": false,
        "received_at": "2026-10-01T16:22:48Z",
        "raw_file": "8_new_partner_spec/test_batch/harbrook_test_02.json"
      },
      {
        "lead_id": "L-HHL-R-000202",
        "source": "Harbrook",
        "source_ref": "HHL-R-000202",
        "person": "Keisha Grant",
        "role": "co_borrower",
        "match": "email+phone",
        "customer_id": "C-391451",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "linked to borrower's deal: call only if borrower unreachable",
        "deals": [
          "on L-HHL-R-000202's deal(s)"
        ],
        "credit": "included in referral",
        "fee": "included in referral fee",
        "reasons": [
          "consent basis: per-person consent with certificate",
          "OPTED OUT of texts (on file): overrides partner's text consent"
        ],
        "flags": [
          "target area zip missing (Charlotte, NC)"
        ],
        "concierge_ready": false,
        "received_at": "2026-10-01T16:22:48Z",
        "raw_file": "8_new_partner_spec/test_batch/harbrook_test_02.json"
      },
      {
        "lead_id": "L-HHL-R-000202-SYNTHETIC-RETRY-retry",
        "source": "Harbrook",
        "source_ref": "HHL-R-000202",
        "person": "(retry)",
        "role": "delivery",
        "match": "n/a",
        "customer_id": null,
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "ignored: repeat delivery (idempotent; same response returned)",
        "deals": [],
        "credit": "unchanged",
        "fee": "none",
        "reasons": [
          "HHL-R-000202 already received"
        ],
        "flags": [],
        "concierge_ready": false,
        "received_at": "2026-10-01T16:23:05Z",
        "raw_file": "8_new_partner_spec/test_batch/harbrook_test_02.json"
      },
      {
        "lead_id": "L-brightside_06",
        "source": "Brightside",
        "source_ref": "BCU-212047",
        "person": "Corinne Ash",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900047",
        "call_eligible": true,
        "autodial": false,
        "text": false,
        "route": "manual dial queue: Brightside",
        "deals": [
          "D-NEW900048 (buy, new)"
        ],
        "credit": "buy: Brightside",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: membership terms (implied: manual dial only)",
          "implied consent: manual dial only, no autodial",
          "no text consent"
        ],
        "flags": [
          "zip '631222' is invalid",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-10-01T16:27:15Z",
        "raw_file": "1_partner_payloads/brightside/brightside_06.json"
      },
      {
        "lead_id": "L-nestquote_07",
        "source": "NestQuote",
        "source_ref": "NQ-128525",
        "person": "Iris Chen",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900049",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "autodial list: NestQuote",
        "deals": [
          "D-NEW900050 (sell, new)"
        ],
        "credit": "sell: NestQuote",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: consent certificate"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T16:40:19Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_07.json"
      },
      {
        "lead_id": "L-nestquote_08",
        "source": "NestQuote",
        "source_ref": "NQ-128526",
        "person": "Iris Chen",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-NEW900049",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "same call as L-nestquote_07 (one call, several deals)",
        "deals": [
          "D-NEW900051 (buy, new)"
        ],
        "credit": "buy: NestQuote",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: consent certificate"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T16:41:02Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_08.json"
      },
      {
        "lead_id": "L-nestquote_09",
        "source": "NestQuote",
        "source_ref": "NQ-128529",
        "person": "Brian Tate",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-440285",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "no new call: owner of D-506113 notified",
        "deals": [
          "D-506113 (buy, linked)"
        ],
        "credit": "buy: PENDING Partnerships rule. Keyrock sent first (2026-04-04, deal active); NestQuote sent 2026-10-01",
        "fee": "none: duplicate (current fee rule)",
        "reasons": [
          "buy: already an active deal D-506113 from Keyrock, created 2026-04-04 (180 days ago) \u2192 linked, not dropped",
          "consent basis: consent certificate"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T17:10:36Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_09.json"
      },
      {
        "lead_id": "L-homebase_06",
        "source": "HomeBase",
        "source_ref": "HB-v2-52030",
        "person": "Ruth Abernathy",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-433820",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "no new call: owner of D-499004 notified",
        "deals": [
          "D-499004 (sell, linked)"
        ],
        "credit": "sell: PENDING Partnerships rule. Brightside sent first (2026-03-19, deal active); HomeBase sent 2026-10-01",
        "fee": "none: duplicate (current fee rule)",
        "reasons": [
          "sell: already an active deal D-499004 from Brightside, created 2026-03-19 (196 days ago) \u2192 linked, not dropped",
          "consent basis: TCPA flag",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T17:36:21Z",
        "raw_file": "1_partner_payloads/homebase/homebase_06.json"
      },
      {
        "lead_id": "L-nestquote_10",
        "source": "NestQuote",
        "source_ref": "NQ-128533",
        "person": "Rob Kim",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900052",
        "call_eligible": true,
        "autodial": true,
        "text": true,
        "route": "autodial list: NestQuote",
        "deals": [
          "D-NEW900053 (buy, new)"
        ],
        "credit": "buy: NestQuote",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: consent certificate"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T17:48:50Z",
        "raw_file": "1_partner_payloads/nestquote/nestquote_10.json"
      },
      {
        "lead_id": "L-brightside_07",
        "source": "Brightside",
        "source_ref": "BCU-212052",
        "person": "Kofi Osei",
        "role": "primary",
        "match": "new",
        "customer_id": "C-NEW900054",
        "call_eligible": true,
        "autodial": false,
        "text": false,
        "route": "manual dial queue: Brightside",
        "deals": [
          "D-NEW900055 (buy, new)"
        ],
        "credit": "buy: Brightside",
        "fee": "$150 if worked",
        "reasons": [
          "consent basis: membership terms (implied: manual dial only)",
          "implied consent: manual dial only, no autodial",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T17:55:03Z",
        "raw_file": "1_partner_payloads/brightside/brightside_07.json"
      },
      {
        "lead_id": "L-keyrock_05",
        "source": "Keyrock",
        "source_ref": "KL-61225",
        "person": "Owen Pruitt",
        "role": "primary",
        "match": "phone: same person",
        "customer_id": "C-413491",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "SUPPRESSED: opted out of all contact",
        "deals": [
          "no deal created: lead recorded only"
        ],
        "credit": "none",
        "fee": "none: lead can't be worked (opted out)",
        "reasons": [
          "email differs from file; matched Owen Pruitt by phone",
          "opted out of all contact: lead stored for the record, nothing sent to dialer or texting",
          "consent basis: TCPA flag",
          "OPTED OUT of calls (on file): overrides partner consent",
          "no text consent"
        ],
        "flags": [],
        "concierge_ready": true,
        "received_at": "2026-10-01T18:02:00Z",
        "raw_file": "1_partner_payloads/keyrock/keyrock_05.json"
      },
      {
        "lead_id": "L-HHL-R-000203",
        "source": "Harbrook",
        "source_ref": "HHL-R-000203",
        "person": "J. Pike",
        "role": "borrower",
        "match": "phone: same person",
        "customer_id": "C-444315",
        "call_eligible": true,
        "autodial": true,
        "text": false,
        "route": "no new call: owner of D-510552 notified",
        "deals": [
          "D-NEW900056 (buy, new)",
          "D-510552 (sell, linked)"
        ],
        "credit": "buy: Harbrook; sell: PENDING Partnerships rule. Brightside sent first (2026-04-14, deal active); Harbrook sent 2026-10-01",
        "fee": "$150 once for the referral (2 deals)",
        "reasons": [
          "email differs from file; matched Jordan Pike by phone",
          "sell: already an active deal D-510552 from Brightside, created 2026-04-14 (170 days ago) \u2192 linked, not dropped",
          "consent basis: per-person consent with certificate",
          "no text consent"
        ],
        "flags": [
          "review: same person already has an active buy deal D-NEW900032 from Keyrock in zip 63119; same transaction?",
          "stored, never dialed: Marcus Ferris (loan officer)"
        ],
        "concierge_ready": true,
        "received_at": "2026-10-01T19:11:30Z",
        "raw_file": "8_new_partner_spec/test_batch/harbrook_test_03.json"
      },
      {
        "lead_id": "L-web_04",
        "source": "Clever web",
        "source_ref": null,
        "person": "Luis Herrera",
        "role": "primary",
        "match": "email+phone",
        "customer_id": "C-377886",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "digital concierge + email (not call-eligible)",
        "deals": [
          "D-NEW900057 (buy, new, returning customer: previous lost deal D-437468 (repeat customers convert ~2\u00d7))"
        ],
        "credit": "buy: Clever web (earlier MoveMate deal D-437468 was lost)",
        "fee": "none (own pages)",
        "reasons": [
          "consent basis: none captured",
          "no call consent captured",
          "no text consent"
        ],
        "flags": [
          "no zip",
          "area given as text: 'Tower Grove / Shaw'",
          "concierge flow can't start: needs email + zip"
        ],
        "concierge_ready": false,
        "received_at": "2026-10-01T19:40:02Z",
        "raw_file": "2_clever_website_payloads/web_04.json"
      },
      {
        "lead_id": "L-HHL-E-SYN-001",
        "source": "Harbrook",
        "source_ref": "HHL-E-SYN-001",
        "person": "(update)",
        "role": "event",
        "match": "update",
        "customer_id": "C-NEW900045",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "attached to existing deal (no new lead, no call)",
        "deals": [
          "D-NEW900046"
        ],
        "credit": "unchanged",
        "fee": "none (update, not a new referral)",
        "reasons": [
          "referral.target_area_changed for HHL-R-000202 \u2192 D-NEW900046",
          "today this arrives as lead.created and is flagged a duplicate, then dropped",
          "zip now 28203: concierge flow can start"
        ],
        "flags": [],
        "concierge_ready": false,
        "received_at": "2026-10-01T21:30:00Z",
        "raw_file": "prototype/fixtures/harbrook_events_SYNTHETIC.json"
      },
      {
        "lead_id": "L-HHL-E-SYN-001",
        "source": "Harbrook",
        "source_ref": "HHL-E-SYN-001",
        "person": "(update)",
        "role": "event",
        "match": "update",
        "customer_id": "C-NEW900045",
        "call_eligible": false,
        "autodial": false,
        "text": false,
        "route": "ignored: repeat delivery (idempotent; same response returned)",
        "deals": [
          "D-NEW900046"
        ],
        "credit": "unchanged",
        "fee": "none (update, not a new referral)",
        "reasons": [
          "HHL-E-SYN-001 already processed"
        ],
        "flags": [],
        "concierge_ready": false,
        "received_at": "2026-10-01T21:30:00Z",
        "raw_file": "prototype/fixtures/harbrook_events_SYNTHETIC.json"
      }
    ],
    "health": [
      {
        "source": "Brightside",
        "channel": "standard JSON",
        "new_leads": 7,
        "updates": 0,
        "autodial": 0,
        "manual": 7,
        "not_dialable": 0,
        "suppressed": 0,
        "linked_dupes": 0,
        "exceptions": 0,
        "concierge_ready": 5
      },
      {
        "source": "Clever web",
        "channel": "own pages",
        "new_leads": 4,
        "updates": 0,
        "autodial": 1,
        "manual": 0,
        "not_dialable": 2,
        "suppressed": 0,
        "linked_dupes": 1,
        "exceptions": 1,
        "concierge_ready": 2
      },
      {
        "source": "Harbrook",
        "channel": "custom",
        "new_leads": 3,
        "updates": 2,
        "autodial": 1,
        "manual": 0,
        "not_dialable": 0,
        "suppressed": 0,
        "linked_dupes": 2,
        "exceptions": 0,
        "concierge_ready": 2
      },
      {
        "source": "HomeBase",
        "channel": "custom",
        "new_leads": 6,
        "updates": 0,
        "autodial": 5,
        "manual": 0,
        "not_dialable": 0,
        "suppressed": 0,
        "linked_dupes": 1,
        "exceptions": 0,
        "concierge_ready": 5
      },
      {
        "source": "Keyrock",
        "channel": "custom",
        "new_leads": 5,
        "updates": 0,
        "autodial": 4,
        "manual": 0,
        "not_dialable": 0,
        "suppressed": 1,
        "linked_dupes": 0,
        "exceptions": 0,
        "concierge_ready": 4
      },
      {
        "source": "MoveMate",
        "channel": "standard form",
        "new_leads": 6,
        "updates": 0,
        "autodial": 2,
        "manual": 0,
        "not_dialable": 4,
        "suppressed": 0,
        "linked_dupes": 0,
        "exceptions": 0,
        "concierge_ready": 1
      },
      {
        "source": "NestQuote",
        "channel": "custom",
        "new_leads": 8,
        "updates": 2,
        "autodial": 6,
        "manual": 0,
        "not_dialable": 0,
        "suppressed": 0,
        "linked_dupes": 1,
        "exceptions": 0,
        "concierge_ready": 8
      }
    ],
    "alerts": [
      {
        "level": "warning",
        "source": "HomeBase",
        "message": "unexpected field 'phone_number' in 1_partner_payloads/homebase/homebase_01.json: looks like a rename of 'phone' (mapped via alias, check the partner's changelog)"
      },
      {
        "level": "info",
        "source": "HomeBase",
        "message": "HomeBase v1 still sending (v2 exists): two mappings to keep alive"
      },
      {
        "level": "critical",
        "source": "Clever web",
        "message": "page /lp/cash-offer-v3 has no consent capture: its leads can't be called"
      },
      {
        "level": "critical",
        "source": "Clever web",
        "message": "page /lp/agent-match has no consent capture: its leads can't be called"
      },
      {
        "level": "warning",
        "source": "Brightside",
        "message": "implied-consent leads (~90/business day) exceed manual dial capacity (60/day): needs an overflow rule"
      },
      {
        "level": "critical",
        "source": "Clever web",
        "message": "2 of 4 new leads can't reach the dialer (threshold 20%): routed to digital/email instead of vanishing"
      },
      {
        "level": "critical",
        "source": "Clever web",
        "message": "1 lead(s) with no usable contact path: in ops queue"
      },
      {
        "level": "critical",
        "source": "MoveMate",
        "message": "4 of 6 new leads can't reach the dialer (threshold 20%): routed to digital/email instead of vanishing"
      },
      {
        "level": "info",
        "source": "NestQuote",
        "message": "2 of 10 payloads were status updates sent as lead.created: handled as updates, not duplicates"
      }
    ]
  },
  "analysis": {
    "economics": [
      {
        "source": "NestQuote",
        "type": "Custom",
        "leads": 5400,
        "failure": 0.18,
        "conversion": 0.09,
        "rev_per_conv": 1800,
        "value_per_lead": 162,
        "monthly_rev": 874800,
        "lost_upper": 157464,
        "lost_lower": 94478
      },
      {
        "source": "Keyrock",
        "type": "Custom",
        "leads": 2400,
        "failure": 0.07,
        "conversion": 0.22,
        "rev_per_conv": 3200,
        "value_per_lead": 704,
        "monthly_rev": 1689600,
        "lost_upper": 118272,
        "lost_lower": 70963
      },
      {
        "source": "Brightside",
        "type": "Standard JSON",
        "leads": 2000,
        "failure": 0.02,
        "conversion": 0.12,
        "rev_per_conv": 3500,
        "value_per_lead": 420,
        "monthly_rev": 840000,
        "lost_upper": 16800,
        "lost_lower": 10080
      },
      {
        "source": "HomeBase",
        "type": "Custom",
        "leads": 1200,
        "failure": 0.09,
        "conversion": 0.12,
        "rev_per_conv": 2200,
        "value_per_lead": 264,
        "monthly_rev": 316800,
        "lost_upper": 28512,
        "lost_lower": 17107
      },
      {
        "source": "MoveMate",
        "type": "Standard form",
        "leads": 1800,
        "failure": 0.06,
        "conversion": 0.07,
        "rev_per_conv": 1500,
        "value_per_lead": 105,
        "monthly_rev": 189000,
        "lost_upper": 11340,
        "lost_lower": 6804
      },
      {
        "source": "Small partners",
        "type": "Standard form",
        "leads": 360,
        "failure": null,
        "conversion": 0.1,
        "rev_per_conv": 2000,
        "value_per_lead": 200,
        "monthly_rev": 72000,
        "lost_upper": null,
        "lost_lower": null
      },
      {
        "source": "Clever web",
        "type": "Own pages",
        "leads": 1600,
        "failure": null,
        "conversion": 0.14,
        "rev_per_conv": 3900,
        "value_per_lead": 546,
        "monthly_rev": 873600,
        "lost_upper": null,
        "lost_lower": null
      }
    ],
    "harbrook": [
      {
        "scenario": "Low (HomeBase-like)",
        "leads": 250,
        "conversion": 0.12,
        "rev_per_conv": 2200,
        "monthly_rev": 66000
      },
      {
        "scenario": "Mid (Brightside-like)",
        "leads": 250,
        "conversion": 0.12,
        "rev_per_conv": 3500,
        "monthly_rev": 105000
      },
      {
        "scenario": "High (Keyrock-like lender)",
        "leads": 250,
        "conversion": 0.22,
        "rev_per_conv": 3200,
        "monthly_rev": 176000
      },
      {
        "scenario": "Volume needed to match Keyrock revenue (at Keyrock value/lead)",
        "leads": 2400,
        "conversion": 0.22,
        "rev_per_conv": 3200,
        "monthly_rev": 1689600
      }
    ],
    "matches": [
      {
        "file": "nestquote_01.json",
        "source": "NestQuote",
        "name": "Jamie Rivera",
        "email": "jamie.rivera@example.com",
        "phone": "3145550184",
        "intent": "buy",
        "zip": "63118",
        "note": "status=new, related=None",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "nestquote_02.json",
        "source": "NestQuote",
        "name": "Caleb Ward",
        "email": "caleb.ward@example.com",
        "phone": "3145550113",
        "intent": "buy",
        "zip": "63116",
        "note": "status=new, related=None",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "nestquote_03.json",
        "source": "NestQuote",
        "name": "Tom Alvarez",
        "email": "tom.alvarez@example.com",
        "phone": "6155550148",
        "intent": "buy",
        "zip": "37209",
        "note": "status=touring, related=NQ-124769",
        "match": "Email + phone",
        "customer": "C-503926",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "NestQuote Buyer 37209 Active 2026-09-10"
        ]
      },
      {
        "file": "nestquote_04.json",
        "source": "NestQuote",
        "name": "Monica Reyes",
        "email": "monica.reyes@example.com",
        "phone": "3125550147",
        "intent": "buy",
        "zip": "60618",
        "note": "status=new, related=None",
        "match": "Email + phone",
        "customer": "C-443901",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "HomeBase Network Buyer 60618 Lost 2026-04-13"
        ]
      },
      {
        "file": "nestquote_05.json",
        "source": "NestQuote",
        "name": "Nina Castillo",
        "email": "nina.castillo@example.com",
        "phone": "8165550158",
        "intent": "buy",
        "zip": "64111",
        "note": "status=pre_approved, related=NQ-111782",
        "match": "Email + phone",
        "customer": "C-475070",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "NestQuote Buyer 64111 Active 2026-06-30",
          "MoveMate Buyer 64111 Active 2026-07-01"
        ]
      },
      {
        "file": "nestquote_06.json",
        "source": "NestQuote",
        "name": "Sam Cho",
        "email": "sam.cho@example.com",
        "phone": "3145550109",
        "intent": "sell",
        "zip": "63021",
        "note": "status=new, related=None",
        "match": "Email only (phone differs)",
        "customer": "C-487868",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "Keyrock Lending Buyer 63130 Active 2026-08-01"
        ]
      },
      {
        "file": "nestquote_07.json",
        "source": "NestQuote",
        "name": "Iris Chen",
        "email": "iris.chen@example.com",
        "phone": "3145550161",
        "intent": "sell",
        "zip": "63105",
        "note": "status=new, related=None",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "nestquote_08.json",
        "source": "NestQuote",
        "name": "Iris Chen",
        "email": "iris.chen@example.com",
        "phone": "3145550161",
        "intent": "buy",
        "zip": "63122",
        "note": "status=new, related=None",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "nestquote_09.json",
        "source": "NestQuote",
        "name": "Brian Tate",
        "email": "brian.tate@example.com",
        "phone": "9135550126",
        "intent": "buy",
        "zip": "66206",
        "note": "status=new, related=None",
        "match": "Email + phone",
        "customer": "C-440285",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "Keyrock Lending Buyer 66206 Active 2026-04-04"
        ]
      },
      {
        "file": "nestquote_10.json",
        "source": "NestQuote",
        "name": "Rob Kim",
        "email": "rob.kim@example.com",
        "phone": "7735550160",
        "intent": "buy",
        "zip": "60640",
        "note": "status=new, related=None",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "keyrock_01.json",
        "source": "Keyrock",
        "name": "Dana Whitfield",
        "email": "dana.whitfield@example.com",
        "phone": "3145550142",
        "intent": "buy",
        "zip": "63109",
        "note": "",
        "match": "Email + phone",
        "customer": "C-427929",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "Keyrock Lending Seller 63109 Closed won 2026-03-04"
        ]
      },
      {
        "file": "keyrock_02.json",
        "source": "Keyrock",
        "name": "Jen Okafor",
        "email": "jen.okafor@example.com",
        "phone": "3145550166",
        "intent": "buy",
        "zip": "63104",
        "note": "",
        "match": "Phone only, household / different person",
        "customer": "C-452698",
        "opted_out": "No",
        "email_only_rule_finds": false,
        "deals": [
          "MoveMate Buyer 63104 Active 2026-05-05"
        ]
      },
      {
        "file": "keyrock_03.json",
        "source": "Keyrock",
        "name": "Ravi Menon",
        "email": "ravi.menon@example.com",
        "phone": "3145550124",
        "intent": "buy",
        "zip": "6313",
        "note": "",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "keyrock_04.json",
        "source": "Keyrock",
        "name": "Jordan Pike",
        "email": "jordan.pike@example.com",
        "phone": "3145550191",
        "intent": "buy",
        "zip": "63119",
        "note": "",
        "match": "Email + phone",
        "customer": "C-444315",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "Brightside Credit Union Seller 63119 Active 2026-04-14"
        ]
      },
      {
        "file": "keyrock_05.json",
        "source": "Keyrock",
        "name": "Owen Pruitt",
        "email": "o.pruitt@example.com",
        "phone": "6025550159",
        "intent": "buy",
        "zip": "85018",
        "note": "",
        "match": "Phone only, same person likely",
        "customer": "C-413491",
        "opted_out": "All",
        "email_only_rule_finds": false,
        "deals": [
          "NestQuote Seller 85016 Closed won 2026-01-27"
        ]
      },
      {
        "file": "brightside_01.json",
        "source": "Brightside",
        "name": "Marisol Vega",
        "email": "marisol.vega@example.com",
        "phone": "3145550152",
        "intent": "buy",
        "zip": "63139",
        "note": "no consent field",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "brightside_02.json",
        "source": "Brightside",
        "name": "Kevin Tran",
        "email": "kevin.tran@example.com",
        "phone": "6365550110",
        "intent": "sell",
        "zip": "63303",
        "note": "no consent field",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "brightside_03.json",
        "source": "Brightside",
        "name": "Pete Lindgren",
        "email": "pete.lindgren@example.com",
        "phone": "3145550198",
        "intent": "sell",
        "zip": "63123",
        "note": "no consent field",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "brightside_04.json",
        "source": "Brightside",
        "name": "Deb Haskins",
        "email": "deb.haskins@example.com",
        "phone": "3145550175",
        "intent": "buy",
        "zip": null,
        "note": "no consent field",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "brightside_05.json",
        "source": "Brightside",
        "name": "Leah Duarte",
        "email": "leah.duarte@example.com",
        "phone": "6185550133",
        "intent": "buy",
        "zip": "62269",
        "note": "no consent field",
        "match": "Phone only, household / different person",
        "customer": "C-213865",
        "opted_out": "No",
        "email_only_rule_finds": false,
        "deals": [
          "Brightside Credit Union Seller 62221 Closed won 2024-09-15"
        ]
      },
      {
        "file": "brightside_06.json",
        "source": "Brightside",
        "name": "Corinne Ash",
        "email": "corinne.ash@example.com",
        "phone": "3145550129",
        "intent": "buy",
        "zip": "631222",
        "note": "no consent field",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "brightside_07.json",
        "source": "Brightside",
        "name": "Kofi Osei",
        "email": "kofi.osei@example.com",
        "phone": "9195550177",
        "intent": "buy",
        "zip": "27701",
        "note": "no consent field",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "homebase_01.json",
        "source": "HomeBase",
        "name": "Glen Moody",
        "email": null,
        "phone": "3145550156",
        "intent": "sell",
        "zip": "63116",
        "note": "v1",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "homebase_02.json",
        "source": "HomeBase",
        "name": "Victor Nguyen",
        "email": "victor.nguyen@example.com",
        "phone": "2155550121",
        "intent": "sell",
        "zip": "19125",
        "note": "v1",
        "match": "Email + phone",
        "customer": "C-355937",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "NestQuote Seller 19125 Lost 2025-09-05"
        ]
      },
      {
        "file": "homebase_03.json",
        "source": "HomeBase",
        "name": "Ana Prado",
        "email": "ana.prado@example.com",
        "phone": "3145550103",
        "intent": "sell",
        "zip": "63122",
        "address": null,
        "note": "v2",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "homebase_04.json",
        "source": "HomeBase",
        "name": "Robert Kim",
        "email": "robert.kim@example.com",
        "phone": "4045550137",
        "intent": "buy",
        "zip": "30307",
        "address": null,
        "note": "v2",
        "match": "Email + phone",
        "customer": "C-451053",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "HomeBase Network Buyer 30307 Lost 2026-05-01"
        ]
      },
      {
        "file": "homebase_05.json",
        "source": "HomeBase",
        "name": "Wes Garrity",
        "email": "wes.garrity@example.com",
        "phone": "7735550146",
        "intent": "buy",
        "zip": "60614",
        "address": null,
        "note": "v2",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "homebase_06.json",
        "source": "HomeBase",
        "name": "Ruth Abernathy",
        "email": "ruth.abernathy@example.com",
        "phone": "3145550139",
        "intent": "sell",
        "zip": "63118",
        "address": "9527 Utah Pl, St. Louis, MO 63118",
        "note": "v2",
        "match": "Email + phone",
        "customer": "C-433820",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "Brightside Credit Union Seller 63118 Active 2026-03-19"
        ]
      },
      {
        "file": "movemate_01.txt",
        "source": "MoveMate",
        "name": "Hannah Ostrowski",
        "email": "hannah.ostrowski@example.com",
        "phone": null,
        "intent": null,
        "zip": null,
        "note": "consent=none",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "movemate_02.txt",
        "source": "MoveMate",
        "name": "Derek Mills",
        "email": "derek.mills@example.com",
        "phone": null,
        "intent": null,
        "zip": null,
        "note": "consent=none",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "movemate_03.txt",
        "source": "MoveMate",
        "name": "Derek Mills",
        "email": "derek.mills@example.com",
        "phone": "3145550117",
        "intent": null,
        "zip": null,
        "note": "consent=yes",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "movemate_04.txt",
        "source": "MoveMate",
        "name": "Yusuf Adeyemi",
        "email": "yusuf.adeyemi@example.com",
        "phone": null,
        "intent": null,
        "zip": null,
        "note": "consent=none",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "movemate_05.txt",
        "source": "MoveMate",
        "name": "Bea and Carl Novak",
        "email": "bnovak@example.com",
        "phone": "3145550135",
        "intent": null,
        "zip": null,
        "note": "consent=yes",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "movemate_06.txt",
        "source": "MoveMate",
        "name": "Lena Fischer",
        "email": "lena.fischer@example.com",
        "phone": "3145550172",
        "intent": null,
        "zip": null,
        "note": "consent=none",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "web_01.json",
        "source": "Clever web",
        "name": "Megan Doyle",
        "email": "megan.doyle@example.com",
        "phone": "3145550162",
        "intent": "sell",
        "zip": null,
        "note": "/sell/home-value",
        "match": "Email + phone",
        "customer": "C-442353",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "Clever website Buyer 63111 Closed won 2026-04-09",
          "(internal) Seller 63110 Active 2026-09-02"
        ]
      },
      {
        "file": "web_02.json",
        "source": "Clever web",
        "name": "Priyanka Shah",
        "email": "priyanka.shah@example.com",
        "phone": "3145550188",
        "intent": "buy",
        "zip": "63108",
        "note": "/buy/st-louis",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "web_03.json",
        "source": "Clever web",
        "name": "Terrence Hall",
        "email": null,
        "phone": "3145550196",
        "intent": null,
        "zip": null,
        "note": "/lp/cash-offer-v3",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "web_04.json",
        "source": "Clever web",
        "name": "Luis Herrera",
        "email": "luis.herrera@example.com",
        "phone": "3145550105",
        "intent": "buy",
        "zip": null,
        "note": "/lp/agent-match",
        "match": "Email + phone",
        "customer": "C-377886",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "MoveMate Buyer  Lost 2025-10-30"
        ]
      },
      {
        "file": "harbrook_test_01.json",
        "source": "Harbrook",
        "name": "Dana Whitfield",
        "email": "dana.whitfield@example.com",
        "phone": "3145550142",
        "intent": "purchase",
        "zip": "63109",
        "note": "borrower",
        "match": "Email + phone",
        "customer": "C-427929",
        "opted_out": "No",
        "email_only_rule_finds": true,
        "deals": [
          "Keyrock Lending Seller 63109 Closed won 2026-03-04"
        ]
      },
      {
        "file": "harbrook_test_02.json",
        "source": "Harbrook",
        "name": "Theo Grant",
        "email": "theo.grant@example.com",
        "phone": "7045550121",
        "intent": "purchase",
        "zip": null,
        "note": "borrower",
        "match": "New",
        "customer": null,
        "opted_out": null,
        "email_only_rule_finds": false,
        "deals": []
      },
      {
        "file": "harbrook_test_02.json",
        "source": "Harbrook",
        "name": "Keisha Grant",
        "email": "keisha.grant@example.com",
        "phone": "7045550193",
        "intent": "purchase",
        "zip": null,
        "note": "co_borrower",
        "match": "Email + phone",
        "customer": "C-391451",
        "opted_out": "Texts",
        "email_only_rule_finds": true,
        "deals": [
          "Keyrock Lending Seller 28205 Closed won 2025-12-03"
        ]
      },
      {
        "file": "harbrook_test_03.json",
        "source": "Harbrook",
        "name": "J. Pike",
        "email": "jpike.home@example.com",
        "phone": "3145550191",
        "intent": "purchase_and_sale",
        "zip": "63122",
        "note": "borrower",
        "match": "Phone only, same person likely",
        "customer": "C-444315",
        "opted_out": "No",
        "email_only_rule_finds": false,
        "deals": [
          "Brightside Credit Union Seller 63119 Active 2026-04-14"
        ]
      }
    ],
    "deal_summary": {
      "Brightside Credit Union": {
        "Closed won": 2,
        "Lost": 1,
        "Active": 3
      },
      "HomeBase Network": {
        "Closed won": 1,
        "Lost": 3,
        "Active": 2
      },
      "Keyrock Lending": {
        "Closed won": 3,
        "Lost": 0,
        "Active": 4
      },
      "NestQuote": {
        "Closed won": 2,
        "Lost": 1,
        "Active": 2
      },
      "MoveMate": {
        "Closed won": 1,
        "Lost": 2,
        "Active": 2
      },
      "Clever website": {
        "Closed won": 2,
        "Lost": 0,
        "Active": 1
      },
      "(internal, no source)": {
        "Closed won": 0,
        "Lost": 0,
        "Active": 1
      }
    },
    "customer_count": 28,
    "deal_count": 33
  }
};
