// Data used for Form Styling documentation examples

export const formStylingBasicData = [
  {
    label: 'Name',
    name: 'name',
    type: 'text'
  },
  {
    label: 'Email',
    name: 'email',
    type: 'email'
  }
];

export const formStylingFullData = [
  {
    label: 'First Name',
    name: 'firstName',
    type: 'text'
  },
  {
    label: 'Last Name',
    name: 'lastName',
    type: 'text'
  },
  {
    label: 'Email',
    name: 'email',
    type: 'email',
    style: {
      borderColor: 'green'
    }
  }
];

/* ==========================================
   SHARED FIELD SETS
========================================== */

export const mockFields = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text'
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email'
  },
  {
    label: 'Password',
    name: 'password',
    type: 'password'
  }
];

export const accountFields = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text'
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email'
  },
  {
    label: 'Department',
    name: 'department',
    type: 'select',
    options: [
      { label: 'Engineering', value: 'eng' },
      { label: 'Human Resources', value: 'hr' }
    ]
  }
];

export const loginFields = [
  {
    label: 'Email',
    name: 'email',
    type: 'email'
  },
  {
    label: 'Password',
    name: 'password',
    type: 'password'
  }
];

export const loginButtons = [
  { id: 'login', label: 'Login', type: 'submit' }
];

/* ==========================================
   LEVEL-WISE STYLING PREVIEWS
========================================== */

export const globalStylingData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text'
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email'
  },
  {
    label: 'Password',
    name: 'password',
    type: 'password'
  }
];

export const fieldLevelStylingData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    style: {
      borderColor: 'green',
      borderRadius: '8px'
    }
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email'
  }
];

export const labelStylingData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    labelStyle: {
      color: 'purple',
      fontWeight: 'bold'
    }
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email'
  }
];

export const priorityStylingData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text'
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email',
    style: {
      borderColor: 'green'
    }
  }
];

/* ==========================================
   FORM LAYOUT PROPERTIES
========================================== */

export const formWidthData = mockFields;

export const formAlignmentData = loginFields;

export const sizeData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text'
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email'
  }
];

export const fieldGapData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text'
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email'
  },
  {
    label: 'Password',
    name: 'password',
    type: 'password'
  }
];

/* ==========================================
   LABEL LAYOUT PROPERTIES
========================================== */

export const labelPositionData = accountFields;

export const labelWidthData = accountFields;

export const labelAlignData = accountFields;

export const labelVariantData = mockFields;

/* ==========================================
   FIELD VARIANT
========================================== */

export const fieldVariantData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text'
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email'
  }
];

/* ==========================================
   PER FIELD OVERRIDES
========================================== */

export const perFieldLayoutData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    labelPosition: 'left',
    labelWidth: '150px',
    labelAlign: 'right'
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email',
    fieldVariant: 'filled'
  },
  {
    label: 'Secret Key',
    name: 'secretKey',
    type: 'text',
    labelPosition: 'hidden'
  },
  {
    label: 'Notes',
    name: 'notes',
    type: 'textarea',
    labelVariant: 'floating',
    fieldVariant: 'standard'
  }
];

/* ==========================================
   GRID + CONDITIONAL FORM PREVIEWS
========================================== */

export const gridStylingData = [
  {
    label: 'First Name',
    name: 'firstName',
    type: 'text',
    grid: { md: 6, xs: 12 },
    style: {
      borderRadius: '10px'
    }
  },
  {
    label: 'Last Name',
    name: 'lastName',
    type: 'text',
    grid: { md: 6, xs: 12 }
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email',
    grid: { md: 12, xs: 12 },
    labelStyle: {
      color: '#1976d2'
    }
  }
];

export const conditionalStylingData = [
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
    },
    style: {
      borderColor: 'green'
    }
  }
];

/* ==========================================
   LAYOUT SHOWCASE
========================================== */

export const sectionFields = [
  {
    type: 'content',
    variant: 'heading',
    content: 'Account Information'
  },
  {
    label: 'Username',
    name: 'username',
    type: 'text'
  },
  {
    label: 'Password',
    name: 'password',
    type: 'password'
  },
  {
    type: 'content',
    variant: 'heading',
    content: 'Profile Details'
  },
  {
    label: 'Display Name',
    name: 'displayName',
    type: 'text'
  }
];

export const contactFields = [
  { label: 'Name', name: 'name', type: 'text', grid: { xs: 12, md: 6 } },
  { label: 'Email Address', name: 'email', type: 'email', grid: { xs: 12, md: 6 } },
  { label: 'Subject', name: 'subject', type: 'text', grid: { xs: 12 } },
  { label: 'Message', name: 'message', type: 'textarea', grid: { xs: 12 } }
];

export const enterpriseFields = [
  { label: 'Employee ID', name: 'empId', type: 'text' },
  {
    label: 'Department',
    name: 'department',
    type: 'select',
    options: [
      { label: 'Engineering', value: 'eng' },
      { label: 'HR', value: 'hr' }
    ]
  },
  { label: 'Start Date', name: 'startDate', type: 'date' },
  { label: 'Base Salary', name: 'salary', type: 'number', prefix: '$' }
];