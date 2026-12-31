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
