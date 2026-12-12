# Architecture: small, durable, portable

ADR-001 (2026-12-12): use a dependency-free static HTML activity, no accounts, no server and no live AI. The smallest viable artifact must run after a file download, without CDNs or external fonts. This is a prototype, not an offline PWA or adaptive curriculum.

## Layout
- `docs/`: public-facing static prototype. Open the HTML directly or serve it with any static server. GitHub Pages publishes this directory through `.github/workflows/pages.yml`; the hosted draft is for adult review, not an approved learner release. The canonical offline files remain independent of hosting.
- `pilots/`: versioned educator protocol, independent assessments, and original materials.
- `strategy/`: charter, evidence, roadmap, impact definitions and decision records.
- `tests/`: dependency-free Node tests for embedded lesson data and script syntax.

## Evolution
When multiple validated modules exist, extract reviewed content into portable versioned JSON with skill IDs, prerequisites, locale, provenance, license, worked examples, common errors, hints, practice and separate assessment variants. Add a generator and schema validation only when repetition justifies it. Consider Kolibri export or other interoperable formats after facilitator feedback. Preserve printable alternatives.

No learner identifiers, telemetry, network requests, remote resources, model tokens, API keys or local storage in prototype. Future local progress must be opt-in, deletable, exportable, and reviewed for shared-device risks. No third-party tracker.

## Release checks
Node tests; exercise arithmetic and distinct assessment items; educator signoff; native-speaker review; keyboard navigation, visible focus, screen reader, zoom and small screen; real low-end device and offline opening; no network calls; safety/privacy review. Accessibility target WCAG 2.2 AA; not a conformance claim. No release of unreviewed translated or generated lessons for children.

## AI collaboration
AI may assist source discovery, draft content, translation, code and tests; humans must verify claims, pedagogical quality, translations and safeguarding. No personal learner data in model prompts. Prefer deterministic checks over model judgments, and reusable materials over chat interfaces. Avoid model-specific dependencies until a controlled pilot supports them.

## Security
Static content reduces attack surface but not all risk. Avoid untrusted HTML, dependencies and remote scripts; use textContent for learner-facing dynamic text. Review any future network/storage change as a privacy and security decision.

## N01 v0.2
Three explicit sessions, 24 distinct practice items; printable sheets and separate independent assessment forms. Tests check parity. Session selection resets in-memory state. CSP restricts network connections and form actions; inline script/style remain necessary for single-file portability. No browser or accessibility validation implied.

## Offline educator distribution
`docs/educators/` is a browsable, printable static pack. The worksheet Markdown is canonical; the dependency-free Node generator builds separate HTML sheets and adult keys, committed to the repository so educators need no Node installation. Tests verify deterministic output, exact question parity, computed keys and local navigation. Keep the `docs` directory together for offline use. This is not a secure assessment system; adult-only pages must not be distributed to learners. Browser print/low-end device checks and educator/localization approval are still required.

## Browser smoke checks
`node scripts/check-browser.mjs` uses Node 22's built-in WebSocket and an installed Chromium-family browser through its local DevTools protocol. No added runtime or package-manager dependencies. It opens local files with simulated offline network, exercises learner controls, checks horizontal overflow at small viewports and bilingual feedback, verifies print-media rules and generates A4/Letter browser print output for all six sheets. The print-specific worksheet layout requires exactly one page in both tested paper sizes, verifies all eight questions remain visible and checks minimum writing-space and equation size. Physical legibility, other browser/print settings and learner-specific accommodations still require review. Does not substitute for screen readers, low-end hardware, educator approval or a learner study.

## Visual-first practice UX
The learner HTML uses inline original stroke SVG icons with short localized visible labels, native select/details controls, a non-scoring position meter, a single primary check/next action, and an expandable arithmetic example. Optional explanatory/privacy text is available on demand; draft status stays visible. No external assets, storage or new dependencies. Browser regression covers EN/VI accessible button names, touch target sizes, example disclosure, progress and primary-action transitions. Human usability and assistive technology review remain required.

The generated adult portal shares the learner activity's icon-led design: chronological baseline → practice → immediate assessment → delayed assessment workflow, labeled print links, and native offline/setup disclosures. The full adult guide keeps all instructions and answer keys; six worksheet files are unchanged. Portal and guide use inline SVG/CSS only, no added scripts or external assets. Regression checks cover navigation, 48px targets, accessible labels, disclosures, draft warnings and unchanged print generation.

Place-value hints now render actual quantities in three on-demand stages: tens as rods of ten equal cells, ones as separate dots, and ten ones exchanged for one rod with remaining units preserved. One pure decomposition function generates both diagram counts and short localized captions. Decorative graphics are hidden from assistive technology; visible captions convey equivalent arithmetic and regrouping instructions. No full answer is displayed. The worked example uses the same rod representation. The fixed practice bank and paper assessments are unchanged.

## Published review pack
PR #15 successfully deployed the public draft; the deployment log reported https://streamentry.github.io/EveryHumanCan/. Browser behavior and printing must now pass before publishing. A separate read-only CI job checks all nine public HTML routes against the exact bytes in the deployed commit, with bounded retry for propagation. The check uses only public HTTPS GET requests, never learner data. Failure means the deployment is not verified, not that it was rolled back. Hosted pages and public source are not access-controlled; educators must prevent access to future forms and answer keys during independent assessment. Do not confuse publication with educational approval. GitHub Pages and its infrastructure may process ordinary access logs; the activity itself sends no analytics or answer data, and opening the saved HTML remains the privacy-preserving offline route.
