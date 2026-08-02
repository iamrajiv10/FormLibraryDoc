export const propsData = [
  {
    property: 'type',
    type: 'String',
    required: 'Yes',
    description: 'The exact string of the field type'
  },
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
    property: 'fields',
    type: 'Array',
    required: 'Yes',
    description: 'Array of field configurations rendered inside each group'
  },
  {
    property: 'addButtonPosition',
    type: 'String',
    required: 'No',
    description: 'Controls add button placement (header-left/header-right/bottom-left/bottom-right)'
  },
  {
    property: 'deleteButtonPosition',
    type: 'String',
    required: 'No',
    description: 'Controls delete button placement (header-left/header-right/bottom-left/bottom-right)'
  },
  {
    property: 'initialValues',
    type: 'Object',
    required: 'No',
    description: 'Pre-fills the repeatable group with existing entries'
  },
  {
    property: 'grid',
    type: 'Object',
    required: 'No',
    description: 'Grid layout config applied to the group container'
  }
];

