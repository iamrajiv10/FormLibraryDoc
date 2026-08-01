export const basicConditionalFormData = [
  {
    label: 'Are you employed?',
    name: 'employed',
    type: 'radio',
    options: ['Yes', 'No']
  },
  {
    label: 'Company Name',
    name: 'companyName',
    type: 'text',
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

export const checkboxConditionalFormData = [
  {
    label: 'Skills',
    name: 'skills',
    type: 'checkboxGroup',
    options: ['React', 'Node.js', 'Python']
  },
  {
    label: 'Years of React Experience',
    name: 'reactExperience',
    type: 'number',
    condition: {
      logic: 'AND',
      rules: [
        {
          field: 'skills',
          operator: 'includes',
          value: 'React'
        }
      ]
    }
  }
];

export const andLogicFormData = [
  {
    label: 'Are you employed?',
    name: 'employed',
    type: 'radio',
    options: ['Yes', 'No']
  },
  {
    label: 'Are you above 18?',
    name: 'adult',
    type: 'radio',
    options: ['Yes', 'No']
  },
  {
    label: 'Company Name',
    name: 'companyName',
    type: 'text',
    condition: {
      logic: 'AND',
      rules: [
        {
          field: 'employed',
          operator: 'equals',
          value: 'Yes'
        },
        {
          field: 'adult',
          operator: 'equals',
          value: 'Yes'
        }
      ]
    }
  }
];

export const orLogicFormData = [
  {
    label: 'Are you a student?',
    name: 'student',
    type: 'radio',
    options: ['Yes', 'No']
  },
  {
    label: 'Are you an employee?',
    name: 'employee',
    type: 'radio',
    options: ['Yes', 'No']
  },
  {
    label: 'Describe your current occupation',
    name: 'occupationDetails',
    type: 'textarea',
    condition: {
      logic: 'OR',
      rules: [
        {
          field: 'student',
          operator: 'equals',
          value: 'Yes'
        },
        {
          field: 'employee',
          operator: 'equals',
          value: 'Yes'
        }
      ]
    }
  }
];

export const gridConditionalFormData = [
  {
    label: 'Employment Status',
    name: 'employed',
    type: 'radio',
    options: ['Yes', 'No'],
    grid: {
      md: 6,
      xs: 12
    }
  },
  {
    label: 'Preferred Notice Period',
    name: 'noticePeriod',
    type: 'select',
    options: ['Immediate', '15 Days', '30 Days', '60 Days'],
    grid: {
      md: 6,
      xs: 12
    },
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

export const validationConditionalFormData = [
  {
    label: 'Are you employed?',
    name: 'employed',
    type: 'radio',
    options: ['Yes', 'No']
  },
  {
    label: 'Company Name',
    name: 'companyName',
    type: 'text',
    required: true,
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

export const initialValuesConditionalFormData = [
  {
    label: 'Employment Status',
    name: 'employed',
    type: 'radio',
    options: ['Yes', 'No']
  },
  {
    label: 'Company Name',
    name: 'companyName',
    type: 'text',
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

