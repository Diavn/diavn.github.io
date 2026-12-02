# Phase 1.1 — Resource registry contract (draft)
Snapshot: 2feacb369fd5e2e58d37631cacedc3bafc091d93. This audit concerns existing public Git metadata only. Never add private Drive IDs, student records, bank data, credentials or restricted file manifests to this repository.

## Three layers, not three copies of each file
1. File inventory: generated snapshot path, byte length, Git blob SHA, candidate language and review priority. Inventory keys are snapshot-local, NOT permanent resource identifiers. Git blob SHA is NOT SHA-256.
2. Canonical resources (private owner-managed registry): stable opaque resource_id; version; language (vi/en/und); resource type; title; origin/license; mathematical/editorial reviewer and date; review status; visibility decision; storage reference; SHA-256 of released bytes; supersedes; translation group. One record per version/language/representation. Changes in file location do not change resource_id. Public publication is an allowlisted projection of reviewed, rights-cleared records; don't auto-publish a candidate.
3. Academic mapping: stable course_id (preserve 25 current IDs), existing knowledge_id (preserve source namespace), lesson_id, resource_id and version, use role (reading/practice/assessment/teacher), review state. Many-to-many relations; not duplicate files. Course entry-map is only a starting index, not reviewed curricular alignment.

## Bilingual publication
A filename match creates a candidate pair only. Review meaning, notation, diagrams, examples, answer equivalence, age suitability and language. Pair versions explicitly; report unavailable translations honestly. Language switch must not silently redirect to another lesson or disclose restricted files.

## Review and access gates
Classify technical assets separately from teaching assets. Review assessment/answer/source/teacher files first. Approve PUBLIC, LEARNER, TEACHER or RESTRICTED only after rights, content and access review. No bulk deletion or moving without checking inbound links. Public history remains public even after removal. Preserve redirects and test anonymous/unauthorized access after actual migration.

## Teaching pack contract
lesson_id, version, knowledge_ids, course_ids, language, objectives, prerequisites, plan, teaching script, worked examples, differentiated tasks, independent assessment, transfer task, rubric, online/offline adaptation, teacher reflection, parent summary. Use resource references rather than duplicates. Private teacher/assessment components must not be published in the static catalogue. Only qualified teachers approved for the lesson may receive the relevant private kit.

## Evidence and release
Evidence references exact lesson/task/rubric versions, learner pseudonymous ID, independent/assisted context, reviewer and time. No real child evidence before authorization and privacy gates. Academic review and teacher transfer pilot remain mandatory.
CRM: preserve live endpoint, 29 columns, 15 service codes. Draft PR #11 remains staging. Backup copy structural verification is not record equality or restore proof. Restore in isolated staging with real email/calendar and public deployment disabled, verify typed records, formulas, IDs, rights and rollback. Never commit backup URLs or private configuration.
