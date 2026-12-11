/* keen. — Inline Citation Hover Popover & Slide-Over Evidence Drawer
   Distinguishes Packet Facts, Derived Math, Stated Assumptions, and Working Proof */
(function () {
  'use strict';

  var TYPE_META = {
    fact:       { label: 'Packet Fact',       cls: 'c-fact',  pill: 'blue' },
    math:       { label: 'Derived Math',      cls: 'c-math',  pill: 'ok'   },
    assumption: { label: 'Stated Assumption', cls: 'c-assump',pill: 'warn' },
    proof:      { label: 'Working Proof',     cls: 'c-proof', pill: 'ok'   },
    decision:   { label: 'Decision Log',      cls: 'c-dec',   pill: 'mute' }
  };

  var EXP_META = {
    high: { label: 'High exposure · Untested', cls: 'crit' },
    med:  { label: 'Medium exposure · Modeled', cls: 'warn' },
    low:  { label: 'Low exposure · Bounded', cls: 'ok' }
  };

  var CITATIONS = {
    'inc-nestquote': {
      type: 'fact',
      title: 'Jul 22 · NestQuote ~340 leads never dialed',
      source: 'Packet §5 Incident Log & NestQuote payloads 03, 05',
      summary: 'Status updates (“touring”, “pre_approved”) arrived as lead.created with a related_lead_id pointing at existing deals. Today’s system flagged them as duplicates and dropped them silently.',
      detail: 'NestQuote accounts for 5,400 leads/mo at an 18% failure rate. Because many failures are status re-sends on active deals, the real loss is discarding high-intent triggers (like pre-approval) rather than losing the customer outright.',
      link: { label: 'Inspect NestQuote updates in Pipeline →', href: 'pipeline.html#decisions' }
    },
    'inc-optout': {
      type: 'fact',
      title: 'Aug 12 · Opted-out customer texted via new email',
      source: 'Packet §5 Incident Log · Replayed in keyrock_05 (Owen Pruitt)',
      summary: 'Customer opted out of all contact, returned through Keyrock under a different email (o.pruitt@ vs owen.pruitt@) with the same phone 602-555-0159. Email-only matching missed the opt-out.',
      detail: 'TCPA statutory damages accrue per unauthorized call or text, so a rule-level gap every partner lead passes through scales linearly as volume doubles. Replayed directly in the packet and blocked in the prototype.',
      link: { label: 'See Owen Pruitt blocked in Pipeline →', href: 'pipeline.html#outcomes' }
    },
    'inc-movemate': {
      type: 'fact',
      title: 'Sep 2 · 112 MoveMate leads untouched for ~3 weeks',
      source: 'Packet §5 Incident Log · movemate_01, _02, _04',
      summary: 'MoveMate leads arrived with an email but no phone number. Because the dialer requires a phone, they silently vanished from follow-up with zero alerts for three weeks.',
      detail: 'MoveMate sends 1,800 leads/mo on the standard form endpoint (6% failure rate, ~$7k–$11k/mo at risk). One incident like this can consume Ops’ entire monthly intake budget.',
      link: { label: 'Inspect MoveMate alerts in Pipeline →', href: 'pipeline.html#alerts' }
    },
    'inc-homebase': {
      type: 'fact',
      title: 'Sep 8 · HomeBase field rename broke mapper for 3 days',
      source: 'Packet §5 Incident Log · homebase_01',
      summary: 'HomeBase renamed phone → phone_number without notice on Saturday Sep 5. Leads failed silently until Tuesday Sep 8, found by accident. HomeBase still sends v1 and v2 simultaneously.',
      detail: 'Our prototype drift monitor catches the phone_number rename on the very first affected payload instead of 3 days later.',
      link: { label: 'See same-day drift alert in Pipeline →', href: 'pipeline.html#alerts' }
    },
    'inc-brightside': {
      type: 'fact',
      title: 'Sep 15 · Brightside leads autodialed without express consent',
      source: 'Packet §5 Incident Log & §6 Standard Endpoint',
      summary: 'Brightside uses Clever’s standard JSON endpoint, which has no consent field at all. Membership terms imply manual-dial consent only, yet leads were sent to the autodialer.',
      detail: 'Brightside sends ~90 leads/business day vs. 60/day manual dial capacity (~$840k/mo revenue). This proves forcing partners onto today’s standard endpoint does not prevent compliance breaches.',
      link: { label: 'See Brightside capacity alert →', href: 'pipeline.html#alerts' }
    },
    'harbrook-spec': {
      type: 'fact',
      title: 'Harbrook terms, format & 30+ partner reality',
      source: 'Packet §4 Slack thread & §8 Harbrook API Spec',
      summary: 'Harbrook sends one standardized format to 30+ referral partners and will not customize for Clever. ~250 pre-approved referrals/mo at launch, $150 flat fee per referral, 4-week go-live (Oct 29).',
      detail: 'First source exercising every shared-layer gap at once: borrower + co-borrower + loan officer (never dial), per-contact per-channel consent with certificate, purchase+sale (2 deals / 1 fee), follow-up events, and 5× retries with a 10-second 2xx response SLA.',
      link: { label: 'Open Harbrook Per-Referral Simulator →', href: 'thinking.html#simulator' }
    },
    'ops-cap': {
      type: 'fact',
      title: 'Team constraint: 1 engineer + ~2 hrs/week Ops',
      source: 'Brief & Packet §6 Current State',
      summary: 'Lead ingestion is supported by one engineer and roughly two hours per week (~8.7 hours/month) of Ops support. Leadership wants ~2× lead volume next year without growing this team.',
      detail: 'This hard staffing ceiling rules out manual review queues at volume and is why maintenance must be automated so the engineer can spend ~90% of time on high-value partner builds.',
      link: { label: 'View resource plan →', href: 'systems.html#resources-metrics' }
    },
    'repeat-2x': {
      type: 'fact',
      title: 'Repeat customers convert ~2× higher',
      source: 'Packet §6 Numbers & Monica Reyes / Victor Nguyen payloads',
      summary: 'Returning customers convert roughly twice as well as net-new leads, yet today’s 180-day duplicate cutoff silently drops lost deals (e.g., Monica Reyes lost 171 days ago) instead of re-working them.',
      detail: 'Linking and routing duplicates (re-opening lost deals, notifying owners on active deals) recovers high-converting demand while eliminating double-dialing.',
      link: { label: 'See Monica Reyes before/after →', href: 'pipeline.html#outcomes' }
    },
    'phone-household': {
      type: 'fact',
      title: '1 in 5 phone-only matches is a household member',
      source: 'Packet §6 Matching & keyrock_02 (Jen / Marcus Okafor)',
      summary: 'Phone matching catches ~3% more existing customers than email-only, but 20% of those are different household members sharing a number. Auto-merging on phone corrupts customer records.',
      detail: 'Solution: keep all emails/phones without overwriting; auto-link same name, treat different name as new, and ask Compliance to sign off on blocking calls to opted-out numbers under any name.',
      link: { label: 'Inspect 42-person matching breakdown →', href: 'thinking.html#charts' }
    },
    'lp-cashoffer': {
      type: 'fact',
      title: 'Clever landing pages invent fields & drop consent',
      source: 'Packet §2 Website Payloads (web_03 cash-offer-v3, web_04 agent-match)',
      summary: 'Marketing ships ~1 new landing page/month with arbitrary field names (fname, tel, looking_to, budget). Both cash-offer-v3 (Sep 22) and agent-match shipped without consent capture.',
      detail: 'Because Clever owns these pages 100%, enforcing an extensible standard capture schema prevents hot ASAP leads (like Terrence Hall) from landing in an uncontactable dead end.',
      link: { label: 'See Terrence Hall ops exception →', href: 'pipeline.html#outcomes' }
    },
    'keyrock-dispute': {
      type: 'fact',
      title: 'Keyrock payout dispute (~5% duplicate-flagged)',
      source: 'Packet §6 Numbers & Current State',
      summary: 'Keyrock ($1.69M/mo, highest-value partner at $704/lead) disputes payouts because ~5% of its leads were marked duplicate last quarter with ad-hoc, unrecorded credit rules.',
      detail: 'Recording raw payloads, applied credit rules, and cross-partner timestamps on every lead makes partner payouts auditable and protects trust with top partners.',
      link: { label: 'Compare partner economics chart →', href: 'thinking.html#charts' }
    },
    'leak-range': {
      type: 'math',
      title: '~$45k/mo bottom-up intake fixes (up to ~$330k ceiling)',
      source: 'Derived bottom-up from incident log (Decision #044) & Packet §6 ceiling (#036)',
      summary: 'Top-down failure rates put up to ~$330k/mo at risk (ceiling). Sizing each logged incident bottom-up puts recoverable intake fixes at ~$45k/mo (~$35k–$67k, ~$90k/mo at 2×): NestQuote re-sends ~$32k, MoveMate no-phone ~$7k, HomeBase-class drift ~$6k.',
      detail: 'Separately, Brightside manual-dial overflow (~$84k–$168k/mo since Sep 15) sits outside core intake scope in §15 Follow-On after Clever confirmed the flat-team constraint applies only to lead ingestion (#054–#055).',
      pushback: 'Restated twice (#036 and #044): NestQuote’s 18% is mostly status re-sends and Keyrock’s 7% is mostly duplicates already worked, so bottom-up sizing is far more defensible than quoting the $330k ceiling.',
      link: { label: 'Explore Leak Breakdown Chart →', href: 'thinking.html#charts' }
    },
    'harbrook-val': {
      type: 'math',
      title: 'Harbrook worth $87k / $246k / $399k per month',
      source: 'Per-referral model at 250/mo (Decision #021 · Grossed-up $3,882/side)',
      summary: 'Unlike per-lead partners, Harbrook charges $150 once per referral even when a borrower buys AND sells (2 transactions). Base case (22% conv, 33% buy+sell) = $986/referral → $246k/mo.',
      detail: 'Low (12% conv, 20% buy+sell) = $87k/mo; High (30% conv, 50% buy+sell) = $399k/mo. Sits right inside today’s intake-loss band, proving Harbrook and shared-layer fixes are comparable in immediate value.',
      link: { label: 'Test assumptions in Harbrook Simulator →', href: 'thinking.html#simulator' }
    },
    'value-vs-vol': {
      type: 'math',
      title: 'Volume mis-ranks partners by 4×',
      source: 'Packet §6 Partner Economics',
      summary: 'NestQuote sends 2.25× Keyrock’s volume (5,400 vs 2,400/mo) but generates half the revenue ($875k vs $1.69M). A Keyrock lead is worth $704 vs. NestQuote $162 and MoveMate $105.',
      detail: 'This is why the Partner Valuation Framework gates custom integrations on expected monthly revenue (volume × conversion × value/lead ÷ eng-days), never raw lead volume.',
      link: { label: 'Open Partner Size vs. Value Bubble Chart →', href: 'thinking.html#charts' }
    },
    'ops-overload': {
      type: 'math',
      title: '~840 manual decisions/mo vs. 8.7 Ops hours',
      source: 'Scrutiny CA6 · +3% phone matches (~450/mo) + ~3% cross-partner dupes (~390/mo)',
      summary: 'Flagging every ambiguous phone match and cross-partner credit conflict for human review generates ~840 decisions/mo today (~1,680 at 2×) — completely swamping Ops’ 2 hrs/week.',
      detail: 'Forced a key revision from prototype to production: the system must decide automatically using pre-launch policy defaults signed off by Partnerships (credit rule) and Compliance (number-level opt-out).',
      link: { label: 'See Scrutiny CA6 in Thinking Room →', href: 'thinking.html#scrutiny' }
    },
    'incident-scaling': {
      type: 'math',
      title: 'Incident cost scales with partners × volume',
      source: 'Scenario model · 7 → 11 sources at 2× volume ≈ 3× incident surface',
      summary: 'New integration builds grow linearly with partner count, but silent downstream failures and compliance exposure scale with partners × volume — roughly tripling next year.',
      detail: 'That structural asymmetry is why automating incident triage (Alert → AI Research → Open PR) is required to keep our one engineer focused on custom builds.',
      link: { label: 'View Engineering Scenarios →', href: 'thinking.html#scrutiny' }
    },
    'ca3-maint': {
      type: 'assumption',
      exposure: 'med',
      title: 'CA3: Maintenance & triage cost more eng time than builds',
      source: 'Partly Supported by Clever Q10 · Decisions #015, #054',
      summary: 'Clever confirmed a typical integration takes ~2 focused weeks (~80 hrs, intermittent) and “the majority of the time” goes to maintenance or unrelated work (~40–55 hrs/mo for 3–4 builds vs. ~40–125 hrs/mo estimated 2× incidents).',
      detail: 'Because maintenance is lumped with unrelated work, CA3 is supported rather than proven — and the 3-minute Loom shifted to the riskier Oct 29 Harbrook + shared-fixes deadline call (#023/#029).',
      flip: 'Dev unbundles “maintenance or unrelated” and shows pure maintenance is tiny. Then the shared layer is justified primarily on compliance & Harbrook, and build acceleration (F9) moves up.',
      validate: 'Dev Patel (Engineering): pure integration maintenance hours separate from unrelated work.',
      link: { label: 'Inspect Clever Q10 Answer (#054) →', href: 'thinking.html#decisions' }
    },
    'ca4-pace': {
      type: 'assumption',
      exposure: 'med',
      title: 'CA4: Engineer operates at AI-native pace (~15–18d fits Phase 1)',
      source: 'Stated Assumption · Decision #028 & #031',
      summary: 'With 19 business days before Oct 29 (~15–18 available after incident load), Harbrook + shared fixes (~15–20d post-scrutiny) fits at AI-native pace but runs ~32d+ at typical pace.',
      detail: 'AI compresses coding/mapping/test generation sharply, but compresses partner coordination, policy sign-off, and data-model migration far less.',
      flip: 'Dev confirms pace is typical or data-model migration is heavier than estimated → trigger the Oct 16 fallback immediately (ship Harbrook + phone opt-outs only) and bring in a 2–3 week contractor.',
      validate: 'Dev Patel (Engineering) on Day 1 + hard checkpoint Fri Oct 16.',
      link: { label: 'Toggle AI-Native vs. Typical Pace →', href: 'systems.html#implementation-plan' }
    },
    'ca-90pct': {
      type: 'assumption',
      exposure: 'med',
      title: 'Target: ~90% of eng time on high-value partner builds',
      source: 'Strategic Principle #2 · Operating Target',
      summary: 'Assumes that once the shared data model lands and an AI Incident → PR pipeline absorbs routine drift/bug triage, maintenance drops to ≤10% of eng time (~15 hrs/mo).',
      detail: 'Under this operating model, custom integrations for high-converting partners aren’t debt to eliminate — they are the primary growth lever.',
      flip: 'If AI triage produces noisy PRs or partner maintenance stays >30% of capacity, raise the Partner Valuation bar or evaluate a 3rd-party lead router.',
      validate: 'Track eng time split (new builds vs. triage/review) monthly post-launch.',
      link: { label: 'See AI Incident-to-PR pipeline →', href: 'systems.html#guiding-principles' }
    },
    'ca-coord': {
      type: 'assumption',
      exposure: 'med',
      title: 'Partner coordination drives most custom build latency',
      source: 'Strategic Principle #4 · Stated Assumption',
      summary: 'Assumes calendar time to ship a custom partner is dominated by external wait states (spec ambiguity, sandbox credentials, testing back-and-forth) rather than raw field-mapping code.',
      detail: 'With AI-native coding, writing field transforms takes hours; waiting 5 days for a partner to clarify webhook retries or send test payloads is what turns builds into multi-week projects.',
      flip: 'Dev shows build latency is mostly internal CRM/dialer plumbing rather than partner waits → invest in internal schema abstractions over partner onboarding kits.',
      validate: 'Dev Patel & Rachel Ng: breakdown of calendar days vs. coding hours on Keyrock & HomeBase.',
      link: { label: 'See Partner Loop Compression plan →', href: 'systems.html#guiding-principles' }
    },
    'ca-ai-pr': {
      type: 'assumption',
      exposure: 'med',
      title: 'AI Incident → Research → PR cuts outage triage to ~15m eng review',
      source: 'Strategic Principle #3 · Operating Assumption',
      summary: 'Assumes retained raw payloads + drift alerts give an AI agent enough deterministic context to diagnose field renames/missing fields, write a regression test, and open a PR for human approval.',
      detail: 'Explicit safety guardrail: automated PRs NEVER auto-merge changes touching opt-out, TCPA consent, or billing logic — the engineer always reviews and approves.',
      flip: 'High false-positive alert rate or low PR acceptance rate → tighten monitor to 3 core signals (schema drift, not-dialable spike, zero volume) before expanding automation.',
      validate: 'Measure PR acceptance rate & mean-time-to-detect during November rollout.',
      link: { label: 'Inspect live prototype drift monitor →', href: 'pipeline.html#alerts' }
    },
    'ca2-harbrook': {
      type: 'assumption',
      exposure: 'med',
      title: 'CA2: Harbrook ~250/mo run-rate, ≥22% conv, ~33% buy+sell',
      source: 'Stated Assumption · Decision #012 & #022',
      summary: 'Uses Harbrook’s own spec (“~250 at launch”) as a realistic initial run-rate rather than taking Partnerships’ “biggest lender” upside at face value. Pre-approval supports ≥ Keyrock’s 22% conversion.',
      detail: '1-in-3 purchase+sale share is inferred from the 3-referral test batch; “biggest lender” (~2,400/mo) would require ~10× growth or major market expansion.',
      flip: 'Rachel shows a committed 1,000+/mo ramp across multiple markets — even then, sequencing holds because Harbrook still requires the Phase 1 shared compliance/data-model fixes.',
      validate: 'Rachel Ng (Partnerships): market cap, ramp curve, and duplicate fee terms.',
      link: { label: 'Simulate Harbrook scenarios live →', href: 'thinking.html#simulator' }
    },
    'ca7-dialer': {
      type: 'assumption',
      exposure: 'med',
      title: 'CA7: Dialer supports list assignment & eligibility flags',
      source: 'Stated Assumption · Packet §7 Dialer Requirements',
      summary: 'Packet §7 notes the dialer uses source attribution to assign dialer lists and reads a call-eligible flag separate from consent. We assume Phase 1 can route autodial vs. manual via list assignment.',
      detail: 'Avoids needing a risky custom dialer schema overhaul before Oct 29.',
      flip: 'If the dialer is a rigid vendor product that cannot accept new flags, route per-channel eligibility strictly through separate autodial vs. manual-dial lists.',
      validate: 'Dev Patel (Engineering) during Week 1.',
      link: { label: 'See Scrutiny CA7 →', href: 'thinking.html#scrutiny' }
    },
    'ca-oct29': {
      type: 'assumption',
      exposure: 'low',
      title: 'Go-live planned to stricter Oct 29 date (19 biz days)',
      source: 'Date Audit · Decision #030',
      summary: 'Today is Thu Oct 1, 2026. The brief says “next month,” but Rachel & the Harbrook spec both state “4 weeks from signing” → Thu Oct 29, 2026.',
      detail: 'Planning to the stricter date protects the launch; if go-live is actually early November, we gain free buffer.',
      link: { label: 'View week-by-week timeline →', href: 'systems.html#timelineChart' }
    },
    'proof-pipeline': {
      type: 'proof',
      title: 'Working Python pipeline: 44 payloads → 45 decisions, 20/20 tests',
      source: 'prototype/ · stdlib Python 3.9+ (~1,300 lines incl. tests)',
      summary: 'Runs all 41 real packet payloads + 3 labeled synthetic Harbrook events/retries through shared adapters, identity, eligibility, update/idempotency, and duplicate linking — raising 9 monitor alerts.',
      detail: 'Honest boundary: proves the shared business logic and audit trail end-to-end in memory, not database persistence, migrations, or production dialer webhooks.',
      link: { label: 'Open Full 45-Decision Pipeline Explorer →', href: 'pipeline.html' }
    },
    'proof-owen': {
      type: 'proof',
      title: 'Owen Pruitt (Keyrock) — Suppressed on phone match',
      source: 'Pipeline Decision L-keyrock_05 · Customer C-413491',
      summary: 'Today: new email bypasses opt-out → called & texted. Shared layer: matched by phone 602-555-0159 → SUPPRESSED (zero contact, zero deal, zero fee).',
      detail: 'Proves F1 (phone opt-out check) + F8a (stop overwriting numbers) closes the Aug 12 compliance breach.',
      link: { label: 'Inspect Owen Pruitt audit row →', href: 'pipeline.html#outcomes' }
    },
    'proof-keisha': {
      type: 'proof',
      title: 'Keisha Grant (Harbrook) — Our text opt-out beats partner consent',
      source: 'Pipeline Decision L-HHL-R-000202 · Customer C-391451',
      summary: 'Harbrook sends text: true with a consent certificate, but Keisha opted out of texts with Clever. Shared layer blocks SMS while keeping call eligibility linked to the primary borrower.',
      detail: 'Proves per-person, per-channel eligibility prevents Harbrook from triggering a day-one compliance breach.',
      link: { label: 'Inspect Keisha Grant audit row →', href: 'pipeline.html#outcomes' }
    },
    'proof-ruth': {
      type: 'proof',
      title: 'Ruth Abernathy (HomeBase) — Linked past 180-day window',
      source: 'Pipeline Decision L-homebase_06 · Active Brightside Deal D-499004',
      summary: 'Active Brightside deal is 196 days old (past the 180-day cutoff). Today: called twice & paid $150 twice. Shared layer: linked to active deal, owner notified, credit facts recorded.',
      detail: 'Eliminates arbitrary cutoff blind spots on active deals while creating a clear audit record for partner credit.',
      link: { label: 'Inspect Ruth Abernathy audit row →', href: 'pipeline.html#outcomes' }
    },
    'proof-pike': {
      type: 'proof',
      title: 'J. Pike (Harbrook) — Phone-linked, 2 deals under 1 fee',
      source: 'Pipeline Decision L-HHL-R-000203 · Customer C-444315',
      summary: 'Arrived under a new email (jpike.home@) for purchase_and_sale. Phone links him to Jordan Pike’s active Brightside deal on the same property; creates 2 deals under one $150 referral fee with no duplicate call.',
      detail: 'Demonstrates multi-deal single-fee referral modeling + cross-partner phone identity.',
      link: { label: 'Inspect J. Pike audit row →', href: 'pipeline.html#outcomes' }
    }
  };

  window.CITATIONS = CITATIONS;

  /* ---------- Build shared Hover Popover + Slide-Over Drawer DOM ---------- */
  var pop = document.createElement('div');
  pop.className = 'cpop';
  pop.id = 'citePop';
  pop.setAttribute('role', 'tooltip');
  document.body.appendChild(pop);

  var backdrop = document.createElement('div');
  backdrop.className = 'cdraw-bg';
  backdrop.id = 'citeBackdrop';
  document.body.appendChild(backdrop);

  var drawer = document.createElement('aside');
  drawer.className = 'cdraw';
  drawer.id = 'citeDrawer';
  drawer.setAttribute('aria-label', 'Evidence & Citation Inspector');
  drawer.innerHTML =
    '<div class="cdraw-hd">' +
      '<div><div class="cdraw-k" id="cdKick">Evidence Inspector</div><h3 id="cdTitle">Citations &amp; Assumptions</h3></div>' +
      '<button type="button" class="cdraw-x" id="cdClose" aria-label="Close evidence drawer">&times;</button>' +
    '</div>' +
    '<div class="cdraw-body" id="cdBody"></div>';
  document.body.appendChild(drawer);

  var popTimer = null;
  var activePopId = null;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showPopover(btn, id) {
    var c = CITATIONS[id];
    if (!c) return;
    activePopId = id;
    var tm = TYPE_META[c.type] || TYPE_META.fact;
    var expHtml = c.exposure && EXP_META[c.exposure]
      ? ' <span class="pill ' + EXP_META[c.exposure].cls + '"><i></i>' + esc(EXP_META[c.exposure].label) + '</span>'
      : '';
    pop.innerHTML =
      '<div class="cpop-top"><span class="pill ' + tm.pill + '"><i></i>' + esc(tm.label) + '</span>' + expHtml + '</div>' +
      '<div class="cpop-t">' + esc(c.title) + '</div>' +
      '<div class="cpop-s">' + esc(c.summary) + '</div>' +
      (c.flip ? '<div class="cpop-flip"><b>Would flip if:</b> ' + esc(c.flip) + '</div>' : '') +
      '<div class="cpop-ft"><span>' + esc(c.source) + '</span><strong>Click to dive deeper →</strong></div>';

    pop.classList.add('open');
    var r = btn.getBoundingClientRect();
    var pw = Math.min(360, window.innerWidth - 24);
    pop.style.width = pw + 'px';
    var ph = pop.offsetHeight || 180;
    var left = Math.max(12, Math.min(r.left, window.innerWidth - pw - 12));
    var top = (r.bottom + 10 + ph > window.innerHeight) ? Math.max(12, r.top - ph - 10) : (r.bottom + 10);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }

  function hidePopover() {
    pop.classList.remove('open');
    activePopId = null;
  }

  function openDrawer(id) {
    hidePopover();
    var body = document.getElementById('cdBody');
    var kick = document.getElementById('cdKick');
    var title = document.getElementById('cdTitle');

    if (!id || id === '__index__') {
      renderIndex('all');
    } else {
      var c = CITATIONS[id];
      if (!c) { renderIndex('all'); }
      else {
        var tm = TYPE_META[c.type] || TYPE_META.fact;
        kick.textContent = c.source.toLowerCase().indexOf(tm.label.toLowerCase()) === 0 ? c.source : (tm.label + ' · ' + c.source);
        title.textContent = c.title;
        var expBadge = c.exposure && EXP_META[c.exposure]
          ? '<span class="pill ' + EXP_META[c.exposure].cls + '"><i></i>' + esc(EXP_META[c.exposure].label) + '</span>'
          : '';
        var html = '<div class="cd-badges"><span class="pill ' + tm.pill + '"><i></i>' + esc(tm.label) + '</span>' + expBadge + '</div>';
        html += '<div class="cd-block"><h4>What the evidence says</h4><p>' + esc(c.summary) + '</p>' + (c.detail ? '<p>' + esc(c.detail) + '</p>' : '') + '</div>';
        if (c.pushback) {
          html += '<div class="cd-block warn"><h4>Scrutiny &amp; revision</h4><p>' + esc(c.pushback) + '</p></div>';
        }
        if (c.flip) {
          html += '<div class="cd-block flip"><h4>What would change my mind</h4><p>' + esc(c.flip) + '</p></div>';
        }
        if (c.validate) {
          html += '<div class="cd-block"><h4>Day 1 validation owner</h4><p>' + esc(c.validate) + '</p></div>';
        }
        html += '<div class="cd-actions">';
        if (c.link) {
          html += '<a class="btn" href="' + esc(c.link.href) + '" data-carry style="padding:11px 18px;font-size:13px">' + esc(c.link.label) + '</a>';
        }
        html += '<button type="button" class="btn ghost" id="cdAllBtn" style="padding:11px 16px;font-size:13px">Browse all ' + Object.keys(CITATIONS).length + ' citations</button>';
        html += '</div>';
        body.innerHTML = html;
        var allBtn = document.getElementById('cdAllBtn');
        if (allBtn) allBtn.addEventListener('click', function () { renderIndex('all'); });
      }
    }
    backdrop.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function renderIndex(filterType) {
    var body = document.getElementById('cdBody');
    var kick = document.getElementById('cdKick');
    var title = document.getElementById('cdTitle');
    var keys = Object.keys(CITATIONS);
    kick.textContent = 'Evidence & Assumption Ledger';
    title.textContent = 'All ' + keys.length + ' Inline Citations';

    var counts = { all: keys.length, fact: 0, math: 0, assumption: 0, proof: 0 };
    keys.forEach(function (k) { if (counts[CITATIONS[k].type] != null) counts[CITATIONS[k].type]++; });

    var filters = [
      ['all', 'All (' + counts.all + ')'],
      ['fact', 'Packet Facts (' + counts.fact + ')'],
      ['math', 'Math (' + counts.math + ')'],
      ['assumption', 'Assumptions (' + counts.assumption + ')'],
      ['proof', 'Working Proof (' + counts.proof + ')']
    ];

    var html = '<div class="chips" style="margin:0 0 14px">' +
      filters.map(function (f) {
        return '<button type="button" class="chip-btn' + (filterType === f[0] ? ' active' : '') + '" data-cfilter="' + f[0] + '">' + f[1] + '</button>';
      }).join('') + '</div>';

    html += '<div class="cd-list">' + keys.filter(function (k) {
      return filterType === 'all' || CITATIONS[k].type === filterType;
    }).map(function (k) {
      var c = CITATIONS[k];
      var tm = TYPE_META[c.type] || TYPE_META.fact;
      return '<button type="button" class="cd-item" data-copen="' + esc(k) + '">' +
        '<div class="cd-item-top"><span class="pill ' + tm.pill + '"><i></i>' + esc(tm.label) + '</span>' +
        (c.exposure && EXP_META[c.exposure] ? '<span class="pill ' + EXP_META[c.exposure].cls + '"><i></i>' + (c.exposure === 'high' ? 'Untested' : c.exposure === 'med' ? 'Modeled' : 'Bounded') + '</span>' : '') +
        '</div><strong>' + esc(c.title) + '</strong><span>' + esc(c.summary) + '</span></button>';
    }).join('') + '</div>';

    body.innerHTML = html;
    body.querySelectorAll('[data-cfilter]').forEach(function (b) {
      b.addEventListener('click', function () { renderIndex(b.dataset.cfilter); });
    });
    body.querySelectorAll('[data-copen]').forEach(function (b) {
      b.addEventListener('click', function () { openDrawer(b.dataset.copen); });
    });
  }

  function closeDrawer() {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('cdClose').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrawer(); hidePopover(); } });

  /* Hydrate all inline [data-cite] elements */
  document.querySelectorAll('[data-cite]').forEach(function (el) {
    var id = el.getAttribute('data-cite');
    var c = CITATIONS[id];
    if (c && TYPE_META[c.type]) {
      el.classList.add('cite', TYPE_META[c.type].cls);
      if (c.exposure === 'high') el.classList.add('c-high');
    }
    el.addEventListener('mouseenter', function () {
      clearTimeout(popTimer);
      popTimer = setTimeout(function () { showPopover(el, id); }, 60);
    });
    el.addEventListener('mouseleave', function () {
      clearTimeout(popTimer);
      popTimer = setTimeout(function () {
        if (!pop.matches(':hover')) hidePopover();
      }, 120);
    });
    el.addEventListener('focus', function () { showPopover(el, id); });
    el.addEventListener('blur', function () { setTimeout(hidePopover, 120); });
    el.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      openDrawer(id);
    });
  });

  pop.addEventListener('mouseleave', hidePopover);
  pop.addEventListener('click', function () { if (activePopId) openDrawer(activePopId); });

  document.querySelectorAll('[data-open-citations]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDrawer(btn.getAttribute('data-open-citations') || '__index__');
    });
  });

  window.openCitationDrawer = openDrawer;
})();
