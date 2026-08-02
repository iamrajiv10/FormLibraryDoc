export const basicSnippet = `{
  type: "repeatableGroup",
  name: "education",
  label: "Education",
  fields: [
    { label: "University Name", name: "university", type: "text" },
    { label: "Institute Name", name: "institute", type: "text" },
    { label: "Passing Year", name: "year", type: "number" }
  ]
}`;

export const basicFullCode = `import { Form } from 'skemvora';


const formData = [
  {
    type: "repeatableGroup",
    name: "education",
    label: "Education",
    fields: [
      { label: "University Name", name: "university", type: "text" },
      { label: "Institute Name", name: "institute", type: "text" },
      { label: "Passing Year", name: "year", type: "number" }
    ]
  }
];

function Example() {
  return <Form data={formData} />;
}

export default Example;`;

export const addButtonPositionSnippet = `{
  type: "repeatableGroup",
  name: "education",
  label: "Education",
  addButtonPosition: "header-right",
  fields: [
    { label: "University Name", name: "university", type: "text" },
    { label: "Institute Name", name: "institute", type: "text" },
    { label: "Passing Year", name: "year", type: "number" }
  ]
}`;

export const addButtonPositionFullCode = `import { Form } from 'skemvora';


const formData = [
  {
    type: "repeatableGroup",
    name: "education",
    label: "Education",
    addButtonPosition: "header-right",
    fields: [
      { label: "University Name", name: "university", type: "text" },
      { label: "Institute Name", name: "institute", type: "text" },
      { label: "Passing Year", name: "year", type: "number" }
    ]
  }
];

function Example() {
  return <Form data={formData} />;
}

export default Example;`;

export const deleteButtonPositionSnippet = `{
  type: "repeatableGroup",
  name: "education",
  label: "Education",
  deleteButtonPosition: "header-right",
  fields: [
    { label: "University Name", name: "university", type: "text" },
    { label: "Institute Name", name: "institute", type: "text" },
    { label: "Passing Year", name: "year", type: "number" }
  ]
}`;

export const deleteButtonPositionFullCode = `import { Form } from 'skemvora';


const formData = [
  {
    type: "repeatableGroup",
    name: "education",
    label: "Education",
    deleteButtonPosition: "header-right",
    fields: [
      { label: "University Name", name: "university", type: "text" },
      { label: "Institute Name", name: "institute", type: "text" },
      { label: "Passing Year", name: "year", type: "number" }
    ]
  }
];

function Example() {
  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `fields: [
  {
    label: "University",
    name: "university",
    type: "text",
    grid: { md: 6, xs: 12 }
  },
  {
    label: "Year",
    name: "year",
    type: "number",
    grid: { md: 6, xs: 12 }
  }
]`;

export const gridFullCode = `import { Form } from 'skemvora';


const formData = [
  {
    type: "repeatableGroup",
    name: "education",
    label: "Education",
    fields: [
      {
        label: "University",
        name: "university",
        type: "text",
        grid: { md: 6, xs: 12 }
      },
      {
        label: "Year",
        name: "year",
        type: "number",
        grid: { md: 6, xs: 12 }
      }
    ]
  }
];

function Example() {
  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "University",
  name: "university",
  type: "text",
  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


const formData = [
  {
    type: "repeatableGroup",
    name: "education",
    label: "Education",
    fields: [
      {
        label: "University",
        name: "university",
        type: "text",
        required: true
      },
      { label: "Year", name: "year", type: "number" }
    ]
  }
];

function Example() {
  return <Form data={formData} />;
}

export default Example;`;

export const initialValuesSnippet = `<Form
  data={formData}
  initialValues={{
    education: [
      { university: "ABC University", year: 2024 },
      { university: "XYZ University", year: 2022 }
    ]
  }}
/>`;

export const initialValuesFullCode = `import { Form } from 'skemvora';


const formData = [
  {
    type: "repeatableGroup",
    name: "education",
    label: "Education",
    fields: [
      { label: "University", name: "university", type: "text" },
      { label: "Year", name: "year", type: "number" }
    ]
  }
];

function Example() {
  return (
    <Form
      data={formData}
      initialValues={{
        education: [
          { university: "ABC University", year: 2024 },
          { university: "XYZ University", year: 2022 }
        ]
      }}
    />
  );
}

export default Example;`;

export const fullExampleSnippet = `const formData = [
  {
    type: "repeatableGroup",
    name: "education",
    label: "Education",
    addButtonPosition: "header-right",
    deleteButtonPosition: "header-right",
    fields: [
      { label: "University", name: "university", type: "text", grid: { md: 6, xs: 12 }, required: true },
      { label: "Institute", name: "institute", type: "text", grid: { md: 6, xs: 12 } },
      { label: "Year", name: "year", type: "number", grid: { md: 6, xs: 12 }, required: true },
      { label: "Degree Type", name: "degreeType", type: "select", options: ["Bachelors", "Masters", "PhD"], grid: { md: 6, xs: 12 } }
    ]
  }
];`;

export const fullExampleCode = `import { Form } from 'skemvora';


const formData = [
  {
    type: "repeatableGroup",
    name: "education",
    label: "Education",
    addButtonPosition: "header-right",
    deleteButtonPosition: "header-right",
    fields: [
      { label: "University", name: "university", type: "text", grid: { md: 6, xs: 12 }, required: true },
      { label: "Institute", name: "institute", type: "text", grid: { md: 6, xs: 12 } },
      { label: "Year", name: "year", type: "number", grid: { md: 6, xs: 12 }, required: true },
      { label: "Degree Type", name: "degreeType", type: "select", options: ["Bachelors", "Masters", "PhD"], grid: { md: 6, xs: 12 } }
    ]
  }
];

function Example() {
  return <Form data={formData} />;
}

export default Example;`;
