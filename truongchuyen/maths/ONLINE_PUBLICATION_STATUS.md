# V-TALENT Mathematics — Chapter Publication Register
*Updated: 2026-11-29 · Author: Dr. Dang Minh Tuan · VNU University of Education*

## Inventory
- 104 unique **chapter entries** in `chapter-catalog.js`, sourced from indexed PDF extracts.
- The full archive of 104 source manuscript PDF extracts is **not yet hosted individually** in this repository.
- 5 entries currently have substantial online teaching texts; 99 entries remain reading maps only.
- Level tags are editorial recommendations, not calibrated student ability estimates.

## Published online reading
| Code | Scope and editorial status | Online HTML | Reproducible XeLaTeX/PDF |
|---|---|---|---|
| INV-CH | Original Invariants, Parity and Colouring chapter, 24 exercises | `invariants.html` | `books/VTalent_Maths_Invariants_Chapter.tex`, `.pdf` |
| G01 | New bilingual Story Logic adaptation, 3 lessons, 4 examples, 12 graded items, full solutions | `foundations-reader.html?id=G01` | `books/VTalent_Maths_Online_G01.tex`, `.pdf` |
| G02 | New bilingual True/False adaptation, 4 lessons, 4 examples, 12 graded items, full solutions | `foundations-reader.html?id=G02` | `books/VTalent_Maths_Online_G02.tex`, `.pdf` |
| G03 | New bilingual Dirichlet adaptation, 3 lessons, 4 examples, 12 graded items, full solutions | `foundations-reader.html?id=G03` | `books/VTalent_Maths_Online_G03.tex`, `.pdf` |
| G04 | New bilingual Graph Theory adaptation, 4 lessons, 4 examples, 12 graded items, full solutions, diagram | `foundations-reader.html?id=G04` | `books/VTalent_Maths_Online_G04.tex`, `.pdf` |

All new G01–G04 exercises, teaching explanations and examples are independently authored adaptations informed by the conceptual structure of the existing six-module manuscript. They are **not identical reproductions** of the source Gorbachev problems. The source volume is N. V. Gorbachev's *Tuyển tập các bài toán Olympic*, Vietnamese translation by Nguyễn Hữu Điển. Rights review would be necessary before distributing verbatim source text.

## Compiled PDF reference
- `books/VTalent_Maths_Four_Level_Syllabus.pdf` — four-level syllabus; the 16 books and 64 planned chapter headings are **planned**, not completed publications.
- `.github/workflows/maths-books.yml` serializes XeLaTeX jobs and rebuilds the latest main branch when necessary. G02 and G04 compilation jobs returned successful results on 2026-11-29.
- Static files are verified in repository; final pages deployment is separately checked.

## Quality boundary
- Each G02/G04 practice item has a distinct ID and paired bilingual solution, without any duplicate ID.
- Logic examples have been checked with exhaustive two-type assignments; basic graph counts and parity arguments were inspected.
- Web scripts passed syntax checks; this is an internal validation, **not independent mathematical peer review**.
- These exercises and Level recommendations have **not** been psychometrically calibrated.

## Next editorial modules
G05 — Pouring Liquids and State Transitions; G06 — Weighing Puzzles and Decision Trees, each with explicit Level 2–4 boundary conditions and end-of-chapter complete solutions.
