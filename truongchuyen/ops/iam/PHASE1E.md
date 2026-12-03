# VT-IAM Phase 1E — scoped access rehearsal
2026-12-04. Staging only. Phase 1D real Apps Script execution remains unverified. No production ACL changes, account activation, deployment or migration.

## Actual Drive fixture inventory
Reuse the existing private 08_ACCESS_REHEARSAL_SYNTHETIC folder. Checked root, DEMO_OWNER_CONTROL, DEMO_CLASS_A, DEMO_CLASS_B and three original text canaries: owner-only permissions and no real identities, answers, credentials or learner data. Two new synthetic-only copies added under the private rehearsal root: DEMO-PARENT-A-CANARY.txt and DEMO-PARENT-B-CANARY.txt. Read back both content and owner-only ACL. Copy bodies retain original DEMO-A/DEMO-B fixture labels. These are disposable access canaries, not real reports or actual spreadsheets. Never share the root, owner control, Master, CRM, backups or unrelated folders. Real fixture URLs and emails stay out of public Git.

## Minimal independent-account rehearsal (owner + two consenting test Google accounts)
1. Complete Phase 1D owner-run setup and linkage log first. Select two distinct test accounts A/B, neither owner nor production users for this rehearsal. Confirm they are signed into separate browser profiles; do not use anonymous sharing. Keep expiry/revocation plan and exact account emails in private records.
2. In Drive Share UI grant Viewer to A on CLASS_A canary only and B on CLASS_B canary only. Confirm General access = Restricted and check individual ACL. No parent/root sharing. Test direct URLs (not only visible list) for both canaries, owner canary and parent canaries under both accounts. Own class allowed, other class, owner and parent denied. This read-only rehearsal does not verify staff editing.
3. Remove A/B class canary grants; verify direct URLs denied under both accounts after refresh/sign-in, confirm ACL. Then grant Viewer on PARENT_A to A, PARENT_B to B. Test direct URLs: own parent canary allowed; other parent, class and owner canaries denied. Attempt edit through browser: Viewer cannot edit source; permitted copies/downloads are not clawed back by revocation. Remove both grants and verify denial again. No external emails or automatic grants by agent. If propagation delayed, mark pending and recheck, not PASS.
4. Only after distinct-account read tests: owner creates isolated synthetic class Sheets and values-only learner reports for real edit/read tests; staff editing restricted to assigned class file and parent can only view report. Do not grant Master access; any teacher report export with broad legacy allowlist must stay disabled until scope and ACL independently verified. Check file-level, parent folder/inherited and group/domain permissions. Avoid sharing a workspace with mixed data.
5. Record evidence privately: test_id, date/time, account_alias, fixture_alias, role, expected, observed, PASS/FAIL/PENDING, ACL before/after, screenshot reference (redact real emails/IDs). Fail or missing evidence blocks production.

## Acceptance matrix (expected, not observed)
| Test | A | B |
|---|---|---|
| Class stage: Class A direct URL | ALLOW | DENY |
| Class stage: Class B direct URL | DENY | ALLOW |
| Class stage: owner control | DENY | DENY |
| Class stage: parent canaries | DENY | DENY |
| After revoke class links | DENY | DENY |
| Parent stage: Parent A direct URL | ALLOW | DENY |
| Parent stage: Parent B direct URL | DENY | ALLOW |
| Parent stage: both class links | DENY | DENY |
| Parent stage: owner control | DENY | DENY |
| Parent stage: edit source | DENY | DENY |
| After revoke parent links | DENY | DENY |
| Master/CRM access by test accounts | DENY | DENY |

## Pure policy regression
phase1e-policy.test.js: 18/18 synthetic assertions passed using exact retrieved PolicyV2.gs (blob 3f05c53cd9008dc9f1104a328cd10d262d7dbfe3): two children, dual role, independent revocation, scoped class read/write, fees, contradictory assignment, account suspension. Not evidence of Google login or ACL enforcement. Run node truongchuyen/ops/iam/phase1e-policy.test.js locally; keep test and source pinned. A Drive ACL grant remains active until removed, independently of internal policy grant expiry. Phase 1 requires explicit manual removal + verification; no automatic revocation or runtime authorization implemented.

## Stop gate
Real Google accounts have not been supplied or approved; no sharing actions made. Phase 1D execution not received. Phase 1E live read/edit and revocation tests pending. No further production features until these gates pass. User should activate existing Phase 1D bundle and run the two-account rehearsal; after evidence and review, proceed to scoped workspace import/reconciliation and Phase 1F pilot. Do not claim One Identity/SSO deployed.
