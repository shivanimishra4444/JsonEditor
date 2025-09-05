export type InputType = 'text' | 'textarea' | 'number' | 'email' | 'url' | 'boolean';

export const INPUT_TYPES: { value: InputType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'number', label: 'Number' },
  { value: 'email', label: 'Email' },
  { value: 'url', label: 'URL' },
  { value: 'boolean', label: 'Boolean' }
];

export const getInputTypeOptions = () => INPUT_TYPES;

export const getDefaultValue = (type: InputType): any => {
  switch (type) {
    case 'number':
      return 0;
    case 'boolean':
      return false;
    default:
      return '';
  }
};

export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const getInputClassName = (error?: string, disabled: boolean = false): string => {
  const baseClasses = `
    w-full px-3 py-2.5 border rounded-md shadow-sm text-sm
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    transition-colors duration-200
  `;
  
  const stateClasses = disabled 
    ? 'disabled:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-500'
    : 'bg-white hover:border-gray-400';
  
  const borderClasses = error 
    ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
    : 'border-gray-300';
  
  return `${baseClasses} ${stateClasses} ${borderClasses}`.trim();
};

export const getButtonClassName = (variant: 'primary' | 'secondary' | 'control' | 'file-upload' = 'primary', disabled: boolean = false): string => {
  const variantClasses = {
    primary: 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 shadow-md hover:shadow-lg focus:ring-blue-500',
    secondary: 'bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 hover:border-blue-300 hover:text-blue-700 shadow-sm hover:shadow-md focus:ring-gray-500',
    control: 'bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:border-blue-300 hover:text-blue-700 shadow-sm hover:shadow-md focus:ring-blue-500',
    'file-upload': 'bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-blue-500'
  };
  
  return variantClasses[variant] || variantClasses.primary;
};

export const getDisabledButtonClassName = (): string => {
  return 'px-3 py-2 text-sm font-medium rounded-md opacity-50 cursor-not-allowed bg-gray-400 text-white';
};
