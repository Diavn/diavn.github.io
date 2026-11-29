# V-TALENT Mathematics — Curriculum Map & Talent Pathway Release
**Date:** 2026-11-29  
**Author:** Dr. Dang Minh Tuan (VNU University of Education)  
**Website:** https://diavn.github.io/truongchuyen/maths/  
**Reference:** V-TALENT Physics portal `truongchuyen/physics.html`

## Homepage information architecture
The mathematics landing page is organised as a learner journey:

1. **Hero** — mission and bilingual access.
2. **Curriculum map** (`#architecture`) — an accessible linked diagram of six connected mathematical knowledge domains:
   Number Theory; Algebra; Geometry; Combinatorics; Probability; Logic/Proof. Cross-cutting competencies link the domains, followed by actual library, learning and assessment entry points.
3. **Mathematical talent pathway** (`#talent-pathway`) — a second diagram:
   curiosity/foundations → independent reasoning/proof → feedback cycle → complementary Olympiad or research/modelling pathways → university bridge → illustrative degree fields.
   Not every learner needs Olympiad awards; university admissions and careers are not guaranteed by participation.
4. **Four learner Levels** (`#levels`) — grade guidance is non-binding.
5. **Available online chapters** (`#online`) — 7 substantive reading entries; G01–G06 are original bilingual teaching adaptations and INV is a separate chapter.
6. **Book syllabus** (`#books`) — 16 books/64 planned chapters; publication is not claimed.
7. **Formative tests** (`#assessment`) — eight 20-item forms, browser-only self-marking, not psychometrically equated.
8. **Teacher support** (`#support`) — bilingual inquiry form.

## Eight illustrative university degree families
- Mathematics and applied mathematics.
- Computer science, artificial intelligence and cryptography.
- Statistics and data science.
- Engineering, robotics and automation.
- Econometrics, quantitative finance and actuarial studies.
- Physics, astronomy and computational science.
- Bioinformatics and computational biomedical disciplines.
- Operations research, logistics and decision science.

These are educational directions involving substantial mathematics, **not quantified labour-market forecasts**. Successful progression may require additional physics, computer science, biology, communication skills, languages and university-specific entry qualifications.

## Navigation and deep links
- School → Curriculum Map → Talent Pathway → Levels → Library → Assessment → Contact.
- The same menu is present in six Mathematics pages (home, catalogue, reader, chapter map, invariants and contact).
- The library supports direct query parameters `domain=`, `level=`, `source=`, and `q=` to connect diagram cards with filtered results.
- `site.js` preserves VI/EN when moving between Mathematics HTML pages.

## Visual design and mobile behaviour
- Extends the school's existing `style.css` with `maths/site.css` and `maths/site.js`.
- Diagrams are **HTML/CSS semantic flowcharts**, not fixed raster images: crisp text, live links, accessible figure labels and responsive grid breakpoints.
- Full-width desktop domain grids become two-column and then single-column on narrower screens.
- College-degree grid becomes two-column and one-column for narrow mobile.
- Focus indicators, descriptive link targets, aria headings and alternative bilingual text are included.

## Internal QA (static)
- 10 core assets checked, 6 HTML pages with synchronised menu and matching section anchors.
- No duplicate HTML IDs found in inspected pages; inline and external JS passed parse checks.
- Homepage has exactly seven main sections after the hero in the planned order.
- Chapter register: 104 entries, 7 online or adapted-online, 97 maps only.
- Confirm final GitHub Pages deployment after any last commit; no live visual screenshot test was performed here.

## Next content tasks
- Independent proof/answer review, particularly higher-level G05/G06 paths and information bounds.
- Continue producing bilingual full lesson content before declaring additional chapter-map entries "published".
- Validate assessment difficulty empirically before interpreting grade-to-grade growth.
