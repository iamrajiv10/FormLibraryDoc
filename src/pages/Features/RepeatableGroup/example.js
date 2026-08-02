export const basicExampleData = [
  {
    type: 'repeatableGroup',
    name: 'education',
    label: 'Education',
    fields: [
      { label: 'University Name', name: 'university', type: 'text', grid: { md: 6, xs: 12 } },
      { label: 'Institute Name', name: 'institute', type: 'text', grid: { md: 6, xs: 12 } },
      { label: 'Passing Year', name: 'year', type: 'number', grid: { md: 6, xs: 12 }, required: true },
      {
        label: 'Degree Type',
        name: 'degreeType',
        type: 'select',
        options: ['Bachelors', 'Masters', 'PhD'],
        grid: { md: 6, xs: 12 }
      }
    ]
  }
];

export const addButtonPositionExampleData = [
  {
    type: 'repeatableGroup',
    name: 'education',
    label: 'Education',
    addButtonPosition: 'header-right',
    fields: [
      { label: 'University Name', name: 'university', type: 'text' },
      { label: 'Institute Name', name: 'institute', type: 'text' },
      { label: 'Passing Year', name: 'year', type: 'number' }
    ]
  }
];

export const deleteButtonPositionExampleData = [
  {
    type: 'repeatableGroup',
    name: 'education',
    label: 'Education',
    deleteButtonPosition: 'header-right',
    fields: [
      { label: 'University Name', name: 'university', type: 'text' },
      { label: 'Institute Name', name: 'institute', type: 'text' },
      { label: 'Passing Year', name: 'year', type: 'number' }
    ]
  }
];

export const gridExampleData = [
  {
    type: 'repeatableGroup',
    name: 'education',
    label: 'Education',
    addButtonPosition: 'header-right',
    deleteButtonPosition: 'header-right',
    fields: [
      { label: 'University', name: 'university', type: 'text', grid: { md: 6, xs: 12 } },
      { label: 'Year', name: 'year', type: 'number', grid: { md: 6, xs: 12 } }
    ]
  }
];

export const requiredExampleData = [
  {
    type: 'repeatableGroup',
    name: 'education',
    label: 'Education',
    fields: [
      { label: 'University', name: 'university', type: 'text', required: true },
      { label: 'Year', name: 'year', type: 'number' }
    ]
  }
];

export const initialValuesExampleData = [
  {
    type: 'repeatableGroup',
    name: 'education',
    label: 'Education',
    fields: [
      { label: 'University', name: 'university', type: 'text' },
      { label: 'Year', name: 'year', type: 'number' }
    ]
  }
];

export const fullExampleData = [
  {
    type: 'repeatableGroup',
    name: 'education',
    label: 'Education',
    addButtonPosition: 'header-right',
    deleteButtonPosition: 'header-right',
    fields: [
      { label: 'University', name: 'university', type: 'text', grid: { md: 6, xs: 12 }, required: true },
      { label: 'Institute', name: 'institute', type: 'text', grid: { md: 6, xs: 12 } },
      { label: 'Year', name: 'year', type: 'number', grid: { md: 6, xs: 12 }, required: true },
      {
        label: 'Degree Type',
        name: 'degreeType',
        type: 'select',
        options: ['Bachelors', 'Masters', 'PhD'],
        grid: { md: 6, xs: 12 }
      }
    ]
  }
];

