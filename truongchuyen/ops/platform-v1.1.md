# VTalent V1.1 — security implementation contract (draft)
Status: design only; no production migration. Public repository: no secrets, private object IDs, user records or protected item banks.
## Identity
Use managed OIDC Google sign-in, verified server-side issuer, audience, expiry, nonce and subject. Map (issuer,subject) to opaque UUID, not email. Server sessions via Secure HttpOnly SameSite cookies, CSRF protection for mutations, expiry and revocation. No role from browser claims. New users pending approval; parent-child and teacher-class links explicitly verified. Do not require young children to create Google accounts; guardian-managed enrollment.
## Logical private database
users(id,status,created_at); identities(user_id,issuer,subject UNIQUE pair); role_assignments(user_id,role,scope_id); guardians(guardian_id,learner_id,status); classes(id); memberships(class_id,user_id,role); resources(id,version,classification,checksum); grants(resource_id,principal_id,expires_at); audit_events(id,actor_id,action,resource_id,outcome,created_at).
Role scope: anonymous public only; student own learning and granted resources; parent verified linked children only; teacher assigned class only; librarian approved resources only; admin explicit audited provisioning. Deny by default; enforce object-level checks server-side on every request. Admin MFA.
## Library migration
Inventory path, SHA256, rights, classification and version. Copy approved restricted objects to private storage, verify checksum and anonymous denial; reconcile counts; only then remove public links and paths. Prior public copies cannot be recalled; rotate sensitive credentials if exposed, evaluate history cleanup separately. Never commit private object identifiers. Access through authenticated endpoint with short-lived scoped URLs or streamed response, no public caching. PDFs already downloaded cannot be revoked.
## API contract
GET /api/me; GET /api/library; GET /api/resources/:id/content; POST /api/access-requests; POST /api/session/logout. Server derives actor; deny unapproved access; avoid leaking resource existence. Private logs and backups, retention policy, deletion and guardian consent workflow before real learner collection.
## Gates
Test anonymous, expired, revoked, wrong audience, forged role, cross-child and cross-class access, direct object URLs, CSRF, cache leakage, backup restore, rollback. Keep public readers working. No production switch before real staging checks. Provider selection and credentials pending owner configuration. Preserve existing CRM contract in ops/README.md.
