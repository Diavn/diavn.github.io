# Phase 1.8A — Physics academic preservation

Pinned main commit `16705bdd7d53aca329de7950cb2a684d4123ae35`; tree `eb5482905abb69b0fea46c16a1465383670be67a`. 652 paths under physics prefix, including 412 distinct PDF blobs (35,721,649 bytes), 201 HTML, 12 TeX. Register and crosswalk are inventory artifacts, not academic or publication approval.

- 206 exact-language-suffix pair candidates (46 legacy-directory and 160 current-directory pairs). All 412 paths referenced in six inspected sources; 434 literal PDF link occurrences, none missing. 298 current-library PDFs, 92 old-library PDFs, 22 archived V725F PDFs linked from F page; G page declares 20 internally reviewed problems with seven clarifications. Retain F and G.
- 92 identical basenames across directories are distinct blobs; all 92 have different catalogue-reported page counts, not measured PDF page counts. Do not merge or delete by filename.
- 374 PDFs have catalogue row metadata; 392 have mapped online paths, all paths present. 176 have exact curriculum module level mapping (48 L1,128 L2); other levels not inferred. Additional thematic associations below, not semantic parity.
- Eight selected PDF binary readbacks (PHY101-A legacy/current VI/EN, OLY-X01 F/G EN, V725I EN and V725J VI) match pinned blob SHA1, byte count, PDF header/EOF; no LFS pointer in sample. Not full PDF rendering or content audit.
- Remaining 20 PDFs: four legacy ENG-MAT01/02 editions associated by code with `topic-eng-mat01.html` and `topic-eng-mat02.html`. Pages explicitly state optional engineering Level 2 and Level 2+ respectively. Sixteen V03–V06 theory/workbook PDFs associated with corresponding `v03-supplements.html` through `v06-supplements.html`, `?view=theory` or `?view=workbook`. Pages describe their supplement scope; exact PDF/HTML content equivalence not established.
- 12 public TeX paths identified, no removal. Preserve history and verify private source backup before changing access; do not confuse removing a link with revoking public Git access.

Direct Git transport DNS failure persists; codeload archive not accessible from environment. Full 652-file binary snapshot not recovered. A read-only local Git exporter was tested on a small synthetic fixture (8 checks); actual export needs a local clone/mirror containing pinned commit. No main modifications or merge. Mathematics publication gates unchanged.
