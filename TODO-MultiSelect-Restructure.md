# TODO — MultiSelect Page Restructure

Task: Make the MultiSelect documentation page match the NumberField/RadioGroup/SelectField page pattern.

- [x] 1. Create `src/pages/Fields/MultiSelect/example.js` (rename from multiSelectData.js, add missing example data: required, errorMessage, grid, style, labelStyle, searchable, maxSelection)
- [x] 2. Create `src/pages/Fields/MultiSelect/codeExample.js` (rename from snippetCode.js, complete snippet/fullCode pairs mirroring NumberField)
- [x] 3. Update `src/pages/Fields/MultiSelect/props.js` (keep standard format, align `type` description with examples)
- [x] 4. Rewrite `src/pages/Fields/MultiSelect/MultiSelect.jsx` (restructure page using PropertyExample with previewData, PropsSection, etc.)
- [x] 5. Delete now-unused `multiSelectData.js`, `snippetCode.js`, `fullCode.js`
- [x] 6. Verify build / lint passes

