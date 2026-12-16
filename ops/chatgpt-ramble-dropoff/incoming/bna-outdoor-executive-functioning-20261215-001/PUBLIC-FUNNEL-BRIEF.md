# Public BNA funnel — concrete source and UI brief

## Source baseline

Read-only GitHub source inspection at master 752561edfd186b8dc86d008831aea5032e446162. This is not a live-browser or deployed-SHA verification.

| Surface | Actual current source / contract |
|---|---|
| /, /index.html, /public, /public/, /he | server.js -> public/bna-current-home.html; preserve One Time single-tenant exception |
| Shared shell | public/js/bna-site-nav.js plus fallback HTML; public/css/bna-site-nav.css, bna-coop-home.css, bna-current-site.css |
| Hero | sitting%20on%20grass.jpg; old Geulah/co-op wording; replace as requested |
| Program interest | /join and /he/join -> src/lib/bna/coop-join-page.js -> public/bna-coop-join.html + public/js/bna-coop-join.js |
| Interest API | /api/bna/coop-interest -> src/lib/bna/torah-interest-gateway.js -> Life Skills /api/public/bna-coop-inquiries |
| Trips | src/lib/bna/fishing-academy-gateway.js maps /fishing-academy routes to Life Skills /en/florida or /he/florida; program sunday_fishing_academy |
| Support | /support and /he/support -> support-page.js + public/support.html + bna-support-interest.js; /api/bna/support-interest -> Life Skills /api/public/bna-support-inquiries |
| Blog | /blog, /he/blog and article routes -> public/blog.html, blog-post.html, js/bna-content.js; dynamic website-blog-posts.json arrays currently empty |
| Legacy public school offer | public/school.html, dormant public/index.html, public FAQ/nav/metadata/helper context; audit actual reachable routes |

Brand source config/brands/bna.json and memory-topics/brand-kits.md: cream #f7f2de, navy #101827, teal #147d7a, cyan #19b7c5. Reuse existing tokens, shell and typography. Do not use One Time black/yellow. Inspect current source before applying this map if master changed.

## Selected direction and proposed copy

Selected: BNA umbrella; first after-school cohort in North Miami Beach, grades 3–5; shared projects, outdoor activity, life skills/leadership, goals/accountability, individual coaching; year-round relationship and optional enhanced summer for same cohort. Model10/15boys but do not publish capacity or price as settled. Two meetings weekly comes from earlier accepted direction; days/hours and exact age range remain open.

Proposed main navigation: Program | Trips & Adventures | AI for Schools | About | Join the interest list. Keep accurate sign-in access unobtrusive. Project examples can sit within Program. Do not remove private school routes.

Proposed hero headline: After-school life skills and leadership for boys.
Location line: North Miami Beach · Grades3–5.
Proposed body: Hands-on projects, outdoor activity, and coaching in planning, teamwork and following through—in a Torah environment.
Primary CTA: Join the interest list -> existing /join after corresponding copy/contract update.

Page sequence: hero; what boys do; coaching and personal goals; program details; trips; AI portfolio/policy/support; about; short FAQ; closing CTA. Proposed final sentences must be presented in the copy review; no generic generated mission essay or invented credentials/testimonials/results.

## Hero and visual specification

Use approved/authorized images showing a shared project, garden work, outdoor collaboration and planning. Do not present generated/stock models as actual pupils. Remove the current teacher-and-child hero from the public hero, preserve the asset archive. Background-only rotation approximately2000ms; headline/CTA position remains fixed. Include pause/play with accessible label; pause on focus/hover/user interaction; reduced-motion static fallback; no autoplay audio. First image loads eagerly with dimensions; subsequent images responsive/optimized and lazy/prefetched without shifting layout. CTA is present on first paint and accessible without carousel JS. W3C reference: https://www.w3.org/WAI/tutorials/carousels/animations/ .

Phone: single-column reading order, standard existing hamburger, no horizontal scroll, touch targets at least 44 px, comfortable body type/contrast, submit stays reachable above the keyboard. Tablet/desktop: consistent max-width and spacing, two-column project/AI details where useful. Test 360/390, 768 and 1440 px plus keyboard navigation. EN/HE must not disagree about the offer; handle RTL genuinely rather than retaining old school copy.

## Public copy cleanup and article preservation

Remove general Blog/Articles nav and homepage lists, old tagline, school-opening/co-op enrollment claims and stale season/age/pricing promises from active public discovery. Update title/description/open-graph/schema/FAQ/helper knowledge and sitemap consistently. Keep archive copies before changing original article bodies. Define intentional legacy URL behavior: exact replacement redirect if equivalent; otherwise honest archive/unavailable state. Do not redirect an unrelated old article to a misleading new claim.

The intended original AI essay is unresolved. Candidate healthy-technology-use-jewish-children in bna-content.js and two AI video transcripts do not prove identity. Do not rewrite the essay or claim it was verified. Recover original source/version and record a content hash. Its approved dedicated AI article route can remain reachable even though the general blog disappears. Hide general promotion now without destroying source history.

## Interest form and state contract

Parent journey: public page / QR -> chooseprogram / trips -> short guest form -> on-screen receipt -> private follow-up / enrollment later. No forced account or app installation before inquiry.

Fields: parent name/contact, child grade, general area, availability, program interest, optional referral code. Trips additionally capture Sunday/summer/both preference and requested group size. These are concept fields: map to existing supported upstream schemas and coordinate contract changes with the owner; do not guess field names or silently drop fields. Keep marketing consent clear, separate and versioned. Do not collect health records or school-private information here.

| State | Required result |
|---|---|
| Initial | Correct program selected; clear interest-only language; accessible labels |
| Validation error | Inline field guidance; no lost entries or false submission |
| Submitting | Disable duplicate action; preserve existing operation ID/idempotency |
| Success | Genuine saved receipt/reference; show requested interest, not reserved place |
| Timeout/unknown | Explain save is uncertain; retry/readback by same operation ID |
| Failure/offline | Preserve input; explicit retry; no false success or second lead |
| Repeat inquiry | Correct contact/group attribution; no duplicate lead or automatic enrollment |
| Wrong scope | Server binds program/workspace; cannot inject school/provider identity |

Keep the first-party BNA/Life Skills system of record. No new GHL, marketing send, enrollment, Stripe product or ledger from an interest submission. Test helper/intake retention of reviewable UI ideas separately from immediate authorized data updates.

## Referral proposal — not activated

Recommend20% credit toward organizer's own eligible trip fare per qualifying paid referred friend, maximum 100% after five. Example: $150 fare, $30 per friend; five paying friends plus organizer make six attendees. Interest-only leads earn $0. Define attribution, payment/cancellation window, duplicates/self-referrals, cap and expiry before public copy or reward activation. Use opaque codes, not child names. Existing customer contracts remain valid. The user floated half-off and free-after-five; no exact offer has been selected.

Financial illustration only: fare $150, per-attendee cost $40, fixed cost $200, fees 3%; six paying gives $433 margin; five paying and six attending gives $287.50 before owner labor/transport. No live price configuration.

## AI portfolio, policy and funding

Show authorized synthetic/redacted dashboard examples: classroom planning/accountability, work review, administrative workflow. Never load real pupil/parent/private-note/recording data into public screenshots or demo APIs. Clearly label synthetic demonstrations. Link the recovered original AI essay unchanged and the policy.

Funding purpose: approved school automations/implementation, training, tools and maintenance. Do not promise unlimited free implementation, guaranteed grant/fellow, tax deductibility or active restricted fund before recipient/terms are verified. Existing /support is interest, not proof of donation checkout. Claude Corps is conditional nonprofit host support: https://www.anthropic.com/claude-corps/host . Do not count it as guaranteed labor or cash.

Keep functioning school URLs. No DNS/account change or Drive migration in this scope. A teacher account, privacy checkbox or paid storage tier is not sufficient authorization. School-approved storage, service provider permissions, tenant authorization, restricted roles, access logs and retention/deletion must match any policy. Public BNA, Toras Emes and other institution records remain scoped. The requested email forward is already complete; no repeat send.

## Financial planning inputs — internal proposal only

Housing $4,000/month (user budget); assistant $900, insurance $300, admin $250, marketing $250 = fixed $5,700. Variable $80/child plus 3% fees. 15 × $600 gives $1,830/month before owner pay/tax; 15 × $800 gives $4,740. With hypothetical shared venue $1,200 replacing housing $4,000, 15 × $600 gives $4,630. Tuition required at 15 boys for $4,000 owner pay is about $749.14; for $5,000 it is $817.87. Startup cash $30,900 with prepaid last month and $11,400 reserve; $26,900 without last month. Capacity, venue legality, actual costs and demand are unverified. No summer revenue assumed. Do not publish these scenarios as offers.

## QR destinations and release evidence

Reuse existing owned domain and verified intake routes; no invented domain or unverified shortener. Generate QR PNG/SVG only after correct destination/attribution and signed-out mobile flow pass. Print human-readable URL. Separate program / trips/support links can share one brand and system of record; no requirement to create three databases.

Start with existing tests: tests/bna-current-article-navigation.test.js, bna-coop-form.test.js, bna-coop-join-page.test.js, bna-support-form.test.js. Update assertions for selected scope, retaining real receipt/privacy/idempotency protections. Add meaningful targeted checks for changed route behavior and upstream mapping. Cover successful/uncertain/repeated/failed forms, carousel pause/reduced motion, EN/HE responsive navigation, no old school/blog promotion, and private-route isolation. Registry/action rows must name controls and destinations. Capture changed-route screenshots with synthetic data only. Run current PQC/release gates, deploy approved scope, record deployed SHA and live readback before Done.

No production UI, test suite, runtime validator, QR target change or deployment was performed in this ChatGPT source audit.
