export const basicSnippet = `const formData = [
  {
    label: "Volume",
    name: "volume",
    type: "slider"
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const minMaxSnippet = `{
  label: "Price Range",
  name: "price",
  type: "slider",

  min: 100,

  max: 1000
}`;

export const minMaxFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Price Range",
      name: "price",
      type: "slider",

      min: 100,

      max: 1000
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const stepSnippet = `{
  label: "Rating",
  name: "rating",
  type: "slider",

  min: 1,

  max: 5,

  step: 0.5
}`;

export const stepFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Rating",
      name: "rating",
      type: "slider",

      min: 1,

      max: 5,

      step: 0.5
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Volume",
  name: "volume",
  type: "slider",

  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider",

      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const errorMessageSnippet = `{
  label: "Volume",
  name: "volume",
  type: "slider",

  required: true,

  errorMessage: "Please set the volume."
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider",

      required: true,

      errorMessage: "Please set the volume."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Volume",
  name: "volume",
  type: "slider",

  defaultValue: 50,

  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider",

      defaultValue: 50,

      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const defaultValueSnippet = `{
  label: "Volume",
  name: "volume",
  type: "slider",

  defaultValue: 60
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider",

      defaultValue: 60
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  label: "Volume",
  name: "volume",
  type: "slider",

  grid: {
    md: 6,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider",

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
  label: "Volume",
  name: "volume",
  type: "slider",

  style: {
    borderRadius: "8px",
    borderColor: "#1976d2"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider",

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
  label: "Volume",
  name: "volume",
  type: "slider",

  labelStyle: {
    color: "#1976d2",
    fontWeight: "600"
  }
}`;

export const labelStyleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider",

      labelStyle: {
        color: "#1976d2",
        fontWeight: "600"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const sizeSnippet = `{
  label: "Volume",
  name: "volume",
  type: "slider",

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Volume",
      name: "volume",
      type: "slider",

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const fullExampleSnippet = `const formData = [
  {
    label: "Price Range",
    name: "price",
    type: "slider",

    min: 100,

    max: 1000,

    step: 50,

    defaultValue: 400,

    required: true,

    errorMessage: "Please select a price.",

    style: {
      borderRadius: "8px"
    },

    labelStyle: {
      color: "#1976d2",
      fontWeight: "600"
    },

    grid: {
      md: 6,
      xs: 12
    }
  },
  {
    label: "Rating",
    name: "rating",
    type: "slider",

    min: 1,

    max: 5,

    step: 0.5,

    defaultValue: 3.5,

    size: "small"
  }
];`;

export const fullExampleCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Price Range",
      name: "price",
      type: "slider",

      min: 100,

      max: 1000,

      step: 50,

      defaultValue: 400,

      required: true,

      errorMessage: "Please select a price.",

      style: {
        borderRadius: "8px"
      },

      labelStyle: {
        color: "#1976d2",
        fontWeight: "600"
      },

      grid: {
        md: 6,
        xs: 12
      }
    },
    {
      label: "Rating",
      name: "rating",
      type: "slider",

      min: 1,

      max: 5,

      step: 0.5,

      defaultValue: 3.5,

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

