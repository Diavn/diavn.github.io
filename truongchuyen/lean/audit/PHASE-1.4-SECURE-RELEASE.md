# Phase 1.4 — Secure academic release gates

Status: PARTIAL, NOT RELEASED. Continue P0 before activating any real enrollment/payment or longitudinal child-data workflow.

- PR #11 remains draft; existing production CRM and public entry points unchanged.
- Publicly published assessment material that includes answers or solutions is open practice, not secure independent assessment. New controlled independent/transfer tasks and private teacher packs remain outside Git. Do not rely on noindex, hidden navigation, client-side filtering, or deleted public links as security. Classify by rights, intended use, language/version and reviewer approval; no bulk deletion.
- Google Drive owner-only metadata has been checked for the existing CRM snapshot and a new private academic pilot folder. No teacher/learner permissions issued. Actual cross-account access and revocation tests remain pending.
- Bounded CRM snapshot comparison: all five sampled sheet ranges equal, including dashboard formulas. No claim about uninspected ranges, live script deployment, full permissions or independent restoration. No private record or backup URL stored in this repository.
- Offline drill: Phase 1.3 teaching archive extracted to fresh temporary destination; all 41 manifest content hashes matched. 23 reference checks passed, including synthetic typed data import, tamper/traversal rejection, foreign-key checks and 12 policy cases. Not a live ACL or production restore. CRM V2.4 mock regression suite rerun successfully; live deployment not independently verified.

## Release checklist
1. Verify rights and subject/language review of every resource in pilot; publish approved metadata only.
2. Rehearse access with separate synthetic test identities: anonymous denial, assigned teacher only, cross-class denial, revoke and retry, learner release and verified guardian scope. Do not grant shared parent-folder access.
3. Archive actual live source/config, typed workbook exports, calendar mapping, private files and permission manifests independently and encrypted. Verify trusted digests and perform isolated restore with real email/calendar disabled. Measure recovery outcomes and reconcile one-writer cutover.
4. Test V2.4 with synthetic staging data, legacy intake, explicit course mapping, rollback and existing URL compatibility; owner must approve release.
5. No collection of real child evidence before privacy, access, retention, guardian-consent and restore gates pass.

No live deployment, learner records, payments, real invitations, teacher sharing or restricted content added by this change.
