# Previous Design 05 tests

For the 17 named pages and four utility pages, see [the current section audit](../SECTION-AUDIT.md). The records below predate the shorter homepage and Careers.

Open the [website](http://127.0.0.1:3015/), [Architecture Master V2 coverage](http://127.0.0.1:3015/review#master), [twenty-section comparison](design-05-full/index.html) or [handover guide](master-handover.md). The review uses a loopback server with no live CRM credentials.

## Usability pass with UI UX Pro Max, 23 December 2026

The rules of the UI UX Pro Max skill were used to check contrast, focus, touch size, forms, layout and loading on every page. The section designs stayed. See [design rules](design-rules.md).

| Check | Result |
| --- | --- |
| Full browser suite (Chromium, Firefox, WebKit), project as it stood at 17:43 | 197 passed, 4 failed: "startup loader moves only by transform and opacity" in each browser, and the moving link row by touch in WebKit. Both are explained below |
| Unit tests, TypeScript, lint, review build, public build | Passed |
| Horizontal overflow | 0 px on 19 addresses at 390, 768 and 1440 px |
| Drawn lines against words in the closing bands | No word touched on 15 pages at 30 widths |
| axe, WCAG 2.2 A and AA with best practice | 0 violations on 20 addresses at 390 and 1440 px, before the last form and footer edits |

| Page (mobile Lighthouse) | Performance |
| --- | --- |
| / | 93, 92, 93, 92, and one run at 78 |
| /about | 98 |
| /divisions/recruit | 97 |
| /assessment | 98 |
| /contact | 94 |
| /solutions/trade-minds-one | 88, 90, 87, 89 |

**Loader line.** `src/app/layout.tsx` starts the loader with `strategy="afterInteractive"` since 17:01, so it waits for the page scripts. On a slow phone its artwork starts at about 2.4 s instead of 1.1 s, with a plain cover before it. The failing test holds the page scripts back, so the loader cannot start in it. With the earlier plain script line that test passes and Trade Minds ONE measured 92 and 92, after one run at 76 on a server that had just started. The choice is open.

**Found and fixed in this pass**

- A block that is still sliding in is held while it is pressed. Before, a footer link could move away between press and release and the press was lost.
- The new cover (`#tmg-splash` in `globals.css`) stayed for ever when the loader file was missing or JavaScript was off. It now leaves by itself: after 6 seconds, or at once without JavaScript.

**Open: a lost tap in WebKit.** The test "hero marquee navigates to all six destinations by touch" failed in the full runs of 17:40 and 17:43, in 3 of 16 repeats and once beside other tests. It passed in more than 150 other repeats. When it fails, a page has loaded in full around the quick Back to Home, and the next tap is lost. What starts that load is not known. Chromium and Firefox did not show it. The press fix above cannot affect this row, which is not inside a sliding block.

## Section by section update, 23 December 2026

The 20 Home sections and the shared styles of the other pages were restyled on top of Sample 05. The tables further down describe the build before this update.

| Check | Result |
| --- | --- |
| Full browser suite (Chromium, Firefox, WebKit) | 135 passed, 0 failed |
| Unit tests, TypeScript, lint, review build, public build | Passed |
| Horizontal overflow | 0 px on 17 pages at 12 widths from 320 to 1920 px |
| Home length | 15,861 px at 1440 px wide, 20,382 px at 390 px wide |

| Page (mobile Lighthouse) | Performance | Minimum | Median LCP | Worst CLS | Min. accessibility |
| --- | --- | ---: | ---: | ---: | ---: |
| / | 99, 95, 99 | 95 | 1.88 s | 0 | 100 |
| /divisions/sales-growth-mentoring | 99, 99, 99 | 99 | 1.81 s | 0 | 100 |
| /systems/real-estate | 97, 98, 98 | 97 | 2.41 s | 0 | 100 |
| /assessment | 100, 100, 100 | 100 | 1.51 s | 0 | 100 |

These results are for the build made at 12:16. Changes to the Trade Minds ONE page after that time are not covered. Before and after pictures are in `docs/screenshots/section-update/`.

## Functional checks

| Check | Result |
| --- | --- |
| Full browser suite | 132 passed, 0 failed, 0 flaky, 0 skipped |
| Final spacing and roadmap contrast pass | 27 relevant browser tests repeated after CSS adjustments |
| Unit tests | 8 passed |
| TypeScript, lint, review build, public build | Passed |
| Sample 05 section IDs and order | 20 of 20 visible in the original order at both comparison sizes |
| Inner-page motion | 30 checks across 15 routes at 1440 and 390 px, including header scroll state, hero displacement and reduced motion |
| Responsive photographs | 16 distinct photos decoded at both sizes in the local media check |

The Playwright suite runs Chromium, Firefox and WebKit. It checks the 16 named pages and four utility pages, links and fragments, consent and form recovery, tool calculations, downloads, draft visibility, keyboard navigation and touch gestures. Widths checked are 320, 390, 768, 1024, 1440 and 1920 px. Automated axe checks run at 390 and 1440 px.

See the [full test results](results/e2e.json), [targeted rerun](results/final-mobile.log), [header, fan and image checks](verification/scroll-checks.json) and [inner-page motion checks](verification/inner-scroll.json).

## Homepage length

| Viewport | Original 05 | Full home | Short view | Short screens | Overflow |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 15,169 px | 14,943 px | 3,385 px | 3.76 | 0 px |
| 390 × 844 | 19,283 px | 19,609 px | 4,326 px | 5.13 | 0 px |

The full homepage opens by default. The five-section view remains selectable. The [section measurements](design-05-full/sections.json) describe structure and dimensions. They do not represent a pixel-match percentage.

## Mobile Lighthouse

| Page | Performance | Minimum | Median | Median LCP | Worst CLS | Min. accessibility | Min. best practices |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 94, 99, 95 | 94 | 95 | 1.88 s | 0 | 100 | 100 |
| /divisions/sales-growth-mentoring | 100, 99, 100 | 99 | 100 | 1.81 s | 0 | 100 | 100 |
| /systems/real-estate | 97, 99, 91 | 91 | 97 | 2.41 s | 0 | 100 | 100 |
| /assessment | 93, 86, 99 | 86 | 93 | 1.50 s | 0 | 100 | 100 |

11 of 12 cold local runs reached the mobile performance target of 90. See the [raw Lighthouse results](results/lighthouse.json).

The assessment had one run below the target. A separate three-run [assessment profile](results/assessment-profile.json) recorded 100, 100, 100 on the same build. The table keeps the original results. Local performance can vary.

## Routes in private review

- [Home](http://127.0.0.1:3015/)
- [About Trade Minds Groups](http://127.0.0.1:3015/about)
- [Founder & Our Story](http://127.0.0.1:3015/founder-story)
- [Trade Minds ONE](http://127.0.0.1:3015/solutions/trade-minds-one)
- [Business Growth Assessment](http://127.0.0.1:3015/assessment)
- [Sales Growth Mentoring](http://127.0.0.1:3015/divisions/sales-growth-mentoring)
- [Brand Build](http://127.0.0.1:3015/divisions/brand-build)
- [Recruit](http://127.0.0.1:3015/divisions/recruit)
- [Skill Build](http://127.0.0.1:3015/divisions/skill-build)
- [Technologies](http://127.0.0.1:3015/divisions/technologies)
- [Business Management Systems](http://127.0.0.1:3015/solutions/business-management-systems)
- [Real Estate Management System](http://127.0.0.1:3015/systems/real-estate)
- [Trading & Distribution Management System](http://127.0.0.1:3015/systems/trading-distribution)
- [Client Success Stories](http://127.0.0.1:3015/case-studies)
- [Business Insights & Resources](http://127.0.0.1:3015/insights)
- [Contact & Enquiries](http://127.0.0.1:3015/contact)

Privacy, terms, cookies and the private review desk are additional utility pages. Products 03–06 have no public URL.

## Review limits

The score and case claims remain subject to approval. Public mode presents the holding page. Validation used synthetic enquiries and controlled CRM responses. Physical devices, Safari itself, screen readers, external hosting performance, real lead routing and live analytics remain untested. See the [approval list](approvals.md) and [photo register](asset-register.md).

## Startup loader, 23 December 2026

Checked on a separate production build of the last commit plus the loader, because the Trade Minds ONE page was being edited at the time.

- Playwright: 144 passed and 3 failed in Chromium, Firefox and WebKit. The 3 failures are one check, sideways overflow at 320 px on Trade Minds ONE in the committed version. It is the same with the loader switched off, and the working copy measured 0.
- All 12 loader tests passed. Unit tests, ESLint and TypeScript passed.
- Phone Lighthouse on Home: 91, 91, 92, with layout shift 0. The supplied loader, before it was changed, scored 62 to 70.
- Longest pause between frames on Home at phone size, in a browser that had visited before: 43 ms, against 133 ms before. On a first visit the opening picture holds while the page is drawn, and the longest pause after the movement starts is about 70 ms, against 970 ms.

## Section designs restored, 23 December 2026

The section designs from before the design-skill trial were brought back. Two overlaps were fixed: the badge over the company name on the founder page at phone widths, and the drawing over the text in the "Connected programme" tile around 480 px. Checked on a separate production build made at 13:45. Changes to the scrolling strip under the hero after that time are not covered.

- Playwright: 158 passed and 1 failed in Chromium, Firefox and WebKit. The failure is the pause check of the new scrolling strip in WebKit. On its own it passed 3 times out of 5: the strip moves about 7 px more after pause is pressed.
- Unit tests, ESLint, TypeScript, the review build and the public build passed.
- Horizontal overflow: 0 px on 17 pages at 12 widths from 320 to 1920 px.
- Phone Lighthouse, performance: Home 94, 94, 90, 94. About 97, 96. Brand Build 95, 94, after one reading of 81 while the computer was busy. Layout shift 0.
