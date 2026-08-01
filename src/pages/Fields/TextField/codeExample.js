export const basicSnippet = `const formData = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text"
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Full Name",
  name: "fullName",
  type: "text",
  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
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

export const errorMessageSnippet = `{
  label: "Full Name",
  name: "fullName",
  type: "text",
  required: true,
  errorMessage: "Please enter your name."
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      required: true,
      errorMessage: "Please enter your name."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Full Name",
  name: "fullName",
  type: "text",
  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  label: "Full Name",
  name: "fullName",
  type: "text",
  grid: {
    md: 6,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      grid: {
        md: 6,
        xs: 12
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const styleSnippet = `{
  label: "Full Name",
  name: "fullName",
  type: "text",
  style: {
    borderRadius: "8px",
    borderColor: "#1976d2"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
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
  label: "Full Name",
  name: "fullName",
  type: "text",
  labelStyle: {
    color: "#1976d2",
    fontWeight: "600"
  }
}`;

export const labelStyleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      labelStyle: {
        color: "#1976d2",
        fontWeight: "600"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const prefixSnippet = `{
  label: "Username",
  name: "username",
  type: "text",
  prefix: "@"
}`;

export const prefixFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Username",
      name: "username",
      type: "text",
      prefix: "@"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const suffixSnippet = `{
  label: "Website",
  name: "website",
  type: "text",
  suffix: ".com"
}`;

export const suffixFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Website",
      name: "website",
      type: "text",
      suffix: ".com"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const defaultValueSnippet = `{
  label: "Full Name",
  name: "fullName",
  type: "text",

  defaultValue: "John Doe"
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",

      defaultValue: "John Doe"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const sizeSnippet = `{
  label: "Full Name",
  name: "fullName",
  type: "text",

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const fullExampleSnippet = `const formData = [
  {
    label: "First Name",
    name: "firstName",
    type: "text",
    required: true,
    errorMessage: "Please enter your first name.",
    placeholder: "Enter first name",
    style: {
      borderRadius: "8px"
    },
    labelStyle: {
      color: "#1976d2"
    },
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
    errorMessage: "Please enter your last name.",
    placeholder: "Enter last name",
    style: {
      borderRadius: "8px"
    },
    labelStyle: {
      color: "#1976d2"
    },
    grid: {
      md: 6,
      xs: 12
    }
  },
  {
    label: "Email",
    name: "email",
    type: "text",
    required: true,
    errorMessage: "Please enter your email.",
    placeholder: "Enter email",
    defaultValue: "john@example.com",
    size: "small",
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
      label: "First Name",
      name: "firstName",
      type: "text",
      required: true,
      errorMessage: "Please enter your first name.",
      placeholder: "Enter first name",
      style: {
        borderRadius: "8px"
      },
      labelStyle: {
        color: "#1976d2"
      },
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
      errorMessage: "Please enter your last name.",
      placeholder: "Enter last name",
      style: {
        borderRadius: "8px"
      },
      labelStyle: {
        color: "#1976d2"
      },
      grid: {
        md: 6,
        xs: 12
      }
    },
    {
      label: "Email",
      name: "email",
      type: "text",
      required: true,
      errorMessage: "Please enter your email.",
      placeholder: "Enter email",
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

