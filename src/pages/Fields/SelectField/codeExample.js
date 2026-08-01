export const basicSnippet = `const formData = [
  {
    label: "Country",
    name: "country",
    type: "select",
    options: [
      "India",
      "USA",
      "Canada"
    ]
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ]
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const optionSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ]
}`;

export const optionFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ]
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const errorMessageSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  required: true,

  errorMessage: "Please select your country."
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      required: true,
      errorMessage: "Please select your country."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  grid: {
    md: 12,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      grid: {
        md: 12,
        xs: 12
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const styleSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  style: {
    borderColor: "#1976d2",
    borderRadius: "8px"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      style: {
        borderColor: "#1976d2",
        borderRadius: "8px"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const labelStyleSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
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
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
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

export const fieldStylingSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  style: {
    borderRadius: "10px",
    padding: "12px"
  }
}`;

export const fieldStylingFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      style: {
        borderRadius: "10px",
        padding: "12px"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const labelStylingSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  labelStyle: {
    color: "#1565c0",
    fontWeight: "bold"
  }
}`;

export const labelStylingFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      labelStyle: {
        color: "#1565c0",
        fontWeight: "bold"
      }
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const validationSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  required: true
}`;

export const validationFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const customValidationSnippet = `{
  label: "Country",
  name: "country",
  type: "select",

  options: [
    "India",
    "USA",
    "Canada"
  ],

  required: true,

  errorMessage: "Country is required."
}`;

export const customValidationFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
      options: [
        "India",
        "USA",
        "Canada"
      ],
      required: true,
      errorMessage: "Country is required."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;


export const defaultValueSnippet = `{
  label: "Country",
  name: "country",
  type: "select",
    options: ["India", "USA", "Canada"],

  defaultValue: "India"
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
        options: ["India", "USA", "Canada"],
    
      defaultValue: "India"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const sizeSnippet = `{
  label: "Country",
  name: "country",
  type: "select",
    options: ["India", "USA", "Canada"],

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';


function Example() {
  const formData = [
    {
      label: "Country",
      name: "country",
      type: "select",
    options: ["India", "USA", "Canada"],

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;
export const fullExampleSnippet = `const formData = [
  {
    label: "Country",
    name: "country",
    type: "select",

    options: [
      "India",
      "USA",
      "Canada"
    ],

    required: true,

    errorMessage: "Please select a country.",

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
      label: "Country",
      name: "country",
      type: "select",

      options: [
        "India",
        "USA",
        "Canada"
      ],

      required: true,

      errorMessage: "Please select a country.",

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

