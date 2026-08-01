export const basicSnippet = `const formData = [
  {
    type: "content",
    content: "Personal Information"
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      content: "Personal Information"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const contentSnippet = `{
  type: "content",
  content: "User Details"
}`;

export const contentFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      content: "User Details"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const variantSnippet = `{
  type: "content",
  variant: "heading",
  content: "Personal Details"
}`;

export const variantFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      variant: "heading",
      content: "Personal Details"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const textAlignSnippet = `{
  type: "content",
  content: "Welcome",
  textAlign: "center"
}`;

export const textAlignFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      content: "Welcome",
      textAlign: "center"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const styleSnippet = `{
  type: "content",
  content: "Important",
  style: {
    color: "red",
    fontSize: "20px",
    fontWeight: "bold"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      content: "Important",
      style: {
        color: "red",
        fontSize: "20px",
        fontWeight: "bold"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const classNameSnippet = `{
  type: "content",
  content: "Custom Heading",
  className: "my-heading"
}`;

export const classNameFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      content: "Custom Heading",
      className: "my-heading"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  type: "content",
  content: "Personal Information",

  grid: {
    md: 12,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      content: "Personal Information",

      grid: {
        md: 12,
        xs: 12
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const conditionSnippet = `{
  type: "content",
  content: "You selected employment",

  condition: {
    logic: "AND",
    rules: [
      {
        field: "employed",
        operator: "equals",
        value: "Yes"
      }
    ]
  }
}`;

export const conditionFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      content: "You selected employment",

      condition: {
        logic: "AND",
        rules: [
          {
            field: "employed",
            operator: "equals",
            value: "Yes"
          }
        ]
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const fieldStylingSnippet = `{
  type: "content",
  variant: "heading",
  content: "Important",
  style: {
    color: "red",
    fontSize: "20px",
    fontWeight: "bold"
  }
}`;

export const fieldStylingFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      variant: "heading",
      content: "Important",
      style: {
        color: "red",
        fontSize: "20px",
        fontWeight: "bold"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const globalStylingSnippet = `<Form
  formStyles={{
    content: {
      color: "#333"
    },
    contentHeading: {
      fontSize: "24px",
      fontWeight: "bold"
    },
    contentText: {
      fontSize: "14px"
    }
  }}
/>`;

export const globalStylingFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      variant: "heading",
      content: "Personal Details"
    }
  ];

  return (
    <Form
      data={formData}
      formStyles={{
        content: {
          color: "#333"
        },
        contentHeading: {
          fontSize: "24px",
          fontWeight: "bold"
        },
        contentText: {
          fontSize: "14px"
        }
      }}
    />
  );
}

export default Example;`;

export const fullExampleSnippet = `const formData = [
  {
    type: "content",
    variant: "heading",
    content: "Personal Details"
  },
  {
    label: "Full Name",
    name: "name",
    type: "text"
  },
  {
    type: "content",
    variant: "text",
    content: "Please enter information correctly."
  },
  {
    type: "content",
    variant: "heading",
    content: "Address Details"
  },
  {
    label: "Address",
    name: "address",
    type: "textarea"
  }
];`;

export const fullExampleCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      type: "content",
      variant: "heading",
      content: "Personal Details"
    },
    {
      label: "Full Name",
      name: "name",
      type: "text"
    },
    {
      type: "content",
      variant: "text",
      content: "Please enter information correctly."
    },
    {
      type: "content",
      variant: "heading",
      content: "Address Details"
    },
    {
      label: "Address",
      name: "address",
      type: "textarea"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

