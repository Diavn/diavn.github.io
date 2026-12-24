# DIAVN mathematical publishing standard

Applies to new and revised educational and research HTML throughout DIAVN.

- Author mathematical and physical expressions in LaTeX, using \(...\) for inline and \[...\] for display mathematics.
- Use MathJax or an existing compatible KaTeX renderer; do not load competing renderers.
- Preserve mathematical meaning in English and Vietnamese. Keep formula source consistent across translations.
- Use \lt, \gt, \leq, \geq and HTML-escaped ampersands in source where appropriate. Preserve TeX alignment row breaks.
- Use \mathrm{} for units, \frac{}{} for fractions, and appropriate indices, powers and vector notation.
- Retypeset after language switches and dynamically inserted content; wait for renderer initialization.
- Preserve code, user inputs, URLs and SVG geometry; do not blindly replace text across scripts.
- Allow horizontal scrolling of long display equations on narrow screens.
- Run scripts/audit_math_rendering.py before publishing; inspect its JSON report. Zero static warnings are not evidence of successful browser rendering.
- Test representative formulas in both languages, after language switches, opening worked solutions, and on mobile. Check for raw delimiters, renderer errors and missing expressions.
- Do not expand content or alter scientific claims during rendering-only maintenance.
