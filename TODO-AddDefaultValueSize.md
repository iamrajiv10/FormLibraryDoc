# TODO: Add `defaultValue` and `size` properties to all Field docs (except Content)

## Reference
- TypeAhead and Slider already demonstrate both properties.
- Pattern: props table rows, example data (defaultValueExampleData + sizeExampleData), codeExample snippets + fullCodes, size PropertyExample in Styling Properties section, defaultValue PropertyExample in Initial Value Properties section.

## Fields to update

- [x] TextField (TextField.jsx)
- [x] EmailField (index.jsx)
- [x] PasswordField (index.jsx)
- [x] NumberField (index.jsx)
- [x] DateField (DateField.jsx)
- [x] TextAreaField (index.jsx)
- [x] RadioGroup (index.jsx)
- [x] Checkbox (Checkbox.jsx + propsData.js)
- [x] CheckboxGruopField (index.jsx)
- [x] SelectField (index.jsx)
- [x] MultiSelect (MultiSelect.jsx)
- [ ] TaxtField (index.jsx) — legacy/unused page (not wired to any route; text-field route uses TextField/TextField)

## Steps per field
1. props.js — add `defaultValue` (Any / No / 'Initial default value') and `size` (String / No / 'Predefined size variant (e.g. small, medium, large)')
2. example.js — add `defaultValueExampleData` and `sizeExampleData`; include `defaultValue`/`size` in `fullExampleData`
3. codeExample.js — add `defaultValueSnippet`/`defaultValueFullCode` and `sizeSnippet`/`sizeFullCode`; update fullExampleSnippet/Code
4. Page component — import new exports; add size PropertyExample after labelStyle in Styling Properties; add Initial Value Properties section with defaultValue PropertyExample; update imports

## Follow-up
- [x] npm run build passes
- [x] Verify dev server renders at /fields/*

