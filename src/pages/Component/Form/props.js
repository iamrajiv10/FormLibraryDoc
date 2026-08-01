export const propsData = [
  {
    property: 'data',
    type: 'Array',
    required: 'Yes',
    description: 'Array of field configuration objects used to render the form'
  },
  {
    property: 'onSubmit',
    type: 'Function',
    required: 'No',
    description: 'Callback invoked with the form values after successful validation'
  },
  {
    property: 'onChange',
    type: 'Function',
    required: 'No',
    description: 'Callback invoked with the current form values whenever a field changes'
  },
  {
    property: 'formStyles',
    type: 'Object',
    required: 'No',
    description: 'Global styling configuration for the form (formContainer, grid, label, input, error)'
  },
  {
    property: 'initialValues',
    type: 'Object',
    required: 'No',
    description: 'Pre-fills the form with existing data using field name/value pairs'
  },
  {
    property: 'buttons',
    type: 'Array',
    required: 'No',
    description: 'Custom button configuration. Defaults to a single Submit button'
  },
  {
    property: 'buttonContainerClassName',
    type: 'String',
    required: 'No',
    description: 'CSS class applied to the button container'
  },
  {
    property: 'buttonContainerStyle',
    type: 'Object',
    required: 'No',
    description: 'Inline styles applied to the button container'
  }
];

export const fieldPropertiesData = [
  {
    property: 'name',
    type: 'string',
    required: 'Yes',
    description: 'Unique identifier for the field in form data'
  },
  {
    property: 'label',
    type: 'string',
    required: 'No',
    description: 'Text label displayed above or beside the field'
  },
  {
    property: 'type',
    type: 'string',
    required: 'Yes',
    description: 'The exact string of the field type to render'
  },
  {
    property: 'required',
    type: 'boolean',
    required: 'No',
    description: 'Enforces validation before submission'
  },
  {
    property: 'defaultValue',
    type: 'any',
    required: 'No',
    description: 'Initial default value for the field'
  },
  {
    property: 'disabled',
    type: 'boolean',
    required: 'No',
    description: 'Makes the field read-only and uneditable'
  },
  {
    property: 'grid',
    type: 'object',
    required: 'No',
    description: 'Responsive layout config (e.g., { md: 6 })'
  },
  {
    property: 'condition',
    type: 'object',
    required: 'No',
    description: 'Logic rules to conditionally show the field (ConditionalForm)'
  },
  {
    property: 'errorMessage',
    type: 'string',
    required: 'No',
    description: 'Custom error message shown upon validation failure'
  },
  {
    property: 'style',
    type: 'object',
    required: 'No',
    description: 'Inline custom CSS styling for the field'
  },
  {
    property: 'labelStyle',
    type: 'object',
    required: 'No',
    description: 'Inline custom CSS styling for the field label'
  },
  {
    property: 'size',
    type: 'string',
    required: 'No',
    description: 'Predefined size variant (e.g. small, medium, large)'
  },
  {
    property: 'options',
    type: 'array',
    required: 'No',
    description: 'Selectable values for select, radio, checkboxGroup, and multiSelect fields'
  }
];

export const fieldTypesData = [
  { type: 'text', description: 'Single-line text input' },
  { type: 'email', description: 'Email address input with validation' },
  { type: 'password', description: 'Masked password input' },
  { type: 'number', description: 'Numeric input with optional prefix, suffix, maxDigits, and precision' },
  { type: 'date', description: 'Date picker input' },
  { type: 'textarea', description: 'Multi-line text input' },
  { type: 'file', description: 'File upload input' },
  { type: 'radio', description: 'Single choice selection from options' },
  { type: 'checkbox', description: 'Boolean toggle for a single value' },
  { type: 'checkboxGroup', description: 'Multiple choice selection from options' },
  { type: 'select', description: 'Dropdown selection from options' },
  { type: 'multiSelect', description: 'Select multiple values from a list of options' },
  { type: 'typeAhead', description: 'Searchable input that loads matching suggestions as the user types' },
  { type: 'slider', description: 'Range slider to pick a numeric value within min/max bounds' },
  { type: 'repeatableGroup', description: 'Dynamically repeatable block of fields' },
  { type: 'content', description: 'Static content block (no form value)' }
];

