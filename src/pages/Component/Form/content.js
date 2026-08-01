export const overviewContent = {
  title: 'Form',
  description:
    'The Form component is the foundation of Form Library.',
  details: [
    'It allows you to generate complete forms from an array of field configuration objects, eliminating the need to manually create and manage individual inputs, labels, validation logic, and layouts.',
    'You describe your form as data and pass it to the Form component — the library renders the full user interface for you.'
  ]
};

export const whyUseFormContent = {
  title: 'Why Use Form?',
  description:
    'Traditional forms often require repetitive boilerplate code for:',
  items: [
    'Labels and inputs',
    'Validation and error handling',
    'Layout management',
    'Styling',
    'State management'
  ],
  conclusion:
    'The Form component solves this problem by allowing you to describe your form as data and letting the library generate the user interface automatically.'
};

export const benefitsContent = [
  'Configuration-driven form generation',
  'Consistent user experience',
  'Built-in validation support',
  'Responsive grid layouts',
  'Customizable styling',
  'Reusable form definitions',
  'Reduced boilerplate code'
];

export const importContent = {
  title: 'Import',
  description:
    'Import the Form component from the skemvora package into your application.'
};

export const basicExampleContent = {
  title: 'Basic Example',
  description:
    'The example below demonstrates a simple registration form built from a schema. Each object in the array represents one field.',
  conclusion:
    'This example demonstrates the core concept of Form Library: describe your form structure through configuration and let the component handle the rendering.'
};

export const fieldConfigurationContent = {
  title: 'Understanding Field Configuration',
  description:
    'Every field within a form is represented by an object in the data array. The object defines how the field behaves, validates, and appears.',
  conclusion:
    'For complete field documentation, visit the individual Field pages.'
};

export const fieldTypesContent = {
  title: 'Supported Field Types',
  description:
    'The Form component supports the following field types out of the box.'
};

export const submitContent = {
  title: 'Handling Form Submission',
  description:
    'The onSubmit prop is used to receive the form values after successful validation.',
  conclusion:
    'Validation is automatically performed before the submit callback is executed.'
};

export const changeContent = {
  title: 'Tracking Form Changes',
  description:
    'Use the onChange prop to receive the current form values whenever any field value changes.',
  useCases: [
    'Auto-save functionality',
    'Real-time calculations',
    'Dynamic UI updates',
    'Analytics tracking',
    'Live preview screens'
  ]
};

export const validationContent = {
  title: 'Validation',
  description:
    'Form Library includes built-in validation support. Mark a field as required to enforce validation before submission.',
  errorMessage: 'This is a required field.'
};

export const initialValuesContent = {
  title: 'Initial Values',
  description:
    'Initial values allow forms to display existing data. You can pre-fill the form using the initialValues prop or set a defaultValue on individual fields.',
  useCases: [
    'Edit screens',
    'Draft recovery',
    'User profile forms',
    'Review workflows'
  ]
};

export const disabledFieldsContent = {
  title: 'Disabled Fields',
  description:
    'Fields can be displayed in a read-only state. The value remains visible but cannot be modified.',
  conclusion:
    'Disabled fields remain visible but cannot be modified.'
};

export const gridContent = {
  title: 'Responsive Grid Layout',
  description:
    'The Form component supports responsive layouts through the grid property on each field.',
  conclusion:
    'If xs is not specified, Form Library automatically treats it as 12. This ensures fields stack correctly on smaller devices.'
};

export const stylingContent = {
  title: 'Styling',
  description:
    'Form Library supports both global styling (via the formStyles prop) and field-level styling.',
  globalUseCases: [
    'Brand consistency',
    'Theme customization',
    'Shared design systems'
  ],
  conclusion:
    'Field-level styles take precedence over global styles.'
};

export const buttonsContent = {
  title: 'Custom Buttons',
  description:
    'By default, Form Library renders a Submit button. For advanced workflows, you can provide a custom button configuration using the buttons prop.',
  conclusion:
    'Buttons can run custom logic on click and optionally trigger validation and submission.',
  workflows: [
    'Submit Forms',
    'Back / Next Navigation',
    'Save and Continue Later',
    'Review and Confirm',
    'Multi-Step Processes'
  ]
};

export const relatedDocs = {
  components: ['ConditionalForm'],
  fields: [
    'Text Field',
    'Email Field',
    'Password Field',
    'Number Field',
    'Date Field',
    'Textarea Field',
    'Radio Group',
    'Checkbox Field',
    'Select Field',
    'MultiSelect',
    'TypeAhead',
    'Slider'
  ],
  features: [
    'Validation',
    'Grid Layout',
    'Initial Values',
    'Disabled Fields',
    'Form Styling',
    'Button Configuration',
    'Repeatable Group',
    'Conditional Rendering'
  ]
};

export const nextStepContent = {
  title: 'Next Step',
  description:
    'Continue to the ConditionalForm documentation to learn how to conditionally show and hide fields based on form values.'
};

