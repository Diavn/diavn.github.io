# V-TALENT Secure Library V1.2 — STAGING (not a release)
Author: Dr. Dang Minh Tuan. 2026-12-31.

## Implemented in staging
Supabase Free in Singapore; private library schema, 3 RLS tables, 6 authenticated-only RPCs, private PDF bucket (25 MiB per object). Synthetic transactional SQL test passed for anon, unregistered, pending, admin, active resource, draft, second user, suspension. No permanent synthetic users. Cloud auth provider Google is disabled pending OAuth credentials. No learner-data migration; previous MLI V1.1 schema is separate and not deployed.

## Portal
Bilingual account UI /truongchuyen/account/ in this branch only. Disabled by default; no account collection. Integrate SDK using reviewed and pinned dependency, publishable key only, strict redirect allowlist, a registered Google Web OAuth client and a dedicated staging URL. Never place client secret/service role/DB password in GitHub. Use no open redirects. Admin role provisioned only by database operator, after explicit identity verification; cannot be self-selected. UI admin actions call protected RPCs; add administrator MFA and harden session handling before pilot.

## Scope
Public reader remains unchanged for specialist maths, physics, America AMC8/10/12, Singapore, IB/MYP/DP, Cambridge IGCSE/A-Level, and central book library. Links verified from current source index files. Scan all nested HTML, JS data/catalogs, markdown, downloadable links and file trees before migration; this is not yet a full inventory. For each rights-cleared PDF, back up privately, record SHA256, upload to private bucket with canonical resource ID, verify bytes and metadata; publish resource only after storage checks. Replace direct PDF anchors with /truongchuyen/account/?resource=<canonical-id>; do not hide an unchanged public link. Remove deployed public PDF copies after backup and verification; investigate old raw paths, forks and caches separately. No history rewrite without owner approval. Public online content remains open. External third-party links must be assessed separately.

## Release gates — all required
1. Owner configures Google OAuth with exact Supabase callback; test desktop/mobile sign-in, email confirmation, logout and account isolation.
2. Verify authenticated Storage download with real synthetic PDF; anonymous/direct URL denied; pending/unregistered/draft/suspended denied. SQL tests alone do not prove network-level behavior.
3. Admin identity confirmed and MFA enforced; registration, approve/suspend, role isolation, audit and abuse tests. No real student data before consent and retention plan.
4. Complete full file/route inventory, capacity/egress review, migration backup, link/byte QA and anonymous public-URL checks.
5. Validate EN/VI, desktop/mobile, keyboard, access control, public reader and rollback. No production merge before gates pass.
6. Deploy previously validated MLI assessment migration separately, connect profile only after consent and tenant scope QA.


## V1.2.1 checkpoint (Free only)
- Cloud migration enforced admin AAL2 in vt_library.is_admin; synthetic SQL tested admin AAL1 list/mutation denied, admin AAL2 approved reader, AAL2 reader denied. Tests rolled back. Google provider still disabled. No production role assigned.
- TOTP enrollment/verification UI and gated admin dashboard; actual authenticator enrollment and OAuth live QA outstanding. Manual setup secret remains only in transient DOM; not logged or stored by app.
- Optional learner section uses the V1.1 own-subject status, heatmap and sessions endpoints only for active student accounts with confirmed pilot consent. learningEnabled remains false; MLI cloud schema not deployed, learner role provisioned separately. No student data collected; no claim of calibrated competence.
- Backup inventory: AMC8 V1.2 / AMC10 V1.4 32 local copies, 16 unique SHA-256 hashes, 1,511,012 unique bytes; verified private backup. This is not a complete repository inventory and no PDF uploaded/moved/removed. Free limit 1 GB Storage (check actual use before uploads); reserve headroom and do not upgrade.
- No public-reader, PDF-link, deployment, or main branch changes. Keep PR draft until real Google multi-account login, Storage HTTP tests with a synthetic object, Moodle-free standalone profile consent mapping and full source inventory are complete.


### V1.2.1 verification delta
- Synthetic PDF uploaded into private staging bucket (1,453 bytes). Source SHA-256 afa73591954080f7fb26794e0ae33503e8c01db9017f3b2598122a9524cac450. The dashboard listed the object; server-side byte hash not rechecked. Anonymous public-object URL returned NoSuchBucket (404 JSON); authenticated endpoint without Authorization returned InvalidRequest (400 JSON). These are real HTTP denials, not a successful authenticated PDF download. No real teaching PDF uploaded.
- Desktop 1440×900 and mobile 390×844 browser QA using local synthetic SDK adapter: initial disabled state, no overflow, language change, AAL1 dashboard blocked, invalid OTP blocked, AAL2 dashboard, admin approval mock, TOTP enrollment secret cleared, reader isolation. Not real OAuth/MFA.
- Library backup is private; migration of actual publicly deployed PDFs remains blocked pending full repo enumeration, rights verification and authenticated byte/download QA. No source PDF removal.


## V1.2.2 real OAuth checkpoint
- Confirmed Google credentials were populated but provider disabled. Enabled the provider in the Free project; Google Enabled verified, nonce checks retained and email required.
- Added one exact authorized Supabase redirect: https://diavn.github.io/truongchuyen/staging-auth-v122/ (no wildcard or default Site URL change).
- Isolated QA harness deployed on main at the above unlinked URL; only two new files, no existing reader or account links modified. Uses publishable key and PKCE/sessionStorage; no service role or OAuth secret. Verified live page and initiated actual Google authorization.
- Actual Google page returned Error 400 redirect_uri_mismatch, request details callback https://ueayrksfbqwwokchzmes.supabase.co/auth/v1/callback. Google Cloud Console was unavailable in this browser (HTTP 403). Owner must add this exact URI to the matching Web application OAuth client, not to Authorized JavaScript origins; do not change Client Secret or publish test application merely to fix this issue.
- Synthetic object registered as published QA resource qa-v122-synthetic; actual signed-in download, digest and revocation tests pending successful OAuth. No real PDF or student data moved.
- route-audit-v122.json records 10 entry-point source files and 136 relative PDF anchors (not unique PDFs; deeper/dynamic references not included). Full inventory required. Draft PR stays unmerged.


## V1.2.3 intake candidate — supersedes previous OAuth status
Google live verification, Reader active synthetic download and SHA-256 match, Reader/Admin AAL1 rejection verified in V1.2.2. Live suspended download unexpectedly remained accessible; release blocked. See QA-V123.md for the new registration schema, responsive bilingual form, administrator dashboard and cache-bypass candidate. The new branch is disabled by default; no new live registration or real student data.

