export const propsData = [
  {
    property: 'data',
    type: 'Array',
    required: 'Yes',
    description: 'Array of field configuration objects used to render the conditional form'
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

export const conditionPropertiesData = [
  {
    property: 'condition',
    type: 'Object',
    required: 'No',
    description: 'Logic rules that determine when the field should be visible'
  },
  {
    property: 'condition.logic',
    type: 'String',
    required: 'Yes',
    description: 'Combination strategy for the rules: "AND" (all rules must match) or "OR" (any rule can match)'
  },
  {
    property: 'condition.rules',
    type: 'Array',
    required: 'Yes',
    description: 'List of rule objects that are evaluated against other field values'
  },
  {
    property: 'rule.field',
    type: 'String',
    required: 'Yes',
    description: 'Name of the field whose value is checked'
  },
  {
    property: 'rule.operator',
    type: 'String',
    required: 'Yes',
    description: 'Comparison operator used to evaluate the rule'
  },
  {
    property: 'rule.value',
    type: 'any',
    required: 'Yes',
    description: 'Expected value (or values) the targeted field is compared against'
  }
];

export const operatorsData = [
  {
    operator: 'equals',
    description: 'Value matches exactly'
  },
  {
    operator: 'notEquals',
    description: 'Value does not match'
  },
  {
    operator: 'includes',
    description: 'Used for checkbox groups, multiSelect, and arrays to check if the value is present'
  },
  {
    operator: 'greaterThan',
    description: 'Value is greater than the expected value'
  },
  {
    operator: 'lessThan',
    description: 'Value is less than the expected value'
  },
  {
    operator: 'greaterThanOrEqual',
    description: 'Value is greater than or equal to the expected value'
  },
  {
    operator: 'lessThanOrEqual',
    description: 'Value is less than or equal to the expected value'
  }
];

