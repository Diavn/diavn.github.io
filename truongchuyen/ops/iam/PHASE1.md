# VT-IAM Phase 1 — lean integration (staging only)
Baseline main 806740c0529974a12fbae2cdd4418cbe1398f1d8; branch integration/vt-iam-phase1. No production migration approved or executed. Preserve current 29-column CRM and DayHoc 20-tab master. No secrets, private IDs, real learner records or deployment URLs in this directory.

## Canonical systems
CRM REGISTRATIONS owns intake and request UUID, not identity. DayHoc owns students, guardians, classes, enrollments, packages, sessions, attendance, payments and evidence. V-TALENT owns curriculum/resource/lesson versions. In Phase 1, Google Drive ACL is the actual enforcement layer: owner-only master, separate class-scoped files for approved teachers/assistants, separate values-only student reports for verified guardians. Do not grant staff master editor access if class isolation is required. Do not deploy legacy DayHoc V1.5 web app to scoped staff: its allowlist grants broad master access. A role registry is not enforcement. Do not use public Git, hidden tabs, filters, unlisted URLs or names as authorization.

## Endpoints and data flows
| Flow | Existing / proposed interface | Write owner and gate |
|---|---|---|
| Public V-TALENT and DayHoc inquiries | Existing common form POST via crm-intake.js, request_id UUID; preserve form names and services | CRM current writer only; no change in this phase |
| CRM to DayHoc | Owner-only internal adapter iamPlanSandbox_ / iamLinkSandbox_; no public HTTP endpoint | Explicit review, exact registration_id + request_key, existing verified student/class, idempotent link ledger; staging only |
| Staff attendance | Private class-scoped file and owner reconciliation | Actual session, enrollment and charge policy; owner only writes master initially |
| Tuition | DayHoc PAYMENTS/FEE_TERMS/TUITION | Confirmed transaction reference, not proof image; no automatic charging |
| Parent reports | Values-only per learner, approved verified guardian Google account | Owner review then explicit ACL action, manual initially |
| Learning evidence | DayHoc LEARNING_PROGRESS -> lesson/task/version references | Teacher-supplied reviewed evidence; no public PII |

Future private API contract (not implemented): server authenticates identity, derives account/roles/grants from private registry, enforces action + exact resource scope on every call, no trusted role/identity in client request. Use same-origin trusted backend or restricted platform adapter, not public CRM endpoint. For mutations require operation_id and payload digest, return prior result on identical retry, reject conflict; transaction lock/version check, audit actor/time/outcome. No tokens or PII in URLs/logs. No browser direct Sheets API. Separate public intake and authenticated operations credentials. Rate limits, CSRF, session/token expiry and revocation, independent account tests required before live API. Error classes 401/403/409/422/429/500; avoid leaking target existence.

## Minimal registries (logical, not new production ERP)
IAM_LINKS: registration_id, request_key, student_id, class_id, linked_at, actor. This pilot permits one registration-to-student/class mapping; multi-child/multi-service requests need manual splitting and a separately designed mapping key before production.
Account registry: account_id, person_id, verified provider subject when actual SSO exists, verified email, status. Grants: grant_id, account_id, role, action, target_type, target_id, starts_at, expires_at, status, approved_by. Use existing GUARDIANS and class assignments as authoritative links; do not grant from unverified email. Only create actual accounts/roles once owner approves real users. Account ID is not learner ID, and request key is not account ID.

## Staging install / test
1. Use an isolated private DayHoc sandbox with synthetic QA-DH-A and QA-PILOT enrollment, verify owner-only. Create a separate synthetic CRM fixture (title includes SYNTHETIC), tab REGISTRATIONS, exact 29 headers from SandboxBridge.gs; put VT-9001 in A2 and WEB:qa-9001 in P2, no PII. In sandbox create IAM_LINKS with exact six headers above. Do not use production CRM or production DayHoc.
2. Create a separate private Apps Script project, paste policy-core.js as Policy.gs (omit optional Node export if desired) and SandboxBridge.gs. Script properties IAM_ENV=SANDBOX, IAM_OWNER_EMAIL, IAM_SANDBOX_ID, IAM_CRM_FIXTURE_ID. Run iamRehearsal as owner in editor, no web deployment. Inspect two calls, exactly one ledger record, no CRM or DayHoc enrollment change. Verify mismatch/denial, independent account denial. Check folder/individual ACL in Drive UI, not only broad sharing flags. No real external sharing.
3. Local regression: node truongchuyen/ops/iam/policy-core.test.js. 21 synthetic checks passed in JS execution during development; not proof of actual Google authentication. Run exact checked-in file and record output. Then run Apps Script runtime tests and class A/B + parent A/B separate accounts, revoked grants and Drive direct links. Review legacy broad master role and historical public files. No permission change or deployment until owner approves exact accounts/scope.
4. Only after staging passes: snapshot production, reconcile real records, review mapping for siblings/multiple enrollments, approve retention/consent/absence policy, implement single writer cutover with rollback; one pilot class. Do not migrate/drop existing tables. Do not copy raw CRM PII into public repo or report. If no supported Apps Script execution/access control tool, stop at documented owner activation step.

## Work queue / stop rules
A: code policy, link contract and synthetic adapter staged; 21 pure JS checks pass. B: independent regression review, malformed input and privilege escalation tests; inspect existing public form compatibility, no real submission. C: fixture creation and isolated Apps Script rehearsal require authorized runtime. D: owner-approved independent account ACL and direct-link tests. E: user-approved cutover and one class pilot. F: only then consider application SSO/API.
No automation may deploy, merge main, share Drive, create real accounts, change production data or send messages without explicit owner approval. Existing AMC, academic and backup tasks remain unchanged. Do not perform duplicate work; report concrete evidence and stop at gate.

## 2026-12-04 Phase 1D checkpoint
See [PHASE1D.md](PHASE1D.md) for the current multi-enrollment contract and standalone owner rehearsal. The old one-to-one adapter and instructions above are historical staging artifacts, not the current installation route. CRM column P is Gmail message ID, NOT request UUID. 24 pure logic and 10 mocked adapter checks passed; live runtime/ACL gates remain open. Use only Phase1D-Bundle.gs in a new standalone sandbox project; do not deploy or run against production.

## 2026-12-04 Phase 1E checkpoint
See [PHASE1E.md](PHASE1E.md). Reused existing synthetic Drive canaries; added two owner-only parent fixtures, verified content and ACL. 18 pure policy assertions passed; no independent account grants, revocation, or Apps Script execution performed. Phase 1D live and Phase 1E live gates remain open. No private Drive IDs in Git.

## Parallel vertical slice — 2026-12-04
See [PARALLEL-PILOT.md](PARALLEL-PILOT.md). Five tracks advanced in staging; 23 synthetic checks passed across identity mapping, dry-run enrollment, scoped passport and next-task recommendation. Account Center static mock created. Real Google verification and production activation blocked by outstanding live acceptance gates; no production writes, no live SSO or ACL change.

## V2.1 checkpoint — 2026-12-04
See [V21-READINESS.md](V21-READINESS.md) for exact source schema, scoped evidence release, proposed crosswalk and owner-gated production readiness. 29 synthetic checks passed; no actual Apps Script, Google sign-in, ACL tests or production enrollment. This queue is current; stop at human gates, preserve old source.

## V2.2 owner acceptance — 2026-12-05
See [V22-OWNER-ACCEPTANCE.md](V22-OWNER-ACCEPTANCE.md). 91/91 persisted assertions rerun, 11/11 new mock-runtime checks. OwnerAcceptanceV22.gs supersedes separate manual setup bundles for a fresh standalone QA project. No live runtime or account ACL evidence; production remains blocked. Operations bot observed paused. Stop expansion at human gate.
