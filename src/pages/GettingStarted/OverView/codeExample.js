export const configurationSnippet = `import { Form } from "skemvora";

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
    label: "Country",
    name: "country",
    type: "select",
    options: ["India", "USA", "UK"]
  },
  {
    label: "Gender",
    name: "gender",
    type: "radio",
    options: ["Male", "Female"]
  }
];

function App() {
  return <Form data={formData} />;
}

export default App;`;

export const configurationFullCode = `import { Form } from "skemvora";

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
    label: "Country",
    name: "country",
    type: "select",
    options: ["India", "USA", "UK"]
  },
  {
    label: "Gender",
    name: "gender",
    type: "radio",
    options: ["Male", "Female"]
  }
];

function App() {
  return <Form data={formData} />;
}

export default App;`;

export const overviewFormData = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    required: true,
    grid: { md: 6 }
  },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    required: true,
    grid: { md: 6 }
  },
  {
    label: "Country",
    name: "country",
    type: "select",
    options: ["India", "USA", "UK"],
    grid: { md: 6 }
  },
  {
    label: "Gender",
    name: "gender",
    type: "radio",
    options: ["Male", "Female"],
    grid: { md: 6 }
  }
];

