export const propsData = [
  {
    property: 'name',
    type: 'String',
    required: 'Yes',
    description: 'Unique identifier for the field in form data'
  },
  {
    property: 'label',
    type: 'String',
    required: 'No',
    description: 'Text label displayed above or beside the field'
  },
  {
    property: 'type',
    type: 'String',
    required: 'Yes',
    description: 'Must be "slider"'
  },
  {
    property: 'required',
    type: 'Boolean',
    required: 'No',
    description: 'Enforces validation before submission'
  },
  {
    property: 'defaultValue',
    type: 'Any',
    required: 'No',
    description: 'Initial default value'
  },
  {
    property: 'disabled',
    type: 'Boolean',
    required: 'No',
    description: 'Makes the field read-only and uneditable'
  },
  {
    property: 'grid',
    type: 'Object',
    required: 'No',
    description: 'Grid layout config (e.g., { md: 6 })'
  },
  {
    property: 'condition',
    type: 'Object',
    required: 'No',
    description: 'Logic rules to conditionally show the field'
  },
  {
    property: 'errorMessage',
    type: 'String',
    required: 'No',
    description: 'Custom error message shown upon validation failure'
  },
  {
    property: 'style',
    type: 'Object',
    required: 'No',
    description: 'Field styling'
  },
  {
    property: 'labelStyle',
    type: 'Object',
    required: 'No',
    description: 'Label styling'
  },
  {
    property: 'size',
    type: 'String',
    required: 'No',
    description: 'Predefined size variant (e.g. small, medium, large)'
  },
  {
    property: 'min',
    type: 'Number',
    required: 'No',
    description: 'Minimum allowed value'
  },
  {
    property: 'max',
    type: 'Number',
    required: 'No',
    description: 'Maximum allowed value'
  },
  {
    property: 'step',
    type: 'Number',
    required: 'No',
    description: 'Step interval between values'
  }
];

