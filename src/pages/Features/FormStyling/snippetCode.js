// Snippets shown in the documentation CodeBlock components

export const basicStylingSnippet = `
<Form
  data={formData}
  formStyles={{
    label: {
      color: "blue"
    },
    input: {
      borderRadius: "10px"
    },
    fieldGap: "20px"
  }}
/>
`;

export const globalStylingSnippet = `
formStyles={{
  label: {
    color: "#333",
    fontWeight: "600"
  },
  input: {
    borderColor: "#1976d2"
  },
  fieldGap: "20px"
}}
`;

export const fieldLevelSnippet = `
{
  label: "Email",
  name: "email",
  type: "email",
  style: {
    borderColor: "green",
    borderRadius: "8px"
  }
}
`;

export const labelStylingSnippet = `
{
  label: "Email",
  name: "email",
  type: "email",
  labelStyle: {
    color: "purple",
    fontWeight: "bold"
  }
}
`;

export const prioritySnippet = `
// Global styles
formStyles={{
  input: { borderColor: "blue" }
}}

// Field styles override global
{
  name: "email",
  type: "email",
  style: { borderColor: "green" }
}
`;

/* ==========================================
   FORM LAYOUT PROPERTIES
========================================== */

export const formWidthSnippet = `
formStyles={{
  formWidth: "400px"
}}
`;

export const formAlignmentSnippet = `
formStyles={{
  formAlignment: "center",
  formWidth: "350px"
}}
`;

export const sizeSnippet = `
formStyles={{
  size: "large"
}}
`;

export const fieldGapSnippet = `
formStyles={{
  fieldGap: "30px"
}}
`;

export const gridGapSnippet = `
formStyles={{
  grid: {
    rowGap: "20px",
    columnGap: "16px"
  }
}}
`;

/* ==========================================
   LABEL LAYOUT PROPERTIES
========================================== */

export const labelPositionSnippet = `
formStyles={{
  labelPosition: "left",
  labelWidth: "150px"
}}
`;

export const labelWidthSnippet = `
formStyles={{
  labelPosition: "left",
  labelWidth: "200px"
}}
`;

export const labelAlignSnippet = `
formStyles={{
  labelPosition: "left",
  labelWidth: "150px",
  labelAlign: "right"
}}
`;

export const labelVariantSnippet = `
formStyles={{
  labelVariant: "floating",
  fieldVariant: "outlined"
}}
`;

/* ==========================================
   FIELD VARIANT
========================================== */

export const fieldVariantSnippet = `
formStyles={{
  fieldVariant: "filled"
}}
`;

/* ==========================================
   PER FIELD OVERRIDES
========================================== */

export const perFieldLayoutSnippet = `
const formData = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    labelPosition: "left",
    labelWidth: "150px",
    labelAlign: "right"
  },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    fieldVariant: "filled"
  },
  {
    label: "Secret Key",
    name: "secretKey",
    type: "text",
    labelPosition: "hidden"
  },
  {
    label: "Notes",
    name: "notes",
    type: "textarea",
    labelVariant: "floating",
    fieldVariant: "standard"
  }
];
`;

/* ==========================================
   GRID + CONDITIONAL FORM
========================================== */

export const labelAndGridSnippet = `
{
  label: "First Name",
  name: "firstName",
  type: "text",
  grid: {
    md: 6,
    xs: 12
  },
  style: {
    borderRadius: "10px"
  }
}
`;

export const conditionalFormSnippet = `
{
  label: "Company Name",
  name: "companyName",
  type: "text",
  condition: {
    logic: "AND",
    rules: [
      {
        field: "employed",
        operator: "equals",
        value: "Yes"
      }
    ]
  },
  style: {
    borderColor: "green"
  }
}
`;

/* ==========================================
   FULL EXAMPLE
========================================== */

export const fullExampleSnippet = `
const formData = [
  {
    label: "First Name",
    name: "firstName",
    type: "text"
  },
  {
    label: "Last Name",
    name: "lastName",
    type: "text"
  },
  {
    label: "Email",
    name: "email",
    type: "email",
    style: {
      borderColor: "green"
    }
  }
];

<Form
  data={formData}
  formStyles={{
    formWidth: "450px",
    formAlignment: "center",
    label: {
      color: "#1976d2"
    },
    labelVariant: "floating",
    fieldVariant: "outlined",
    fieldGap: "20px"
  }}
/>
`;

/* ==========================================
   LAYOUT SHOWCASE
========================================== */

export const showcaseStandardSnippet = `
<Form data={mockFields} formStyles={{ formWidth: '400px' }} />
`;

export const showcaseHorizontalSnippet = `
<Form
  data={mockFields}
  formStyles={{ labelPosition: 'left', labelWidth: '120px', formWidth: '500px' }}
/>
`;

export const showcaseFloatingSnippet = `
<Form
  data={mockFields}
  formStyles={{
    labelVariant: 'floating',
    formWidth: '400px',
    fieldVariant: 'outlined',
    size: 'large'
  }}
/>
`;

export const showcaseFilledSnippet = `
<Form
  data={mockFields}
  formStyles={{ fieldVariant: 'filled', formWidth: '400px', labelVariant: 'floating' }}
/>
`;

export const showcaseStandardInputSnippet = `
<Form
  data={mockFields}
  formStyles={{ fieldVariant: 'standard', formWidth: '400px', labelVariant: 'floating' }}
/>
`;

export const showcaseOutlinedSnippet = `
<Form data={mockFields} formStyles={{ fieldVariant: 'outlined', formWidth: '400px' }} />
`;

export const showcaseResponsiveSnippet = `
<div className="responsive-form-container">
  <Form
    data={mockFields}
    formStyles={{ labelPosition: 'left', labelWidth: '120px', formWidth: '100%' }}
  />
</div>
`;

export const showcaseSectionedSnippet = `
<Form data={sectionFields} formStyles={{ formWidth: '500px' }} />
`;

export const showcaseLoginSnippet = `
<Form
  data={loginFields}
  formStyles={{ formAlignment: 'center', formWidth: '350px', size: 'large' }}
  buttons={[{ id: 'login', label: 'Login', type: 'submit' }]}
/>
`;

export const showcaseContactSnippet = `
<Form
  data={[
    { name: 'name', label: 'Full Name', type: 'text', grid: { xs: 12, md: 6 } },
    { name: 'email', label: 'Email Address', type: 'email', grid: { xs: 12, md: 6 } },
    { name: 'subject', label: 'Subject', type: 'text', grid: { xs: 12 } },
    { name: 'message', label: 'Message', type: 'textarea', grid: { xs: 12 } }
  ]}
  formStyles={{ formWidth: '100%', fieldVariant: 'filled', labelVariant: 'floating' }}
/>
`;

export const showcaseEnterpriseSnippet = `
<Form
  data={[
    { name: 'empId', label: 'Employee ID', type: 'text' },
    {
      name: 'department',
      label: 'Department',
      type: 'select',
      options: [
        { label: 'Engineering', value: 'eng' },
        { label: 'HR', value: 'hr' }
      ]
    },
    { name: 'startDate', label: 'Start Date', type: 'date' },
    { name: 'salary', label: 'Base Salary', type: 'number', prefix: '$' }
  ]}
  formStyles={{
    labelPosition: 'left',
    labelWidth: '150px',
    labelAlign: 'right',
    formWidth: '600px',
    size: 'small',
    fieldVariant: 'standard'
  }}
/>
`;