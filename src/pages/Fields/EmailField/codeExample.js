export const basicSnippet = `const formData = [
  {
    label: "Email Address",
    name: "email",
    type: "email"
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",
  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const errorMessageSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",
  required: true,
  errorMessage: "Please enter your email address."
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
      required: true,
      errorMessage: "Please enter your email address."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",
  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",
  grid: {
    md: 12,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
      grid: {
        md: 12,
        xs: 12
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const styleSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",
  style: {
    borderRadius: "8px",
    borderColor: "#1976d2"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
      style: {
        borderRadius: "8px",
        borderColor: "#1976d2"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const labelStyleSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",
  labelStyle: {
    color: "#1976d2",
    fontWeight: "600"
  }
}`;

export const labelStyleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
      labelStyle: {
        color: "#1976d2",
        fontWeight: "600"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;


export const defaultValueSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",

  defaultValue: "user@example.com"
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
    
      defaultValue: "user@example.com"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const sizeSnippet = `{
  label: "Email Address",
  name: "email",
  type: "email",

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;
export const fullExampleSnippet = `const formData = [
  {
    label: "Email Address",
    name: "email",
    type: "email",
    required: true,
    errorMessage: "Please enter your email address.",
    style: {
      borderRadius: "8px"
    },
    labelStyle: {
      color: "#1976d2"
    },
    grid: {
      md: 12,
      xs: 12
    }
  }
];`;

export const fullExampleCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
      required: true,
      errorMessage: "Please enter your email address.",
      style: {
        borderRadius: "8px"
      },
      labelStyle: {
        color: "#1976d2"
      },
      grid: {
        md: 12,
        xs: 12
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

