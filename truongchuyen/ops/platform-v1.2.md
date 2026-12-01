# VTalent V1.2 — learning intelligence contract (draft)
Status: proposed framework, not validated. No real learner data or protected item bank in public Git.
## Graph
Stable existing knowledge IDs are preserved. Node types: concept, theorem, strategy, representation, task, competency, misconception. Typed directed edges: prerequisite, supports, applies, contrasts, assesses. Only prerequisite subgraph must be acyclic. Version all nodes and edges, bilingual labels, provenance, reviewer status. Start with Junior and A01 geometry; inventory before importing reported 57 codes and 260 questions.
## Competency dimensions
C1 conceptual understanding; C2 procedural fluency; C3 strategic problem solving; C4 mathematical reasoning/proof; C5 representation and communication; C6 modelling/transfer. Separate knowledge, competency and grade labels. Observable rubric 0-3 with task-specific anchors; missing evidence is not zero.
## Private learning schema
attempt(id,learner_id,item_version,context,submitted_at); evidence(attempt_id,node_id,competency_id,rubric_score,max_score,assistance,scorer,review_status); recommendations(id,learner_id,graph_version,rule_version,evidence_refs,reason,status). Learner UUID from V1.1; never join on email. No raw private records in static site. API: POST /api/attempts; GET /api/me/profile; GET /api/me/recommendations. Actor from server session. Teacher access only assigned learners.
## Diagnostic design
Blueprint by prerequisite and competency; initial low-stakes assessment; mixed choice and constructed response, novel transfer tasks, record hints/assistance separately. Independent evidence before supported practice. Use distinct items, delayed transfer and expert moderation. Do not infer general intelligence, talent rank or psychometric mastery from raw accuracy.
## Initial transparent rules
No observations: insufficient evidence. Fewer than three distinct independent tasks: provisional evidence. Any unresolved prerequisite: recommend targeted review, not automatic grade placement. Strong evidence across at least three independent tasks including a transfer task: propose next challenge, teacher can override. Rules are illustrative, not calibrated probabilities. No consequential automated decisions.
## Release gates
Graph referential integrity, prerequisite cycle tests, missing data, duplicate attempts, hint contamination, cross-user access, bilingual equivalence, expert mathematical review, student cognitive interviews, scoring agreement, pilot calibration and fairness. Keep session-only public demo separate. Persistent profile requires V1.1 authorization.
