# V1.4A — Internal release QA
Date: 2026-12-10 (Asia/Bangkok)
Audited baseline: 244f9df8273dc44b5fbd872e1f79bd3af6e0dbd0. PR #18 remains draft; main a870ffd645542f8c47ae988f106fee48f6237a10.

## Static inspection of baseline
25 active portal HTML pages (root + 24 pages in v1.2b, including all 12 lessons). 530 non-external href/src occurrences resolved to repository tree entries or same-page fragments (236 lesson links, 294 other portal links including hash-only references). 12 lessons have six sections each and 20 figure elements in total. No duplicate IDs, unequal VI/EN span counts, or SVGs lacking aria-label/aria-labelledby/aria-hidden detected. Fragment targets checked within the non-lesson portal subset; legacy/external anchor targets not comprehensively tested. Inline lab JS parses. Counts are static checks, not translation-quality or accessibility certification. Legacy archive HTML outside active portal excluded. First single-batch audit exceeded tool-call limit; repeated in two successful batches.

## Corrective actions
- Energy lab now returns full feasible interval for positive, zero and negative active-minus-standby power. Allows eta=0 as mathematical limit only. 16 reference cases passed, including lower bound, equality, zero load and invalid input.
- Thermal lab now accepts arbitrary initial bias x0, shows equilibrium and t95; no transition time when already at equilibrium. 10 response cases + 2 t95 checks passed. Browser input range/step and visual output not tested.
- Language preference updates URL after manual selection, so reload no longer gives old query precedence; lab output listens for language change. Source syntax checked, not a real browser test.
- CSS: code wrapping, focus treatment, 44px language-button minimum, input width.
- L07: simulated v1/v2 prototype/model test-and-revision task (O3). L08: conditional observed safe behaviour criteria (O6). Alignment page records these as design changes, not measured competence.

## Open gates
1. Real browser validation: desktop/mobile, keyboard focus, both languages, reload, no localStorage, lab input validity, no page overflow, link and image assets. Chromium available locally but network DNS blocked direct GitHub clone, and connector source cannot be transferred automatically into local browser runtime here. No claim of browser validation.
2. External source URLs, legacy images/licences, full bilingual semantic review and diagram geometry audit remain incomplete. Three external URLs detected on active portal (OpenStax/WMO), not checked live in this pass.
3. Secure T0/T2 forms, expert review, staffing and safeguards, classroom trial remain pending. Public drafts are not validated instruments. No private source/key or student records uploaded.

## Reproducible browser acceptance procedure
Check out exact PR head locally, serve repository root via python3 -m http.server 8000, open /tainangviet/?lang=vi at 360, 768, 1440 CSS px. Toggle EN, reload and follow library → lesson → labs; verify query, title, lang, hidden states, aria-pressed, no horizontal page overflow (table containers may scroll), visible focus. In labs test C=24 eta=.8 D=3 Pa=.8 Ps=.1 => [0,5.714]; C=24 eta=1 D=1 Pa=.5 Ps=2 => [16,24]; C=10 eta=.8 D=3 Pa=.5 Ps=.15 => no solution. Heat q=.12 g=.04 c=4 t=100 x0=0 => 1.896 K; x0=5 => 3.736 K; q=0 and x0=0 => t95 N/A. Toggle language with invalid/empty input and verify output translation. Test contact URL only; do not submit personal data. Record actual browser/version, viewport and screenshots; only mark pass on observed results.

Decision: REVISE / release blocked pending real-browser QA and explicit release decision. No merge.
