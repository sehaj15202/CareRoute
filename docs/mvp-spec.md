# MVP Spec — "Where Do We Go Right Now?" (working name: CareRoute)

**One-line pitch:** When someone in your house is sick at 9pm, we don't just show you wait times — we get you seen, at the right level of care, as fast as possible.

**Positioning note (critical):** ERstat.ca, ER Watch, and howlongwilliwait.com already aggregate wait times. Wait times are now a commodity. This MVP competes on **resolution**: the session ends with a booked appointment, a started virtual visit, or a confident "go to X now" — not with a data table. That routing/booking layer is also where 100% of the revenue lives, so the incumbents' head start is on the free part.

---

## 1. Scope of the MVP

- **Geography:** GTA only. Suggested pilot zone: Peel + Etobicoke (Brampton Civic, Credit Valley, Mississauga Hospital, Trillium Queensway UCC, Etobicoke General, Osler's Peel Memorial urgent care) — dense, underserved, and one of the worst ER-wait regions in the province, so the pain is sharpest.
- **Audience for v1:** parents of young children and adult children of elderly parents. These two groups have the highest episode frequency and the lowest risk tolerance.
- **Platform:** mobile-first web app (PWA). No native app for MVP — nobody downloads an app during an emergency; they Google. Native comes later, after SEO and repeat usage prove out.
- **Explicitly out of scope for MVP:** symptom diagnosis/triage AI, hospital partnerships, insurance/benefits integrations, anything outside the GTA.

## 2. The core flow (what a user experiences)

1. **Safety gate first.** Landing screen: "Is this an emergency? Chest pain, trouble breathing, stroke signs, severe bleeding, loss of consciousness → Call 911 now." One tap dials. This is always the first screen, unskippable on first visit, never outranked by anything monetized. Also persistent: 811 nurse line link.
2. **Who + what.** Two taps: who is sick (child / adult / senior) and a *category picker*, not a symptom checker — "fever/flu-like," "cut or injury," "rash/skin," "eye/ear," "urinary," "stomach," "mental health crisis," "not sure." Categories map to care levels; we never diagnose.
3. **Ranked options screen (the product).** For the selected category + location, one ranked list mixing care types:
   - Virtual doctor — "seen in ~20 min, OHIP-covered" (partner deep link)
   - Pharmacist — "can prescribe for this today, no appointment" (Ontario minor-ailments program; map of open pharmacies) 
   - Urgent care / walk-in — name, distance, **open now + closes at**, estimated wait where known
   - ER — name, distance, current posted wait, and honest framing ("waits shown are averages to first assessment; triage severity changes everything")
   Each option shows: time-to-seen estimate, distance/drive time, cost (OHIP vs. private), and ONE action button (Book / Start visit / Directions / Call).
4. **Resolution.** The session ends in an action, then a single follow-up notification next day: "Did you get care? How long did it take?" — this feedback loop builds the proprietary dataset (real experienced waits vs. posted waits) that becomes the long-term moat.

## 3. Data plan

**Tier 1 — hospital wait times (commodity, buy or scrape):**
- Many GTA networks self-publish live ER waits (UHN, Trillium, Halton Healthcare, Humber River, Osler, etc.). Build scrapers per site with a normalization layer (each hospital defines "wait" differently — document each definition and display it honestly).
- Week-1 task: full inventory of which GTA sites publish what, update frequency, and terms of use. Expect breakage; build scraper-health monitoring from day one.
- Strategic option: don't fight ERstat — evaluate licensing/partnering for their feed later. Your value is downstream of this data anyway.

**Tier 2 — the data nobody else has (your actual moat):**
- **Walk-in and urgent care reality:** hours, whether they're accepting patients today, typical same-day cutoff times, whether they cap daily volume. This is NOT online anywhere reliable. Build it the concierge way: call every clinic in the pilot zone weekly (later daily, later via clinic self-serve portal). ~60–100 clinics in the pilot zone = one afternoon of calls. Grubby, unscalable-looking, and exactly why competitors won't do it.
- **Pharmacy minor-ailment participation:** which pharmacies near the user actually offer minor-ailment prescribing and their hours. Same phone-verification method.
- **Experienced waits:** the post-visit feedback loop from §2.4.

**Tier 3 — static context:** Ontario Health published performance data (monthly averages by hospital) to power "typically busy at this hour" hints before you have your own history; Google Places for locations/hours as a base layer (verified by your calls, since Google hours for clinics are chronically wrong).

## 4. Build stack (existing APIs only, per your constraint)

- Frontend: PWA (Next.js or similar), mobile-first, brutally fast and legible — this gets used one-handed at midnight holding a feverish child.
- Data: Postgres + a scraper service (Playwright/cron) + normalization layer. LLM API (Claude) to parse the messier hospital pages and to keep scrapers resilient to layout changes.
- Maps/distance: Google Maps Platform (Places, Distance Matrix).
- Notifications: Twilio SMS + web push for wait-drop alerts and the feedback ping.
- Analytics: privacy-first (this is health-adjacent — no ad-tech SDKs; it's both the right call and a marketing point).
- Booking v1: deep links + phone taps. Booking v2: partner APIs/affiliate links (virtual care platforms, pharmacy booking). Do not build scheduling infrastructure in MVP.

## 5. Legal/safety guardrails (do these before launch, not after)

- Plain-language disclaimer everywhere: informational service, not medical advice, not affiliated with hospitals; 911/811 framing as in §2.1.
- Lawyer review (health law + terms) of: the category-picker wording (must not constitute triage), the disclaimer, and scraping exposure. Budget ~$3–5k.
- No accounts required; collect minimal data; no sale of user data ever (put it in the terms — it will matter to insurers/employers later, and to journalists).
- Monetization rule, hard-coded: paid options can never outrank clinically equivalent-or-safer free options; emergency guidance is never adjacent to anything paid.

## 6. Monetization sequencing (from our discussion, condensed)

- **Phase A (launch–month 6):** free, no revenue. Success metric = usage + resolution rate.
- **Phase B (months 4–9):** referral deals — virtual care platform(s) per-consult fee; pharmacy booking partners; possibly private-pay clinics clearly labeled. Target $10–25 per converted referral.
- **Phase C (months 9–18):** B2B embed (benefits platforms/insurers, per-employee-per-month) and health-system pilots armed with your diversion data ("X% of our low-acuity users chose urgent care/virtual instead of ER").
- Garnish: $25/yr family plan (saved profiles, wait-drop alerts for chosen hospitals, multi-location watch for aging parents).

## 7. 60-day plan

**Weeks 1–2 — Reconnaissance**
- Inventory every live wait-time source in the GTA (hospital by hospital); document format, frequency, terms.
- Phone-survey all walk-ins/urgent cares in the pilot zone: hours, capacity behavior, willingness to be listed / update via text weekly ("free patients for a 30-second weekly text" is the pitch).
- Study ERstat/ER Watch closely: what they do well, what they don't touch (booking, walk-in reality, resolution). Confirm the gap.
- Talk to 15 target users (parents, caregivers) about their last "where do we go" episode. Capture the exact decision sequence.

**Weeks 3–6 — Build**
- Scrapers + normalization for pilot-zone hospitals; clinic database from the phone survey; the 4-screen flow from §2.
- Legal review in parallel.
- Line up ONE virtual-care partner conversation (pitch: "we hand you patients at the moment of need; pay per completed consult"). Even a plain affiliate arrangement is fine for v1.

**Weeks 7–8 — Pilot**
- Soft launch in the pilot zone: parent Facebook groups, school/daycare newsletters, Reddit (r/BramptonOntario, r/mississauga), and SEO pages per facility ("[Hospital name] ER wait time right now — and 3 faster alternatives") — note ERstat is winning search this way already; your pages must add the alternatives/booking angle they lack.
- Watch the funnel: sessions → option chosen → resolved episodes → next-day feedback response rate.

## 8. Success metrics & kill criteria (evaluate at day 60–90)

**Green lights:**
- ≥1,000 sessions/month in pilot zone with minimal paid spend
- ≥40% of sessions end in a tapped action (call, directions, book, start visit)
- ≥15% of low-acuity sessions choose a non-ER option (the diversion stat that sells Phase C)
- Clinics answer the weekly update text ≥70% of the time (proves Tier-2 data is sustainable)

**Kill / pivot signals:**
- Users treat it as a lookup and bounce (action rate <15%) → you've built a worse ERstat; pivot to B2B data/embed or stop
- Virtual-care partners won't pay per referral → revenue thesis fails; reassess before spending month 4+
- Scraper maintenance consuming >30% of all effort with no data partnerships in sight → the commodity layer is eating you; license instead of scrape

## 9. Honest competitive read

- **ERstat** is the one to respect: national coverage, forecasts, alerts, pharmacist redirection, strong SEO. Assume they will add booking eventually. Your bets: (a) resolution/booking depth beats breadth, (b) the phone-verified walk-in layer is defensible grunt work, (c) GTA density first beats national thin coverage.
- **Ontario Health** could ship an official tool; it would likely stop at data display (governments don't do referral routing). Your Phase C strategy makes them a customer, not a competitor.
- **Jane-style clinic software** owns clinic calendars; long-term, booking integrations go through them or around them — same dynamic we discussed for the Zocdoc idea, same answer: own the demand side first.
