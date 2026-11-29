# V-TALENT Mathematics — Online Chapter and PDF Publication Register
**Updated:** 2026-11-29  |  **Author:** TS. Đặng Minh Tuấn / Dr. Dang Minh Tuan  |  **Affiliation:** VNU University of Education, Vietnam National University, Hanoi

## Inventory and publication status
- **104** catalogue entries are indexed. This does not mean all are fully published.
- **12** chapters contain substantive complete online reading and paired student PDF editions: G01–G06, INV-CH, A01-C01, A01-C02, A01-C03, A01-C04 and A01-C05.
- **92** remaining entries are chapter-level reading maps and cannot yet be described as full online textbooks.
- Each completed chapter has **two separately rendered downloadable PDFs**: `_VIE.pdf` in Vietnamese and `_EN.pdf` in English. Total: **24 PDFs**.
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

## Academic source provenance and editorial review
- A01-C01 is extracted and reauthored bilingually from the author's *AMC 12 Preparation*, Volume I, Chapter 1, with original problems G01–G08 and Appendix A solutions.
- A01-C02 follows Volume I, Chapter 2, with original problems G09–G16 and Appendix A solutions.
- **A01-C03** follows Volume I, Chapter 3, *Similarity, Area, and Transformations*, manuscript content pp. 7–9 and original complete solutions pp. 19–20. Exercises G17–G24 retain their original problem meaning, numbers and solutions; each has an English and Vietnamese version. Author-source PDF used for conversion: `A01-C03_L3_L3_L4.pdf` in the original 104-chapter archive.
- The foundation series G01–G06 are newly authored teaching adaptations informed by a separate Olympic Mathematics six-module text. They must not be represented as verbatim reproductions of that source or official AMC competition papers.
- Invariants contains 24 exercises; online convenience explanations and end-of-chapter full solutions are both available. Its PDF print rendering places full solutions at the end.
- The new A01-C03 Varignon proof explicitly uses midpoint triangle area decomposition rather than relying on an unsupported diagram assertion.
- Formula renderings, page generation and exercise counts are verified automatically. **Independent mathematical peer review, item difficulty calibration and classroom evaluation remain outstanding.**

## Design and publishing policy
- Shared calm reading palette: theory `#EAF0F3`, problems `#F7F0DF`, solutions `#E7F0E9`, background `#F5F4EF`, text `#21383F`.
- Reading UI offers Focus, text-size A/A+/A++, Soft/Warm paper and VI/EN. Online reading has no Print / Save PDF button; students choose the official language-specific downloadable PDFs.
- PDF builder `truongchuyen/tests/publish_maths_language_pdfs.py`, workflow `.github/workflows/publish-maths-languages.yml` using Playwright with MathJax. Every online chapter's practice/solution count is checked before rendering the two A4 PDFs. Generated PDFs, not TeX source, are committed by this workflow.
- Screen QA: `truongchuyen/tests/reading_smoke.py` on 1440×900 desktop and 390×844 mobile.
- **Security boundary:** older `.tex` build-source files may still be directly accessible in the public GitHub repository even without website download links. Truly private LaTeX requires a private source repository and a separate public-output pipeline.

## Editorial priorities
1. Complete independent mathematical proof checks for A01-C01 through A01-C04 and review diagrams at high magnification.
2. Convert A01-C04 *Analytic Geometry, Vectors, and Loci* using the same source-page, problem-code and complete-solution audit.
3. Audit learner-level tags and rubric alignment before treating question levels as empirically calibrated.
4. Retain separate VIE/EN PDFs for all future published chapters; do not advertise PDFs for reading-map entries that lack full text.

## International mathematics competition resource indexing
- Added `competitions.html` and `competitions-data.js`, verified on 2026-11-29 against `https://olimpicos.net/math/` and organizer links for IMO, EGMO, APMO, OIM, Baltic Way, BMO, OPM and the MAA AMC programme.
- 10 competition entries, eight with verified organizer links; Cone Sul and Putnam are listed with aggregator-only links pending an independently verified organizer archive.
- Metadata, skill maps and external links only. No third-party Olympiad questions, diagrams or PDF bytes were copied onto the website.
- `assessments.html` supports three authored 20-question sections, bilingual solutions and browser-only grading. Other chapters have not yet received 20-item lesson-by-lesson assessments; their existing start/end Level diagnostics remain separate.
