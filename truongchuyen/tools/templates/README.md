# V-TALENT bilingual chapter reader template — V2.2b
Reference implementation: [Cambridge 0580](../../quocte/topics-v3/web/index.html). Reuse the verified layout, not Cambridge-specific source content. These are placeholder skeletons, not publishable chapter pages. Replace every placeholder before output. Use a manifest assigning stable section IDs, method and case keys across EN/VI and guide/workbook. The reader CSS and JS are in `../../quocte/topics-v3/web/`; copy or reference with the correct relative URL. The glossary is a verified local reference for the six 0580 topics, not a complete mathematics or physics vocabulary.

## Book types
| Track | Adaptation |
|---|---|
| Cambridge 0606, A-Level | Add prerequisites, method index, domain and proof checks; align to the edition/syllabus specified by the owner. |
| IB Mathematics | Distinguish course/level; include technology assumptions and interpretation where relevant. |
| AMC 8/10/12 | Original graded problems, multiple methods, reasoning and transfer; separate restricted solutions if required. |
| Chuyên Toán | Lemma, proof, counterexample and extension. |
| Chuyên Lý | Model, assumptions, units, dimensional analysis, figures, uncertainty and limitations. |

## Authoring contract
- Immutable authorized original PDF/TeX; preserve source provenance, exact section text and figures where licensed for public release. Do not expose private sources, private answers, learner data or access tokens; static Pages cannot protect content by hiding a UI control.
- Per-language title, document language and exact corresponding section ID. Use stable case/method anchors rather than guessing page offsets. HTML-escape text and attribute values; never inject untrusted HTML or executable source.
- Use `<span class="math" data-tex="ESCAPED_TEX">\\(EXACT_TEX\\)</span>` for each math expression (actual HTML uses a single backslash before delimiters). Do not retype formulas from recognition when original TeX exists. Render original TikZ with the original source and identify the relevant original PDF.
- Theory → worked example → guided application → independent attempt → check → transfer. For practice use a labeled, nonpersistent textarea and a native collapsed `<details class="practice-solutions">` only for answers authorized for public release. Link workbook case IDs to their companion guide. If answers must be private, omit them entirely from public HTML and use authorized backend.
- Provide accessible headings, keyboard links, search, responsive layout, meaningful alt text and print view; verify no horizontal document overflow.
- QA gate: compare section order, exact formula sequence, original blocks, diagrams and tables; test all local and cross-book anchors; verify mathematical calculations, domains, units and edge cases; log semantic review coverage separately from technical parity; browser test at representative widths 390/768/1365; publish only with authorization after passing CI. Independent subject-matter review remains separate.
- Release record: version, book edition, source location/hash, changed sections, checks run, known issues, reviewer status, commit and verified deployment URL.
