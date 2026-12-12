# Distribution before platform expansion

Research and proposed decision record, 2026-12-12. No external organization has been contacted or agreed to collaborate. These are research and review routes, not partnerships, endorsements or guaranteed distribution.

## First principle

The project wins when a learner develops a capability, not when an EveryHumanCan product wins market share. Prefer contributing a reusable, validated resource to a trusted distribution ecosystem over recruiting users to a new platform. Start with adults in one local setting, then expand only when evidence and demand justify it.

## Routes, in order of testing

| Route | Why it matters | Cheapest next test | Stop or defer if |
|---|---|---|---|
| Local qualified educators and approved community learning settings | Low coordination cost; direct insight into prerequisites, localization, and actual gaps | Ten adult discovery conversations, two educator reviews, one adult walkthrough | Existing materials already meet the need, or no appropriate educator/safeguarding pathway |
| Existing open education channels: Learning Equality / Kolibri | Kolibri Studio supports custom resources, including interactive apps, in offline channels ([official description](https://learningequality.org/kolibri/about-kolibri/)); may avoid creating new infrastructure | Ask an educator already using Kolibri whether an actual content gap exists; compare the existing library before proposing import | No demonstrated gap, or compatibility/maintenance outweighs benefit |
| Evidence-informed remediation: Teaching at the Right Level / Pratham | J-PAL summarizes strong evidence for instruction matched to skill level, with adult support ([evidence review](https://www.povertyactionlab.org/evidence-effect/teaching-at-the-right-level?lang=en)); new materials should complement, not claim to replace, proven practice | Compare the actual N01 learner need and educator workflow with existing free materials and activities | Proven low-tech alternatives are sufficient |
| Inclusion and digital public goods: UNICEF Viet Nam / UNICEF Digital Education | Public programmes prioritize inclusive education, local-language access and teacher support ([Viet Nam programme](https://www.unicef.org/vietnam/inclusive-education), [foundational learning](https://www.unicef.org/digitaleducation/Foundational-Learning)) | Use public resources as design guidance; approach institutional channels only after a locally reviewed pack and evidence of additionality | No local validation or appropriate partnership route |

## Independent quality benchmark

UNICEF published [EdTech for Good Framework 2.0](https://www.unicef.org/digitaleducation/edtech-for-good) in 2026. Its public overview emphasizes transparency, safety, pedagogy, contextual fit, equitable access and claims backed by evidence. Use it as an external review reference. No completed formal assessment, UNICEF affiliation or certification is claimed. Before scaling, review the full framework with a qualified reviewer and document gaps and evidence, including missing evidence rather than scoring unknowns as passed.

Current status:
- Organizational transparency: public charter, code and licensing; long-term stewardship unproven.
- Intended use: narrow supervised numeracy practice, not a validated assessment.
- Safety and accessibility: static offline design and safeguarding policy; human review and device checks pending.
- Educational benefit: no learner outcomes yet.
- Local relevance and feasibility: EN/VI draft; educator and local-language validation pending.

## Kolibri compatibility experiment — only after demand

Official [Learning Equality description](https://learningequality.org/kolibri/about-kolibri/) and [community integration guidance](https://community.learningequality.org/t/channel-content-questions-new-to-kolibri/3074) indicate that HTML5 apps can be distributed as ZIP packages with index.html. If educator demand justifies this, package the learner-only app plus applicable license notices. Keep educator keys and assessment sheets separate, and verify actual Kolibri version, sandbox behavior, import, accessibility, offline use and privacy. Do not publish an unreviewed channel or add platform-specific dependencies prematurely. No compatibility has yet been tested.

## Pilot handoff

Give a qualified adult reviewer the [online educator portal](https://streamentry.github.io/EveryHumanCan/educators/) or, when disconnected, the [repository ZIP](https://github.com/streamentry/EveryHumanCan/archive/refs/heads/main.zip) and ask them to open docs/educators/index.html. No account to open either. Check [deployment status](https://github.com/streamentry/EveryHumanCan/actions/workflows/pages.yml) before sharing. These are public draft materials; the educator pack is not a secure learner assessment system. Use [DISCOVERY.md](../pilots/numeracy/DISCOVERY.md) to gather consented non-identifying feedback, and [REVIEW.md](../pilots/numeracy/REVIEW.md) for readiness. Do not contact minors or collect their records. Track only aggregate findings and review status in the repository.

## Decision gate

If two educators can demonstrate the existing alternatives are adequate, stop or contribute elsewhere. If there is a real unmet gap and a supervised delivery path, proceed to the approved feasibility pilot. Do not equate potential distribution reach with actual reach or impact. No unsolicited external messages or partnership requests sent by this research.

## Concrete alternatives verified
See [N01 additionality audit](ADDITIONALITY.md), which documents exact overlap with Khan Academy Vietnam, published Kolibri offline guidance, TaRL methodology and available regrouping worksheets. The remaining plausible advantage is the standalone bilingual intervention/assessment package, not unique content. No evidence establishes that advantage. Prioritize existing ecosystems if they can meet the observed need.

## Upstream contribution check — 2026-12-12
Read the [Learning Equality contribution guidelines](https://learningequality.org/contributing-to-our-open-code-base/). They welcome AI-assisted code only with genuine author understanding, manual testing and concise verified communication. Work on available help-wanted issues after maintainer assignment; respect existing applicants and avoid speculative or unsolicited PRs.

Queried the public Kolibri GitHub API for open issues labeled help wanted, then read comments on all seven unassigned results: [#16177](https://github.com/learningequality/kolibri/issues/16177), [#15995](https://github.com/learningequality/kolibri/issues/15995), [#15890](https://github.com/learningequality/kolibri/issues/15890), [#15866](https://github.com/learningequality/kolibri/issues/15866), [#15865](https://github.com/learningequality/kolibri/issues/15865), [#15860](https://github.com/learningequality/kolibri/issues/15860), [#15708](https://github.com/learningequality/kolibri/issues/15708). All had other contributors requesting assignment or expressing interest. The offline content migration reliability issue (#15860) is particularly mission-relevant but not an available assignment. This is a point-in-time snapshot, not proof that all Learning Equality contribution opportunities are occupied; the design-system query returned no help-wanted issues and the Studio query failed.

Decision: do not compete for these issues or submit unsolicited patches. On a later review, consider a newly unassigned help-wanted issue with no pending requests, where the proposed fix supports offline access, reliability or accessibility. Recheck current status and obtain explicit authorization for external communication and maintainer assignment before upstream work. A reviewed, merged upstream improvement is a contribution output, not a demonstrated learner outcome. No outside comments, messages, code or PRs submitted. Existing N01 human validation remains the primary gate.
