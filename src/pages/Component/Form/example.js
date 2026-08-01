export const basicFormData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    required: true
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email',
    required: true
  },
  {
    label: 'Password',
    name: 'password',
    type: 'password',
    required: true
  },
  {
    label: 'Gender',
    name: 'gender',
    type: 'radio',
    options: ['Male', 'Female']
  }
];

export const validationFormData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    required: true
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email',
    required: true,
    errorMessage: 'Please enter your email.'
  }
];

export const initialValuesFormData = [
  {
    label: 'First Name',
    name: 'firstName',
    type: 'text',
    required: true
  },
  {
    label: 'Country',
    name: 'country',
    type: 'text',
    defaultValue: 'India'
  },
  {
    label: 'Email',
    name: 'email',
    type: 'email',
    required: true
  }
];

export const disabledFieldsFormData = [
  {
    label: 'User ID',
    name: 'userId',
    type: 'text',
    defaultValue: 'USR-12345',
    disabled: true
  },
  {
    label: 'Account Type',
    name: 'accType',
    type: 'select',
    options: ['Free', 'Pro', 'Enterprise'],
    defaultValue: 'Pro',
    disabled: true
  },
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    required: true
  }
];

export const gridFormData = [
  {
    label: 'First Name',
    name: 'firstName',
    type: 'text',
    required: true,
    grid: { md: 6, xs: 12 }
  },
  {
    label: 'Last Name',
    name: 'lastName',
    type: 'text',
    required: true,
    grid: { md: 6, xs: 12 }
  },
  {
    label: 'Email',
    name: 'email',
    type: 'email',
    required: true,
    grid: { md: 12, xs: 12 }
  }
];

export const styledFormData = [
  {
    label: 'Full Name',
    name: 'fullName',
    type: 'text',
    required: true
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email',
    required: true,
    style: {
      borderColor: 'green'
    },
    labelStyle: {
      color: 'green'
    }
  }
];

export const buttonsFormData = [
  {
    label: 'Email',
    name: 'email',
    type: 'email',
    required: true
  }
];

export const initialFormValues = {
  firstName: 'John',
  email: 'john@example.com'
};

