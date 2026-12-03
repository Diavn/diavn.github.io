# V-TALENT 2045 — Portability and disaster-recovery standard

Every release must preserve three independent recovery layers:
1. Static site: Git history, checked-out `truongchuyen/` HTML/CSS/JS/assets/PDFs, Git commit SHA and checksum manifest.
2. Application backend: versioned source and private configuration, runtime manifest, trigger definitions, deployment and permission instructions. Google Apps Script is an adapter, not a portable server runtime.
3. Management data: restricted Google Sheets snapshot with schema, formulas, statuses, audit log and stable registration IDs; portable per-tab data exports; Calendar events and notification state. Do not commit real registration records, owner credentials, script properties, private IDs or student assessment banks to this public repository.

## Migration contract
- Preserve the web mount path `/truongchuyen/` on a new host, because some routes are root-relative. Serve static assets with appropriate MIME types and HTTPS.
- Configure the intake URL in both `lienhe/index.html` and `lienhe/crm-intake.js`; update first-party absolute URLs for the new origin. Keep language, service, topic and request UUID parameters.
- Preserve the existing 29-column CRM schema and stable VT identifiers; reconstruct the highest allocated ID and idempotency keys. Preserve management statuses and log history.
- Separate public endpoint configuration from private data-store, mail and calendar settings. Never expose service credentials to browsers.
- A non-Google backend requires implementation of the same POST contract, validation, atomic idempotent write, notification outbox, private admin access, time-zone-aware jobs and calendar integration. No production migration until tested.
- Stage on an isolated copy. Disable all outbound real email, production triggers and live Calendar writes during restore tests. Only one production writer and scheduler may be active at cutover. Reconcile submissions received during cutover; retain rollback plan.
- Backup and restore verification: verify hashes, files, private permissions, record counts, sample records, formulas, UUID uniqueness, notification history, calendar event mapping, endpoint, bilingual navigation and one authorized synthetic submission. Never claim that a backup is restorable until a restore drill has been performed.

## Source backup (owner workstation)
Run in a private directory:
```sh
git clone --mirror https://github.com/Diavn/diavn.github.io.git repo.git
git -C repo.git fsck --full
git -C repo.git bundle create ../repository.bundle --all
git -C repo.git bundle verify ../repository.bundle
git -C repo.git archive --format=tar refs/heads/main truongchuyen | gzip > truongchuyen.tar.gz
```
The mirror/bundle includes the entire repository, not only V-TALENT; keep it private. Store a separately encrypted/off-provider copy. Git archives do not include external dependencies, Drive data, Apps Script deployment settings or Google Calendar.

## Release gates
- [ ] Source SHA and independent snapshot
- [ ] Backend source/config and dependency inventory
- [ ] Private data snapshot and portable export
- [ ] Recovery instructions, checksum and rollback
- [ ] Restore drill in isolated environment; real credentials and triggers not reused
- [ ] Update ownership and verification status in operations log

This is the operating standard, not a claim that all backup layers or migration tests are already complete.

Academic non-AMC lane: [academic-development.md](academic-development.md). Shared semantic colors and staged QA; AMC lane unchanged.
