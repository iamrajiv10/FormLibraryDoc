export const basicExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider'
  }
];

export const minMaxExampleData = [
  {
    label: 'Price Range',
    name: 'price',
    type: 'slider',
    min: 100,
    max: 1000
  }
];

export const stepExampleData = [
  {
    label: 'Rating',
    name: 'rating',
    type: 'slider',
    min: 1,
    max: 5,
    step: 0.5
  }
];

export const requiredExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider',
    required: true
  }
];

export const errorMessageExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider',
    required: true,
    errorMessage: 'Please set the volume.'
  }
];

export const disabledExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider',
    defaultValue: 50,
    disabled: true
  }
];

export const defaultValueExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider',
    defaultValue: 60
  }
];

export const gridExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider',
    grid: {
      md: 6,
      xs: 12
    }
  }
];

export const styleExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider',
    style: {
      borderRadius: '8px',
      borderColor: '#1976d2'
    }
  }
];

export const labelStyleExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider',
    labelStyle: {
      color: '#1976d2',
      fontWeight: '600'
    }
  }
];

export const sizeExampleData = [
  {
    label: 'Volume',
    name: 'volume',
    type: 'slider',
    size: 'small'
  }
];

export const fullExampleData = [
  {
    label: 'Price Range',
    name: 'price',
    type: 'slider',
    min: 100,
    max: 1000,
    step: 50,
    defaultValue: 400,
    required: true,
    errorMessage: 'Please select a price.',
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
    label: 'Rating',
    name: 'rating',
    type: 'slider',
    min: 1,
    max: 5,
    step: 0.5,
    defaultValue: 3.5,
    size: 'small'
  }
];

