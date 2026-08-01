export const basicSnippet = `const formData = [
  {
    label: "Description",
    name: "description",
    type: "textarea"
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Description",
  name: "description",
  type: "textarea",
  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea",
      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const errorMessageSnippet = `{
  label: "Description",
  name: "description",
  type: "textarea",
  required: true,
  errorMessage: "Please enter a description."
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea",
      required: true,
      errorMessage: "Please enter a description."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Description",
  name: "description",
  type: "textarea",
  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea",
      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const styleSnippet = `{
  label: "Description",
  name: "description",
  type: "textarea",

  style: {
    borderRadius: "8px",
    borderColor: "#1976d2"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea",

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
  label: "Description",
  name: "description",
  type: "textarea",

  labelStyle: {
    color: "#1976d2",
    fontWeight: "600"
  }
}`;

export const gridSnippet = `{
  label: "Description",
  name: "description",
  type: "textarea",

  grid: {
    md: 12,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea",

      grid: {
        md: 12,
        xs: 12
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const labelStyleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea",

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
  label: "Description",
  name: "description",
  type: "textarea",

  defaultValue: "Some text..."
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea",
    
      defaultValue: "Some text..."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const sizeSnippet = `{
  label: "Description",
  name: "description",
  type: "textarea",

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Description",
      name: "description",
      type: "textarea",

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;
export const fullExampleSnippet = `const formData = [
  {
    label: "Additional Details",
    name: "details",
    type: "textarea",

    required: true,

    errorMessage: "Please provide additional details.",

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
      label: "Additional Details",
      name: "details",
      type: "textarea",

      required: true,

      errorMessage: "Please provide additional details.",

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