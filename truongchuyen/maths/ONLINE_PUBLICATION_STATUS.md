# V-TALENT Mathematics — Publication and Validation Register
*Updated: 2026-11-29 · Author: Dr. Dang Minh Tuan · VNU University of Education*

## Corpus and chapter mapping
- 104 manuscript chapter PDF extracts were inspected in the conversation workspace. All 104 files were readable; their page counts total 979 **including repeated solution appendix material**.
- This ZIP of PDF extracts belongs to the conversation workspace; the ZIP is **not yet a static asset within this GitHub repository**.
- The chapter register at `chapter-catalog.js` retains source-manuscript page references and editorial level guidance. Do not present those levels as psychometrically calibrated.
- The 18-volume AMC 12 collection and Gorbachev-inspired modules are separate from MAA official past papers and from the original Gorbachev edition.

## Full or adapted online reading
| Chapter code | Online source | Status | Reading Level |
|---|---|---|---|
| INV-CH | `invariants.html` | Full original online teaching chapter; 24 exercises | L2–L4 |
| G01 | `foundations-reader.html?id=G01` | Original bilingual **teaching adaptation** (not verbatim Gorbachev PDF); 12 exercises, end-of-chapter solutions | L1–L2 |
| G03 | `foundations-reader.html?id=G03` | Original bilingual **teaching adaptation** (not verbatim Gorbachev PDF); 12 exercises, end-of-chapter solutions | L1–L3 |

The remaining **101 entries** are reading maps. They must not be labelled fully published HTML chapters or downloadable website PDFs until the assets actually exist.

## XeLaTeX publication
The sources under `books/*.tex` are built with XeLaTeX by the workflow `.github/workflows/maths-books.yml`. Static PDF links should only be exposed after checking the named file in the repository.
A failed prior workflow run was caused by parallel binary PDF commits; the latest workflow serializes builds and re-fetches the current main branch before publishing.

## Quality and safeguards
- The new G01/G03 learning data contains 3 foundational subsections, 4 worked examples and 12 original practice items with full solutions per chapter. Each entry is linked to a learner level.
- The local HTML/JS syntax and the mapping of 24 practice items to 24 solutions were checked, but no independent mathematical peer review or student calibration has yet been completed.
- Use `classes/index.html` for questions; the form has consent, a parent/guardian recommendation for minors, and a data-handling notice.
- Retain attribution to N. V. Gorbachev and translator Nguyễn Hữu Điển for the thematic reference; do not publish verbatim source problem statements without rights review.

## Next editorial batch
Level 1: adapt the visual foundations of G02 (True/False) and the elementary parts of Graph Theory G04. Each added online chapter must be an actual learning text with a graded practice set and complete solutions, not merely a heading from a PDF.
