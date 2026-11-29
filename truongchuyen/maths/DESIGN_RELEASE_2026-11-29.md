# V-TALENT Mathematics — School Design Alignment
**Release date:** 2026-11-29  
**Repository:** `Diavn/diavn.github.io`  
**Owner:** Dr. Dang Minh Tuan, VNU University of Education

## Implemented
1. **School home** (`truongchuyen/index.html`): integrated a four-level Mathematics pathway card into the existing programme section; added links to Maths learning, the 104-entry chapter index, eight formative tests, and teacher inquiries. Mathematics and Physics subject cards also link to their programmes.
2. **Mathematics home** (`truongchuyen/maths/index.html`): rebuilt the main page using the parent school's serif/sans typography, cream/mist/forest-green palette, gold accents, airy editorial spacing, responsive cards and menus.
3. **Shared design styles** (`maths/site.css`): directly imports `../style.css` to reuse the genuine V-TALENT school design tokens. A scoped `.maths-site` layer adapts interactive mathematics layouts without changing physics pages.
4. **Shared mobile navigation** (`maths/site.js`): accessible expanded-state control, Escape-to-close, and outside-click closing.
5. **Consistent subsidiary screens**: `library.html`, `chapter.html`, `foundations-reader.html`, `invariants.html`, `classes/index.html`, and `classes/thanks.html` use the shared site identity and navigation.
6. **Critical bug fix**: removed an undeclared assignment in strict-mode code in `foundations-reader.html` that could prevent G01–G04 text from rendering.

## Content preserved
- Level 1 **Math Explorers** (Grades 4–5)
- Level 2 **Math Builders** (Grades 6–7)
- Level 3 **Math Challengers** (Grades 8–9)
- Level 4 **Olympiad Scholars** (Grades 10–12)
- Planned structure: 16 books / 64 future chapters — *not* complete publications.
- 104 chapter register entries; five have substantive online text and companion TeX/PDF files (INV, G01–G04). The other 99 entries remain reading maps.
- Eight formative assessments (4 levels × start/end, 20 questions each) remain browser-scored and uncalibrated.
- The teacher form remains a user-triggered FormSubmit.co inquiry and should not be described as a completed enrollment or appointment.

## Internal static QA
- 13 website source files inspected.
- Zero duplicate HTML IDs in the inspected pages.
- Inline and external JavaScript parse checks passed.
- Twelve required assessment controls are retained in the new Maths homepage.
- Eight diagnostic forms generate 20 numeric-answer items each.
- Bilingual controls and protected relative navigation paths retained.
- Responsive CSS breakpoints cover desktop, tablet and narrow phones.

**Limits:** The GitHub Pages deployment status is checked separately; no visual browser/screenshot regression test or independent validation of the mathematical test bank is claimed. On-device smoke testing is recommended after deployment.
