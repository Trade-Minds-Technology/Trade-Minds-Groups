# Trade Minds Groups · Homepage and page audit

[Local homepage](http://127.0.0.1:3015/) · [50 desktop and mobile screenshots](docs/approved-home/index.html) · [Master topic map](http://127.0.0.1:3015/review#topics)

## What changed

All twelve approved homepage sections are in normal reading order. The five topic tab bars and the extra selector above the embedded tools have been removed. Eight longer topics now open on their own pages. The animated marquee, brand, navigation, forms and footer retain their shared behaviour. All 20 original topic links were tested in the local review build.

| Layout | Mobile at 390 px | Desktop at 1440 px |
|---|---:|---:|
| Previous five tab groups, 11 topics visible | 10,634 px | 8,795 px |
| All 20 topics visible together | 19,660 px | 14,665 px |
| Approved 12 sections | 10,590 px | 8,377 px |
| Reduction against all 20 visible | 46% | 43% |

The [current measurements](docs/results/client-audit.json) include the footer. The [20-section comparison](docs/section-review/sizes.json) contains the measurements behind the earlier layout options. The figures describe document height after fonts loaded with reduced motion. They do not predict reading time or sales.

## Homepage in reading order

| Section | Visitor action and destination |
|---|---|
| [1 · Hero and marquee](http://127.0.0.1:3015/#home) | Choose one specialist or Trade Minds ONE. All six links below the hero remain usable. |
| [2 · Numbers](http://127.0.0.1:3015/#experience) | Describe the five divisions, one coordinated programme, twelve assessment areas and the first 90 days. These are programme counts. |
| [3 · Challenges](http://127.0.0.1:3015/#reality) | Recognise five warning signs. The next action opens the [15-point health check](http://127.0.0.1:3015/solutions/trade-minds-one#symptoms). |
| [4 · Trade Minds ONE](http://127.0.0.1:3015/#one) | Select one of five capacities on the orbit. The programme details stay on [ONE](http://127.0.0.1:3015/solutions/trade-minds-one). |
| [5 · Five divisions](http://127.0.0.1:3015/#divisions) | Open the relevant team from the original desktop fan or phone list. |
| [6 · Industries](http://127.0.0.1:3015/#industries) | Explore property, trading or a textile enquiry using the photo selector. Textiles remains an enquiry until product scope is confirmed. |
| [7 · 90-day summary](http://127.0.0.1:3015/#roadmap) | See three milestones at a glance. The [full interactive quarter](http://127.0.0.1:3015/solutions/trade-minds-one#roadmap) and [year plan](http://127.0.0.1:3015/solutions/trade-minds-one#full-year) live on ONE. |
| [8 · Illustrative case](http://127.0.0.1:3015/#stories) | Show the example reporting sequence here. The [evidence page](http://127.0.0.1:3015/case-studies#stories) explains how records and permissions are checked. |
| [9 · World map](http://127.0.0.1:3015/#belief) | Keep the founder quote and the animated India map here. [About](http://127.0.0.1:3015/about#belief) explains ownership and implementation. |
| [10 · Tools](http://127.0.0.1:3015/#insights) | Open the assessment, calculator, sales funnel, marketing checklist, automation checklist or owner self-check directly. [Insights](http://127.0.0.1:3015/insights) hosts the full library. |
| [11 · FAQ](http://127.0.0.1:3015/#faq) | Answer shared questions about fit, delivery, investment and expectations. |
| [12 · Contact](http://127.0.0.1:3015/#contact) | Offer a direct path to [Contact](http://127.0.0.1:3015/contact) or a private [self-review](http://127.0.0.1:3015/assessment). |

## Eight original bookmarks

The earlier links are supported for visitors who already saved them. The site uses links to the final pages in its current navigation. The fallback for archived URL fragments uses browser JavaScript.

| Old bookmark | Where it opens |
|---|---|
| [/#outcomes](http://127.0.0.1:3015/#outcomes) | [/about#outcomes](http://127.0.0.1:3015/about#outcomes) |
| [/#founder](http://127.0.0.1:3015/#founder) | [/founder-story#founder](http://127.0.0.1:3015/founder-story#founder) |
| [/#connection](http://127.0.0.1:3015/#connection) | [/founder-story#connection](http://127.0.0.1:3015/founder-story#connection) |
| [/#compare](http://127.0.0.1:3015/#compare) | [/solutions/trade-minds-one#differences](http://127.0.0.1:3015/solutions/trade-minds-one#differences) |
| [/#systems](http://127.0.0.1:3015/#systems) | [/solutions/business-management-systems#systems](http://127.0.0.1:3015/solutions/business-management-systems#systems) |
| [/#method](http://127.0.0.1:3015/#method) | [/solutions/trade-minds-one#method](http://127.0.0.1:3015/solutions/trade-minds-one#method) |
| [/#cost](http://127.0.0.1:3015/#cost) | [/insights#cost](http://127.0.0.1:3015/insights#cost) |
| [/#tools](http://127.0.0.1:3015/#tools) | [/assessment](http://127.0.0.1:3015/assessment) |

## What was repeated

The initial audit covered 21 routes and 128 page elements, including closed details, identified articles and fieldsets. The current scan covers 21 routes and 120 such elements. Ten homepage section numbers originally appeared on a second page. Two topic numbers remain shared because a short preview and a full experience cover the same subject.

| Check | Previous build | Current build |
|---|---:|---:|
| Shared Design 05 topic numbers | 10 | 2 |
| Matching text across pages, longer than 35 characters | 48 | 0 |
| Matching text within the same page, longer than 35 characters | 3 | 0 |
| Duplicate HTML IDs | 0 | 0 |
| Missing internal pages or fragment targets | 0 | 0 |

The [initial scan](docs/results/section-audit-before.json) and [final scan](docs/results/section-audit.json) compare exact text in headings, paragraphs, summaries, quotes and list items in the initial rendered main area. They exclude the header, footer and content marked as decorative. The two remaining shared topic numbers have distinct markup. The homepage timeline and list of questions link to the ONE interactive plan and Insights resource library. A structural check compares element order for matching Design 05 numbers. It cannot establish visual uniqueness of every component. Short interface labels, brand terms, form controls and accessibility patterns are intentionally consistent.

## Review by destination

| Page | Decision |
|---|---|
| [About](http://127.0.0.1:3015/about) | The founding principle now explains how ownership works. Six outcomes remain here. A sales handover illustrates cooperation across divisions. |
| [Founder Story](http://127.0.0.1:3015/founder-story) | The origin, timeline and team diagram stay together. Home links here through the numbers section. |
| [Trade Minds ONE](http://127.0.0.1:3015/solutions/trade-minds-one) | Detailed fit, capacity diagrams, 90-day animation, full year, method and 12-point comparison stay on the programme page. Capacity purpose, role and risk descriptions have a single location within the relevant diagrams. The separate example and scenarios from the programme source are preserved. |
| [Assessment](http://127.0.0.1:3015/assessment) | The 12-question assessment and resume flow run here. Home links straight to this page. |
| [Sales Growth Mentoring](http://127.0.0.1:3015/divisions/sales-growth-mentoring#problems) | A sample conversion funnel shows where to check a stalled proposal. Its numbers are illustrative. |
| [Brand Build](http://127.0.0.1:3015/divisions/brand-build#problems) | A sample textile supplier message compares a broad promise with an invitation for a specific buyer. |
| [Recruit](http://127.0.0.1:3015/divisions/recruit#problems) | A hiring timeline follows a coordinator from interview through the first month. The hiring framework keeps its six steps. |
| [Skill Build](http://127.0.0.1:3015/divisions/skill-build#problems) | A role play demonstrates how to clarify a price objection. A coaching question checks the response. |
| [Technologies](http://127.0.0.1:3015/divisions/technologies#problems) | An illustrated enquiry handover shows who handles the exception when a lead has no assigned owner. |
| [Business Management Systems](http://127.0.0.1:3015/solutions/business-management-systems#delivery) | The shared website, CMS, CRM and reporting demo, product comparison, setup, commercial terms, permissions, data, migration and integration questions have one location. |
| [Real Estate](http://127.0.0.1:3015/systems/real-estate#workflow) | A numbered site-visit timeline follows one buyer to a booking handover. The product page covers property records, approvals and reporting. |
| [Trading and Distribution](http://127.0.0.1:3015/systems/trading-distribution#workflow) | An order ledger shows dealer ownership from enquiry to fulfilment. The page covers quotations, stock exceptions and reporting. |
| [Case Studies](http://127.0.0.1:3015/case-studies) | Measurement, record quality and permission checks replace the repeated photo story. The example on Home does not represent a verified client result. |
| [Insights](http://127.0.0.1:3015/insights) | The full calculators, self-checks, report actions, category filters and worksheets live here. |
| [Contact](http://127.0.0.1:3015/contact) | The Coimbatore office, phone, directions and enquiry flow remain available. |
| [Careers](http://127.0.0.1:3015/careers) | The job-seeker path stays separate from employer recruitment services. |
| [Privacy](http://127.0.0.1:3015/privacy) · [Terms](http://127.0.0.1:3015/terms) · [Cookies](http://127.0.0.1:3015/cookies) | Preserve distinct policy subjects and their existing review status. |
| [Private review](http://127.0.0.1:3015/review) | All twenty master topics have existing destinations. Internal review records retain draft and evidence status. |

## Verification

The review and public builds, TypeScript, lint and eight unit tests passed. All [180 browser tests](docs/results/approved-final.log) passed in the final run across Chromium, Firefox and WebKit. All 54 unique site links in this report were checked against the corresponding routes and the eight archived bookmarks. The browser suite checks the homepage, accessible names, keyboard controls, touch navigation, reduced motion, tools and form handling. Automated viewport tests cover 320, 390, 768, 1024, 1440 and 1920 px.

- [Route and bookmark checks](docs/results/client-audit.json) covered the 21 routes at 390 and 1440 px, all 20 topic destinations and original bookmarks, canonicals and phone links.
- [Trade Minds ONE](docs/results/one-direct.json) retained coverage of 31 document topics. [Diagram checks](docs/results/one-graphics.json) exercised 21 interactive diagrams and 149 selection controls at both 390 and 1440 px.
- [Homepage scroll checks](docs/verification/scroll-checks.json) verified header state, fan motion, reduced motion and loading for 19 photo subjects. The 16 other named pages were also checked at desktop and phone sizes.
- The current screenshot gallery was checked at 320, 390 and 1440 px.

The site was reviewed locally. No deployment, CRM submission or application was made. Browser emulation does not verify physical handsets or screen readers. The [earlier document review](CLIENT-AUDIT.md) records the source documents and remaining production approvals.
