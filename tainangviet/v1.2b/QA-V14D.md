# V1.4D — Release candidate validation, 2026-12-11
Baseline cb6a02e285c3f5ae0e350a7777cfd1931b56539a; main a870ffd645542f8c47ae988f106fee48f6237a10. Scope Academy only.

## Executed
- Re-audited 25 active HTML pages against full Git tree in two batches. 305 non-lesson and 252 lesson internal href/src occurrences resolve to repository paths or same-page IDs, no duplicate IDs or mismatched VI/EN span counts. No exhaustive cross-page fragment or semantic check claimed.
- Direct DNS resolution of github.com, raw.githubusercontent.com and api.github.com fails in local environment. No checkout obtained.
- Chromium 144.0.7559.96: manually reproduced exact academy-learning-labs.js from connector source (UTF-16 FNV-1a checksum 5d7a8886, 5054 code units matches source); tested four new tools in reduced DOM fixture using source control attributes. 22 observed assertions each at 360, 768, 1440 = 66/66 passed. Evidence JSON in qa/fixture-report-v14d.json. No page CSS or full website navigation; language change event simulated, not actual language-switch script in this fixture. Prior 45 checks V1.4B separate scope, not full-site pass.

## Acceptance runner
Expanded browser_acceptance.py to record checkout SHA, optional expected SHA check, localized title, keyboard skip navigation, failed Academy HTTP assets, 24 full-page screenshots (4 representative pages × 2 languages × 3 widths), paired n=0/1/reset, water invalid/reset, storage-blocked reload. Runner not executed on full checkout here. Screenshots are test evidence only after actual run.
Proposed CI workflow stored in qa/academy-browser-qa.yml.example. Not active. No changes outside tainangviet/. Owner must approve installation into .github/workflows; no existing AMC/Truong Chuyen workflow touched. No deployment or writes by proposed workflow, only read-only tests and diagnostic artifact upload.

## Release gate
TECHNICAL RELEASE: blocked until observed full-site result and review of failures/screenshots. Do not treat fixture result as full browser acceptance. PUBLIC PREVIEW: no enrolment, no claims of validated learning or confirmed facilities. CLASSROOM: separate unresolved secure assessments, academic review, staffing and safety gates. No new PDFs, no merge, no personal data.

Next: run the existing acceptance runner on a real checkout (local or approved isolated CI), inspect artifacts and close actual defects. Do not add features until this gate has a real result.
