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

export const basicExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries)
  }
];

export const loadOptionsExampleData = [
  {
    label: 'Select Skill',
    name: 'skill',
    type: 'typeAhead',
    loadOptions: filterOptions(skills)
  }
];

export const minSearchLengthExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    minSearchLength: 2
  }
];

export const requiredExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    required: true
  }
];

export const errorMessageExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    required: true,
    errorMessage: 'Please select a country.'
  }
];

export const disabledExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    defaultValue: 'India',
    disabled: true
  }
];

export const defaultValueExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    defaultValue: 'India'
  }
];

export const gridExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    grid: {
      md: 6,
      xs: 12
    }
  }
];

export const styleExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    style: {
      borderRadius: '8px',
      borderColor: '#1976d2'
    }
  }
];

export const labelStyleExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    labelStyle: {
      color: '#1976d2',
      fontWeight: '600'
    }
  }
];

export const sizeExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    size: 'small'
  }
];

export const fullExampleData = [
  {
    label: 'Select Country',
    name: 'country',
    type: 'typeAhead',
    loadOptions: filterOptions(countries),
    required: true,
    errorMessage: 'Please select a country.',
    minSearchLength: 1,
    style: {
      borderRadius: '8px'
    },
    labelStyle: {
      color: '#1976d2',
      fontWeight: '600'
    },
    grid: {
      md: 6,
      xs: 12
    }
  },
  {
    label: 'Select Skill',
    name: 'skill',
    type: 'typeAhead',
    loadOptions: filterOptions(skills),
    size: 'small'
  }
];

