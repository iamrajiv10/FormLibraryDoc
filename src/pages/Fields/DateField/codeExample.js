export const basicSnippet = `const formData = [
  {
    label: "Date of Birth",
    name: "dateOfBirth",
    type: "date"
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Date of Birth",
      name: "dateOfBirth",
      type: "date"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Date of Birth",
  name: "dateOfBirth",
  type: "date",
  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Date of Birth",
      name: "dateOfBirth",
      type: "date",
      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const errorMessageSnippet = `{
  label: "Date of Birth",
  name: "dateOfBirth",
  type: "date",
  required: true,
  errorMessage: "Please select a date"
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Date of Birth",
      name: "dateOfBirth",
      type: "date",
      required: true,
      errorMessage: "Please select a date"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Date of Birth",
  name: "dateOfBirth",
  type: "date",
  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Date of Birth",
      name: "dateOfBirth",
      type: "date",
      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  label: "Joining Date",
  name: "joiningDate",
  type: "date",

  grid: {
    md: 6,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Joining Date",
      name: "joiningDate",
      type: "date",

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
  label: "Joining Date",
  name: "joiningDate",
  type: "date",

  style: {
    borderRadius: "8px",
    borderColor: "#1976d2"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Joining Date",
      name: "joiningDate",
      type: "date",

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
  label: "Joining Date",
  name: "joiningDate",
  type: "date",

  labelStyle: {
    color: "#1976d2",
    fontWeight: "600"
  }
}`;

export const labelStyleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Joining Date",
      name: "joiningDate",
      type: "date",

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
  label: "Joining Date",
  name: "joiningDate",
  type: "date",

  defaultValue: "2024-01-15"
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Joining Date",
      name: "joiningDate",
      type: "date",
    
      defaultValue: "2024-01-15"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const sizeSnippet = `{
  label: "Joining Date",
  name: "joiningDate",
  type: "date",

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Joining Date",
      name: "joiningDate",
      type: "date",

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;
export const fullExampleSnippet = `const formData = [
  {
    label: "Employee Name",
    name: "employeeName",
    type: "text",
    required: true,
    grid: {
      md: 6,
      xs: 12
    }
  },
  {
    label: "Joining Date",
    name: "joiningDate",
    type: "date",
    required: true,
    grid: {
      md: 6,
      xs: 12
    }
  },
  {
    label: "Contract End Date",
    name: "contractEndDate",
    type: "date",
    required: true,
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
      label: "Employee Name",
      name: "employeeName",
      type: "text",
      required: true,
      grid: {
        md: 6,
        xs: 12
      }
    },
    {
      label: "Joining Date",
      name: "joiningDate",
      type: "date",
      required: true,
      grid: {
        md: 6,
        xs: 12
      }
    },
    {
      label: "Contract End Date",
      name: "contractEndDate",
      type: "date",
      required: true,
      grid: {
        md: 12,
        xs: 12
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

