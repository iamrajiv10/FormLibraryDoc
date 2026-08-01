/* ==========================================
   IMPORT
========================================== */

export const importSnippet = `import { ConditionalForm } from 'skemvora';`;

export const importFullCode = importSnippet;

/* ==========================================
   BASIC EXAMPLE
========================================== */

export const basicExampleSnippet = `const formData = [
  {
    label: "Are you employed?",
    name: "employed",
    type: "radio",
    options: ["Yes", "No"]
  },
  {
    label: "Company Name",
    name: "companyName",
    type: "text",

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

<ConditionalForm data={formData} />`;

export const basicExampleFullCode = `import { ConditionalForm } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Are you employed?",
      name: "employed",
      type: "radio",
      options: ["Yes", "No"]
    },
    {
      label: "Company Name",
      name: "companyName",
      type: "text",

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

  return <ConditionalForm data={formData} />;
}

export default Example;`;

/* ==========================================
   CONDITION STRUCTURE
========================================== */

export const conditionStructureSnippet = `condition: {
  logic: "AND",
  rules: [
    {
      field: "employed",
      operator: "equals",
      value: "Yes"
    }
  ]
}`;

export const conditionStructureFullCode =
  conditionStructureSnippet;

/* ==========================================
   SINGLE RULE EXAMPLE
========================================== */

export const singleRuleSnippet = `{
  field: "employmentStatus",
  operator: "equals",
  value: "Employed"
}`;

export const singleRuleFullCode =
  singleRuleSnippet;

/* ==========================================
   AND LOGIC
========================================== */

export const andLogicSnippet = `{
  label: "Company Name",
  name: "companyName",
  type: "text",

  condition: {
    logic: "AND",
    rules: [
      {
        field: "employed",
        operator: "equals",
        value: "Yes"
      },
      {
        field: "adult",
        operator: "equals",
        value: "Yes"
      }
    ]
  }
}`;

export const andLogicFullCode = `import { ConditionalForm } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Are you employed?",
      name: "employed",
      type: "radio",
      options: ["Yes", "No"]
    },
    {
      label: "Are you above 18?",
      name: "adult",
      type: "radio",
      options: ["Yes", "No"]
    },
    {
      label: "Company Name",
      name: "companyName",
      type: "text",

      condition: {
        logic: "AND",
        rules: [
          {
            field: "employed",
            operator: "equals",
            value: "Yes"
          },
          {
            field: "adult",
            operator: "equals",
            value: "Yes"
          }
        ]
      }
    }
  ];

  return <ConditionalForm data={formData} />;
}

export default Example;`;

/* ==========================================
   OR LOGIC
========================================== */

export const orLogicSnippet = `{
  label: "Describe your current occupation",
  name: "occupationDetails",
  type: "textarea",

  condition: {
    logic: "OR",
    rules: [
      {
        field: "student",
        operator: "equals",
        value: "Yes"
      },
      {
        field: "employee",
        operator: "equals",
        value: "Yes"
      }
    ]
  }
}`;

export const orLogicFullCode = `import { ConditionalForm } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Are you a student?",
      name: "student",
      type: "radio",
      options: ["Yes", "No"]
    },
    {
      label: "Are you an employee?",
      name: "employee",
      type: "radio",
      options: ["Yes", "No"]
    },
    {
      label: "Describe your current occupation",
      name: "occupationDetails",
      type: "textarea",

      condition: {
        logic: "OR",
        rules: [
          {
            field: "student",
            operator: "equals",
            value: "Yes"
          },
          {
            field: "employee",
            operator: "equals",
            value: "Yes"
          }
        ]
      }
    }
  ];

  return <ConditionalForm data={formData} />;
}

export default Example;`;

/* ==========================================
   CHECKBOX GROUP FIELD
========================================== */

export const checkboxGroupFieldSnippet = `{
  label: "Skills",
  name: "skills",
  type: "checkboxGroup",

  options: [
    "React",
    "Node.js",
    "Python"
  ]
}`;

export const checkboxGroupFieldFullCode =
  checkboxGroupFieldSnippet;

/* ==========================================
   CHECKBOX CONDITION
========================================== */

export const checkboxConditionSnippet = `{
  label: "Years of React Experience",
  name: "reactExperience",
  type: "number",

  condition: {
    logic: "AND",
    rules: [
      {
        field: "skills",
        operator: "includes",
        value: "React"
      }
    ]
  }
}`;

export const checkboxConditionFullCode = `import { ConditionalForm } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Skills",
      name: "skills",
      type: "checkboxGroup",

      options: [
        "React",
        "Node.js",
        "Python"
      ]
    },
    {
      label: "Years of React Experience",
      name: "reactExperience",
      type: "number",

      condition: {
        logic: "AND",
        rules: [
          {
            field: "skills",
            operator: "includes",
            value: "React"
          }
        ]
      }
    }
  ];

  return <ConditionalForm data={formData} />;
}

export default Example;`;

/* ==========================================
   MULTIPLE CHECKBOX CONDITIONS
========================================== */

export const multipleCheckboxSnippet = `{
  label: "Please provide additional details",
  name: "details",
  type: "textarea",

  condition: {
    logic: "AND",
    rules: [
      {
        field: "skills",
        operator: "includes",
        value: "React"
      },
      {
        field: "skills",
        operator: "includes",
        value: "Node.js"
      }
    ]
  }
}`;

export const multipleCheckboxFullCode = `import { ConditionalForm } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Skills",
      name: "skills",
      type: "checkboxGroup",

      options: [
        "React",
        "Node.js",
        "Python"
      ]
    },
    {
      label: "Please provide additional details",
      name: "details",
      type: "textarea",

      condition: {
        logic: "AND",
        rules: [
          {
            field: "skills",
            operator: "includes",
            value: "React"
          },
          {
            field: "skills",
            operator: "includes",
            value: "Node.js"
          }
        ]
      }
    }
  ];

  return <ConditionalForm data={formData} />;
}

export default Example;`;

/* ==========================================
   GRID LAYOUT
========================================== */

export const gridLayoutSnippet = `{
  label: "Employment Status",
  name: "employed",
  type: "radio",
  options: ["Yes", "No"],

  grid: {
    md: 6,
    xs: 12
  }
}

{
  label: "Preferred Notice Period",
  name: "noticePeriod",
  type: "select",
  options: ["Immediate", "15 Days", "30 Days", "60 Days"],

  grid: {
    md: 6,
    xs: 12
  },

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

export const gridLayoutFullCode = `import { ConditionalForm } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Employment Status",
      name: "employed",
      type: "radio",
      options: ["Yes", "No"],

      grid: {
        md: 6,
        xs: 12
      }
    },
    {
      label: "Preferred Notice Period",
      name: "noticePeriod",
      type: "select",
      options: ["Immediate", "15 Days", "30 Days", "60 Days"],

      grid: {
        md: 6,
        xs: 12
      },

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

  return <ConditionalForm data={formData} />;
}

export default Example;`;

/* ==========================================
   VALIDATION
========================================== */

export const validationSnippet = `{
  label: "Company Name",
  name: "companyName",
  type: "text",
  required: true,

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

export const validationFullCode = `import { ConditionalForm } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Are you employed?",
      name: "employed",
      type: "radio",
      options: ["Yes", "No"]
    },
    {
      label: "Company Name",
      name: "companyName",
      type: "text",
      required: true,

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

  return <ConditionalForm data={formData} />;
}

export default Example;`;

/* ==========================================
   INITIAL VALUES
========================================== */

export const initialValueSnippet = `<ConditionalForm
  data={formData}
  initialValues={{
    employed: "Yes",
    companyName: "OpenAI"
  }}
/>`;

export const initialValueFullCode = `import { ConditionalForm } from 'skemvora';

function Example() {
  const formData = [
    {
      label: "Employment Status",
      name: "employed",
      type: "radio",
      options: ["Yes", "No"]
    },
    {
      label: "Company Name",
      name: "companyName",
      type: "text",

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

  return (
    <ConditionalForm
      data={formData}
      initialValues={{
        employed: "Yes",
        companyName: "OpenAI"
      }}
    />
  );
}

export default Example;`;

/* ==========================================
   VISIBLE FIELD VALIDATION
========================================== */

export const validationExplanationSnippet = `If the field is hidden,
validation is skipped.

If the field becomes visible,
validation is automatically enforced.`;

export const validationExplanationFullCode =
  validationExplanationSnippet;

/* ==========================================
   FEATURE COMBINATION EXAMPLES
========================================== */

export const conditionalValidationSnippet = `{
  label: "Company Name",
  name: "companyName",
  type: "text",
  required: true,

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

export const conditionalValidationFullCode =
  conditionalValidationSnippet;

export const conditionalGridSnippet = `{
  label: "Company Name",
  name: "companyName",
  type: "text",

  grid: {
    md: 6,
    xs: 12
  },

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

export const conditionalGridFullCode =
  conditionalGridSnippet;

export const conditionalInitialValueSnippet = `{
  label: "Company Name",
  name: "companyName",
  type: "text",
  defaultValue: "OpenAI",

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

export const conditionalInitialValueFullCode =
  conditionalInitialValueSnippet;

/* ==========================================
   DEPENDENCY CHAIN EXAMPLE
========================================== */

export const dependencyChainSnippet = `Field A controls Field B

Field B controls Field C

Field C controls Field D`;

export const dependencyChainFullCode =
  dependencyChainSnippet;

