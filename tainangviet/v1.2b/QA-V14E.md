# V1.4E — Release reconciliation and scoring clarity
Date: 2026-12-16 (Asia/Bangkok)
Baseline Academy head: cbebabc8bc4e3ccf795e99b621097f39426a0955
Observed current main: 0ea4e1b3134b7032eb74fd54dd3b5d50b5dfc5be
PR #18: open, draft, GitHub reports mergeable; reported PR base SHA a870ffd645542f8c47ae988f106fee48f6237a10.
Main comparison a870ffd645542f8c47ae988f106fee48f6237a10...0ea4e1b3134b7032eb74fd54dd3b5d50b5dfc5be: 11 commits ahead, 19 listed changed files, none under tainangviet/. No merge attempted. Recheck before publication.

## Academic corrections
- Valid-task level 0 is distinct from NA (unavailable/insufficient/comparability failure).
- All eight valid ordinal levels required for the total; retain the three-state independence threshold (met/not met/undetermined).
- Pre-adjudication exact agreement and linear-weighted kappa by domain and occasion, valid pairs only; undefined kappa NA. Resolve all disagreements, retain raw ratings; if still unresolved withhold total rather than manufacture fractional levels.
- Governance completion denominator is all learners starting the programme; improvement denominator is complete T0/T2 reasoning/transfer pairs. Report counts and whole-cohort worst/best bounds, with empty denominator NA. Thresholds unchanged (80% and 75%), proposed not validated.
- These are new operational clarifications, not findings or validated psychometric rules. Review and freeze before a pilot; no learner data, secure forms or answers.

## Executed synthetic reference checks
44 checks passed in authoring JavaScript runtime:
- PASS: weights sum
- PASS: all zero
- PASS: all three
- PASS: missing total
- PASS: noninteger level
- PASS: invalid level
- PASS: threshold 0/0
- PASS: threshold 0/1
- PASS: threshold 0/2
- PASS: threshold 0/3
- PASS: threshold 0/null
- PASS: threshold 1/0
- PASS: threshold 1/1
- PASS: threshold 1/2
- PASS: threshold 1/3
- PASS: threshold 1/null
- PASS: threshold 2/0
- PASS: threshold 2/1
- PASS: threshold 2/2
- PASS: threshold 2/3
- PASS: threshold 2/null
- PASS: threshold 3/0
- PASS: threshold 3/1
- PASS: threshold 3/2
- PASS: threshold 3/3
- PASS: threshold 3/null
- PASS: threshold null/0
- PASS: threshold null/1
- PASS: threshold null/2
- PASS: threshold null/3
- PASS: threshold null/null
- PASS: invalid threshold
- PASS: improvement 1/1/2/1
- PASS: improvement 1/1/1/2
- PASS: improvement 1/1/2/2
- PASS: improvement 1/2/2/1
- PASS: improvement 2/2/2/2
- PASS: improvement 3/3/3/3
- PASS: improvement 1//2/2
- PASS: improvement 1/1/2/4
- PASS: complete pair denominator
- PASS: whole cohort bounds
- PASS: no pair NA
- PASS: empty cohort NA
Synthetic illustration: five learners, four complete pairs, three confirmed improvers: 75% among complete pairs, whole-cohort bounds 60–80%. No real learner results.

## Browser release blocker
The actual PR head has not completed full-site acceptance. Current container still cannot resolve github.com/raw.githubusercontent.com. Previous fixture evidence preserved; no new full-browser claim. A local read-only launcher qa/run_local_acceptance.py is provided, requires Python 3 and network access for pinned Playwright/browser install; runs from a clean Academy checkout, verifies expected commit, temporary venv and local server, outputs evidence outside repo. Authored here, not executed against checkout. The inactive CI workflow example is unchanged; enabling root .github/workflows requires explicit owner permission and is outside Academy-only write scope. No deployment, no new PDF, no external expert validation. Next: execute full-site QA once on exact head; resolve actual failures, then release preview if authorized.
