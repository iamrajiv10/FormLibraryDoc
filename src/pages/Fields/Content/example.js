export const basicExampleData = [
  {
    type: 'content',
    content: 'Personal Information'
  }
];

export const contentExampleData = [
  {
    type: 'content',
    content: 'User Details'
  }
];

export const variantExampleData = [
  {
    type: 'content',
    variant: 'heading',
    content: 'Personal Details'
  }
];

export const textAlignExampleData = [
  {
    type: 'content',
    content: 'Welcome',
    textAlign: 'center'
  }
];

export const styleExampleData = [
  {
    type: 'content',
    content: 'Important',
    style: {
      color: 'red',
      fontSize: '20px',
      fontWeight: 'bold'
    }
  }
];

export const classNameExampleData = [
  {
    type: 'content',
    content: 'Custom Heading',
    className: 'my-heading'
  }
];

export const gridExampleData = [
  {
    type: 'content',
    content: 'Personal Information',
    grid: {
      md: 12,
      xs: 12
    }
  }
];

export const conditionExampleData = [
  {
    type: 'content',
    content: 'You selected employment',
    condition: {
      logic: 'AND',
      rules: [
        {
          field: 'employed',
          operator: 'equals',
          value: 'Yes'
        }
      ]
    }
  }
];

export const fullExampleData = [
  {
    type: 'content',
    variant: 'heading',
    content: 'Personal Details'
  },
  {
    label: 'Full Name',
    name: 'name',
    type: 'text'
  },
  {
    type: 'content',
    variant: 'text',
    content: 'Please enter information correctly.'
  },
  {
    type: 'content',
    variant: 'heading',
    content: 'Address Details'
  },
  {
    label: 'Address',
    name: 'address',
    type: 'textarea'
  }
];

