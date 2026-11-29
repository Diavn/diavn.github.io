# V-TALENT Mathematics — Chapter Publication Register
*Updated: 2026-11-29 · Author: Dr. Dang Minh Tuan · VNU University of Education*

## Inventory
- 104 unique **chapter entries** in `chapter-catalog.js`, sourced from indexed PDF extracts.
- The full archive of 104 source manuscript PDF extracts is **not yet hosted individually** in this repository.
- 9 entries currently have substantive online teaching texts; 95 entries remain reading maps only.
- Level tags are editorial recommendations, not calibrated student ability estimates.

## Published online reading
| Code | Scope and editorial status | Online HTML | Public PDF |
|---|---|---|---|
| INV-CH | Original Invariants, Parity and Colouring chapter, 24 exercises | `invariants.html` | `books/VTalent_Maths_Invariants_Chapter.pdf` |
| G01 | New bilingual Story Logic adaptation, 3 lessons, 4 examples, 12 graded items, full solutions | `foundations-reader.html?id=G01` | `books/VTalent_Maths_Online_G01.pdf` |
| G02 | New bilingual True/False adaptation, 4 lessons, 4 examples, 12 graded items, full solutions | `foundations-reader.html?id=G02` | `books/VTalent_Maths_Online_G02.pdf` |
| G03 | New bilingual Dirichlet adaptation, 3 lessons, 4 examples, 12 graded items, full solutions | `foundations-reader.html?id=G03` | `books/VTalent_Maths_Online_G03.pdf` |
| G04 | New bilingual Graph Theory adaptation, 4 lessons, 4 examples, 12 graded items, full solutions, diagram | `foundations-reader.html?id=G04` | `books/VTalent_Maths_Online_G04.pdf` |
| G05 | New bilingual Water-jug & State Transitions adaptation, 5 lessons, 4 examples, 12 graded items, full solutions | `foundations-reader.html?id=G05` | `books/VTalent_Maths_Online_G05.pdf` |
| G06 | New bilingual Weighing & Decision Trees adaptation, 5 lessons, 4 examples, 12 graded items, full solutions | `foundations-reader.html?id=G06` | `books/VTalent_Maths_Online_G06.pdf` |

All new G01–G04 exercises, teaching explanations and examples are independently authored adaptations informed by the conceptual structure of the existing six-module manuscript. They are **not identical reproductions** of the source Gorbachev problems. The source volume is N. V. Gorbachev's *Tuyển tập các bài toán Olympic*, Vietnamese translation by Nguyễn Hữu Điển. Rights review would be necessary before distributing verbatim source text.

| A01-C01 | **Source-grounded AMC 12 Preparation (Volume I, Chapter 1)** Advanced Triangle Geometry; 3 lessons, 3 worked examples, 8 original manuscript problems, all eight complete end solutions and an SVG geometry figure | `foundations-reader.html?id=A01-C01` | `books/VTalent_Maths_Online_A01-C01.pdf` |

| A01-C02 | **Source-grounded AMC 12 Preparation (Volume I, Chapter 2)** Circle Geometry & Power of a Point; 3 lessons, 3 worked examples, 8 original manuscript problems G09–G16, complete paired bilingual solutions, and secant/tangent SVG | `foundations-reader.html?id=A01-C02` | `books/VTalent_Maths_Online_A01-C02.pdf` |

## Compiled PDF reference
- `books/VTalent_Maths_Four_Level_Syllabus.pdf` — four-level syllabus; the 16 books and 64 planned chapter headings are **planned**, not completed publications.
- `.github/workflows/maths-books.yml` serializes XeLaTeX jobs and rebuilds the latest main branch when necessary. The G01–G06 compiled PDFs were checked as repository files on 2026-11-29. The learner-facing website links to PDF and online readings only; no LaTeX source-download buttons are displayed.
- Static files are verified in repository; final pages deployment is separately checked.

## Quality boundary
- Each G02–G06 practice item has a distinct ID and paired bilingual solution, without any duplicate ID.
- Logic examples have been checked with exhaustive two-type assignments; basic graph counts and parity arguments were inspected.
- Web scripts passed syntax checks; this is an internal validation, **not independent mathematical peer review**.
- These exercises and Level recommendations have **not** been psychometrically calibrated.

## Updated site architecture and learning route (2026-11-29)
The V-TALENT Mathematics landing page now has two explanatory diagrams matching the Physics portal's curricular and scholar-pathway logic. Section order: Curriculum Map → Talent Pathway and University Fields → Four Levels → Published Reading Chapters → Planned Books and Syllabus → Formative Assessment → Teacher Support. Shared navigation across subsidiary pages points back to these sections. The university-field examples are illustrative, not claims of guaranteed future labour-market demand or admission outcomes.

## Next editorial priorities
Independent mathematical checking and student difficulty calibration remain necessary. For publication, add fully reviewed sections to G05 and G06 before treating their online 12-question adaptations as equivalent to earlier complete 24-question manuscripts. Continue converting the 97 remaining reading maps only when the full learning text and solutions exist.

## Reading colours and public link policy (2026-11-29)
Theory: cool blue-grey #EAF0F3; problems: warm parchment #F7F0DF; complete solutions: sage #E7F0E9; reading paper #F5F4EF, text #21383F. Labels and coloured left rules reinforce distinction. PDF and interactive HTML are learner-facing. Public LaTeX download links have been removed from the Mathematics pages. **The existing .tex files remain in the public GitHub repository as build sources and are not confidential.** Changing that requires a private source repository with a protected build pipeline.

## Reading controls / visual QA (2026-11-29)
- Mathematics online readers now support Focus Reading (side navigation hidden), A/A+/A++ text sizing, Soft/Warm paper backgrounds and Reset; keyboard Escape exits focus. Controls follow VI/EN and remember preferences locally if storage is available.
- The Physics reader has compact responsive volume headings and hides duplicated legacy language buttons while preserving its top language controls.
- Browser smoke tests are in `truongchuyen/tests/reading_smoke.py` and `.github/workflows/reading-qa.yml`; results and screenshots are emitted as GitHub Actions artifacts. A successful workflow must be inspected before treating all browser QA checks as passed.
- A01-C01 and A01-C02 were converted from the author's verifiable Volume I source manuscript PDF chapters and Appendix A (original book problems G01–G16). The adapted online display keeps cross-reference codes to the manuscript. It is an author-created book, **not** the official AMC 12 past paper. Peer-review and learner-level calibration remain outstanding.

## PDF-only student publication of source-grounded Geometry I
The workflow `.github/workflows/publish-geometry-pdfs.yml` successfully generated and committed `VTalent_Maths_Online_A01-C01.pdf` (317,699 bytes) and `VTalent_Maths_Online_A01-C02.pdf` (312,476 bytes) from the bilingual HTML reader with English print text and MathJax typesetting. Each PDF includes the eight original manuscript problems and their paired complete solutions. Learner-facing sites show HTML/PDF only; no new geometry LaTeX source files were committed. PDF reproduction is automated from HTML; confirm fresh workflow runs when the HTML changes.
