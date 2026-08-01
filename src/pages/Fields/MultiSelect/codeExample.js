export const basicSnippet = `const formData = [
  {
    label: "Select Skills",
    name: "skills",
    type: "multiSelect",

    options: [
      "React",
      "JavaScript",
      "Node.js",
      "CSS"
    ]
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "JavaScript",
        "Node.js",
        "CSS"
      ]
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const optionsSnippet = `{
  label: "Select Interests",
  name: "interests",
  type: "multiSelect",

  options: [
    "Coding",
    "Design",
    "Marketing"
  ]
}`;

export const optionsFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Interests",
      name: "interests",
      type: "multiSelect",

      options: [
        "Coding",
        "Design",
        "Marketing"
      ]
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const searchableSnippet = `{
  label: "Select Skills",
  name: "skills",
  type: "multiSelect",

  options: [
    "React",
    "JavaScript",
    "Node.js",
    "CSS"
  ],

  searchable: true
}`;

export const searchableFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "JavaScript",
        "Node.js",
        "CSS"
      ],

      searchable: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const maxSelectionSnippet = `{
  label: "Select Skills",
  name: "skills",
  type: "multiSelect",

  options: [
    "React",
    "JavaScript",
    "Node.js",
    "CSS"
  ],

  searchable: true,

  maxSelection: 2
}`;

export const maxSelectionFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "JavaScript",
        "Node.js",
        "CSS"
      ],

      searchable: true,

      maxSelection: 2
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Skills",
  name: "skills",
  type: "multiSelect",

  options: [
    "React",
    "Node.js"
  ],

  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "Node.js"
      ],

      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const errorMessageSnippet = `{
  label: "Skills",
  name: "skills",
  type: "multiSelect",

  options: [
    "React",
    "Node.js"
  ],

  required: true,

  errorMessage: "Please select at least one skill."
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "Node.js"
      ],

      required: true,

      errorMessage: "Please select at least one skill."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Skills",
  name: "skills",
  type: "multiSelect",

  options: [
    "React",
    "Node.js"
  ],

  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "Node.js"
      ],

      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  label: "Select Skills",
  name: "skills",
  type: "multiSelect",

  options: [
    "React",
    "JavaScript",
    "Node.js",
    "CSS"
  ],

  grid: {
    md: 6,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "JavaScript",
        "Node.js",
        "CSS"
      ],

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
  label: "Select Skills",
  name: "skills",
  type: "multiSelect",

  options: [
    "React",
    "JavaScript",
    "Node.js",
    "CSS"
  ],

  style: {
    borderRadius: "8px",
    borderColor: "#1976d2"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "JavaScript",
        "Node.js",
        "CSS"
      ],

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
  label: "Select Skills",
  name: "skills",
  type: "multiSelect",

  options: [
    "React",
    "JavaScript",
    "Node.js",
    "CSS"
  ],

  labelStyle: {
    color: "#1976d2",
    fontWeight: "600"
  }
}`;

export const labelStyleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "JavaScript",
        "Node.js",
        "CSS"
      ],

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
  label: "Select Skills",
  name: "skills",
  type: "multiSelect",
    options: ["React", "JavaScript", "Node.js", "CSS"],

  defaultValue: ["React", "Node.js"]
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Skills",
      name: "skills",
      type: "multiSelect",
        options: ["React", "JavaScript", "Node.js", "CSS"],
    
      defaultValue: ["React", "Node.js"]
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const sizeSnippet = `{
  label: "Select Skills",
  name: "skills",
  type: "multiSelect",
    options: ["React", "JavaScript", "Node.js", "CSS"],

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Select Skills",
      name: "skills",
      type: "multiSelect",
    options: ["React", "JavaScript", "Node.js", "CSS"],

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;
export const fullExampleSnippet = `const formData = [
  {
    label: "Skills",
    name: "skills",
    type: "multiSelect",

    options: [
      "React",
      "JavaScript",
      "Node.js"
    ],

    searchable: true,

    maxSelection: 3,

    required: true
  },
  {
    label: "Languages",
    name: "languages",
    type: "multiSelect",

    options: [
      "English",
      "Hindi",
      "Spanish"
    ],

    searchable: true
  }
];`;

export const fullExampleCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Skills",
      name: "skills",
      type: "multiSelect",

      options: [
        "React",
        "JavaScript",
        "Node.js"
      ],

      searchable: true,

      maxSelection: 3,

      required: true
    },
    {
      label: "Languages",
      name: "languages",
      type: "multiSelect",

      options: [
        "English",
        "Hindi",
        "Spanish"
      ],

      searchable: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

