export const propsData = [
  {
    property: 'type',
    type: 'string',
    required: 'Yes',
    description: 'Defines content field'
  },
  {
    property: 'content',
    type: 'string',
    required: 'Yes',
    description: 'Text displayed'
  },
  {
    property: 'variant',
    type: 'string',
    required: 'No',
    description: 'Content style type'
  },
  {
    property: 'textAlign',
    type: 'string',
    required: 'No',
    description: 'Content alignment'
  },
  {
    property: 'style',
    type: 'object',
    required: 'No',
    description: 'Custom styling'
  },
  {
    property: 'className',
    type: 'string',
    required: 'No',
    description: 'Custom CSS class'
  },
  {
    property: 'grid',
    type: 'object',
    required: 'No',
    description: 'Responsive layout'
  },
  {
    property: 'condition',
    type: 'object',
    required: 'No',
    description: 'Conditional visibility'
  }
];

