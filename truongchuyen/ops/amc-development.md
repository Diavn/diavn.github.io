# V-TALENT AMC curriculum execution register
Updated 2026-12-04. Public operational metadata only. No private source files or credentials.

## Scope and release rules

Three levels (8,10,12), eight shared domains. Source crosswalk: maths/America/source-map.html (85 chapter mappings across AMC8/10/12 editorial branch; not an item audit). The 18-volume AMC12 manuscript remains a comparison branch, not additional unique items. Current releases are original teaching content. Never mirror third-party scans or contest banks without permission; link to authorized archives. Maintain private authoring TEX and raw source archives; only approved compiled PDFs and HTML may be public. Never infer that client-side hidden solutions enforce authorization.

Use one bounded batch at a time (three level variants or one targeted review). Read current main SHA, this register, relevant previous content and accessible sources before authoring. Stable item IDs, explicit prerequisites, derivations, assumptions, worked solutions, misconceptions, uncued transfer, bilingual equivalence, accessible semantic colors, and simulations when useful. Clearly distinguish contest preparation from enrichment. Preserve existing learning assets; add versioned files, merge only after item-level comparison. No claims of independent expert review or classroom validation without evidence.

Roles (workflow stages, not independent models): source/provenance, curriculum, author, mathematics reviewer, bilingual editor, simulation, publication, security/QA. Author and reviewer must record distinct checks; computational tests supplement but do not prove every theorem. Max two correction passes per batch; then BLOCKED with reasons. Never use unapproved paid API or secrets. Never publish private content. Human approval required for bulk deletion, account/permission changes, restricted-source release and declarations of expert-reviewed status.

States: QUEUED / IN_PROGRESS / DRAFT / INTERNAL_CHECKED / COMMITTED / DEPLOYED / INDEPENDENT_REVIEWED / CLASSROOM_VALIDATED / BLOCKED. Distinguish proof review, PDF build and browser QA. Update this register with commit and evidence; never infer success from file existence. For incomplete runs, record blocker and next bounded task. Stop when all registered tasks are reviewed or blocked; report remaining gaps rather than endlessly generating. No promise of full coverage until verified.

## Batches (all three levels unless explicitly stated)

| ID | Domain / deliverable | State | Evidence / next |
|---|---|---|---|
| A1 | NT01–06 deep number theory | DEPLOYED | 610fa82f5e691139e1b781374ca422d5775af911; 18 units, six PDFs; internal checks, independent review pending |
| A2-P1 | Number theory mastery and inverse problems | DEPLOYED | 3 units, 6 tasks; web deployed (47178591935); corrected proof material and PDF publication committed separately |
| B-P1 | Logic, invariants, proof, extremal reasoning | DEPLOYED | 9 units, 18 tasks and lab; web deployed (47178591935); corrected proof material and PDF publication committed separately |
| P1-QA | AMC-specific browser/structure/numeric checks | INTERNAL_CHECKED | Actions run 47178594702 success; covers pilot structure, selected finite math checks and browser behavior; independent proof review pending |
| P1-PDF | Export VI/EN PDF and retain TEX privately for A2-P1/B-P1 | DEPLOYED | 6 local XeLaTeX PDFs / 42 pages; all 12 unit substantive bilingual fields matched checksums; render contact sheets reviewed; six Git blobs match; editable archive stored privately; Pages run 47181048646 success |
| A2-P2 | NT01–06 mastery: fuller theorem proofs, mixed inverse/transfer tasks, assessment | IN_PROGRESS | Pilot 02 adds 3 NT-M2 units, 9 tasks, VI/EN PDFs and cost laboratory; remaining mixed assessment and NT01–06 coverage pending |
| B-P2 | Logic & proof: induction, extremal, invariants, necessary/sufficient conditions | IN_PROGRESS | Pilot 02 adds 3 LP04 units, 9 tasks and VI/EN PDFs; further extremal and proof assessment pending |
| C | Quantitative reasoning, proportion, percentage, scaling | IN_PROGRESS | C1–C3 core: 18 bilingual units, 54 solved tasks, 18 PDFs, eight interactive explorations; quantitative assessment and item-level source audit pending |
| D | Algebra, equations, inequalities, functions and sequences | QUEUED | unify existing chapters before expanding |
| E | Geometry, similarity, coordinate and spatial reasoning | QUEUED | reuse verified geometry atlas; diagrams and proofs |
| F | Combinatorics, probability, data, algorithms | QUEUED | compare existing counting series |
| G | Integrated research, modeling, decision and transfer | QUEUED | clearly label enrichment and model assumptions |
| S8 | AMC8 30 chapters + 10 practice tests item/source coverage audit | QUEUED | private sources required; source rights not granted by possession |
| S10 | AMC10 28 chapters source coverage audit | QUEUED | retain errata and verify actual scans before claims |
| S12 | AMC12 27-chapter editorial and 18-volume manuscript deduplication | QUEUED | stable IDs and source access required |
| DIAG | Diagnostic, formative and independent transfer assessment | QUEUED | draft assessment; no validation claims |
| STYLE | Retrofit old readers to semantic learning-box standard | QUEUED | scoped changes and regression tests |
| ACCESS | Verify private source separation and server-enforced permissions | BLOCKED | needs actual authorized backend/role tests; never publish secrets |
| EXPERT | Independent disciplinary review | BLOCKED | human reviewer evidence required |
| PILOT | Learner classroom testing, ethics and refinement | BLOCKED | actual approved classroom data required |

## Each execution

1. Read this register and latest main SHA, Actions results, existing lesson paths. Choose earliest actionable task with dependency satisfied. If blocked on source or tools, report precise missing requirement and choose a safe independent task.
2. Complete actual artifacts in the current run; use local checks and source-grounded reasoning. Check mathematical proofs and finite computations, translation, HTML links, responsive reader, simulation boundaries. No private source/LaTeX/JSON/ZIP upload to public site.
3. Publish only scoped original web content and approved compiled PDF with verifiable checks; use optimistic branch lease. If no permissions, return artifacts/diff and BLOCKED; do not claim commit.
4. Check CI and deployment; record links and actual status. Do not wait indefinitely. Update register and summarize concrete changes, checks and unresolved errors. Do not fabricate progress if no new work completed.

2026-12-04 internal review: AMC10 LP01 explicitly handles n=0 before prime factorization; LP03 distinguishes upper bounds for maximization and lower bounds for minimization. Both web languages updated before PDF export. No independent human review claimed.

2026-12-04 P1-PDF release: local print edition adds diagrams, answer space and reflection prompts without changing core lesson text. Source checkpoint 93a5e0b23179b3d8ab85bcc2eb340a75d1a4a599. Publication Bot is a separate candidate generator (not the reviewed print edition); never replace approved PDFs automatically. Next: inspect Pages/QA and candidate build outcome; A2-P2, then B-P2. No independent expert or classroom validation.

Publication Bot first run 47179505396 failed before content rendering: XeLaTeX hyperref requires pzdr.tfm, missing with --no-install-recommends. Added texlive-fonts-recommended and explicit kpsewhich preflight. Local released PDF files unaffected (7352bbee7474d9ad7688b7844bee03f523ee740a); candidate build must be verified separately. One correction pass used.

2026-12-04 Pilot 02: six original bilingual units, 18 solved tasks, six compiled PDFs / 42 pages, 19 finite internal checks, render review and six matching Git blobs; private source archive stored. Original lessons and prior PDFs preserved. New reachability/cost lab and four hub links committed. Browser and Pages status to be checked; no independent expert review. Scope comparison with prior number theory and mastery pages, not full item-level source audit. Next bounded task: extend CI to Pilot 02 and test lab, then mixed assessment and remaining A2-P2/B-P2 content. Do not treat partial pilots as complete domain coverage.

Pilot 02 commit 0a13a27c4c24490c6a443988b1e29d9c55ebceab; extended existing AMC Curriculum QA Bot with P2 structural and hash checks, independent bounded math checks and desktop/mobile lab/browser checks. Await actual CI conclusion; no new automation schedule or duplicate authoring bot created. Remaining A2-P2/B-P2 work: mixed independent assessment and more complete NT01–06 scope.

2026-12-04: Pilot 02 QA syntax fixed and PR #12 passed (47187555831), merged 8ba883fd5dc89570416a9d674c347585fbdd0c9b. D1 assessment completed privately (18 tasks, separate learner and teacher PDFs; 34 pages, internal checks only); no public answer keys or live diagnostic validation. C1 adds QR01–QR02 at three levels, 18 original solved tasks, 42 pages of reviewed VI/EN PDF, 18 finite arithmetic checks and 9 mock DOM state assertions. BR-01 retained and linked; source scope crosswalk only, no exhaustive item audit. Editable archive saved privately. Browser CI and publication pending. C1 new public candidates only; no raw scans, TEX, private keys or D1 content. Next: verify PR CI; extend C2 weighted ratios, mixture, percentage chains, model checks; retain unfinished NT and proof assessment scope. Publication Bot last run cancelled; automatic candidate generator not certified.

2026-12-04 C2 QR03–QR04: C1 PR #14 head e208e8a0705a9d0f611ed12a2d351763c742eb3d passed QA 47192785052 before C2 extension. C2 adds six original bilingual units, 18 solved tasks, six compiled PDFs (42 pages), 18 finite internal checks, 15 mock-DOM assertions, diagrams and answer space; private source archive stored; PDF Git blobs matched. Three web readers and lab with weighted mixing, repeated replacement and multiplicative model checks; four hub links, C1 onward navigation and extended QA. Staged on existing PR #14 to avoid duplicate releases; prior C1 commit preserved. Combined CI and Pages not yet confirmed. No production merge; no independent expert review, classroom validation or comprehensive third-party item audit. Next: review combined PR and finish QR05 optimization and QR06 uncertainty before cumulative C assessment. Keep D1 private and existing automation schedule unchanged.

2026-12-04 C3 QR05–QR06: C1–C2 head fe345bbfa24e43f15dc85cb067b4cc8209e791ac passed QA 47198698146. C3 adds six bilingual units, 18 original solved tasks, six XeLaTeX PDFs (42 pages) and three explorations (continuous/integer resource allocation, area interval decisions, maximin). 18 task checks and 16 numerical-model assertions passed locally, including exhaustive integer comparison across 625 capacity pairs. Fixed enumeration bound a-x to a-2*x before staging; all six PDF blobs matched. Rendered contact sheets inspected; private editable archive stored. C1–C3 now covers QR01–QR06 at core-release depth only, with C-diagnostic, more source-level and independent review pending. Combined C3 CI and Pages not yet verified. No private source or assessment keys published, no production merge. Preserve C1–C2 passed head; no duplicate bots. Next: inspect combined CI and prepare decision on release; develop independent quantitative assessment and source coverage audit before claiming full completion.
