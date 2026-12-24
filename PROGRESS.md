# Progress and decisions

## 2026-12-12 — founding baseline
- Repository initialized; mission, strategy, research, governance, technical approach, safety and pilot documents created.
- First bilingual static practice prototype; independent draft assessment forms and outcome-report template.
- Evidence level: 0 (artifact only). No participant recruitment, partner agreement, educator approval, localization review, pilot or measured impact.
- Assessment arithmetic, regrouping and cross-form/practice uniqueness passed generation preflight. Automated Node suite includes interaction simulation; execution status must be verified separately. Browser/accessibility/low-end device and safeguarding checks outstanding.
- Decision: no model integration, no account/backend; validate learning need first. MIT for code, CC BY 4.0 for original content (maintainer may review).
- Immediate next owner action: adult interviews, educator review and permission for a supervised pilot. See roadmap.

For each update record date, actual evidence, open issues, and the next observable action. Avoid claiming planned milestones as complete.

## 2026-12-12 — N01 v0.2 educator readiness
- Three distinct sessions (24 practice items), six bilingual printable sheets, educator guide, prerequisite screen, discovery sprint, approval checklist and local preregistration template.
- Preserve feedback across language changes; session selector/reset; network-blocking CSP; tests for print parity and session flow.
- Generation preflight verified all 48 practice/assessment pairs unique, regrouping, sums below 100, assessment keys correct. Node execution and real browser checks pending verification. No educators contacted; no reviews or pilot outcomes. Evidence level 0. Next: first adult interview, review and adult walkthrough.

- Verification: PR #1 merged into main at `ed15ab4e61a574a6fa49c28b19705b41776380f0`. [GitHub Actions PR run](https://github.com/streamentry/EveryHumanCan/actions/runs/48954915956) completed successfully, including `node --test` on Node 22. Local clone was unavailable due to DNS in the execution environment. Real-device and human review remain outstanding. Next gate tracked in https://github.com/streamentry/EveryHumanCan/issues/2.

## 2026-12-12 — portable educator pack
- Added standalone bilingual educator landing page, adult-only reference, six separate printable HTML worksheets, deterministic generator and regression tests. All 48 source question pairs checked for uniqueness and valid regrouping; no answer keys on learner sheets. Ready for adult review, not approved for children.
- Distribution: download repository ZIP, extract, open `docs/educators/index.html`; no server or installation. Real print output and device/accessibility checks remain pending; CI results must be verified. No outreach or actual pilot results yet. Evidence level remains 0; next gate is issue #2.

- Verification: PR #3 merged at `57fb865e9e8f9c3a5f172d357900f5c300363d97`; [PR CI run](https://github.com/streamentry/EveryHumanCan/actions/runs/48955136131) passed including Node tests. No browser/printer or educator approval claim.
- Added sourced distribution routes, additionality tests and external quality-review reference in strategy/DISTRIBUTION.md. No external organization contacted; no affiliations assumed. Evidence level remains 0. Next observable action: conduct one adult discovery interview and ask for a walkthrough of the offline educator pack. Issue #2 remains open.

## 2026-12-12 — real-browser verification gate
- Added dependency-free Chromium smoke checks to CI: simulated offline file access; all three sessions, keyboard submission/focus, hints, restart and bilingual feedback; narrow viewports; educator navigation; print generation for all six worksheets in A4/Letter; no HTTP(S) requests or uncaught script errors expected.
- Verification pending CI. Local GitHub clone blocked by DNS. Automated checks do not establish real low-end device performance, screen-reader conformance, physical print legibility, educator review, or learning impact. Evidence level remains 0. Issue #2 remains the human validation gate.

- First browser CI detected a real 320px educator landing-page overflow (scroll width 395px); learner flow passed. Updated generated educator pages and canonical stylesheet for safe text wrapping and grid min-width; tightened viewport assertion. Retest required before merge. Failure: https://github.com/streamentry/EveryHumanCan/actions/runs/48955690395.

- Verified: PR #4 merged at `b4e4065d71cd526e153296bd1da18e3338f5909d` after [passing CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48955758862) (13 Node tests and Chromium browser smoke check). The corrected narrow layouts, simulated offline practice, keyboard flow, EN/VI feedback and all 12 A4/Letter print generations passed; no HTTP(S) page requests or uncaught script errors observed. A4 practice sheets generated one page; A4 assessments and all Letter sheets generated two pages. Physical print readability, actual low-cost devices, screen readers, educator and language reviews remain unverified. No impact claims. The next gate is the adult discovery interview and educator review in issue #2.

## 2026-12-12 — additionality verification
- Desk research confirmed exact skill overlap with Khan Academy Vietnam's Grade 2 material; official guidance also describes Kolibri offline access. TaRL public methodology and printable worksheet providers cover relevant low-tech alternatives. See [audit](strategy/ADDITIONALITY.md) for source URLs, limits and licensing boundary.
- Revised discovery to require comparison with the best existing alternative and added a bilingual public adult-review invitation to README. No external outreach sent; no qualified educator review, partnership, or learner outcome established.
- Decision: hold curriculum expansion. Test whether the small standalone package offers a meaningful local advantage; contribute to established resources or stop the duplicate wedge if it does not. Evidence level remains 0. Latest previously verified main CI: https://github.com/streamentry/EveryHumanCan/actions/runs/48955838305. New PR checks pending.

- Verification: [PR #5](https://github.com/streamentry/EveryHumanCan/pull/5) merged at `a314196c96407f17efbc6a8f8051b9a98939b030`; [PR CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48959640872) and [main CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48959699887) succeeded.

## 2026-12-12 — reduce printing friction
- Target the measured two-page worksheet issue from PR #4: worksheet-specific print layout, preserve 14pt equations, ≥24pt working areas and all original bilingual items/instructions. Tighten Chromium regression to one page per sheet in A4 and Letter, visible questions and writing-area sizes. CI execution pending. Not a physical print or accessibility review.
- Clarify adult-only ZIP vs. learner-only single practice HTML and individual assessment handout. No new curriculum, outreach, learner data or impact claims. Issue #2 remains the real-world blocker.

- Verified: [PR #6](https://github.com/streamentry/EveryHumanCan/pull/6) merged at `f510f63009c2343e281808eba5867ad248348a6c` after [CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48959898623) succeeded. All six worksheets generated one page in both A4 and Letter (12 print cases); the automated checks retained eight visible questions, ten working areas, and minimum font/space sizes. No physical printer or educator review. Evidence level remains 0. No new feedback on issue #2 as of this check. Next gate is still qualified educator comparison and review.

## 2026-12-12 — upstream contribution screening
- Verified main CI passed: https://github.com/streamentry/EveryHumanCan/actions/runs/48959948715. All prior PRs merged at this checkpoint; issue #2 has no comments or new educator evidence.
- Checked Learning Equality's current contributor rules and seven unassigned help-wanted Kolibri issues; all had pending interest from other contributors. No outside contact, patch, assignment or PR. Documented precise screening criteria and source links in strategy/DISTRIBUTION.md. Studio query unavailable; no broad claim about all opportunities.
- Decision: avoid duplication or competing with existing volunteers. Recheck appropriate new upstream opportunities when useful; do not manufacture activity. N01 evidence level stays 0. Human action remains one qualified educator's comparison walkthrough; no pilot or mission completion claimed.

## 2026-12-12 — targeted adult review handoff
- Rechecked `main` at `d939475a030ee7b7277c0729deb569a12ee9509b`; [CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48960122746) succeeded. No open PR or new feedback on issue #2.
- Verified public institutional contact for Khan Academy Vietnam and documented a tailored Vietnamese request for expert critique, not endorsement, in pilots/numeracy/DISCOVERY.md. Identified Saigon Children's Charity as a possible fallback adult review route using official programme/contact pages. No message sent, no partnership or approval, no learner data collected. Evidence level remains 0.
- Next action: maintainer approves and sends one inquiry to the adult institutional contact (or conducts an equivalent qualified educator interview). Avoid further speculative feature development until feedback changes the decision. Do not repeat contact research or create redundant work on unchanged evidence.

## 2026-12-12 — accessible question context
- Verified previous work already on main at `a686273df58c4ecccd57c4b4f95acff3fc4e4806`, repository checks successful and no open pull requests or comments on issue #2.
- Identified an accessibility gap in the existing prototype: the focused answer field had a label but no programmatic relationship to the current equation or progress. Associate both with the input via aria-describedby; add structural and real Chromium accessibility-tree assertions for the initial and subsequent questions and English/Vietnamese language changes. This is a narrow repair, not curriculum expansion.
- CI verification pending. Actual assistive technology, real-device, physical print and educator review still required; no claim of WCAG conformance or learner benefit. Evidence remains level 0. Do not send institutional outreach without explicit authorization. Next gate remains issue #2.

## 2026-12-12 — visual-first learner interface
- Maintainer requested fewer descriptive words and more icons. Redesigned only the learner-facing activity: original inline icons, concise bilingual labels, 48px+ action targets, position meter, prominent arithmetic/answer, check-to-next primary transition, expandable visual example and adult/privacy details. Shorter localized feedback and visible draft status; no assessment, curriculum, storage or network changes.
- Preserved answer context, keyboard flow, separate independent assessment, offline operation and no score/reward design. Added structural and browser regression checks for icon labels, accessibility names, progress, target sizes and disclosures. CI verification pending. The visual regrouping example and copy need qualified educator/localization review; real usability improvement is unmeasured. Evidence level remains 0. Issue #2 still open.

- Verified [PR #8](https://github.com/streamentry/EveryHumanCan/pull/8) merged at `881f88b0483d9091067f630778a4110e0d3eed10`; [PR CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48965204235) and [main CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48965234632) passed.

## 2026-12-12 — visual-first educator navigation
- Extended the requested simpler UX to the adult portal and guide. Added local inline icons, labeled touch-friendly action links, a four-stage assessment/practice sequence, separate print links and collapsible secondary instructions. Approval, no learner data, adult-only forms/keys and independent assessment rules remain visible. Kept full facilitator guide and all six printable learner sheets unchanged in content; no new curriculum, data collection, scripts or dependencies.
- Generator, structural and browser assertions updated. CI pending. Portal usability, physical devices, translation and educator review remain unverified. Evidence level 0; issue #2 remains the human validation gate.

## 2026-12-12 — design system & bilingual educator-review intake
- Verified PR #9 (`03af4b5`, visual-first educator portal) and PR #11 (`c74a9db`, `DESIGN.md`) merged on `main` with passing CI.
- Added structured bilingual (EN/VI) GitHub Issue form `.github/ISSUE_TEMPLATE/educator-review.yml` enforcing zero child PII and explicit comparison against existing free alternatives (Khan Academy Vietnam, TaRL, printable worksheets) to reduce friction on the open human validation gate (issue #2).
- `docs/index.html` and printable worksheets remain unchanged per pre-pilot scope discipline. Evidence level remains 0; next observable action is still one qualified educator walkthrough/review in issue #2.

- Verified [PR #9](https://github.com/streamentry/EveryHumanCan/pull/9) merged at `03af4b5e55131d4e1fdee0f03ea9a3fba1045e28`; [PR CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48967823769) and [main CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48967856669) passed.

## 2026-12-12 — meaningful visual hints
- Continued visual-first refinement on the existing module only. Replaced paragraph-only hints with on-demand place-value diagrams: ten-cell rods, separate dots and quantity-preserving exchange. Short bilingual captions provide the same information without requiring graphics. The final sum is not revealed by hints; no practice/assessment questions, worksheets, storage, network or dependency changes.
- Added regression checks across all 24 exercises plus boundary cases (exactly 10 and 18 ones), language switching, hint reset, diagram counts and narrow browser layout. CI pending. Educational accuracy review and learner usability remain unverified; evidence level remains 0. Issue #2 remains open; no external outreach sent.

- Reconciled PR #10 with newer main commits #11 (design system), #12 (educator-review form), and #13 (CLAUDE.md symlink). Original [PR #10 CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48975324102) passed. Preserved both progress-log histories, aligned DESIGN.md with quantitative visuals, and linked the bilingual educator-review form from README. Combined-tree CI pending; no educator feedback yet.

- [PR #14](https://github.com/streamentry/EveryHumanCan/pull/14) passed [CI](https://github.com/streamentry/EveryHumanCan/actions/runs/48977872384) and was merged at `13a8744c5e87453f50e952fd475cb1623f361ea5`. Preserve its 30-second Chrome cold-start timeout and README design link; educator form link remains in the adult-review invitation. Recheck combined branch.

## 2026-12-12 — published adult-review handoff
- Verified PR #10 merged at `f8dbfbb591e7a5d743e0e82ca7c476f9c85c59a6` and main CI [48977987283](https://github.com/streamentry/EveryHumanCan/actions/runs/48977987283) passed. Subsequent PR #15 added GitHub Pages; build/deploy [48979356615](https://github.com/streamentry/EveryHumanCan/actions/runs/48979356615) and repository checks [48979356583](https://github.com/streamentry/EveryHumanCan/actions/runs/48979356583) passed. Deployment log reports `https://streamentry.github.io/EveryHumanCan/`; independent direct retrieval from this environment was unavailable.
- Replace stale hosting documentation, link the adult-review portal in README and the unsent Vietnamese inquiry, retain offline fallback and clearly distinguish public draft materials from approved learner use. Added browser/print checks before Pages publishing and read-only post-deploy exact-byte verification of all nine HTML routes, including bounded propagation retries. Test fixtures use synthetic responses, no learner data. New PR CI pending; actual post-deploy verification occurs only after merge.
- No new curriculum, external outreach, actual educator feedback, partnership, or learner outcome. Evidence remains level 0. Issue #2 remains the earliest human validation gate.

## 2026-12-23 — IndexNow now runs, and only for indexable pages
- The IndexNow job merged in PR #17 passed in CI but logged "IndexNow disabled; no URLs submitted", because the `INDEXNOW_KEY` secret was never set. It would also have sent all nine routes, although eight are `noindex`.
- Replaced it with a committed public key and a plan of real changes to indexable pages. Added `strategy/SEO-GEO.md`. No page content, learner flow or `noindex` setting changed.
- Evidence level remains 0. The first real submission is not verified until this is merged and a page changes. Issue #2 remains the human validation gate.

## 2026-12-23 — practice page matches its restored controls
- Reproduced in Chromium: after leaving the practice page and pressing Back, the browser restored "Tiếng Việt" and "Session 3" in the two selectors, but the page ran in English on Session 1. Choosing the shown option again did nothing. A learner could practise a different session from the one an adult had chosen.
- Once the page is ready (`pageshow`), the lesson now follows what the selectors show and falls back to English, Session 1. Problem position and typed answers are still not restored, and nothing is stored. No exercise, wording or assessment changed.
- Added a unit test and a real-browser Back-button check; both failed before the fix. Not tested in Firefox, in Safari or on a real phone.
- Evidence level remains 0. Issue #2 remains the human validation gate.

## 2026-12-24 — indexability rule is now checked
- Observed: the [Pages run for `c453246`](https://github.com/streamentry/EveryHumanCan/actions/runs/51290268777) planned 1 changed page and logged "IndexNow received 1 URL(s) (HTTP 202)" for the learner page. That is the first real submission. It shows receipt only, not indexing.
- `strategy/SEO-GEO.md` keeps the educator pack, worksheets and assessments `noindex`, so an assessment is not found in search before it is used. Nothing checked this: removing the tag in the generator and regenerating passed every test. `node --test` now fails if an adult page loses `noindex`, if the learner page gains it, if IndexNow would announce anything but the learner page, or if `docs/` holds an HTML file outside the nine verified routes.
- No page, worksheet, assessment or setting changed. Public availability still means the forms are not secure, as `pilots/numeracy/ASSESSMENTS.md` says; `noindex` only keeps them out of search results that honour it.
- Evidence level remains 0. Issue #2 remains the human validation gate.
