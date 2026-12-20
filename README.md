# EveryHumanCan

**Human potential belongs to everyone.**

EveryHumanCan is an open-source digital public good to help people learn, reason, create and act independently, regardless of wealth, language or geography.

Our test is simple: **what can a person do independently after the support is removed?**

## Try the draft

**Adult review only — not approved for learner use.** Open the [educator portal](https://streamentry.github.io/EveryHumanCan/educators/) or the [practice activity](https://streamentry.github.io/EveryHumanCan/). No account is required to open either. If the site is unavailable or offline access is needed, use the repository ZIP below. The hosted guide, keys and assessment forms are public draft material, not a secure testing system; do not expose them to learners during assessment.

## Start here

- [Founding charter](strategy/CHARTER.md) — mission, values and boundaries.
- [Strategy and roadmap](strategy/ROADMAP.md) — what to build, why, and when to stop.
- [Evidence register](strategy/EVIDENCE.md) — sources, limitations and hypotheses.
- [Impact measurement](strategy/IMPACT.md) — outcomes, denominators and reporting.
- [First pilot](pilots/numeracy/PROTOCOL.md) — foundational numeracy with adult facilitators.
- [Offline educator pack (browser/print)](docs/educators/index.html) — download the [repository ZIP](https://github.com/streamentry/EveryHumanCan/archive/refs/heads/main.zip), extract, then open `docs/educators/index.html`. Keep the entire `docs` folder together for adult use. Share only `docs/index.html` for offline learner practice after approval; keep the educator guide, keys and independent assessment forms with adults. The ZIP is a review package, not a learner handout.
- [Educator source guide](pilots/numeracy/FACILITATOR_GUIDE.md) — [print sheets](pilots/numeracy/print/README.md), [readiness review](pilots/numeracy/REVIEW.md), [discovery sprint](pilots/numeracy/DISCOVERY.md).
- [Offline bilingual prototype](docs/index.html) — open the saved HTML file in a browser.
- [Contributing](CONTRIBUTING.md) and [agent instructions](AGENTS.md).

## Adult educator review invited

We are seeking feedback from qualified adult educators on whether this small offline pack fills an actual gap compared with existing free resources. The [additionality audit](strategy/ADDITIONALITY.md) shows substantial overlap with established alternatives. Please review the [online educator pack](https://streamentry.github.io/EveryHumanCan/educators/) or use the offline ZIP instructions above. Submit a [structured bilingual educator review](https://github.com/streamentry/EveryHumanCan/issues/new?template=educator-review.yml) or discuss non-identifying feedback in [issue #2](https://github.com/streamentry/EveryHumanCan/issues/2). A GitHub account is needed to submit an issue, not to open the activity. Reviewers without GitHub can share consented, non-identifying adult feedback with the maintainer through an existing trusted contact. Do not include child data, private school information or contact details. No learner recruitment or effectiveness claims.

**Mời giáo viên và người có chuyên môn giáo dục góp ý:** Chúng tôi muốn biết bộ tài liệu ngoại tuyến nhỏ này có giải quyết khó khăn thực tế mà học liệu miễn phí hiện có chưa đáp ứng hay không. Xin xem bản dự thảo và góp ý tại issue #2; không cung cấp thông tin cá nhân của trẻ hoặc hồ sơ nhà trường. Chưa có phê duyệt để thử nghiệm với trẻ.

## Run locally

Download `docs/index.html` (or clone this repository) and open it in any modern browser. No dependencies, account, backend, model API, or connection needed after download.

Run repository checks with Node.js 22+ (no npm install):

```sh
node --test
```

Printable HTML is generated from the worksheet Markdown: `node scripts/build-educator-pack.mjs` (regenerate) or `node scripts/build-educator-pack.mjs --check` (verify). GitHub Pages hosts a draft for adult review; [deployment status](https://github.com/streamentry/EveryHumanCan/actions/workflows/pages.yml) and the offline files remain available.

With Chrome/Chromium installed, run `node scripts/check-browser.mjs` for an offline real-browser smoke check. CI executes the same check. This tests narrow viewports, keyboard submission/focus and single-page A4/Letter print generation for each worksheet, not a full accessibility audit or physical printer test.

## Optional IndexNow notifications

GitHub Pages can notify IndexNow-enabled search engines after the deployed HTML has passed the existing byte-for-byte verification. To enable it, create a 32-character hex key (for example, `openssl rand -hex 16`) and add it in repository **Settings → Secrets and variables → Actions** as `INDEXNOW_KEY`. Do not commit the key. During deployment, CI publishes the required key file under the project Pages path, then submits the nine verified HTML routes to the IndexNow global endpoint. Without the secret, both steps safely skip.

IndexNow signals that URLs changed; it does not guarantee indexing, ranking, or traffic. The notification job runs only after deployment verification succeeds. See the [official IndexNow documentation](https://www.indexnow.org/documentation).

See [technical architecture](strategy/ARCHITECTURE.md) and the [design system](DESIGN.md) for hosting, accessibility and extension guidance.

## Status

**Pre-pilot.** First practice prototype, not a validated curriculum. No measured learning gains, user counts, or partner commitments yet.

Initial focus: learners aged 8–12 who have not mastered foundational numeracy. Instruction follows demonstrated skills, not age alone. First activity: two-digit addition with regrouping (sum below 100), three distinct bilingual practice sessions with paper equivalents. The separate assessment is paper-based to avoid hints and memorization.

## Commitments

Free core; open educational resources; offline-first; low-cost devices; human-reviewed content; no advertising, behavioral profiling or engagement-maximizing design; privacy and safeguarding by default. We cooperate with existing education ecosystems when they can deliver greater impact than new software.

Code: [MIT](LICENSE). Original educational content and documentation: [CC BY 4.0](CONTENT-LICENSE.md). Third-party works retain their own licenses.

Do not post identifiable information about children in this repository.
