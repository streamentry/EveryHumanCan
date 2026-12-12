# Printable bilingual materials

Open or print each sheet separately. Do not distribute adult keys or future assessment forms. Do not write identifying information on sheets. All materials are drafts pending educator review.

| Purpose | Sheets |
|---|---|
| Practice | [1](practice-1.md), [2](practice-2.md), [3](practice-3.md) |
| Independent assessment | [A](assessment-a.md), [B](assessment-b.md), [C](assessment-c.md) |

[Facilitator guide](../FACILITATOR_GUIDE.md) includes practice keys; [assessment master](../ASSESSMENTS.md) includes scoring. Use paper when a device is not available. Tests enforce parity and separation.

## Ready-to-print HTML
Download and extract the repository ZIP, then open `docs/educators/index.html` locally. Each worksheet has a separate bilingual HTML print page without keys or personal-information fields. The adult guide contains keys and is not for distribution to learners. Print layout still needs real-browser and printer verification. The Markdown worksheets remain canonical; regenerate HTML with `node scripts/build-educator-pack.mjs` and run `node --test` after changes.

The browser print regression requires each of the six sheets to fit one page in both A4 and US Letter using the tested Chromium defaults, with 14pt equations and at least 24pt working-space height. Print settings or other browsers may differ; check physical legibility and offer additional paper/large-print accommodations. Share only the assigned sheet, never the entire educator pack with learners.
