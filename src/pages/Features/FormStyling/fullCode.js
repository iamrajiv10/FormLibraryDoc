// Full code used in the documentation CodeBlock components

export const basicStylingFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Name', name: 'name', type: 'text' },
  { label: 'Email', name: 'email', type: 'email' }
];

export default function Example() {
  return (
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
  );
}
`;

export const globalStylingFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' }
];

export default function Example() {
  return (
    <Form
      data={formData}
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
    />
  );
}
`;

export const fieldLevelStylingFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    style: {
      borderColor: "green",
      borderRadius: "8px"
    }
  },
  { label: "Email Address", name: "email", type: "email" }
];

export default function Example() {
  return <Form data={formData} />;
}
`;

export const labelStylingFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    labelStyle: {
      color: "purple",
      fontWeight: "bold"
    }
  },
  { label: "Email Address", name: "email", type: "email" }
];

export default function Example() {
  return <Form data={formData} />;
}
`;

export const priorityStylingFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: "Full Name", name: "fullName", type: "text" },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    style: {
      borderColor: "green"
    }
  }
];

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        input: {
          borderColor: "blue"
        }
      }}
    />
  );
}
`;

/* ==========================================
   FORM LAYOUT PROPERTIES
========================================== */

export const formWidthFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' }
];

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        formWidth: "400px"
      }}
    />
  );
}
`;

export const formAlignmentFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Email', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' }
];

export default function Example() {
  return (
    <div style={{ backgroundColor: '#f9fafb', padding: '40px', borderRadius: '8px' }}>
      <Form
        data={formData}
        formStyles={{
          formAlignment: "center",
          formWidth: "350px"
        }}
        buttons={[{ id: 'login', label: 'Login', type: 'submit' }]}
      />
    </div>
  );
}
`;

export const sizeFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' }
];

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        size: "large"
      }}
    />
  );
}
`;

export const fieldGapFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' }
];

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        fieldGap: "30px"
      }}
    />
  );
}
`;

/* ==========================================
   LABEL LAYOUT PROPERTIES
========================================== */

export const labelPositionFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' },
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

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        labelPosition: "left",
        labelWidth: "150px",
        formWidth: "500px"
      }}
    />
  );
}
`;

export const labelWidthFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' },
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

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        labelPosition: "left",
        labelWidth: "200px",
        formWidth: "560px"
      }}
    />
  );
}
`;

export const labelAlignFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' },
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

export default function EnterpriseDataEntry() {
  return (
    <Form
      data={formData}
      formStyles={{
        labelPosition: "left",
        labelWidth: "150px",
        labelAlign: "right",
        formWidth: "600px",
        size: "small",
        fieldVariant: "standard"
      }}
    />
  );
}
`;

export const labelVariantFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' }
];

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        labelVariant: "floating",
        fieldVariant: "outlined",
        formWidth: "400px",
        size: "large"
      }}
    />
  );
}
`;

/* ==========================================
   FIELD VARIANT
========================================== */

export const fieldVariantFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' }
];

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        fieldVariant: "filled",
        labelVariant: "floating",
        formWidth: "400px"
      }}
    />
  );
}
`;

export const perFieldLayoutFullCode = `
import React from 'react';
import { Form } from 'skemvora';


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

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        labelPosition: "top",
        fieldVariant: "outlined",
        formWidth: "500px"
      }}
    />
  );
}
`;

/* ==========================================
   GRID + CONDITIONAL FORM
========================================== */

export const gridStylingFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
  {
    label: "First Name",
    name: "firstName",
    type: "text",
    grid: { md: 6, xs: 12 },
    style: { borderRadius: "10px" }
  },
  {
    label: "Last Name",
    name: "lastName",
    type: "text",
    grid: { md: 6, xs: 12 }
  },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    grid: { md: 12, xs: 12 },
    labelStyle: { color: "#1976d2" }
  }
];

export default function Example() {
  return (
    <Form
      data={formData}
      formStyles={{
        label: { fontWeight: 600 },
        grid: { rowGap: "16px", columnGap: "16px" }
      }}
    />
  );
}
`;

export const conditionalFormFullCode = `
import React from 'react';
import { ConditionalForm } from 'skemvora';


const formData = [
  {
    label: "Are you employed?",
    name: "employed",
    type: "radio",
    options: ["Yes", "No"]
  },
  {
    label: "Company Name",
    name: "companyName",
    type: "text",
    condition: {
      logic: "AND",
      rules: [
        { field: "employed", operator: "equals", value: "Yes" }
      ]
    },
    style: { borderColor: "green" }
  }
];

export default function Example() {
  return (
    <ConditionalForm
      data={formData}
      formStyles={{
        label: { color: "#4f46e5" },
        fieldGap: "20px"
      }}
    />
  );
}
`;

export const fullExampleFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const formData = [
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

export default function RegistrationForm() {
  return (
    <Form
      data={formData}
      formStyles={{
        formWidth: '450px',
        formAlignment: 'center',
        label: {
          color: '#1976d2'
        },
        labelVariant: 'floating',
        fieldVariant: 'outlined',
        fieldGap: '20px'
      }}
    />
  );
}
`;

export const showcaseFullCode = `
import React from 'react';
import { Form } from 'skemvora';


const mockFields = [
  { label: 'Full Name', name: 'fullName', type: 'text' },
  { label: 'Email Address', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' }
];

const loginFields = [
  { label: 'Email', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' }
];

const sectionFields = [
  { type: 'content', variant: 'heading', content: 'Account Information' },
  { label: 'Username', name: 'username', type: 'text' },
  { label: 'Password', name: 'password', type: 'password' },
  { type: 'content', variant: 'heading', content: 'Profile Details' },
  { label: 'Display Name', name: 'displayName', type: 'text' }
];

export default function LayoutShowcase() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>

      {/* 1. Standard Vertical Form */}
      <section>
        <h3>1. Standard Vertical Form</h3>
        <Form data={mockFields} formStyles={{ formWidth: '400px' }} />
      </section>

      {/* 2. Horizontal Label Form */}
      <section>
        <h3>2. Horizontal Label Form</h3>
        <Form
          data={mockFields}
          formStyles={{ labelPosition: 'left', labelWidth: '120px', formWidth: '500px' }}
        />
      </section>

      {/* 3. Floating Label Form */}
      <section>
        <h3>3. Floating Label Form</h3>
        <Form
          data={mockFields}
          formStyles={{
            labelVariant: 'floating',
            formWidth: '400px',
            fieldVariant: 'outlined',
            size: 'large'
          }}
        />
      </section>

      {/* 4. Filled Input Variant */}
      <section>
        <h3>4. Filled Input Variant</h3>
        <Form
          data={mockFields}
          formStyles={{ fieldVariant: 'filled', formWidth: '400px', labelVariant: 'floating' }}
        />
      </section>

      {/* 5. Standard Input Variant */}
      <section>
        <h3>5. Standard Input Variant</h3>
        <Form
          data={mockFields}
          formStyles={{ fieldVariant: 'standard', formWidth: '400px', labelVariant: 'floating' }}
        />
      </section>

      {/* 6. Outlined Input Variant */}
      <section>
        <h3>6. Outlined Input Variant</h3>
        <Form data={mockFields} formStyles={{ fieldVariant: 'outlined', formWidth: '400px' }} />
      </section>

      {/* 7. Sectioned Form using Content Fields */}
      <section>
        <h3>7. Sectioned Form using Content Fields</h3>
        <Form data={sectionFields} formStyles={{ formWidth: '500px' }} />
      </section>

      {/* 8. Centered Login Form */}
      <section>
        <h3>8. Centered Login Form</h3>
        <div style={{ backgroundColor: '#f9fafb', padding: '40px', borderRadius: '8px' }}>
          <Form
            data={loginFields}
            formStyles={{ formAlignment: 'center', formWidth: '350px', size: 'large' }}
            buttons={[{ id: 'login', label: 'Login', type: 'submit' }]}
          />
        </div>
      </section>

      {/* 9. Contact Us Form */}
      <section>
        <h3>9. Contact Us Form</h3>
        <Form
          data={[
            { name: 'name', label: 'Full Name', type: 'text', grid: { xs: 12, md: 6 } },
            { name: 'email', label: 'Email Address', type: 'email', grid: { xs: 12, md: 6 } },
            { name: 'subject', label: 'Subject', type: 'text', grid: { xs: 12 } },
            { name: 'message', label: 'Message', type: 'textarea', grid: { xs: 12 } }
          ]}
          formStyles={{ formWidth: '100%', fieldVariant: 'filled', labelVariant: 'floating' }}
        />
      </section>

      {/* 10. Enterprise Data-Entry Form */}
      <section>
        <h3>10. Enterprise Data-Entry Form</h3>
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
      </section>

    </div>
  );
}
`;

/* ==========================================
   SUPPORTED PROPERTIES
========================================== */

export const supportedPropertiesData = [
  {
    property: 'formStyles',
    type: 'object',
    required: 'No',
    description: 'Global styling object applied to the whole form'
  },
  {
    property: 'formWidth',
    type: 'string',
    required: 'No',
    description: 'Width of the form. Any CSS width: "400px", "50%", "100%"'
  },
  {
    property: 'formAlignment',
    type: 'string',
    required: 'No',
    description: 'Form alignment. Supported: "left", "center", "right", "stretch"'
  },
  {
    property: 'size',
    type: 'string',
    required: 'No',
    description: 'Global size for labels, inputs and buttons. Supported: "small", "medium", "large"'
  },
  {
    property: 'fieldGap',
    type: 'string',
    required: 'No',
    description: 'Spacing between fields'
  },
  {
    property: 'grid',
    type: 'object',
    required: 'No',
    description: 'Grid spacing. Supports rowGap and columnGap'
  },
  {
    property: 'formContainer',
    type: 'object',
    required: 'No',
    description: 'Extra styles applied on the form container'
  },
  {
    property: 'label',
    type: 'object',
    required: 'No',
    description: 'Global label styling'
  },
  {
    property: 'labelGap',
    type: 'string',
    required: 'No',
    description: 'Spacing between the label and the field'
  },
  {
    property: 'labelPosition',
    type: 'string',
    required: 'No',
    description: 'Label placement. Supported: "top", "left", "right", "hidden"'
  },
  {
    property: 'labelWidth',
    type: 'string',
    required: 'No',
    description: 'Fixed label width. Used when labelPosition is "left" or "right"'
  },
  {
    property: 'labelAlign',
    type: 'string',
    required: 'No',
    description: 'Text alignment inside the label. Supported: "left", "center", "right"'
  },
  {
    property: 'labelVariant',
    type: 'string',
    required: 'No',
    description: 'Label behaviour. Supported: "standard", "floating"'
  },
  {
    property: 'fieldWrapper',
    type: 'object',
    required: 'No',
    description: 'Styles applied on the field wrapper'
  },
  {
    property: 'fieldVariant',
    type: 'string',
    required: 'No',
    description: 'Input appearance. Supported: "outlined", "filled", "standard"'
  },
  {
    property: 'input',
    type: 'object',
    required: 'No',
    description: 'Global styling applied on every input'
  },
  {
    property: 'error',
    type: 'object',
    required: 'No',
    description: 'Styling applied on validation messages'
  },
  {
    property: 'prefix / suffix',
    type: 'object',
    required: 'No',
    description: 'Styling applied on prefix and suffix adornments'
  },
  {
    property: 'dropdown / option',
    type: 'object',
    required: 'No',
    description: 'Styling applied on select dropdown and its options'
  },
  {
    property: 'selectedOption / tag',
    type: 'object',
    required: 'No',
    description: 'Styling applied on selected options and multi select tags'
  },
  {
    property: 'content',
    type: 'object',
    required: 'No',
    description: 'Base styling applied on content fields'
  },
  {
    property: 'contentHeading',
    type: 'object',
    required: 'No',
    description: 'Styling applied on content fields with variant "heading"'
  },
  {
    property: 'contentSubHeading',
    type: 'object',
    required: 'No',
    description: 'Styling applied on content fields with variant "subHeading"'
  },
  {
    property: 'contentText',
    type: 'object',
    required: 'No',
    description: 'Styling applied on content fields with variant "text"'
  },
  {
    property: 'contentGap',
    type: 'string',
    required: 'No',
    description: 'Margin applied below content fields'
  },
  {
    property: 'sectionSpacing',
    type: 'string | object',
    required: 'No',
    description: 'Spacing around content sections. Accepts a value or { top, bottom }'
  },
  {
    property: 'style',
    type: 'object',
    required: 'No',
    description: 'Field specific styling. Overrides global styles'
  },
  {
    property: 'labelStyle',
    type: 'object',
    required: 'No',
    description: 'Label specific styling. Merged over global label styles'
  },
  {
    property: 'labelPosition',
    type: 'string',
    required: 'No',
    description: 'Field level label placement. Overrides formStyles.labelPosition'
  },
  {
    property: 'labelWidth',
    type: 'string',
    required: 'No',
    description: 'Field level label width. Overrides formStyles.labelWidth'
  },
  {
    property: 'labelAlign',
    type: 'string',
    required: 'No',
    description: 'Field level label alignment. Overrides formStyles.labelAlign'
  },
  {
    property: 'labelVariant',
    type: 'string',
    required: 'No',
    description: 'Field level label behaviour. Overrides formStyles.labelVariant'
  },
  {
    property: 'fieldVariant',
    type: 'string',
    required: 'No',
    description: 'Field level input appearance. Overrides formStyles.fieldVariant'
  },
  {
    property: 'width / minWidth / maxWidth',
    type: 'string',
    required: 'No',
    description: 'Size of a single field wrapper'
  }
];