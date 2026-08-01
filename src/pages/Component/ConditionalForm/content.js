export const overviewContent = {
  title: 'ConditionalForm',
  description:
    'The ConditionalForm component extends the capabilities of the Form component by allowing fields to be displayed or hidden based on user input.',
  details: [
    'Instead of presenting every field at once, ConditionalForm enables you to create dynamic experiences where questions appear only when they are relevant.',
    'Every field in the schema can declare a condition object. As the user interacts with the form, the library continuously evaluates these rules and automatically shows or hides the matching fields.',
    "Whether you're building surveys, onboarding flows, application forms, or business workflows, ConditionalForm makes it easy to create intelligent forms that adapt to user responses."
  ]
};

export const whyUseContent = {
  title: 'Why Use ConditionalForm?',
  description:
    'Not every user should see every field. ConditionalForm lets you build shorter, more relevant forms by revealing fields only when they apply.',
  scenarios: [
    {
      title: 'Employment Application',
      description:
        'Display employment-related fields only when the user is currently employed.'
    },
    {
      title: 'Education Form',
      description:
        'Show additional education-related questions only when relevant.'
    },
    {
      title: 'Survey Forms',
      description:
        'Display questions dynamically based on previous answers.'
    }
  ]
};

export const importContent = {
  title: 'Import',
  description:
    'Import the ConditionalForm component from the skemvora package into your application.'
};

export const basicExampleContent = {
  title: 'Basic Example (Mandatory Properties)',
  description:
    'The example below displays an additional field only when the user selects Yes.',
  result:
    'When the user selects Yes, the Company Name field becomes visible. When the user selects No, the field remains hidden.'
};

export const conditionsContent = {
  title: 'Understanding Conditions',
  description:
    'Conditions are defined using a condition object attached to any field in the schema.',
  conclusion:
    'The library continuously evaluates these rules as users interact with the form.'
};

export const conditionStructureContent = {
  title: 'Condition Structure',
  description:
    'A condition contains two main parts — the logic used to combine rules and the rules themselves.'
};

export const operatorsContent = {
  title: 'Supported Operators',
  description:
    'The operators below control how a rule value is compared against the current value of the targeted field.'
};

export const andLogicContent = {
  title: 'Multiple Conditions (AND Logic)',
  description:
    'A field can depend on multiple values simultaneously. With logic set to "AND", every rule must evaluate to true.',
  result:
    'The field becomes visible only when all conditions are satisfied.'
};

export const orLogicContent = {
  title: 'Multiple Conditions (OR Logic)',
  description:
    'Sometimes a field should appear when any condition is satisfied. With logic set to "OR", only one rule needs to match.',
  result:
    'The field appears when either condition evaluates to true.'
};

export const checkboxContent = {
  title: 'Checkbox Group Conditions',
  description:
    'ConditionalForm supports conditions based on CheckboxGroup fields using the includes operator.'
};

export const multipleCheckboxContent = {
  title: 'Multiple Checkbox Conditions',
  description:
    'ConditionalForm also supports requiring multiple selections inside the same checkbox group.',
  conclusion:
    'This is particularly useful for qualification-based workflows.'
};

export const gridContent = {
  title: 'Using Grid Layout With Conditional Fields',
  description:
    'ConditionalForm fully supports responsive grid layouts through the grid property on each field.',
  conclusion:
    'Hidden fields are automatically removed from the layout and visible fields are repositioned accordingly.'
};

export const validationContent = {
  title: 'Validation With Conditional Fields',
  description:
    'Validation is only applied to fields that are currently visible.',
  conclusion:
    'This prevents users from receiving validation errors for fields they cannot see.'
};

export const initialValuesContent = {
  title: 'Initial Values With Conditional Fields',
  description:
    'ConditionalForm supports initialValues, which can pre-fill fields and even reveal conditional fields that should be visible by default.',
  conclusion:
    'Initial values are evaluated when the form loads, so any matching conditional fields are shown immediately.'
};

export const combineFeaturesContent = {
  title: 'Combining ConditionalForm With Other Features',
  description:
    'ConditionalForm works seamlessly with several advanced features available throughout Form Library.',
  features: [
    'Validation',
    'Grid Layout',
    'Custom Buttons',
    'Initial Values',
    'Disabled Fields',
    'Repeatable Groups',
    'Form Styling'
  ]
};

export const bestPracticesContent = {
  title: 'Best Practices',
  practices: [
    {
      title: 'Keep Conditions Simple',
      description:
        'Simple conditions are easier to understand and maintain.'
    },
    {
      title: 'Group Related Questions',
      description:
        'Place dependent questions close to the field controlling them.'
    },
    {
      title: 'Avoid Deep Dependency Chains',
      description:
        'Avoid long chains of dependent fields that become difficult to follow.'
    },
    {
      title: 'Test All Paths',
      description:
        'Verify visible state, hidden state, validation behavior, and submission data.'
    }
  ]
};

export const relatedDocs = {
  components: ['Form'],
  fields: [
    'Text Field',
    'Email Field',
    'Number Field',
    'Radio Group',
    'Checkbox Group',
    'Select Field',
    'MultiSelect',
    'TypeAhead'
  ],
  features: [
    'Validation',
    'Grid Layout',
    'Initial Values',
    'Disabled Fields',
    'Button Configuration',
    'Repeatable Group',
    'Form Styling'
  ]
};

export const nextStepContent = {
  title: 'Next Step',
  description:
    'Now that you understand conditional rendering, explore the Validation documentation to learn how to combine validation with conditionally visible fields.'
};

