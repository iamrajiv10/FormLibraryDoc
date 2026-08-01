export const basicSnippet = `const formData = [
  {
    label: "Accept Terms and Conditions",
    name: "terms",
    type: "checkbox"
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Accept Terms and Conditions",
      name: "terms",
      type: "checkbox"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Accept Terms",
  name: "terms",
  type: "checkbox",
  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Accept Terms",
      name: "terms",
      type: "checkbox",
      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const errorMessageSnippet = `{
  label: "Accept Terms",
  name: "terms",
  type: "checkbox",
  required: true,
  errorMessage: "Please accept the terms"
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Accept Terms",
      name: "terms",
      type: "checkbox",
      required: true,
      errorMessage: "Please accept the terms"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Accept Terms",
  name: "terms",
  type: "checkbox",
  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Accept Terms",
      name: "terms",
      type: "checkbox",
      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  label: "Accept Terms",
  name: "terms",
  type: "checkbox",

  grid: {
    md: 6,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Accept Terms",
      name: "terms",
      type: "checkbox",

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
  label: "Receive Updates",
  name: "updates",
  type: "checkbox",

  style: {
    marginTop: "10px"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Receive Updates",
      name: "updates",
      type: "checkbox",

      style: {
        marginTop: "10px"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const labelStyleSnippet = `{
  label: "Receive Updates",
  name: "updates",
  type: "checkbox",

  labelStyle: {
    fontWeight: "bold"
  }
}`;

export const labelStyleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Receive Updates",
      name: "updates",
      type: "checkbox",

      labelStyle: {
        fontWeight: "bold"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;


export const defaultValueSnippet = `{
  label: "Accept Terms",
  name: "terms",
  type: "checkbox",

  defaultValue: true
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Accept Terms",
      name: "terms",
      type: "checkbox",
    
      defaultValue: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const sizeSnippet = `{
  label: "Accept Terms",
  name: "terms",
  type: "checkbox",

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Accept Terms",
      name: "terms",
      type: "checkbox",

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;
export const fullExampleSnippet = `const formData = [
  {
    label: "Accept Terms and Conditions",
    name: "terms",
    type: "checkbox",
    required: true
  },
  {
    label: "Receive Email Updates",
    name: "updates",
    type: "checkbox",
    style: {
      marginTop: "10px"
    }
  }
];`;

export const fullExampleCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Accept Terms and Conditions",
      name: "terms",
      type: "checkbox",
      required: true
    },
    {
      label: "Receive Email Updates",
      name: "updates",
      type: "checkbox",
      style: {
        marginTop: "10px"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;
