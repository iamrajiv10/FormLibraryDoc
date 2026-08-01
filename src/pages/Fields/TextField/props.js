export const propsData = [
  {
    property: 'label',
    type: 'string',
    required: 'Yes',
    description: 'Field label'
  },
  {
    property: 'name',
    type: 'string',
    required: 'Yes',
    description: 'Unique field identifier'
  },
  {
    property: 'type',
    type: 'string',
    required: 'Yes',
    description: 'Must be "text"'
  },
  {
    property: 'required',
    type: 'boolean',
    required: 'No',
    description: 'Enables validation'
  },
  {
    property: 'errorMessage',
    type: 'string',
    required: 'No',
    description: 'Custom validation message'
  },
  {
    property: 'defaultValue',
    type: 'Any',
    required: 'No',
    description: 'Initial default value'
  },
  {
    property: 'disabled',
    type: 'boolean',
    required: 'No',
    description: 'Disables field interaction'
  },
  {
    property: 'grid',
    type: 'object',
    required: 'No',
    description: 'Responsive layout configuration'
  },
  {
    property: 'size',
    type: 'String',
    required: 'No',
    description: 'Predefined size variant (e.g. small, medium, large)'
  },
  {
    property: 'style',
    type: 'object',
    required: 'No',
    description: 'Field styling'
  },
  {
    property: 'labelStyle',
    type: 'object',
    required: 'No',
    description: 'Label styling'
  },
  {
    property: 'prefix',
    type: 'string',
    required: 'No',
    description: 'Displays content before input value'
  },
  {
    property: 'suffix',
    type: 'string',
    required: 'No',
    description: 'Displays content after input value'
  },
];

