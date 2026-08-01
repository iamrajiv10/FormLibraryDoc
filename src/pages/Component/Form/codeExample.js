/* ==========================================
   IMPORT
========================================== */

export const importSnippet = `import { Form } from 'skemvora';`;

export const importFullCode = importSnippet;

/* ==========================================
   BASIC EXAMPLE
========================================== */

export const basicExampleSnippet = `const formData = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    required: true
  },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    required: true
  },
  {
    label: "Password",
    name: "password",
    type: "password",
    required: true
  },
  {
    label: "Gender",
    name: "gender",
    type: "radio",
    options: ["Male", "Female"]
  }
];

<Form data={formData} />`;

export const basicExampleFullCode = `import { Form } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      required: true
    },
    {
      label: "Email Address",
      name: "email",
      type: "email",
      required: true
    },
    {
      label: "Password",
      name: "password",
      type: "password",
      required: true
    },
    {
      label: "Gender",
      name: "gender",
      type: "radio",
      options: ["Male", "Female"]
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

/* ==========================================
   FIELD CONFIGURATION
========================================== */

export const fieldConfigurationSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",
  required: true,
  errorMessage: "Please enter your email.",
  style: { borderRadius: "8px" },
  labelStyle: { color: "#1976d2" },
  grid: { md: 6, xs: 12 }
}`;

export const fieldConfigurationFullCode =
  fieldConfigurationSnippet;

/* ==========================================
   FORM SUBMISSION
========================================== */

export const submitSnippet = `const handleSubmit = (formValues) => {
  console.log(formValues);
};

<Form
  data={formData}
  onSubmit={handleSubmit}
/>`;

export const submitFullCode = `import { Form } from 'skemvora';

function Example() {
  const handleSubmit = (formValues) => {
    console.log(formValues);
  };

  return (
    <Form
      data={formData}
      onSubmit={handleSubmit}
    />
  );
}

export default Example;`;

export const submitResponseSnippet = `{
  fullName: "John Doe",
  email: "john@example.com",
  password: "secret123",
  gender: "Male"
}`;

export const submitResponseFullCode =
  submitResponseSnippet;

/* ==========================================
   ON CHANGE
========================================== */

export const onChangeSnippet = `const handleChange = (formValues) => {
  console.log(formValues);
};

<Form
  data={formData}
  onChange={handleChange}
/>`;

export const onChangeFullCode = `import { Form } from 'skemvora';

function Example() {
  const handleChange = (formValues) => {
    console.log(formValues);
  };

  return (
    <Form
      data={formData}
      onChange={handleChange}
    />
  );
}

export default Example;`;

/* ==========================================
   REQUIRED VALIDATION
========================================== */

export const validationSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",
  required: true
}`;

export const validationFullCode = `import { Form } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      required: true
    },
    {
      label: "Email Address",
      name: "email",
      type: "email",
      required: true,
      errorMessage: "Please enter your email."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

/* ==========================================
   INITIAL VALUES
========================================== */

export const initialValueSnippet = `// 1) Via initialValues prop
<Form
  data={formData}
  initialValues={{
    firstName: "John",
    email: "john@example.com"
  }}
/>

// 2) Via defaultValue on a field
{
  label: "Country",
  name: "country",
  type: "text",
  defaultValue: "India"
}`;

export const initialValueFullCode = `import { Form } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "First Name",
      name: "firstName",
      type: "text",
      required: true
    },
    {
      label: "Country",
      name: "country",
      type: "text",
      defaultValue: "India"
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      required: true
    }
  ];

  return (
    <Form
      data={formData}
      initialValues={{
        firstName: "John",
        email: "john@example.com"
      }}
    />
  );
}

export default Example;`;

/* ==========================================
   DISABLED FIELD
========================================== */

export const disabledFieldSnippet = `{
  label: "User ID",
  name: "userId",
  type: "text",
  defaultValue: "USR-12345",
  disabled: true
}`;

export const disabledFieldFullCode = `import { Form } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "User ID",
      name: "userId",
      type: "text",
      defaultValue: "USR-12345",
      disabled: true
    },
    {
      label: "Account Type",
      name: "accType",
      type: "select",
      options: ["Free", "Pro", "Enterprise"],
      defaultValue: "Pro",
      disabled: true
    },
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

/* ==========================================
   GRID LAYOUT
========================================== */

export const gridLayoutSnippet = `[
  {
    label: "First Name",
    name: "firstName",
    type: "text",
    required: true,
    grid: {
      md: 6,
      xs: 12
    }
  },
  {
    label: "Last Name",
    name: "lastName",
    type: "text",
    required: true,
    grid: {
      md: 6,
      xs: 12
    }
  },
  {
    label: "Email",
    name: "email",
    type: "email",
    required: true,
    grid: {
      md: 12,
      xs: 12
    }
  }
]`;

export const gridLayoutFullCode = `import { Form } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "First Name",
      name: "firstName",
      type: "text",
      required: true,
      grid: { md: 6, xs: 12 }
    },
    {
      label: "Last Name",
      name: "lastName",
      type: "text",
      required: true,
      grid: { md: 6, xs: 12 }
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      required: true,
      grid: { md: 12, xs: 12 }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

/* ==========================================
   GLOBAL STYLING
========================================== */

export const globalStylingSnippet = `<Form
  data={formData}
  formStyles={{
    formContainer: { gap: "20px" },
    labelGap: "8px",
    label: { color: "#1976d2", fontWeight: "600" },
    input: {
      borderRadius: "8px",
      padding: "12px"
    },
    error: { color: "red", fontStyle: "italic" }
  }}
/>`;

export const globalStylingFullCode = `import { Form } from 'skemvora';

function Example() {
  const formData = [
    { label: "Full Name", name: "fullName", type: "text", required: true },
    { label: "Email", name: "email", type: "email", required: true }
  ];

  return (
    <Form
      data={formData}
      formStyles={{
        formContainer: { gap: "20px" },
        labelGap: "8px",
        label: { color: "#1976d2", fontWeight: "600" },
        input: {
          borderRadius: "8px",
          padding: "12px"
        },
        error: { color: "red", fontStyle: "italic" }
      }}
    />
  );
}

export default Example;`;

/* ==========================================
   FIELD LEVEL STYLING
========================================== */

export const fieldLevelStylingSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",

  style: {
    borderColor: "green"
  },

  labelStyle: {
    color: "green"
  }
}`;

export const fieldLevelStylingFullCode = `import { Form } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      required: true
    },
    {
      label: "Email Address",
      name: "email",
      type: "email",
      required: true,
      style: {
        borderColor: "green"
      },
      labelStyle: {
        color: "green"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

/* ==========================================
   CUSTOM BUTTONS
========================================== */

export const customButtonsSnippet = `const buttons = [
  {
    label: "Back",
    type: "button",
    onClick: (values) => console.log("Back clicked")
  },
  {
    label: "Next",
    type: "submit"
  }
];

<Form
  data={formData}
  buttons={buttons}
/>`;

export const customButtonsFullCode = `import { Form } from 'skemvora';

function Example() {
  const formData = [
    { label: "Email", name: "email", type: "email", required: true }
  ];

  const buttons = [
    {
      id: "back",
      label: "Back",
      type: "button",
      onClick: (values) => console.log("Back clicked", values)
    },
    {
      id: "next",
      label: "Next",
      type: "submit"
    }
  ];

  return (
    <Form
      data={formData}
      buttons={buttons}
      buttonContainerStyle={{
        display: "flex",
        gap: "12px",
        justifyContent: "flex-end",
        marginTop: "12px"
      }}
    />
  );
}

export default Example;`;

/* ==========================================
   DEFAULT ERROR MESSAGE
========================================== */

export const defaultErrorSnippet = `"This is a required field."`;

export const defaultErrorFullCode =
  defaultErrorSnippet;

