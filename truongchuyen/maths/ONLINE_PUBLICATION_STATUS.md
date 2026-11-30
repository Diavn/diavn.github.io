# V-TALENT Mathematics — Online Chapter and PDF Publication Register

## 2026-11-30 Proof workbook integration — A01-C01-S2/S3

- **Original open-response authored exercises:** S2-Q01–Q20 and S3-Q01–Q20 (40 distinct items). Bilingual VI/EN wording, mathematics in MathJax, return-to-theory links, level filters, focus reading controls, and all 40 complete explanations at the end of their respective lessons. Distinct from existing 40 single-answer quiz items.
- **Online:** `maths/triangle-workbook.html?part=A01-C01-S2` and `...?part=A01-C01-S3`. Chapter 1 theory and the Grade/Level prerequisite map now link to the workbook.
- **PDF publisher:** new `tests/publish_triangle_workbook_pdfs.py` builds 4 student PDF companions (VIE and EN for each lesson), with every problem and complete solution. Published only after its GitHub Action succeeds; generated PDFs do not expose LaTeX source links on the student site.
- **Verification:** new `tests/verify_triangle_workbook.py` independently recalculates exact answers for bisectors, medians, Stewart, Ceva, Menelaus, barycentric area ratios; also checks complete bilingual item structure and IDs. Existing teacher-review and student-performance verification gates remain OPEN.
- **Original editable LaTeX source:** delivered privately to the author in the separate S2/S3 ZIP package; not linked in the public student interface.
- **Copyright:** the 40 new tasks are source-aligned with the author's original manuscript. External publisher materials are used only for conceptual background/provenance and are not transcribed wholesale.
- **Next editorial gate:** C02-S2 (Power of a Point) from prerequisite Euclidean circles through cyclic configurations, 20 problems/solutions and diagram checks before higher VMO/TST geometry.


**Updated:** 2026-11-29  |  **Author:** TS. Đặng Minh Tuấn / Dr. Dang Minh Tuan  |  **Affiliation:** VNU University of Education, Vietnam National University, Hanoi

## Inventory and publication status
- **104** catalogue entries are indexed. This does not mean all are fully published.
- **13** chapters contain substantive complete online reading and paired student PDF editions: G01–G06, INV-CH, A01-C01, A01-C02, A01-C03, A01-C04, A01-C05 and A01-C06.
- **91** remaining entries are chapter-level reading maps and cannot yet be described as full online textbooks.
- Each completed chapter has **two separately rendered downloadable PDFs**: `_VIE.pdf` in Vietnamese and `_EN.pdf` in English. Total: **26 PDFs**.
- Neither the student-facing HTML pages nor the library expose Print / Save as PDF or download links for `.tex` files.
- The original 104-PDF author manuscript archive is not individually published in the online repository.

## Published learning chapters
| Code | Contents | Online chapter | PDF VIE | PDF EN |
|---|---|---|---|---|
| G01 | Story Logic · 12 complete exercises | `foundations-reader.html?id=G01` | `books/VTalent_Maths_Online_G01_VIE.pdf` | `books/VTalent_Maths_Online_G01_EN.pdf` |
| G02 | True/False Statements · 12 complete exercises | `foundations-reader.html?id=G02` | `books/VTalent_Maths_Online_G02_VIE.pdf` | `books/VTalent_Maths_Online_G02_EN.pdf` |
| G03 | Pigeonhole Principle · 12 complete exercises | `foundations-reader.html?id=G03` | `books/VTalent_Maths_Online_G03_VIE.pdf` | `books/VTalent_Maths_Online_G03_EN.pdf` |
| G04 | Graph Theory · 12 complete exercises | `foundations-reader.html?id=G04` | `books/VTalent_Maths_Online_G04_VIE.pdf` | `books/VTalent_Maths_Online_G04_EN.pdf` |
| G05 | Pouring Liquids and State Transitions · 12 complete exercises | `foundations-reader.html?id=G05` | `books/VTalent_Maths_Online_G05_VIE.pdf` | `books/VTalent_Maths_Online_G05_EN.pdf` |
| G06 | Weighing Puzzles and Decision Trees · 12 complete exercises | `foundations-reader.html?id=G06` | `books/VTalent_Maths_Online_G06_VIE.pdf` | `books/VTalent_Maths_Online_G06_EN.pdf` |
| INV-CH | Invariants, Parity & Colouring · 24 complete exercises | `invariants.html` | `books/VTalent_Maths_Online_INV-CH_VIE.pdf` | `books/VTalent_Maths_Online_INV-CH_EN.pdf` |
| A01-C01 | Advanced Triangle Geometry · original textbook items G01–G08 and complete solutions | `foundations-reader.html?id=A01-C01` | `books/VTalent_Maths_Online_A01-C01_VIE.pdf` | `books/VTalent_Maths_Online_A01-C01_EN.pdf` |
| A01-C02 | Circle Geometry & Power of a Point · original textbook items G09–G16 and complete solutions | `foundations-reader.html?id=A01-C02` | `books/VTalent_Maths_Online_A01-C02_VIE.pdf` | `books/VTalent_Maths_Online_A01-C02_EN.pdf` |
| A01-C03 | Similarity, Area, and Transformations · original textbook items G17–G24 and complete solutions | `foundations-reader.html?id=A01-C03` | `books/VTalent_Maths_Online_A01-C03_VIE.pdf` | `books/VTalent_Maths_Online_A01-C03_EN.pdf` |

| A01-C04 | Analytic Geometry, Vectors, and Loci · original textbook items G25–G32, Examples 10–12, reflection theorem, eight complete bilingual solutions | `foundations-reader.html?id=A01-C04` | `books/VTalent_Maths_Online_A01-C04_VIE.pdf` | `books/VTalent_Maths_Online_A01-C04_EN.pdf` |

| A01-C05 | Integrated Olympiad Challenges · author's original G33–G40, 3 teaching sections, 3 worked examples, 8 complete bilingual end solutions; three distinct lesson assessments of 20 items each (60 total) | `foundations-reader.html?id=A01-C05` | `books/VTalent_Maths_Online_A01-C05_VIE.pdf` | `books/VTalent_Maths_Online_A01-C05_EN.pdf` |

- **A01-C05** follows Volume I Chapter 5, pp. 13–14, and Appendix A.5 solutions pp. 20–21, verified against `A01-C05_L3_L3_L4.pdf`. The full online edition preserves G33–G40, introduces three new bilingual guided examples, and offers **three distinct original 20-question formative assessments** aligned with lessons 5.1, 5.2 and 5.3. Assessment instruments are not IRT-calibrated and do not replace written proof grading.

| A01-C06 | Geometry in STEM · five lessons 6.1–6.5, original source exercises S01–S04 and complete source solutions, five new worked examples and five distinct original 20-item section tests | `foundations-reader.html?id=A01-C06` | `books/VTalent_Maths_Online_A01-C06_VIE.pdf` | `books/VTalent_Maths_Online_A01-C06_EN.pdf` |

## Academic source provenance and editorial review
- A01-C01 is extracted and reauthored bilingually from the author's *AMC 12 Preparation*, Volume I, Chapter 1, with original problems G01–G08 and Appendix A solutions.
- A01-C02 follows Volume I, Chapter 2, with original problems G09–G16 and Appendix A solutions.
- **A01-C03** follows Volume I, Chapter 3, *Similarity, Area, and Transformations*, manuscript content pp. 7–9 and original complete solutions pp. 19–20. Exercises G17–G24 retain their original problem meaning, numbers and solutions; each has an English and Vietnamese version. Author-source PDF used for conversion: `A01-C03_L3_L3_L4.pdf` in the original 104-chapter archive.
- The foundation series G01–G06 are newly authored teaching adaptations informed by a separate Olympic Mathematics six-module text. They must not be represented as verbatim reproductions of that source or official AMC competition papers.
- Invariants contains 24 exercises; online convenience explanations and end-of-chapter full solutions are both available. Its PDF print rendering places full solutions at the end.
- The new A01-C03 Varignon proof explicitly uses midpoint triangle area decomposition rather than relying on an unsupported diagram assertion.
- Formula renderings, page generation and exercise counts are verified automatically. **Independent mathematical peer review, item difficulty calibration and classroom evaluation remain outstanding.**

- **A01-C06** original manuscript Chapter 6 pp. 15–17, Appendix A.6 p. 21, independently checked against the exact `A01-C06_L3_L3_L4.pdf` source extract. Source questions S01–S04 are preserved with four complete solutions; added examples and five 20-item assessments are newly authored. Trigonometric, rigid-motion, camera-geometry and truss arithmetic checked independently; no third-party AMC question text copied.

## Design and publishing policy
- Shared calm reading palette: theory `#EAF0F3`, problems `#F7F0DF`, solutions `#E7F0E9`, background `#F5F4EF`, text `#21383F`.
- Reading UI offers Focus, text-size A/A+/A++, Soft/Warm paper and VI/EN. Online reading has no Print / Save PDF button; students choose the official language-specific downloadable PDFs.
- PDF builder `truongchuyen/tests/publish_maths_language_pdfs.py`, workflow `.github/workflows/publish-maths-languages.yml` using Playwright with MathJax. Every online chapter's practice/solution count is checked before rendering the two A4 PDFs. Generated PDFs, not TeX source, are committed by this workflow.
- Screen QA: `truongchuyen/tests/reading_smoke.py` on 1440×900 desktop and 390×844 mobile.
- **Security boundary:** older `.tex` build-source files may still be directly accessible in the public GitHub repository even without website download links. Truly private LaTeX requires a private source repository and a separate public-output pipeline.

## Editorial priorities
1. Independent mathematical proof and diagram review of A01-C01–C06.
2. Pilot written transfer rubrics and assess measurement properties before using quiz scores for learner placement.
3. Extend 20-item section assessments to other released chapters in publication order.
4. Keep source rights, language-specific PDFs and external competition provenance auditable.

## 2026-11-29 Advanced Geometry I source-answer audit and formative extension

- **Original manuscript PDFs re-opened**: A01-C01, A01-C02 and A01-C03 source extracts (10 pages each) from the author's 104-chapter PDF archive. All original questions **G01–G24** retain their original numbered conditions and answers in the online corpus.
- **Independent numerical/structural answer checks: 24/24 passed**. Checks include exact rational-law, sine/cosine relations, a barycentric construction for G07, an exterior Menelaus construction for G08, a noncyclic Ptolemy counterexample, signed circle power, Varignon midpoint coordinates, and G24 geometric area. Check source: `truongchuyen/tests/verify_geometry_c01_c03.py`.
- **Six teaching corrections to chapter explanations**: bisector identity derived from Stewart; Ceva versus external Menelaus applicability; Ptolemy requires A–B–C–D circular ordering; interior point power is signed negative; minor segment angle range; area scaling under negative homothety.
- **New C01-S1 metric-relations formative assessment**: 20 original questions (6 introductory, 8 intermediate, 6 transfer/advanced-by-sequencing), with bilingual answer explanations and a separately assessed written proof challenge with 10-point rubric. This is not an empirically validated ability or item-difficulty scale.
- **Assessment total**: A01-C01-S1/S2/S3 (3×20), A01-C05 (3×20), A01-C06 (5×20) = **12 × 20 = 240 bilingual items**. All C01 sections are covered by original formative sets; C02–C04 and the other online lessons still need section-by-section sets.
- **PDF count after publisher build**: 26 VIE/EN chapter PDFs + 24 VIE/EN test PDFs = **50 distinct published PDFs**. New PDF pair: `VTalent_Maths_Assessment_A01-C01-S1_{VIE|EN}.pdf`.
- **Independence boundary**: programmatic answer cross-check is not a second-person proof review, psychometric calibration or classroom validation. HTML and language PDFs are published; source LaTeX is not linked from the student website.
- **Recommended next quality gate**: external mathematical reviewer for all proof steps, then assessments for C02–C04, with transfer tasks graded using independent reasoning rubrics.

## International mathematics competition resource indexing
- Added `competitions.html` and `competitions-data.js`, verified on 2026-11-29 against `https://olimpicos.net/math/` and organizer links for IMO, EGMO, APMO, OIM, Baltic Way, BMO, OPM and the MAA AMC programme.
- 10 competition entries, eight with verified organizer links; Cone Sul and Putnam are listed with aggregator-only links pending an independently verified organizer archive.
- Metadata, skill maps and external links only. No third-party Olympiad questions, diagrams or PDF bytes were copied onto the website.
- `assessments.html` supports eight authored 20-question sections (three A01-C05, five A01-C06), bilingual solutions and browser-only grading. Other chapters have not yet received complete 20-item lesson-by-lesson assessments; their existing start/end Level diagnostics remain separate.

## 2026-11-29 STEM lesson assessment and global contest-year extension
- Assessment inventory: A01-C05 has **3×20 = 60** original bilingual questions; A01-C06 has **5×20 = 100**; total **12 lesson tests and 240 questions**. Twelve written independent transfer tasks and three-criterion 10-point rubrics are separate from machine-scored MCQs.
- A01-C06 five test PDF pairs: `books/VTalent_Maths_Assessment_A01-C06-S[1-5]_{VIE|EN}.pdf` (10 PDFs), supplementing 6 existing A01-C05 test PDFs. At complete build this makes **26 chapter PDFs + 24 assessment PDFs = 50**, all VIE/EN separately.
- Year-level source index adds **9 external links for 2025–2026** to AMC12, IMO, EGMO and APMO. Organizer versus permitted third-party-archive provenance is flagged. Some official pages require selecting a year; these are not direct year PDF downloads.
- Mathematical unit tests: `tests/verify_stem_math.py` checks source answers, maths and bilingual question structure; browser smoke tests cover desktop/mobile and 20/20 grading, quiz alternatives and international year filters. Pass status must be checked from latest GitHub Actions run before publication is marked validated.
- Not completed: independent peer review of the entire mathematical corpus; empirical assessment calibration; 20-question lesson sets for the other online mathematics chapters; full year-by-year verification for all indexed competitions; private LaTeX repository/workflow.

## 2026-11-29 C01-S2/S3, prerequisite map and complete archive source census
- **Source census:** the actual authored 104-PDF ZIP was opened, covering **979 physical PDF pages and 1,622,493 extractable text characters**. All 104 PDFs yielded text. This is a machine-text census, **not** a verified problem-by-problem audit or permission to copy third-party reference books.
- **Publication coverage:** 13 substantively adapted author chapters online; 91 chapters remain catalogue/map-only until mathematics and pedagogy QA. Source audit workbook: `AMC12_VTalent_104_Chapter_Source_And_Knowledge_Audit_2026-11-29.xlsx` (working attachment, not mirrored on the public website).
- **A01-C01 sections S2/S3:** five original theorem/proof/condition units each (10 new learning units), complete source answers G01–G08 retained, 40 additional original bilingual items and two written proof-transfer rubrics (3+4+3 points).
- **Alignment:** new 27-node source-aware Grade 4–12 knowledge graph with 48 directed prerequisite relations. `knowledge-map.html` filters by Grade/Level/concept code and links directly into authored `foundations-reader.html` theory sections; source-backed concept coverage is marked versus map-only material. Dedicated `geometry-diagrams.html` has newly constructed Stewart/Ceva/Menelaus vector illustrations.
- **QA:** 60 questions in C01 S1/S2/S3 have independent mathematical answer checks in CI; the 40 S2/S3 checks and exact theory URLs are in `verify_triangle_s2_s3.py`. Original G01–G24 source answers independently cross-checked. Latest web reader QA: 48 desktop/mobile test cases, no failures (2026-11-29). These results do **not** validate item difficulty, full proof quality, student learning impact or inter-rater reliability.
- **National examinations:** VMO 2025–2026 MoET official original paper and answer links are indexed by year and maths concept; TST 2026 sources remain community-indexed pending original authoritative paper authentication. Do not republish protected exam images, problem texts or scans without suitable rights.
- **Copyrighted fundamentals:** World Scientific `Vol 8 (1).pdf`, Derek Holton `Vol 7.pdf`, IGCSE 0580 theory, Singapore G1 mathematics standards are topic/prerequisite reference sources only. The first two full scan files were not authorized for raw-byte materialization in the container; claiming a complete copyrighted textbook extraction would be false.
- **Priority now:** independently review C01 SVG theorem diagrams and the VMO source-coded prerequisite pathway; then build A01-C02 20-item sets and full derivations. Original LaTeX source for each new teaching chapter remains an author-side workstream; student website links PDF, not `.tex`.


## 2026-11-29 Circle A01-C02-S1 and editable LaTeX companion

- **A01-C02 section 2.1** now has four new bilingual deep-theory units on inscribed angles, cyclicity (including convexity/converse), Ptolemy's theorem and choice of strategy; source author exercises G09/G10 retain the original content. Sections 2.2/2.3 already have their substantive source-grounded online text but are not yet fully expanded or covered by section-level 20-question tests.
- **New C02-S1 assessment**: twenty original bilingual problems with full explanations and a separate 10-point proof-transfer rubric. Numeric and cyclic-trapezoid feasibility checks are implemented in `verify_circle_c02_s1.py`. New offline PDFs `VTalent_Maths_Assessment_A01-C02-S1_{VIE|EN}.pdf`.
- **Current student assessment stock:** C01 S1/S2/S3 = 60 items; C02 S1 = 20; C05 S1–S3 = 60; C06 S1–S5 = 100. **12 × 20 = 240 questions**, with 24 language-specific assessment PDFs, 26 language-specific chapter PDFs, **50 PDFs total**.
- **Editorial XeLaTeX source created separately**: `AMC12_C01_S2_S3_ProofFirst_EN.tex` and a 12-page compiled author companion PDF including theorem derivations, original author-source G03–G08 statements and fully worked end solutions, two TikZ diagrams, and source/rights caveats. These are distributed as editable author-side artifacts, not links on student-facing web pages. The C01 S2/S3 forty-question interactive tests remain in separate student assessment PDFs.
- **Source corpus audit workbook**: 104 independently opened PDFs, 979 pages, ~1.62 million text characters; all chapter PDFs have extractable text. The workbook records page count, chapter title, domain, Level, status, source rights and QA progress. 91 chapters remain catalogue-only. Third-party Vol 7/8 scans were mapped only by available topic headings and must not be claimed fully extracted or copied.
- **Validity limitations:** current source-answer checks and browser QA do not equal an external blind mathematics review, test equating/IRT calibration or evidence of actual learner competence/transfer.

