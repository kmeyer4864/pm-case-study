// Auto-generated from decision-log.md
window.DECISION_LOG = [
  {
    "id": "001",
    "type": "DECISION",
    "title": "Treat the reasoning trail as a deliverable",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **When:** Session 1\n- **Context:** The brief judges \"the decisions you made, not on what tools produced the words,\" and the Loom asks for the least-certain decision.\n- **Decision:** Keep this log from the start, recording questions, paths, dead ends and confidence, so the final submission can show the thinking."
  },
  {
    "id": "002",
    "type": "EXPLORE",
    "title": "Full read of the packet",
    "who": "AI analysis",
    "who_bucket": "AI analysis",
    "confidence": "",
    "conf_code": "",
    "body": "- **When:** Session 1\n- **What was done:** Read all 8 parts and cross-referenced every payload against `customers.csv` / `deals.csv`.\n- **Result:** `findings.md`. Headline: every incident in the log (B1\u2013B5) has a live replay or near-miss in the sample payloads, and Harbrook (D1\u2013D9) introduces three things the current model can't represent: multiple people per referral, per-channel consent, and update events.\n- **Implication to test:** The problems look like they live in *what happens after a payload arrives* (matching, consent, dedupe, routing, no record of decisions), not only in *how it arrives*. If true, a standard endpoint alone (Q1) wouldn't fix most incidents. Not yet decided."
  },
  {
    "id": "003",
    "type": "DECISION",
    "title": "Don't pick a solution yet; narrow the problem first",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **When:** Session 1, after the candidate's own full read of the packet\n- **Context:** I offered three framings for Q1 (conform / keep custom / normalize at the edge) and asked for a reaction.\n- **Decision:** Declined to choose. First inventory every problem in the packet and separate the core problem from smaller or unrelated ones, \"so we can stay focused.\"\n- **Why it matters:** Avoids solving the loudest symptom (Harbrook in 4 weeks) instead of the leadership question.\n- **Output:** `problem-inventory.md` (Tier 1 core P1\u2013P4, Tier 2 adjacent A1\u2013A7, Tier 3 out of scope)"
  },
  {
    "id": "004",
    "type": "QUESTION",
    "title": "Is Harbrook's \"biggest lender\" potential real? (H1)",
    "who": "Candidate (hypothesis); AI analysis (numbers)",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Candidate's reasoning:** Partnerships calls Harbrook potentially the biggest lender, but the estimate is ~250/mo. \"It's not uncommon for sales to overhype partner potential to get deals done.\"\n- **What the numbers say:** 250/mo is ~10% of Keyrock's 2,400. At Keyrock-quality leads Harbrook \u2248 $176k/mo vs Keyrock $1.69M. Needs ~10\u00d7 volume to match (visuals \u00a73).\n- **Counterpoints found:** every Harbrook referral is pre-approved (likely higher intent), and one $150 fee can cover two deals, so value per referral could beat Keyrock's.\n- **Status:** OPEN. Follow-up question for Rachel: is 250 a launch-month figure, what's the ramp, and what's \"biggest\" based on?\n- **Why it matters:** It decides how much custom effort Harbrook justifies (feeds H2)."
  },
  {
    "id": "005",
    "type": "QUESTION",
    "title": "Should custom work be reserved for partners above a value threshold? (H2, H5)",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Candidate's idea:** Size partners accurately. Only do expensive custom work for big ones. Small partners use the standard endpoint or a low-effort trial path that lets them prove volume, conversion and value before we invest.\n- **Evidence gathered:** value per lead varies ~7\u00d7 across sources ($105 MoveMate \u2192 $704 Keyrock). NestQuote is the biggest by volume but a Keyrock lead is worth ~4\u00d7 a NestQuote lead, so the threshold must be on *value*, not volume (visuals \u00a71).\n- **Tension surfaced (AI analysis):** a threshold controls how much *we* invest. It can't make a partner conform: Harbrook sends one format to 30+ partners and won't change at any size. And today's standard endpoint drops consent, so \"small partners use the standard endpoint\" inherits the Brightside problem.\n- **Status:** OPEN. Strong candidate for a tiering policy; needs a definition of \"value\" and the trial path design."
  },
  {
    "id": "006",
    "type": "QUESTION",
    "title": "Is the real cost of custom integrations upkeep rather than build? (H3)",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Candidate's reasoning:** The bigger problem may be partners changing things on their side and causing failures that go unnoticed, not the upfront work.\n- **Evidence for:** HomeBase renamed `phone` \u2192 `phone_number` with no notice; leads stuck from Saturday to Tuesday, found by accident. HomeBase still runs v1 + v2 at once.\n- **Evidence against / complicating:** only 1 of 5 incidents is partner drift. Two (MoveMate missing phone, Brightside consent) happened on the **standard** endpoint. NestQuote's is a design misunderstanding (events as leads). Keyrock's is shared matching logic.\n- **Gap found:** the packet gives **no effort figures** for building or maintaining an integration, only Dev's \"custom integrations take time.\" I had expected it might be in there; it isn't.\n- **Status:** PARTLY SUPPORTED. Refined reading: the common thread across all 5 incidents is *silent failure*, regardless of integration type. Ask Dev for hours per build and per incident."
  },
  {
    "id": "007",
    "type": "QUESTION",
    "title": "Would monitoring, alerts and automated nightly tests catch problems faster for less effort? (H4)",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Evidence:** every incident (B1\u2013B5) was silent and found by a person days to weeks later. Detection alone would have shortened each one; three of them (HomeBase, MoveMate, NestQuote) would show up as a spike in \"arrived but not dialable\" for one source.\n- **Status:** SUPPORTED by the packet. Note it is a detection fix, not a prevention fix: it doesn't stop a wrong decision (B2 opt-out, C2 missed dupe) that looks like success."
  },
  {
    "id": "008",
    "type": "EXPLORE",
    "title": "How different are the payloads really? Is there a common denominator? (H6)",
    "who": "Candidate (question); AI analysis (comparison)",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Candidate's reasoning:** If all partners share a common core that's all we need to work a lead, we could standardize on our end instead of requiring partners to.\n- **Result:** every source sends a version of the same ~8 facts. Differences split into *cosmetic* (renames, nesting, formats; config could absorb them) and *semantic* (update events, multiple people, multiple intents, per-channel consent). The semantic list is short and recurs across partners. Harbrook is the most complex payload but the best-behaved (only source with explicit autodial + text consent, stable IDs, idempotent retries). Our standard endpoint is *narrower* than what partners send. See `problem-inventory.md` \u00a7 Payload comparison; visuals \u00a74.\n- **Status:** SUPPORTED. Points toward \"we standardize at the edge\" without deciding it."
  },
  {
    "id": "009",
    "type": "EXPLORE",
    "title": "Who in the sample is already a customer?",
    "who": "AI analysis (script: `analysis/analyze.py`)",
    "who_bucket": "AI analysis",
    "confidence": "",
    "conf_code": "",
    "body": "- **Result:** 18 of 42 people match an existing customer (sample is curated; production ~8%). Email-only matching misses 4, including Owen Pruitt (opted out of **all** contact) and J. Pike via Harbrook. Phone matching also catches 2 household or ambiguous cases (Jen/Marcus Okafor, Leah Duarte/Brooks). Implication: phone should **link and flag**, not auto-merge.\n- **Status:** Finding. Feeds Q3."
  },
  {
    "id": "010",
    "type": "EXPLORE",
    "title": "Brief website re-checked",
    "who": "Candidate asked to comb everything, including the case-study site",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Result:** the website adds nothing to the packet beyond the framing: the leadership question and the problem statement \"some customers are not called when expected and others are called more than expected.\" No effort or growth figures there either."
  },
  {
    "id": "011",
    "type": "QUESTION",
    "title": "Where do \"pre-approved\" and \"one fee covers two deals\" come from?",
    "who": "Candidate challenged two claims of mine",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Answer:** \"Pre-approved\" is stated: the Harbrook spec says a referral opens \"when a borrower is pre-approved and opts in to an agent referral.\" (Keyrock, by contrast, sends \"as soon as the loan application is in\": earlier in the funnel.) \"One fee covers two deals\" is **my inference, not stated**. The spec says the $150 fee is \"per **referral** you work,\" and a referral can be `purchase_and_sale`. Clever today creates one deal per side and pays per lead. So one fee for a buy + sell deal is a logical consequence, not something the spec says.\n- **Lesson kept:** label inferences as inferences in the submission."
  },
  {
    "id": "012",
    "type": "ASSUMPTION",
    "title": "Harbrook's ~250/mo is its real run-rate, not a trial volume",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "M",
    "conf_code": "M",
    "body": "- **Assumption:** 250/mo is roughly Harbrook's realistic size for us and grows with their business. It isn't an intentionally low trial volume. \"Could become our biggest lender\" is the kind of optimism sales uses to get deals done. In real life, validate with Rachel.\n- **Supporting detail found:** the 250 figure comes from **Harbrook's own spec** (\"about 250 new referrals a month at launch\"), not from Rachel. The number is the partner's; the \"biggest\" extrapolation is ours. \"At launch\" leaves room for growth.\n- **Would change if:** Rachel shows a committed ramp (e.g. 1,000+/mo within two quarters) or that Harbrook will assign us more markets."
  },
  {
    "id": "013",
    "type": "QUESTION",
    "title": "What's in it for partners? Does it differ by partner?",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **What the packet states:** only money. $150 per lead we work that isn't flagged a duplicate, the same for every partner. Harbrook: $150 per referral. Keyrock cares enough to dispute its payout over duplicates. Revenue figures are \"after partner fees,\" so fees reduce our revenue.\n- **What it doesn't state (inferred from payload content, label as assumption):** lenders (Keyrock, Harbrook) want borrowers to find a home so the loan closes. HomeBase looks like an agent referral network (`referring_agent`, out-of-market clients). NestQuote looks like a home-search portal. MoveMate is a moving-quote site. Brightside offers referrals as a member benefit.\n- **Why it matters:** (a) partners have little reason to do integration work for a flat $150, which supports 014; (b) payout fairness and speed are the partner-experience levers; (c) Harbrook routes by \"the referral partner covering that market,\" so our volume may depend on markets covered and how well we perform, not just Harbrook's growth.\n- **Status:** OPEN. Added to Rachel's questions."
  },
  {
    "id": "014",
    "type": "DECISION",
    "title": "Reject the AI core-problem statement; reframe around owning integration and fixing downstream first",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "H (set in 019)",
    "conf_code": "H",
    "body": "- **Reasoning, in the candidate's words (condensed):**\n  - \"Custom vs standard\" isn't the real choice, and those aren't the only two options for an ambitious plan to double leads with many new partners.\n  - The standard endpoint pushes work onto partners \u2192 long delays and waiting. Harbrook took that off the table, so a custom integration is a given; the only question is **where it sits in priority**.\n  - Worse case: Harbrook *agrees* to our endpoint, and we're one of their 30 partners waiting in their queue. Keep the solution in our hands rather than waiting on others.\n  - Even if partners did conform, the standard endpoint doesn't solve the downstream issues.\n  - So the only cost of custom is the upfront build. Investing in tests, planning and anticipating downstream failures recovers revenue from existing partners now, cuts triage for the whole team, improves partner experience, **and** frees the one integrations engineer for more custom integrations. \"Win win win.\"\n- **Evidence that supports it:** 2 of 5 incidents were on the standard endpoint; the standard endpoint has no consent field; intake failures cost ~$200\u2013330k/mo vs Harbrook's $66\u2013176k/mo at the assumed size (`scenarios.md`).\n- **AI pushback recorded (for the candidate to weigh):** (1) freed engineering time gets used up again if every custom integration stays bespoke code, since build and upkeep both scale with partner count. \"We absorb the format\" works best if mapping becomes config rather than new code each time. (2) Tests and alerts catch leads that silently fail; they don't catch wrong decisions that look like success (calling an opted-out customer, missing a cross-partner dupe). Those need shared rules. (3) Harbrook has a fixed 4-week date and needs multi-contact, per-channel consent and update events. These are the same capabilities downstream needs, so Harbrook could be the vehicle rather than the competitor (Q13)."
  },
  {
    "id": "015",
    "type": "ASSUMPTION",
    "title": "Maintenance and downstream triage cost more than upfront integration builds",
    "who": "Candidate (asked whether it's reasonable)",
    "who_bucket": "Candidate",
    "confidence": "M",
    "conf_code": "M",
    "body": "- **Assessment (AI):** reasonable, with an honest caveat. The packet has no hours. Under labeled assumptions (`scenarios.md`) builds and incidents are the same order of magnitude today. The structural argument holds without Dev's numbers: builds scale with *number of partners*; incidents scale with *partners \u00d7 volume*, so doubling volume grows maintenance faster. Ops evidence is concrete: ~8.7 hrs/mo of ops time; one incident can use up a month's budget.\n- **Would change if:** Dev says builds take months each **and** incidents take only hours. Then priority shifts to making builds faster. **Loom candidate.**"
  },
  {
    "id": "016",
    "type": "DECISION",
    "title": "Proceed without waiting on Rachel or Dev; use scenarios",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **Decision:** Keep working regardless of their answers. Run scenarios on (a) Harbrook smaller or larger than claimed, (b) integration builds cheaper or dearer than Dev implies, (c) upfront vs maintenance. Defer the \"assume vs list as open\" presentation decision until we see whether the answers would change anything.\n- **Output:** `scenarios.md` (2\u00d72: direction holds in 3 of 4 quadrants; closest to flipping = big Harbrook + expensive builds). `questions-for-stakeholders.md`."
  },
  {
    "id": "017",
    "type": "QUESTION",
    "title": "What do we pay each partner?",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Answer (stated):** Clever pays the **same $150 to every partner** for each lead it works that isn't flagged as a duplicate. Own pages pay no fee. Harbrook is also $150, but **per referral** rather than per lead.\n- **What differs is the unit:** one Harbrook referral can carry a co-borrower and a buy + a sell, for one fee (inference, see 011).\n- **New gap found:** Harbrook's terms say \"per referral you work\" with **no duplicate exclusion**. If Harbrook sends someone already in our system (Dana Whitfield, J. Pike in the test batch), do we still owe $150? \u2192 added to Rachel's questions.\n- **Derived (AI interpretation, assumes the fee is paid on every non-dupe lead and \"worked\" \u2248 arrived):** fee cost per *converted* lead = $150 \u00f7 conversion. NestQuote \u2248 $1,667, MoveMate \u2248 $2,143, Brightside/HomeBase \u2248 $1,250, Keyrock \u2248 $682. A flat fee costs far more per closed customer for low-converting partners. Relevant to H2 (sizing partners by value). \"Worked\" isn't defined in the packet, so this is an interpretation."
  },
  {
    "id": "018",
    "type": "ASSUMPTION",
    "title": "Harbrook may convert better than other partners because referrals are pre-approved",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "M (direction of effect); L (size of effect)",
    "conf_code": "M",
    "body": "- **Acknowledgement:** Harbrook is unusual. Every referral is already pre-approved (spec), later in the buying process than Keyrock (sent when the application is in) or NestQuote/MoveMate (browsing or quote forms). That could mean higher conversion. Harbrook is also the only source with explicit autodial + text consent, so its leads are the easiest to reach inside the 5-minute window, where speed matters most.\n- **Would more clarity change the approach? (AI analysis):** No. It doesn't change *whether* we build it (Harbrook won't change format; a custom integration is a given) and only slightly changes priority. At 250/mo, Harbrook revenue only passes the **low end** of today's intake-failure losses ($200k/mo) if conversion is \u2265 ~25% at $3,200/conversion (Keyrock is 22%). It needs ~41% to pass the high end ($330k). So pre-approval would have to make Harbrook far better than our best lender to overturn the downstream-first direction. It can only strengthen the case for building Harbrook well.\n- **Related evidence:** NestQuote already sends a \"pre_approved\" signal (nestquote_05), but it arrives as a new `lead.created`, gets flagged a duplicate, and nobody follows up. Today we drop exactly the high-intent signal this entry values."
  },
  {
    "id": "019",
    "type": "DECISION",
    "title": "Confidence in the reframing (014): High",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Note added after 021:** the revised Harbrook math makes Harbrook roughly equal in value to the intake-failure fixes at the assumed size, not clearly smaller. The reframing's core arguments don't depend on that comparison: keep integration in our hands, the standard endpoint doesn't fix downstream, freed engineering time. Only the supporting line \"downstream is more valuable than Harbrook\" weakens, to \"comparable today, growing with volume.\""
  },
  {
    "id": "020",
    "type": "DECISION",
    "title": "Harbrook and downstream work are separate tracks, prioritized by value",
    "who": "Candidate, after asking whether AI saw anything tying them together",
    "who_bucket": "Candidate",
    "confidence": "superseded by 023 (candidate chose sequencing: downstream first)",
    "conf_code": "",
    "body": "- **Decision:** Treat them as two tracks with their own priorities, set by the value of each.\n- **AI input on how they're related (for the candidate to weigh, not a decision):** Harbrook's referrals go through the same shared rules the downstream track fixes. All 3 test referrals touch someone already in our system:\n  - test_01 Dana Whitfield: Keyrock sent her the day before \u2192 duplicate and credit rule\n  - test_02 Keisha Grant (co-borrower): Harbrook says text OK, she opted out of texts \u2192 opt-out must override partner consent\n  - test_03 J. Pike: different email, same phone and house as an active Brightside deal \u2192 phone-based matching\n  If Harbrook goes live on today's rules: J. Pike becomes a new customer, Dana is called twice and possibly paid for twice, and Keisha could be texted. Harbrook's update events have the same new-vs-update problem as NestQuote (B1).\n  **Suggested middle ground:** keep separate tracks for staffing and priority, but make Harbrook's go-live depend on the few shared rules it touches (opt-out on phone, opt-out beats partner consent, events update rather than create). Or accept the gaps for launch and say so."
  },
  {
    "id": "021",
    "type": "REVISED",
    "title": "Harbrook sizing, priced per referral (supersedes the numbers in 004 and 018)",
    "who": "Candidate asked to redo the math with the per-referral fee; AI analysis",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Change:** $150 once per referral; a purchase+sale referral = two transactions; co-borrower adds no fee. Other partners' revenue figures are after fees, so they're grossed up (+ $150 \u00f7 conversion) to compare like for like.\n- **Result at 250/mo:** low $87k \u00b7 base $246k \u00b7 high $399k per month (was $66k\u2013$176k). Base = Keyrock's 22% conversion with the test batch's 1-in-3 purchase+sale mix. Break-even vs intake-failure losses: \u2265 ~18% conversion passes $200k, \u2265 ~29% passes $330k.\n- **What it changes:** Harbrook is about as valuable as fixing intake failures today, not smaller. The case for downstream-first now rests on: losses grow with volume (~$400\u2013660k/mo at 2\u00d7), downstream fixes protect Harbrook's own revenue (020), and compliance and payout risk aren't in the dollar figures.\n- **Assumptions to state in the submission:** the gross-up reading of \"after partner fees\"; the sale side converting at the buy-side rate; purchase+sale share taken from a 3-referral sample.\n- **Output:** `scenarios.md` Unknown 1 rewritten; visuals \u00a73 redrawn, Harbrook removed from \u00a71 (not comparable per lead)."
  },
  {
    "id": "022",
    "type": "EXPLORE",
    "title": "Can we infer whether pre-approved referrals convert higher?",
    "who": "Candidate asked; AI analysis",
    "who_bucket": "Candidate",
    "confidence": "M that it's \u2265 Keyrock; L on how much higher.",
    "conf_code": "M",
    "body": "- **Inference from the packet's own numbers:** conversion rises with how far along the buyer is when we get them:\n  - browsing / quote forms: MoveMate 7%, NestQuote 9%\n  - member or agent referral: Brightside 12%, HomeBase 12%\n  - loan application in: Keyrock **22%**\n  - pre-approved **and** opted in to an agent referral: Harbrook, unknown\n  Harbrook sits one step later than Keyrock on every count, so **\u2265 22% is a reasonable base**. 30% is a plausible upside.\n- **Supporting factors:** explicit autodial + text consent means Harbrook leads can always be called inside the 5-minute window (other sources lose 30\u201360% when late); `preapproval_amount` supplies the price the concierge flow needs.\n- **Dragging factors:** `target_area.postalCode` is often null at open, and the concierge flow can't start without a zip; `on_hold` and `withdrawn` events show some pre-approvals fall through; the referral only opens if the borrower opts in.\n- **Not evidence:** the test batch's overlap with existing customers (all 3) is a curated sample. Repeat customers convert ~2\u00d7, but production overlap is ~8%.\n- **General knowledge, not packet:** pre-approved buyers are generally closer to transacting. Label it that way if used."
  },
  {
    "id": "023",
    "type": "DECISION",
    "title": "Fix downstream first, then onboard Harbrook (\"plug the holes before filling the bucket\")",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "M (set in 026)",
    "conf_code": "M",
    "body": "- **Reasoning (candidate's words, condensed):** Even optimistic Harbrook assumptions put it at about the value of fixing the downstream issues. If Harbrook goes first, it inherits all of them. \"I always like to plug the holes in the bucket before filling it up with more water.\"\n- **AI precision note:** it's Harbrook's *base* case (~$246k) that roughly equals the loss range; the *high* case ($399k) exceeds it. The decision still holds on the other grounds: Harbrook would inherit the problems, losses double with volume, and compliance risk isn't in the dollar figures.\n- **What would change the candidate's mind:**\n  1. The fixes take long enough to put the Harbrook deal at risk (4-week go-live, leadership watching).\n  2. A real urgency to add more partners.\n- **Open tension:** Harbrook's 4-week date is fixed, so \"downstream first\" only works if the needed fixes fit before go-live, or if Harbrook can slip without damage (Q14). **Strong Loom candidate**: the decision with a real deadline attached, and a clear \"what would change my mind.\""
  },
  {
    "id": "024",
    "type": "DECISION",
    "title": "Don't put weight on the test referrals matching existing customers",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **Reasoning:** That all 3 Harbrook test referrals touch existing customers is likely coincidence or an artifact of how the packet was built, not a signal about Harbrook.\n- **AI note:** agreed for *frequency*; the dependency argument doesn't need the sample. Using production rates (~8% email match, +~3% via phone, ~3% cross-partner), roughly **20\u201335 of Harbrook's ~250 monthly referrals** would hit an existing customer anyway. Cite production rates, not the sample, in the submission."
  },
  {
    "id": "025",
    "type": "DECISION",
    "title": "More support for downstream first (adds to 023)",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **Argument 1: no quieter window is coming.** A pipeline of partners is lined up: Rachel's \"first of several\" (2 more lenders and a referral network in late-stage talks), and 3\u20134 new partners expected this quarter and next (\u00a76). Each new partner pours more water into the same leaky bucket, and there's no reason to expect a calmer moment to fix it later.\n- **Argument 2: costs missing from the dollar comparison.** Labor: engineering debugging and patching, ops triage on 2 hrs/week, concierge working stuck leads by hand (HomeBase leads emailed manually for 3 days, the 112 untouched MoveMate leads). Experience: partners disputing payouts (Keyrock), customers called twice or not at all, compliance escalations (opt-out texted, Brightside autodialed).\n- **AI note (a reviewer may raise this):** the pipeline in argument 1 is the same thing behind the candidate's second \"what would change my mind\" condition in 023 (urgency to add partners). Same fact, two readings: \"the queue is why we fix now\" vs \"the queue is why we can't pause.\" Worth stating head-on in the proposal: fixing now is what lets the queue be onboarded without each partner adding new failures."
  },
  {
    "id": "026",
    "type": "DECISION",
    "title": "Confidence in \"downstream first\" (023): Medium",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Why medium:** the firm 4-week Harbrook deadline. The candidate believes all the problems could be solved in that time; 027 tests that belief."
  },
  {
    "id": "027",
    "type": "EXPLORE",
    "title": "Draft ranked and sized downstream fix list",
    "who": "AI draft at candidate's request; the candidate will cut and reorder it",
    "who_bucket": "AI analysis",
    "confidence": "",
    "conf_code": "",
    "body": "- **Output:** `fix-list.md`. 10 items (F1\u2013F10, F10 = Harbrook itself), ranked by compliance risk, then revenue per engineer-day, then Harbrook dependency. 3 policy decisions owned outside engineering (credit rule, Brightside overflow, opt-out precedence).\n- **Feasibility finding (sizes assumed, not from packet):** one engineer has ~15\u201318 days before go-live. Everything = 40\u201371 days; Harbrook plus the fixes it depends on = 19\u201333. **The candidate's belief that it all fits in 4 weeks doesn't hold under these assumptions.** It fits only with reduced scope (a minimum bundle of ~17\u201328 days), added resources, a short Harbrook slip, or much smaller real estimates from Dev.\n- **Why it matters:** this is the hinge of 023's medium confidence and the clearest Loom material: the deadline is real, and the plan has to say what gives.\n- **Status:** awaiting candidate's edits"
  },
  {
    "id": "028",
    "type": "ASSUMPTION",
    "title": "Re-size the fix list for two kinds of engineer",
    "who": "Candidate (set the framing); AI estimates",
    "who_bucket": "Candidate",
    "confidence": "L (all sizes are assumptions; Dev to validate)",
    "conf_code": "L",
    "body": "- **Framing:** low end = one AI-native engineer who ships small things very fast and big things somewhat faster; high end = a typical engineer who uses AI but hasn't reorganized their work around it.\n- **Estimates:** everything 26 vs 70 days; all downstream fixes 15.5 vs 41; Harbrook + its dependencies 11.5 vs 32; ~15\u201318 days available. AI compresses coding most, and partner coordination, policy sign-off, data-model migration and live validation least, so big items shrink less.\n- **Finding:** with an AI-native engineer, the candidate's \"solve it all in 4 weeks\" nearly holds: Harbrook + dependencies fit with room; all downstream + Harbrook is ~3\u20135 days over; only mapping-as-config clearly waits. With a typical engineer, only reduced scope plus extra resources or a slip works.\n- **Implication:** the plan depends on *how* the engineer works as much as how many engineers there are. Candidate resource ask: AI-native tooling and practices, not only headcount."
  },
  {
    "id": "029",
    "type": "DECISION",
    "title": "Sequence: Harbrook + the fixes it depends on first, then the rest",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "H (set in 031)",
    "conf_code": "H",
    "body": "- **Decision:** Regardless of the revised estimates, first ship Harbrook together with the fixes it depends on (F1 opt-out by phone, F2 per-channel eligibility, F4 updates-not-new-leads, F6 duplicate linking/credit), working well and ready *well within* the 4-week deadline. Then start the remaining downstream work (F3, F5, F7, F8, then F9).\n- **How this squares with 023:** still \"plug the holes first,\" but only the holes Harbrook would pour into, so the deadline is protected.\n- **AI note:** \"well within\" holds at the AI-native pace (~11.5 days \u2192 done ~Oct 19, ~7 business days of buffer for Harbrook sandbox testing). At a typical pace this bundle is ~32 days and misses Oct 29 unless a contractor is added. The resources section should say which pace the plan assumes."
  },
  {
    "id": "030",
    "type": "EXPLORE",
    "title": "Do the dates line up?",
    "who": "Candidate asked; AI check",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **\"Today\":** Thursday, October 1, 2026 (brief + packet README). The Slack thread header says \"Thursday, October 1\" and Oct 1, 2026 is a Thursday \u2713. All incident weekdays match their dates \u2713. Incidents run Jul 22 \u2013 Sep 15, inside \"last 90 days\" \u2713. Payload and test-batch timestamps are Sep 30 \u2013 Oct 1 \u2713.\n- **Go-live:** Rachel, Oct 1: \"Harbrook is signed. Go-live is in 4 weeks.\" The spec: \"4 weeks from contract signing.\" \u2192 **Thursday, October 29, 2026.** 19 business days from Oct 2.\n- **One wording mismatch:** the packet README (and the brief) say the partner goes live \"**next month**,\" but Oct 1 + 4 weeks lands on Oct 29, the *same* month. Either the contract was signed a few days before Oct 1, or \"next month\" is loose wording. **Assumption to state:** plan to the earlier, stricter date, Oct 29.\n- **Minor:** the HomeBase outage ran Sat Sep 5 \u2192 Tue Sep 8 (3 days unnoticed). Cash-offer-v3 launched Tue Sep 22, so it had been collecting consent-less leads for 9 days by \"today.\""
  },
  {
    "id": "031",
    "type": "DECISION",
    "title": "Confidence in the sequencing (029): High, with a fallback",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Why high:** from what the candidate has gathered about Clever, the team is very AI-native and moves fast, so the AI-native pace (~11.5 days for Harbrook + dependencies) is the realistic case. *Source: candidate's outside impression of the company, not the packet. State it as an assumption.*\n- **Fallback if the timeline looks at risk:** focus only on getting the Harbrook custom integration live on time; the shared fixes follow.\n- **AI note:** even in the fallback, keep the opt-out-by-phone check and \"our opt-out beats partner consent\" (F1 + the opt-out part of F2, ~1\u20133 days at either pace). They're the smallest items and the only ones with legal exposure; without them, Harbrook could text an opted-out co-borrower on day one."
  },
  {
    "id": "032",
    "type": "DECISION",
    "title": "The \"something working\": phase 1 pipeline plus a silent-failure monitor",
    "who": "Candidate chose options 1 + 2 (dropped the Harbrook-endpoint-only mock)",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **What it is:** run every packet payload, Harbrook test batch included, through one pipeline: per-source adapters \u2192 one standard lead record \u2192 the rules phase 1 depends on (opt-out by phone, per-channel eligibility, updates-not-new-leads, duplicate linking + credit) \u2192 a decision with reasons for every lead. Plus per-source health checks: not-dialable share, missing fields, format drift, landing pages without consent capture.\n- **Why:** it proves phase 1 of the plan (029) on real packet data and meets ops' \"every decision explainable.\""
  },
  {
    "id": "033",
    "type": "EXPLORE",
    "title": "Built the phase 1 pipeline + monitor",
    "who": "AI build of the candidate's choice (032)",
    "who_bucket": "AI analysis",
    "confidence": "",
    "conf_code": "",
    "body": "- **Output:** `prototype/` (stdlib Python, ~1,300 lines incl. tests). `python3 -I run.py <packet>` \u2192 `out/report.html` + `out/decisions.json`. 19 tests pass.\n- **Result on the packet:** 41 real + 3 synthetic payloads \u2192 45 decisions: 19 autodial, 7 manual, 5 digital/email, 6 linked or merged instead of dropped, 4 updates/retries handled, 1 suppressed (Owen Pruitt), 1 exception to ops (Terrence Hall: no email, no consent). 9 monitor alerts cover every incident pattern: HomeBase rename, MoveMate missing phones, cash-offer-v3 and agent-match pages without consent, Brightside over capacity, NestQuote updates.\n- **Policy assumptions built in (must be stated):** see `prototype/README.md`. Main ones: the active deal's partner keeps credit; opt-outs belong to the phone number; buyer duplicates within 30 days regardless of zip; landing pages without consent are not call-eligible.\n- **Found while building:** Brian Tate's match lands on exactly day 180 of today's duplicate window, so one day later today's system would call him again and pay NestQuote. And the agent-match landing page also lacks consent capture, not just cash-offer-v3.\n- **Status:** ready for candidate review"
  },
  {
    "id": "034",
    "type": "DECISION",
    "title": "Make only the assumptions we have to",
    "who": "Candidate (\"those assumptions seem ok, let's not make any we don't have to\")",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **Changes to the prototype:**\n  1. **Partner credit:** removed the \"active deal keeps credit\" rule. The pipeline records who sent first and whose deal is active, and marks credit *pending Partnerships' rule*. It's Partnerships' call (A1), not ours.\n  2. **Opt-outs by number:** removed. A phone match to a *different* person is flagged for review, with their opt-out status shown. It changed no outcome in the packet (Owen's block comes from his own opt-out).\n  3. **30-day buyer window:** removed. Buyers match on zip, as today's duplicate rule does. Same-person, different-zip cases (J. Pike) are flagged \"same transaction?\" instead of decided.\n- **Kept, with their basis:** every remaining rule traces to the packet (\u00a76, \u00a77, incident log) or is a tunable window. The one remaining reading: partner TCPA flags = consent \"Yes.\" Table in `prototype/README.md`.\n- **Effect:** 20 tests pass. Outcomes unchanged except credit text (now facts + pending) and J. Pike's buy side (now a new Harbrook deal with a review flag; no new call, since his sale is linked to an active Brightside deal)."
  },
  {
    "id": "035",
    "type": "EXPLORE",
    "title": "Scrutiny pass: every problem, solution and core assumption on its own",
    "who": "Candidate asked to treat each problem and solution as independent and pressure-test it: pushback on the problems, engineering pushback on the solutions, and pushback on the assumptions that actually change the answer.",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Output:** `scrutiny.md` (problems P1\u2013P4, A1\u2013A2; solutions F1\u2013F10; strategy calls S1\u2013S3; core assumptions CA1\u2013CA7), each with pushback, who raises it, our answer, what settles it, and an exposure rating.\n- **Holes found (AI analysis, for the candidate to decide on):**\n  1. **CA1:** the ~$200\u2013330k/month leak is probably overstated. About half is NestQuote, whose \"failures\" are largely status re-sends of people already being worked. Defensible restatement: ~$100k\u2013$330k. The dollar case for downstream-first weakens; the inheritance, compliance and labor arguments carry more weight.\n  2. **CA6:** \"flag for review\" (~450 phone matches/month) and \"credit pending\" (~390/month) don't fit ~8.7 ops hours. A credit rule (Partnerships) and number-level opt-out blocking (Compliance) are **required before launch**, which partly reverses 034's removal of the opt-out assumption, at production scale.\n  3. **CA3:** maintenance > build is central and untested. The Loom candidate.\n  4. **F1 depends on F8:** phone opt-out checks only work if phone numbers stop being overwritten.\n  5. **F7 / S3:** the data-model change is likely undersized; the Harbrook bundle is closer to ~15\u201320 days than 11.5 even at the fast pace. Still inside the 19 business days, but no longer \"well within.\"\n- **Refinement surfaced (S1):** the strongest version of the reframing is \"never *wait* on a partner,\" not \"never use a standard endpoint.\" Offer an improved standard endpoint (with consent) to partners who'll use it.\n- **Status:** awaiting candidate's response on each"
  },
  {
    "id": "036",
    "type": "DECISION",
    "title": "Restate the intake-failure loss as ~$100k\u2013$330k/month",
    "who": "Candidate accepted the AI restatement (035, CA1)",
    "who_bucket": "Candidate",
    "confidence": "H (on the range being more honest; the true number still needs data)",
    "conf_code": "H",
    "body": "- **Changes:** `scenarios.md` and `visuals.html` \u00a72/\u00a73. Harbrook passes the low end at ~11% conversion, so its base case ($246k) now sits *inside* the band rather than below it. This is consistent with 029 (Harbrook + its dependencies first)."
  },
  {
    "id": "037",
    "type": "QUESTION",
    "title": "Required-before-launch policy rules: candidate asked for clarification",
    "who": "Candidate (\"not really sure I understand\")",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Status:** explained in plain terms (who gets credit when two partners send the same person; whether an opted-out phone number blocks calls even under a different name). Awaiting candidate's decision."
  },
  {
    "id": "038",
    "type": "EXPLORE",
    "title": "Pushback on \"we own integration\": the candidate challenged the AI's S1 answer as too soft",
    "who": "Candidate. They questioned whether engineering would accept absorbing formats, how much work that is, and how it differs from custom integrations. AI analysis followed.",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Finding:** conceded that absorbing a format *is* a custom integration. The real difference is what it translates into (a record that holds meaning) and the shared layer after it. The case depends on CA3. Strongest engineering points and a position that survives them: see `scrutiny.md` \"S1 revisited\".\n- **Proposed position (AI suggestion, candidate to decide):** \"One standard, two ways in\": build the extended standard endpoint as the lead record; require it wherever we control the source or the partner is small; translate only for partners above a value bar who won't conform. This moves toward Dev's position and brings back the candidate's own size-threshold idea from the start (004\u2013010).\n- **Status:** awaiting candidate"
  },
  {
    "id": "039",
    "type": "DECISION",
    "title": "Position wording, plus \"onboarding speed is what we orient around\"",
    "who": "Candidate chose \"Standardize everything we control. Translate only what we can't control and is worth it.\" They added that a worth-it custom integration should take priority over most other work: we never want our timeline set by another company's roadmap, and if leads are the north star, the team should be organized around speed and flexibility in onboarding partners, especially big ones.",
    "who_bucket": "Candidate",
    "confidence": "pending candidate",
    "conf_code": "",
    "body": "- **AI pushback raised (for candidate to resolve):**\n  1. \"Over most other things\" can conflict with 023/029 (fix the leaks first). Suggested reconciliation: the shared layer is *what makes* onboarding fast (days, not weeks), so it serves the same goal. A worth-it partner jumps the queue, but never over compliance fixes (opt-out by phone, per-channel consent).\n  2. A raw lead count as the north star conflicts with \"worth it\" and with the problem itself (leads double whatever we do). Suggested: revenue (or converted deals) from partner leads as the north star, with time-to-live for a new partner as the team's operating metric."
  },
  {
    "id": "040",
    "type": "DECISION",
    "title": "North star and team metrics",
    "who": "Candidate accepted the AI suggestion from 039.",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **North star:** revenue (or closed deals) from partner leads. This is the bar \"worth it\" is measured against.\n- **Team metrics:** (1) time to get a new partner live; (2) time a partner's format change goes undetected. The prototype's drift monitor already shows that (2) is measurable: the HomeBase rename is caught on the first payload.\n- **Still open:** the \"never ahead of compliance fixes\" exception (039 point 1), and presenting the credit and phone opt-out rules as decisions needed before launch (037)."
  },
  {
    "id": "041",
    "type": "DECISION",
    "title": "Compliance vs growth: risk-based, not absolute",
    "who": "Candidate. They mostly accepted the 039 exception, with nuance from experience: it depends on the org's compliance risk tolerance and what's at stake. They've seen orgs reasonably put growth ahead of compliance gaps for a period, *unless the risk is systemic*.",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **Applied here (AI analysis):** the two compliance fixes meet the candidate's own \"systemic\" bar.\n  - Opt-out by phone, and our opt-out beating partner consent: a rule-level gap that every partner lead passes through. Owen Pruitt is a real incident.\n  - Not autodialing on implied consent: a rule-level gap across all Brightside volume.\n  - TCPA exposure is per call or text (statutory damages, class-action prone), so it scales with the doubling.\n  - The fixes are also cheap (~1\u20133 days for F1 plus the opt-out part of F2).\n- **Resulting rule:** a worth-it partner jumps the queue. Systemic compliance gaps go first. One-off or contained gaps can wait, at a level of risk Compliance agrees to. Compliance owns the risk tolerance; we state the exposure."
  },
  {
    "id": "042",
    "type": "DECISION",
    "title": "Present the credit and phone opt-out rules as decisions needed before launch",
    "who": "Candidate accepted (037)",
    "who_bucket": "Candidate",
    "confidence": "H",
    "conf_code": "H",
    "body": "- **Framing:** decisions the plan needs from their owners, each with a suggested rule.\n  - Partnerships: the first sender keeps credit while their deal is active.\n  - Compliance: an opted-out number blocks calls under any name until a person clears it.\n  - Volumes shown: ~450 + ~390 cases a month against ~8.7 ops hours."
  },
  {
    "id": "043",
    "type": "EXPLORE",
    "title": "Full proposal drafted",
    "who": "Candidate asked for the full proposal in markdown, with context and support for everything, addressing every item in the brief. AI draft.",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Output:** `proposal.md`. Covers what we'd do, resources, considered and rejected, deliberately not doing and timeline, plus metrics, the working piece, assumptions, risks and a Loom outline.\n- **Draft choices for the candidate to confirm or change:**\n  1. Phase 1 folds in F8a (stop overwriting phones) and F7a (append-only log) because of the scrutiny findings.\n  2. An Oct 16 checkpoint for policy decisions and the fallback switch.\n  3. Interim use of the suggested defaults if Partnerships or Compliance haven't decided by Oct 16.\n  4. Loom topic set as CA3, with sequencing as the alternative.\n  5. \"Third-party lead platform: not assessed\" listed honestly under not doing.\n- **Status:** awaiting candidate review"
  },
  {
    "id": "044",
    "type": "EXPLORE",
    "title": "Incident-by-incident revenue math",
    "who": "Candidate asked to size each logged incident bottom-up: leads affected (from volume \u00d7 days unnoticed), what a same-day fix would have captured (~90%), valued per partner. AI analysis.",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Output:** `incident-math.md`\n- **Findings:**\n  1. Our fixes recover about **$45k/month** (~$35k\u2013$67k): NestQuote re-sends ~$32k, MoveMate no-phone ~$7k, HomeBase-type breaks ~$6k. The opt-out fix is $0 revenue but avoids compliance exposure. That's well below the top-down $100k\u2013$330k, because NestQuote's failures are ~75% re-sends and Keyrock's are mostly duplicates of people already being worked.\n  2. **New leak found:** since Sep 15, ~1 in 3 Brightside leads (~670/month) misses the 5-minute window under manual-only dialing. That's ~$84k\u2013$168k/month, invisible in the 2% failure rate. It needs decision 4 (Compliance + Concierge) and ideally Brightside capturing consent, not engineering.\n  3. Cross-checks: the HomeBase incident \u2248 a month of HomeBase failures. MoveMate's implied ~190/month exceeds its reported 6%, so flag it.\n- **Implication:** the dollar case for the shared layer weakens further. Compliance, Harbrook inheritance, detection speed and ops time carry it. Brightside overflow may be the biggest revenue lever and belongs in the proposal.\n- **Status:** awaiting candidate"
  },
  {
    "id": "045",
    "type": "QUESTION",
    "title": "Why not add consent to the standard endpoint? Why do Brightside and MoveMate look different?",
    "who": "Candidate asked; AI analysis",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Finding 1: there are two \"standard\" endpoints.** Brightside posts to the JSON endpoint (`/api/leads`: fixed fields, extras dropped, no consent). MoveMate forwards its own quote form as-is to the form endpoint (`/intake/form`: accepts anything, maps name/email/phone/call_consent, the rest becomes a text blob). \"Standard\" is loose today: the form endpoint is effectively \"send whatever.\"\n- **Finding 2: adding a consent field is cheap for us (~a day) but doesn't create consent.** Brightside members agreed only through membership terms (implied consent). To autodial, Brightside has to capture express consent from members and send it. The field is necessary, not sufficient; Brightside's change is the slow part.\n- **Implication (AI suggestion):** move the consent fields on the standard endpoints from phase 3 into phase 1\u20132, and ask Brightside on day 1. Their timeline is the long pole, so start it early. Manual dialing plus the digital flow covers us meanwhile (\"ask, don't wait\"). It's the cheapest path to most of the ~$84k\u2013$168k/month overflow (044).\n- **Status:** awaiting candidate"
  },
  {
    "id": "046",
    "type": "DECISION",
    "title": "Brightside overflow: only what's in our control, no partner work assumed",
    "who": "Candidate. Rejected 045's \"ask Brightside to capture consent\": \"assuming Brightside will do any work is an assumption I don't want to make.\" Focus only on what's in engineering's control. Proposed:",
    "who_bucket": "Candidate",
    "confidence": "pending candidate on the refinements; H on the principle (engineering-controlled only)",
    "conf_code": "",
    "body": "1. prioritize the leads we do call by quality/value\n  2. optimize the digital flow\n  3. AI voice calling on lower-value leads that allow autodialing\n  4. an A/B test of which path converts better (both scale)\n- **AI pushback / refinements:**\n  - **AI voice can't be used on the Brightside overflow itself.** The FCC ruled in Feb 2024 that AI-generated voices count as \"artificial voice\" under the TCPA. That needs prior express consent (written, for telemarketing), which is stricter than autodial, and implied consent doesn't qualify. **The version that works:** AI voice on lower-value leads that *do* have express consent (e.g. NestQuote with certificates, MoveMate), freeing human dialers to call more Brightside leads by hand. Brightside is worth ~$420/lead vs NestQuote ~$162 and MoveMate ~$105. Compliance must confirm each partner's consent language covers artificial voice.\n  - **Prioritization re-sorts value; it doesn't add capacity.** The gain depends on how much value varies across leads (price, sell vs buy, existing customer at ~2\u00d7 conversion, completeness).\n  - **A/B power:** ~670 overflow leads/month at ~12% conversion. Detecting 6% vs 9% needs ~1,200 per arm, so months of overflow. Read early on leading metrics (contact rate, digital-flow completion), confirm on conversion."
  },
  {
    "id": "047",
    "type": "DECISION",
    "title": "Capacity shift with AI voice + AI text",
    "who": "Candidate. Confirmed the capacity-shift version (\"yes capacity shift\") and added AI text alongside AI voice in step 1: \"we would utilize both in that flow.\"",
    "who_bucket": "Candidate",
    "confidence": "H on direction; the A/B decides the mix",
    "conf_code": "H",
    "body": "- **Shape:** AI voice and text on lower-value leads with express consent (text only where the per-channel flag allows); freed human capacity goes to Brightside, ranked by expected value; remaining overflow to the digital flow; A/B tests on both paths.\n- **Gating (AI note):** Compliance confirms each partner's consent covers artificial voice and automated texts (FCC 2024; texts are treated as calls). Never on implied-consent leads.\n- **Proposal updated:** \u00a71, \u00a72.3 (incident-based revenue + Brightside overflow), new \u00a74.4, decision 4, phase 2, resources, \u00a78 (three new rejected options, incl. asking Brightside), \u00a710 metrics, \u00a712 (CA1 restated, new CA8)."
  },
  {
    "id": "048",
    "type": "DECISION",
    "title": "AI voice/text framed as a potential solution for Brightside *and* overall team capacity",
    "who": "Candidate (\"add it as a potential solution to Brightside's problem and just overall team capacity/scaling\")",
    "who_bucket": "Candidate",
    "confidence": "M (unproven conversion; the pilot decides)",
    "conf_code": "M",
    "body": "- **Proposal \u00a74.4:** retitled. Added \"Beyond Brightside\": once intake is fixed, the bottleneck moves to dialing capacity. AI on express-consent, lower-value leads across all sources concentrates human time on high-value and manual-only leads. Pilot first (November, on Brightside overflow); team-wide only if the A/B and Compliance support it."
  },
  {
    "id": "049",
    "type": "DRAFT",
    "title": "Reply to Dev's Slack ask (\"pressure test that assumption\")",
    "who": "Candidate asked for the reply; content restates \u00a73.3 / S1 (no new decisions)",
    "who_bucket": "Candidate",
    "confidence": "H (already pressure-tested in scrutiny.md S1 and #036\u2013#038)",
    "conf_code": "H",
    "body": "- **Shape:** verdict up front (half right), three reasons, what Dev gets, ask for a 30-min review of the shared-layer plan"
  },
  {
    "id": "050",
    "type": "EDIT",
    "title": "Removed \"calling it an adapter doesn't change that\" phrasing",
    "who": "Candidate. The line came from our session, not the packet; it shouldn't read as if Dev or the packet said it.",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Changed:** proposal.md \u00a73.3, scrutiny.md S1 revisited, site/systems.html, site/thinking.html. The concession now reads \"per partner, we still write and maintain a translation.\""
  },
  {
    "id": "051",
    "type": "DRAFT",
    "title": "Dev Slack reply shortened, ~$45k/mo added",
    "who": "Candidate",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": ""
  },
  {
    "id": "052",
    "type": "QUESTION",
    "title": "Requirements re-check + which 2\u20133 questions to send Clever",
    "who": "Candidate asked to re-read the brief after the brain dump and pick the questions with the most leverage. AI analysis.",
    "who_bucket": "Candidate",
    "confidence": "M on ranking; H that #1 and #2 are the two load-bearing unknowns",
    "conf_code": "M",
    "body": "- **Brief re-check:** all three deliverables covered (proposal with do / resources / rejected / not doing / timeline; prototype run on the packet; Loom outline on least-sure decision). Links must be \"anyone with the link.\" They judge \"the decisions you made,\" not tool output.\n- **Drift flagged:** \u00a74.4 (Brightside overflow, AI voice/text) answers \"what happens after we call,\" not \"how they get in.\" Strong finding, but it's the main place the proposal wanders from the question. Suggest demoting to an \"adjacent finding / follow-on\" box unless Q16 says concierge is also capped. Proposal length (~47 KB) vs \"mindful of your time\": the one-page \u00a71 has to stand alone.\n- **Questions proposed (ranked by how much an answer would move the plan):**\n  1. Engineer time split: build new integrations vs keep existing ones running (Q10, settles CA3 and the Loom decision).\n  2. Mix of the 2\u00d7 growth: new partners (and which kind) vs Clever's own pages (Q15, settles the Partnerships-vs-Engineering split directly).\n  3. Is concierge/dialing capacity also flat? (Q16, decides whether \u00a74.4 belongs.)\n- **Not chosen:** Harbrook ramp (scenarios.md showed sequencing holds across the range), credit/opt-out policy (already framed as owner decisions with defaults), ops hours per incident (refines, doesn't flip).\n- **Status:** awaiting candidate"
  },
  {
    "id": "053",
    "type": "DECISION",
    "title": "Questions sent to Clever (Erin): 2 of the 3 from 052",
    "who": "Candidate chose Q10 (engineer time split, scoped to a *typical* custom integration) and Q16 (does \"team won't grow\" cover concierge/dialing). Dropped Q15 (growth mix). AI edited for grammar/structure only.",
    "who_bucket": "Candidate",
    "confidence": "H on the validation; M on the scope assumption pending Erin",
    "conf_code": "H",
    "body": "- **Validated (AI analysis):** Harbrook does need data-model changes beyond mapping: co-borrowers with per-person consent, follow-up events on an existing referral, buy+sell in one referral (Harbrook spec v3). Corrected the source of the scope assumption from \"job description\" to the brief (\"without growing the team that supports lead ingestion\").\n- **Working assumption until answered:** concierge/dialing is out of the constraint, so \u00a74.4 is a follow-on opportunity, not core scope."
  },
  {
    "id": "054",
    "type": "REVISED",
    "title": "Clever's answers (Francesca) to Q10 and Q16",
    "who": "Clever answered; AI analysis of what changes, pending candidate",
    "who_bucket": "Clever",
    "confidence": "H on the scope change; M on CA3 (still lumped with unrelated work)",
    "conf_code": "H",
    "body": "- **Q10 answer:** a typical integration takes \"a couple of weeks of mostly focused time\" (build, internal test, partner test), longer with bespoke work and one engineer. New builds are intermittent; \"the majority of the time\" goes to maintenance or unrelated work.\n- **What it means (AI analysis):**\n  - ~2 weeks \u2248 ~80 hrs/build. 3\u20134 builds in 6 months \u2248 40\u201355 hrs/mo, the *low* end of Appendix C. Incidents at 2\u00d7 were estimated at 40\u2013125 hrs/mo. So at 2\u00d7, keeping things running likely matches or beats building. CA3 moves from untested (\ud83d\udd34) to partly supported (\ud83d\udfe1).\n  - Caveat: \"maintenance **or unrelated** work\" lumps the two together, so we still don't know maintenance's share alone.\n  - The \u00a712 trigger (\"builds take months, incidents take hours\") did not fire. The shared-layer bet holds.\n  - Harbrook is bespoke (data-model work) and must land with the shared fixes in 19 business days. A typical build alone is ~10. Sequencing under the deadline (#023/#029) is now the riskier call \u2192 consider it as the Loom topic instead of CA3.\n- **Q16 answer:** the constraint applies only to the lead-ingestion team. Concierge/dialing ideas are welcome as follow-on opportunities \"IF you have the capacity.\"\n  - \u2192 \u00a74.4 (Brightside overflow, AI voice/text), decision 4, the Phase 2 overflow item and CA8 move out of core scope into a follow-on section.\n- **Status:** awaiting candidate on (a) applying the proposal edits, (b) switching the Loom topic"
  },
  {
    "id": "055",
    "type": "EDIT",
    "title": "Proposal restructured after Clever's answers (applies 054)",
    "who": "Candidate approved edits 1\u20134 from 054. AI applied them.",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Changed in proposal.md:**\n  1. \u00a71: Brightside/AI removed from action 2. \"Four decisions\" \u2192 three, all before launch. Added an \"Out of scope, as a follow-on\" line that points to \u00a715.\n  2. \u00a74.4 moved to a new **\u00a715 Follow-on: concierge and dialing capacity**, along with decision 4 (\u00a75), the Phase 2 overflow item (\u00a76), the AI tooling resource and Compliance's AI review (\u00a77), the two Brightside rows from \u00a78, CA8 (\u00a712) and the Brightside health check (\u00a710). \u00a79 now lists concierge/dialing as deliberately not doing. \u00a72.3 keeps the overflow finding, labeled out of scope. In \u00a715.1, the \"team won't grow\" premise was reworded, since only the ingestion team is fixed.\n  3. \u00a710, \u00a712 and Appendix C: build time is now Clever's answer (~2 weeks, ~40\u201355 hrs/mo). CA3 is \ud83d\udfe1 \"supported, not proven.\" The open question for Dev is now maintenance hours on their own.\n  4. \u00a714: Loom topic switched to shipping Harbrook with its shared fixes by Oct 29 (#023/#029), with a new outline.\n- **Not changed:** the site/ pages (systems.html still shows the Brightside cards as in scope) and scrutiny.md.\n- **Backup:** pre-edit copy at /private/tmp/claude-501/s/321662734014/scratchpad/proposal.pre054.md (temporary)"
  },
  {
    "id": "056",
    "type": "EDIT",
    "title": "Folders combined",
    "who": "Candidate (\"combine the folder directories, it's confusing having them separate\")",
    "who_bucket": "Candidate",
    "confidence": "",
    "conf_code": "",
    "body": "- **Changed:** moved `~/Downloads/packet` to `~/Downloads/clever-trial/packet`. Left a symlink at the old path so open sessions and old links still resolve. Updated the prototype READMEs to run against `../packet`."
  }
];
