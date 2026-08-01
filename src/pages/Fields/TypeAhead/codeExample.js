const countries = [
  'India',
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'Germany',
  'France',
  'Japan',
  'Brazil',
  'South Africa'
];

const skills = [
  'React',
  'JavaScript',
  'Node.js',
  'TypeScript',
  'Python',
  'CSS',
  'HTML',
  'Java',
  'Go',
  'SQL'
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || '').toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

export const basicSnippet = `const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

const formData = [
  {
    label: "Select Country",
    name: "country",
    type: "typeAhead",

    loadOptions: filterOptions(countries)
  }
];`;

export const basicFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries)
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const loadOptionsSnippet = `{
  label: "Select Skill",
  name: "skill",
  type: "typeAhead",

  loadOptions: filterOptions(skills)
}`;

export const loadOptionsFullCode = `import { Form } from 'skemvora';

const skills = [
  "React",
  "JavaScript",
  "Node.js",
  "TypeScript",
  "Python",
  "CSS",
  "HTML",
  "Java",
  "Go",
  "SQL"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Skill",
      name: "skill",
      type: "typeAhead",

      loadOptions: filterOptions(skills)
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const minSearchLengthSnippet = `{
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  minSearchLength: 2
}`;

export const minSearchLengthFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

      minSearchLength: 2
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const requiredSnippet = `{
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  required: true
}`;

export const requiredFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

      required: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const errorMessageSnippet = `{
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  required: true,

  errorMessage: "Please select a country."
}`;

export const errorMessageFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

      required: true,

      errorMessage: "Please select a country."
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const disabledSnippet = `{
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  defaultValue: "India",

  disabled: true
}`;

export const disabledFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

      defaultValue: "India",

      disabled: true
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const defaultValueSnippet = `{
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  defaultValue: "India"
}`;

export const defaultValueFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

      defaultValue: "India"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const gridSnippet = `{
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  grid: {
    md: 6,
    xs: 12
  }
}`;

export const gridFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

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
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  style: {
    borderRadius: "8px",
    borderColor: "#1976d2"
  }
}`;

export const styleFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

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
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  labelStyle: {
    color: "#1976d2",
    fontWeight: "600"
  }
}`;

export const labelStyleFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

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
  label: "Select Country",
  name: "country",
  type: "typeAhead",

  loadOptions: filterOptions(countries),

  size: "small"
}`;

export const sizeFullCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

export const fullExampleSnippet = `const formData = [
  {
    label: "Select Country",
    name: "country",
    type: "typeAhead",

    loadOptions: filterOptions(countries),

    required: true,

    errorMessage: "Please select a country.",

    minSearchLength: 1,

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
    label: "Select Skill",
    name: "skill",
    type: "typeAhead",

    loadOptions: filterOptions(skills),

    size: "small"
  }
];`;

export const fullExampleCode = `import { Form } from 'skemvora';

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Japan",
  "Brazil",
  "South Africa"
];

const skills = [
  "React",
  "JavaScript",
  "Node.js",
  "TypeScript",
  "Python",
  "CSS",
  "HTML",
  "Java",
  "Go",
  "SQL"
];

const filterOptions = (list) => (searchTerm) => {
  const term = (searchTerm || "").toLowerCase();
  return list.filter((item) =>
    item.toLowerCase().includes(term)
  );
};

function Example() {
  const formData = [
    {
      label: "Select Country",
      name: "country",
      type: "typeAhead",

      loadOptions: filterOptions(countries),

      required: true,

      errorMessage: "Please select a country.",

      minSearchLength: 1,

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
      label: "Select Skill",
      name: "skill",
      type: "typeAhead",

      loadOptions: filterOptions(skills),

      size: "small"
    }
  ];

  return <Form data={formData} />;
}

export default Example;`;

