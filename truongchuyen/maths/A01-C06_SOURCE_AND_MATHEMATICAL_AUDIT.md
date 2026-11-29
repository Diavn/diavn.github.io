# A01-C06 — Geometry in STEM: Source, Mathematical and Pedagogical Audit

**Reviewed:** 2026-11-29  
**Author:** Dr. Dang Minh Tuan / TS. Đặng Minh Tuấn, VNU University of Education  
**Publication state:** source-grounded online adaptation; independent second-person expert peer review still pending

## 1. Exact source material

- Original editable publication corpus: `VTalent_Maths_104_Chapter_PDFs_2026-11-29.zip`, chapter file `chapters/A01-C06_L3_L3_L4.pdf` (10-page standalone extract).
- Author manuscript Chapter 6, **Geometry in STEM: Models and Applications**, printed pages **15–17** (first three pages in extracted PDF).
- Source structure: **6.1 Surveying and triangulation; 6.2 Robotics and rigid-body motion; 6.3 Optics, cameras and field of view; 6.4 Structural geometry and material length; 6.5 From geometry to modelling judgment.**
- Appendix A.6, printed **page 21** (page 7 of extract), contains full original answers to **four** author-created exercises **S01–S04**.
- Manuscript Appendix B explicitly distinguishes author-created S01–S04 from official MAA contest problems and links to the permitted archive **2025 AMC 12B Problem 12** rather than reproducing the third-party question.

## 2. Verifiable computations and boundary conditions

| Code | Original source conditions | Independently checked result | Assumptions and exact reasoning |
|---|---|---|---|
| S01 | Survey stations A,B, baseline 100 m, interior angles 45° at A and 60° at B | `AH=TH=50(3−√3) m≈63.3974596216 m` | From `h=x tan45°=x` and `h=(100−x)tan60°`, so `x(1+√3)=100√3`; check `0<x<100` |
| S02 | Tool point P=(5,3), pivot C=(2,1), CCW rotation 90° | `P′=(0,4) cm`, pivot distance before/after `√13 cm` | Relative displacement (3,2) rotates to (−2,3); add C and verify invariant |
| S03 | Pinhole camera, horizontal field 60°, distance to perpendicular wall 5 m | `W=10/√3 m≈5.7735026919 m` | Half-angle 30°, `W=2d tan(φ/2)`; proportionality requires fixed φ and ideal geometry |
| S04 | Symmetric triangular roof truss, total span 20 m and rise 7.5 m | Each diagonal `12.5 m`; combined `25 m` | Half-span 10 m, Pythagorean diagonal `√(10²+7.5²)=12.5`; geometry alone does not establish strength |

**Derived teaching theorem:** when `L>0` and `0<α,β<90°`, the intersection point above the baseline satisfies
`AH=L tanβ/(tanα+tanβ)` and `TH=L tanαtanβ/(tanα+tanβ)`. Because both tangents are positive, the computed foot lies strictly between the stations. An exterior-foot arrangement needs a different signed-angle model.

## 3. Content and assessments, with source labels

- Five bilingual theory lessons are an editorial adaptation faithful to the original 6.1–6.5 sections. Separate guided worked examples have been **newly authored** and are not part of the four original source problems.
- Four original chapter exercises retain their **S01–S04 codes**, question conditions and mathematically checked complete solutions; these are not official AMC exam item codes.
- **Five independent 20-question formative test sets** (`A01-C06-S1` to `A01-C06-S5`), **100 original VI/EN questions**, explain correct answers with four-choice distractors. Every section also includes a non-machine-graded modelling/proof transfer task and a three-criterion ten-point rubric.
- Multiple-choice scores indicate selected-answer performance only; they cannot substitute for independent written reasoning, or justify IRT ability/difficulty claims without empirical calibration.

## 4. Publication paths and rights

- HTML: `foundations-reader.html?id=A01-C06`.
- Source-aligned reading links to five tests: `assessments.html?part=A01-C06-S1` through `...-S5`.
- Language-specific student books: `books/VTalent_Maths_Online_A01-C06_VIE.pdf` and `..._EN.pdf`.
- Five separate offline test pairs: `VTalent_Maths_Assessment_A01-C06-S[1-5]_{VIE|EN}.pdf`, each with 20 questions followed by a solution key.
- External original archive item: https://live.poshenloh.com/past-contests/amc12/2025B/problem/12, verified 2026-11-29. The question, diagram and solution are not reproduced on V-TALENT.
- Learner-facing site links **only HTML and PDF outputs**, not source `.tex` files. Existing public repository files may nonetheless be independently accessible; HTML link removal does not make a public repository private.

## 5. Outstanding reviewer-level checks

1. Inspect figures, mathematical notation, line breaks, PDF pagination and the two independent language editions before a paid print run.
2. A second mathematics reviewer should reconstruct the solutions, test degenerate configurations and check the notation against the original appendix.
3. Introduce learner-performance data and trained raters before empirical difficulty claims. Validate the 20-item assessments and supplementary independent rubric separately.
4. Complete the year-by-year international Olympiad source catalogue with exact contest-paper metadata and licensing checks; do not upload third-party exam PDFs without permission.

**Recommendation:** CONTINUE publication and classroom pilot with explicit provisional editorial labels; do not mark the chapter independently peer reviewed or calibrated.
