# TODO — Content Field Page Restructure

Task: Make the Content Field documentation page match the NumberField/RadioGroup/SelectField/MultiSelect page pattern, preserving its unique display-only behavior (not a regular input field).

- [x] 1. Create `src/pages/Fields/Content/example.js` (named example data for each Content property: content, variant, textAlign, style, className, grid, condition + full example)
- [x] 2. Create `src/pages/Fields/Content/codeExample.js` (replace snippetCode.js, dedicated snippet/fullCode pairs, rename fullExampleFullCode → fullExampleCode)
- [x] 3. Create `src/pages/Fields/Content/props.js` (move propsData out of contentData.js)
- [x] 4. Rewrite `src/pages/Fields/Content/content.js` (standard shape: overviewContent, relatedDocs, nextStepContent)
- [x] 5. Rewrite `src/pages/Fields/Content/Content.jsx` (NumberField pattern adapted for display-only nature, with Important Behavior section) — renamed to `index.jsx` to avoid case-collision with `content.js`
- [x] 6. Delete now-unused `contentData.js`, `fullCode.js`, and `snippetCode.js`
- [x] 7. Update `src/routes/AppRoutes.jsx` import to `../pages/Fields/Content` (folder index)
- [x] 8. Verify build / lint passes

