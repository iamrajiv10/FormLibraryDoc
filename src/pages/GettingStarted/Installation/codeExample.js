export const npmInstallSnippet = `npm install skemvora`;

export const npmInstallFullCode = `npm install skemvora`;

export const yarnInstallSnippet = `yarn add skemvora`;

export const yarnInstallFullCode = `yarn add skemvora`;

export const verifyImportSnippet = `import { Form } from "skemvora";`;

export const verifyImportFullCode = `import { Form } from "skemvora";`;

export const firstFormConfigSnippet = `const formData = [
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
  }
];`;

export const firstFormConfigFullCode = firstFormConfigSnippet;

export const firstFormRenderSnippet = `import { Form } from "skemvora";

function App() {
  return (
    <Form
      data={formData}
    />
  );
}

export default App;`;

export const firstFormRenderFullCode = firstFormRenderSnippet;

export const conditionalFormSnippet = `import { ConditionalForm } from "skemvora";`;

export const conditionalFormFullCode = conditionalFormSnippet;

export const localInstallationSnippet = `{
  "dependencies": {
    "skemvora": "file:../path-to-skemvora"
  }
}`;

export const localInstallationFullCode = localInstallationSnippet;

export const reinstallSnippet = `npm install`;

export const reinstallFullCode = reinstallSnippet;

export const moduleNotFoundSnippet = `Cannot resolve 'skemvora'`;

export const moduleNotFoundFullCode = moduleNotFoundSnippet;