# EveryHumanCan Design System (`DESIGN.md`)

> **Aesthetic Direction:** *Calm Classroom Manipulative & Zero-Friction Bilingual Practice* — tactile, distraction-free, offline single-file learning UI built for children and adults on low-end phones, with zero gamification, zero tracking, and visual math over walls of text.

---

## 1. Visual Identity & Surfaces

EveryHumanCan builds durable independent mastery *after support is removed*. The interface deliberately avoids streaks, badges, points, confetti, and bright engagement traps. It feels like a clean notebook page and wooden base-ten blocks.

| Token / Hex | Role |
| :--- | :--- |
| `#f4f6f2` | Calm sage-chalk page canvas |
| `#ffffff` | Practice card and native disclosure surface |
| `#183a2e` | Deep chalkboard pine text and problem numerals |
| `#4a5e51` | Muted status tags, hints, and secondary instructions |
| `#245a40` | Primary action fill (`Check`, `Next`, `Try again`) |
| `#f6f9f5` | Secondary button fill (`Hint`, `Skip`) |
| `#326b50` / `#4a8a62` | Visual base-ten block manipulatives & completion icon |
| `#d4a341` | Warm ochre accent dot on the 2×2 brand mark |
| `#24633d` | Positive check icon (`feedback-ok`) |
| `#805018` | Gentle retry/help icon (`feedback-help`) |
| `#9b5518` | High-visibility `3px` keyboard focus ring (`3px` offset) |
| `#cedbd0` | Soft card & disclosure borders |

---

## 2. Typography & Touch Ergonomics

- **Font stack:** `system-ui, -apple-system, BlinkMacSystemFont, sans-serif` (zero webfonts, works 100% offline).
- **Numerals:** `font-variant-numeric: tabular-nums` on every problem (`clamp(2rem, 8.5vw, 3.25rem)`), answer input (`1.75rem`, centered, `inputmode="numeric"`), and worked-example part.
- **Touch targets:** Minimum `48px` height on every button, `<select>`, and `<summary>`; `54px` on primary submit/next buttons; `58px` on the numeric answer input.
- **Max width:** Single-column `39rem` reading/practice column centered for thumb-reach ergonomics.

---

## 3. Visual-First Vocabulary & Copy Budget

### Icon Vocabulary (`docs/index.html` & `docs/educators/`)
All icons are inline `24×24` stroke SVGs (`stroke-width="1.9"`, `aria-hidden="true"`, `focusable="false"`):
- **Globe:** Bilingual language switcher (`English` / `Tiếng Việt`)
- **Stack:** Practice session selector (Sessions 1–3)
- **Check:** Submit answer & correct-answer confirmation
- **Arrow right:** Advance to next problem
- **Lightbulb:** Progressive 3-step scaffolded hint
- **Skip forward:** Skip and return later
- **Book + chevron:** Collapsible visual worked example (10-ones → 1-ten block exchange)
- **Flag:** Session completion marker (neutral, non-gamified)
- **Info + chevron:** Collapsible adult/privacy note (`No account. No network calls.`)

### Low-Text & Pedagogical Rules
- **One clear primary action** at a time (`Check` swaps to `Next` once solved).
- **Short localized labels** with 100% EN/VI parity (1–2 words per button, ≤8 words per prompt/hint).
- **Show math visually:** Use concrete tens/ones splits and 10-dot → 1-ten block diagrams instead of prose explanations.
- **Secondary info in native `<details>`:** Worked example and adult/privacy disclosures stay collapsed by default during practice; material draft/safety warnings remain visible.
- **Progress = position, not reward:** `<progress>` shows `Problem X of 8` only—never scores, streaks, or mastery claims.

---

## 4. Privacy, Offline & Accessibility Invariants

- **Strict CSP:** `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'`.
- **Zero storage / zero network / zero child PII.** All DOM updates use `textContent` (never `innerHTML`).
- **Print-ready:** `@media print` hides interactive controls cleanly; adult answer keys are never bundled with learner practice files.
- **Verification:** `node --test` (arithmetic, EN/VI parity, CSP/security, answer-leakage, and accessibility checks).

## 5. Progressive mathematical visuals

- Tens use rods with ten equal visible cells; ones use individual dots. Regrouping exchanges ten dots for one rod and preserves remaining units.
- Generate diagram counts and localized captions from the same arithmetic decomposition. Graphics are decorative to assistive technology only when equivalent information is available in text.
- Reveal hints on request; do not display the final sum. Test each practice item, including boundary cases of exactly ten and eighteen ones. Keep touch targets and keyboard context intact.
- Copy budgets are guidelines; preserve mathematical meaning, accessibility context and safety notices. Visual hints remain a draft usability hypothesis until educator review.
