# DayHoc private operations — V1.0

Public site: /dayhoc/. Never commit student names, school affiliations, contact details, attendance or payments to this public repository.

## Private master register
Use a restricted Google spreadsheet (teacher and explicitly authorised assistant only). Do not publish it to web. One row per entity:
- STUDENTS: student_id, full_name, school, grade, curriculum, status
- GUARDIANS: guardian_id, student_id, verified_email, phone, consent_date, access_status
- COURSES: course_id, title, subject, level, audience, syllabus
- CLASSES: class_id, course_id, teacher, schedule, start_date, planned_end_date, actual_end_date, status
- ENROLLMENTS: enrollment_id, student_id, class_id, joined_on, left_on, goal, status
- PACKAGES: package_id, enrollment_id, start_date, planned_end_date, sessions_purchased, status
- SESSIONS: session_id, class_id, date, start_time, duration_minutes, topic, status (HELD/CANCELLED/HOLIDAY/PLANNED)
- ATTENDANCE: attendance_id, session_id, enrollment_id, package_id, status (P/AE/AU/MU/PD), charge_units (0 or 1), makeup_of_attendance_id, note, updated_at, updated_by
- PAYMENTS: payment_id, package_id, date, amount_vnd, confirmed, reference
- LEARNING_PROGRESS: enrollment_id, date, topic, evidence, next_step

Unique attendance key: session_id + enrollment_id. Package belongs to enrollment; session class must match enrollment class. No attendance for cancelled sessions. No charge for pending entries. Makeup must refer to a valid prior absence for same enrollment; count charge only once as policy permits. Separate payment confirmation from attendance. Store calendar dates in Asia/Ho_Chi_Minh. Never infer attendance from a calendar event.

## Calculations
For each package: sessions attended = count P and MU for held sessions; absences = count AE and AU; used credits = sum confirmed charge_units; remaining = purchased minus used (negative balance flags overrun); attendance rate = attended / (attended + absences), optionally show makeup separately to avoid inflated rates. For a scheduled session with missing attendance, flag pending, not absent. Class progress = count held sessions / planned cohort sessions, independently of each student's package. Alerts: remaining <=3, <=1, <=0. Date of completion is an estimate until schedule confirmed.

## Parent access (initial safe workflow)
Create a separate Google Sheet per learner with values-only summary and attendance history, not a filtered tab or hidden rows in master. Share only with verified guardian email as viewer; general access Restricted. Do not use IMPORTRANGE from master in a parent-editable document. Parents sign in to Google and open shared-with-me from website. Do not give parents access to master. Review and revoke access when necessary. No live name-based search is implemented in V1.0. For later authenticated web portal enforce student-level access server-side on every request; do not embed data or credentials in public JavaScript.

## Daily workflow
1. Create scheduled session; mark held/cancelled/holiday after lesson.
2. Record each enrolled learner's attendance, charge status and topic.
3. Review missing/duplicate entries and makeup references.
4. Update parent summary with only learner-specific values; verify correct destination.
5. Reconcile payments independently; review credit alerts.

## Acceptance tests before automation
Duplicate entries rejected; cancelled classes do not consume credits; pending is not absence; makeup cannot double-charge; two learners with same name remain separate; one learner may have multiple enrollments; a parent cannot read another child's records or master; revoked access cannot reopen records; dates and balances reconcile against source logs.
