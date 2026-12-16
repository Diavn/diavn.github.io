# V-TALENT 2045 — Information architecture & Biosphere design V1.3D
Date: 2026-12-09. Development preview only; PR #18.

## Navigation
Root `/tainangviet/` is the proposed bilingual portal. Existing V1.1 root is preserved as `overview-v11.html` (Vietnamese archive). Detailed bilingual route stays `v1.2b/` to avoid breaking existing links. Do not rename versioned URLs without redirects.
- Home: audience paths, academic ecosystem, inquiry contact.
- Programme: v1.2b/overview.html, eight sections I–VIII (condensed bilingual adaptation).
- Learning pathways: v1.2b/pathways.html, six goal-directed steps, learner/mentor/parent entry, transfer example.
- Library: v1.2b/library.html, four volumes, C01 registry, twelve V1.1 archive lessons and handbook/teaching/evidence links. Four C01 private bilingual PDF/TeX drafts, not public download links. Eight chapters per volume is a plan, not release status.
- Visual atlas: v1.2b/diagrams.html; bilingual diagrams and conceptual covers.
- Labs: v1.2b/labs.html, two current simulations plus clearly marked older VI archives.
- Contact: verified front-end query contract from previous run (OTHER + TAINANGVIET), no backend or submission test. Do not collect sensitive child records.

## Design tokens
Forest #163e31; ink #22372d; ivory #f8f7ef; card #fffef9; accent gold #b99a5b. Per-page palettes: programme/atlas moss, library forest and muted ivory, pathways olive, energy blue-green, field leaf green, labs teal. Original abstract contour illustration is decorative, not a location photo. Avoid visual noise behind body text; white/ivory cards, visible focus, relative units, keyboard links, semantic headings and reduced-motion support. Proposed covers are SVG compositions, not published book editions. No third-party fonts or tracking.

## Language
VI/EN toggles visible text using paired spans; set document lang/title, aria-pressed, local preference, propagate lang query through new portal links, skip hash-only/archive links. Original archived documents not translated; mark VI or legacy. Diagram labels may remain bilingual simultaneously. No claim of comprehensive English translation.

## Release gates
Static checks: page links, IDs, language pairs, script syntax, core contrast samples. Remaining: real browser testing at mobile/desktop sizes, keyboard and screen-reader review, language switching and lab live behavior; external image/source/link audit; privacy and contact backend verification. No official enrolment, expert validation or site approval. No release to main without explicit release decision or verified gates. Keep private TeX/full keys off GitHub.

## V1.3E detailed bilingual content
`programme.html`: seven sections, 12-week plan, 96-hour visual, six outcomes, tracks, staffing and governance. `assessment.html`: seven sections, eight-domain rubric, 45-minute blueprint, defence, reliability and data governance. `handbook.html`: seven sections, research protocol and data provenance. Each adapts the exact legacy source with links, preserves archive pages and notes small clarifications. Legacy 12 teaching plans and 12 learning units still need translation.

## V1.3F.2 teaching units
L03 and L04 now use the bilingual learning/studio layout established by L01/L02. New charts and controlled-cooling diagrams carry units and text alternatives. The library distinguishes four bilingual learning units from eight VI archives. Original V1.0/V1.1 resources remain unchanged.

## V1.3F.3 teaching units
L05 statistics and L06 computational thinking use the bilingual studio layout. Four original SVGs show paired data, differences, validation sequence and AI verification. Six of twelve foundational units are now bilingual; L07–L12 remain Vietnamese archives. Logic classification is a simulated teaching rule, not a health system. No student records or AI service integration.

## V1.3F.4
L07/L08 bilingual studio pages; library links eight of twelve units. Original conceptual SVGs; simulated data only, no confirmed facilities. Legacy archives retained.

## V1.3F.5 teaching units
L09 modelling and L10 reproducibility retain the bilingual six-section studio layout. Four original SVGs cover development/holdout data, water balance, audit trail and rival explanations. L01–L10 now bilingual; L11–L12 remain VI archives. Publicly visible held-out observations demonstrate workflow only, not blinded assessment. All datasets simulated; no child records.

## V1.3F.6 teaching completion
All 12 foundational lesson/studio adaptations are now bilingual draft HTML. L11 CER and L12 transfer/defence add four SVGs; final studio has a proposed 180-minute two-panel schedule, conditional on staffing and approval. Curriculum-alignment.html maps lessons to O1–O6, notes unresolved evidence gaps and release gates. No secure tasks, keys or personal records published.

## V1.4A QA
See QA-V14A.md for audited baseline, static checks, lab regression cases, design gap remedies and browser acceptance procedure. No merge or validation claim.

## V1.4B
See QA-V14B.md and qa/browser_acceptance.py. Corrected affine/overflow diagram in both L02 and V1.1 source, verified source/credit metadata, reduced browser fixture tests passed; real full-site acceptance remains pending.

## V1.4C
Six active client-only labs in labs.html; new anchor routes #paired #logic #prediction #water and linked lessons L05/L06/L09. New logic in academy-learning-labs.js. Read QA-V14C.md. Full-browser gate remains open.

## V1.4D
Expanded browser acceptance runner and retained reduced offline DOM evidence for four new labs. CI proposal under qa/ only, inactive; no shared workflow changes. See QA-V14D.md; release gate remains open.

## V1.4E
Read QA-V14E.md for release reconciliation and operational rubric clarifications. Use qa/run_local_acceptance.py on a clean checkout for one-command read-only browser validation. CI example remains inactive; no root workflow change.

## V2.0 academic preview release candidate
Root links to bilingual release-validation.html; 26 active pages in browser runner. Dedicated Academy read-only workflow under .github/workflows, owner publication/QA request 2026-12-16. Other workflows untouched. Full site acceptance pending.

## V2.0 acceptance
PR #18 merged and browser suite PASS (1036/1036) on identical Git tree, documented in QA-V20-ACCEPTANCE.md. Status-only follow-up; no CSS or JS changes. Retain developmental status and verify Pages delivery separately.
