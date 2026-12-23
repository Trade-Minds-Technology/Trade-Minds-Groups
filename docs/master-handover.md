# Trade Minds Groups · Design 05 and Architecture Master V2

This is a local review build. Open [the website](http://127.0.0.1:3015/), [the 43-page requirement map](http://127.0.0.1:3015/review#master), [the section comparison](design-05-full/index.html), [the test record](test-results.md) or [the approval list](approvals.md).

## Reviewing the design

The homepage shows the twenty sections from the supplied `design/home-review/05.html` in their original order. The control beneath the three shortcuts opens a section list. Short view keeps the introduction, divisions, ONE, business systems and contact. Full view is the default on a new visit. The standalone pages keep their own URLs, headings and calls to action.

| Review area | What to open | What to check |
|---|---|---|
| Identity and credibility | [Belief](http://127.0.0.1:3015/#belief) and [private proof](http://127.0.0.1:3015/review#drafts) | Supplied logo, blue header fading to white, founder wording, original geographical map and evidence for draft figures |
| Business problems | [Outcomes](http://127.0.0.1:3015/#outcomes) and [connection diagram](http://127.0.0.1:3015/#connection) | Six outcomes, five symptoms and how responsibility changes with one strategy |
| Divisions | [Five cards](http://127.0.0.1:3015/#divisions) | Use the arrows or a swipe. Follow a card, choose a framework step and review the service-specific enquiry |
| Trade Minds ONE | [Capacity wheel](http://127.0.0.1:3015/#one) and [roadmap](http://127.0.0.1:3015/#roadmap) | Five capacities, first 90 days, all year phases, ten-step method and comparison |
| Technology | [Workflow](http://127.0.0.1:3015/#systems) and [industry selector](http://127.0.0.1:3015/#industries) | Website, CMS, CRM, reporting, two proposed products and textiles as a conversation |
| Tools | [Cost](http://127.0.0.1:3015/#cost), [self-checks](http://127.0.0.1:3015/#tools) and [worksheets](http://127.0.0.1:3015/insights#worksheets) | Change assumptions and currencies. Check the table and download a text summary without supplying an email |
| Commitment | [FAQ](http://127.0.0.1:3015/#faq) and [contact](http://127.0.0.1:3015/contact) | Scope, expectations, permission and the unsent enquiry brief |

The 20 homepage sections and 20 content records are separate inventories. There are sixteen named routes and four private draft product records. The [topic list](http://127.0.0.1:3015/review#topics) links each homepage section to a more detailed destination.

The requested updated header, review photos, brand mark, day-labelled diagram and interactive assessment account for visible differences from the sample. Local photographs are illustrative. The site uses programme counts while company figures await verification. No founder image, customer evidence, software screenshot or business performance result has been fabricated.

## Content workflow · PDF pages 39–41

1. Editors update the relevant record in `src/content` and the page or component containing the associated copy. Route ownership and status are in `content/site-map.json`. The homepage order is in `src/app/page.tsx` and `src/content/design-index.ts`. Update both if the order changes.
2. Reviewers check the page at desktop and phone sizes, including links, headings, image descriptions, disclosures and consent. Match photo sources against the [asset register](asset-register.md).
3. Product owners verify each named system against a real demonstration. Record availability, dependencies, screenshots, implementation, permissions, migration, support, pricing and exceptions. Keep the two named routes in product review until confirmed.
4. For Products 03–06, select a record on [the verification desk](http://127.0.0.1:3015/review#products). Save a revision and load its history in the same browser. This is temporary local browser storage. Clearing site data removes it. Transfer any approved text to the source records before rebuilding. Keep the four URL fields empty until names and specifications are confirmed.
5. The founder reviews identity, capabilities, wording, figures and the assessment rubric. Until approval, the twelve responses give qualitative guidance without a score. Keep the anonymised case private pending evidence and written permission.
6. Rebuild and test both modes using [the project commands](../README.md). Route stage, release approval and photo approval are independent gates. Keep the local site unindexed. Verify links when only a subset of products or stories is approved.

The current content store is file based. A production CMS still needs named accounts, role permissions, review history, publishing and archive controls, approved article sources, redirects and recovery procedures. The local product desk gives a private draft preview only.

## Enquiry mapping · PDF pages 37 and 40

The browser sends a JSON POST to `/api/enquiries`. The server requires name, company, country, service, email and affirmative privacy consent. A phone number is required for a call. Marketing permission is separate. Each queue receives only its own service fields alongside common fields.

| Service | Queue | Additional fields |
|---|---|---|
| Trade Minds ONE | one | stage, constraints, readiness |
| Sales Growth Mentoring | mentoring | salesTeam, salesChallenge |
| Brand Build | brand | website, audience, campaigns, assets |
| Recruit | recruit | role, positions, hireLocation, seniority, experience, urgency |
| Skill Build | skills | participants, topic, audienceRole, format |
| Technologies | technology | product, existing, users, integrations |

The adapter passes the service, queue, form fields, marketing preference, logical source, receipt time, consent version and context. The context can include the tool ID and version, optional campaign fields, proposal intent, locale and timezone. Tools map to their canonical destinations. Confirm event attribution for home widgets before connecting production analytics. Assessment answers and calculator inputs stay local.

The HTTP adapter expects a successful response with a nonempty string `id`. A failure keeps the brief available and allows retry. An unconfigured endpoint cannot confirm delivery. Local fixtures use TEST references. The process-local rate limiter and duplicate cache are scoped to a single running process. Durable deduplication, customer identity, assigned owners, next actions, opt-outs, admin alerts, agreed response times and restricted reports remain production integration work.

## Before any external release

- Obtain the [outstanding sign-offs](approvals.md). Confirm product and case permissions, corporate contact channels, domain, legal identity and consent wording.
- Select hosting, CMS, CRM, notification and analytics providers. Assign the release owner, content owner, platform administrator and lead-routing owners. Transfer credentials through the chosen secure handover channel.
- Confirm the final public domain before producing canonical URLs, social previews, production redirects, search metadata and the approved sitemap. Check for private records in rendered HTML and assets.
- Exercise the delivery and recovery flows against an approved staging tenant with test records. Check suppression, failed handovers, retry, owner notification and booking status. Test physical devices and screen readers.
- Before deployment, retain a known working build, content export, media manifest and configuration references. Restore a copy in an isolated environment. Check the route inventory and a test enquiry before accepting the recovery plan.
- Test domain and TLS settings, monitoring and the rollback procedure. On release failure, restore the previous verified build and compatible content version, pause outbound handovers and reconcile queued requests before enabling delivery again.

No hosting, production integration, publication, external communications or restore exercise was performed in this review.
