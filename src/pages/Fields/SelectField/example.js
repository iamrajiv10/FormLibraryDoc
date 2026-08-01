export const basicExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada']
  }
];

export const requiredExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],
    required: true
  }
];

export const errorMessageExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],
    required: true,
    errorMessage: 'Please select your country.'
  }
];

export const disabledExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],
    disabled: true
  }
];

export const gridExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],
    grid: {
      md: 12,
      xs: 12
    }
  }
];

export const styleExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],
    style: {
      borderColor: '#1976d2',
      borderRadius: '8px'
    }
  }
];

export const labelStyleExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],
    labelStyle: {
      color: '#1976d2',
      fontWeight: '600'
    }
  }
];

export const defaultValueExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],
    defaultValue: 'India'
  }
];

export const sizeExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],
    size: 'small'
  }
];

export const fullExampleData = [
  {
    label: 'Country',
    name: 'country',
    type: 'select',
    options: ['India', 'USA', 'Canada'],

    required: true,

    errorMessage: 'Please select your country.',

    style: {
      borderRadius: '8px'
    },

    labelStyle: {
      color: '#1976d2'
    },

    grid: {
      md: 12,
      xs: 12
    }
  }
];

