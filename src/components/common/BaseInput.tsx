import React from 'react';
import { InputType, getInputClassName, capitalizeFirstLetter } from './utils';
import CheckboxInput from './CheckboxInput';

interface BaseInputProps {
  type: InputType;
  value: any;
  onChange: (value: any) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
  rows?: number;
  label?: string;
}

const BaseInput: React.FC<BaseInputProps> = ({
  type,
  value,
  onChange,
  placeholder = '',
  disabled = false,
  error,
  className = '',
  rows = 3,
  label,
}) => {
  const inputClassName = getInputClassName(error, disabled);
  const finalClassName = className || inputClassName;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let newValue: any = e.target.value;
    
    if (type === 'number') {
      newValue = Number(e.target.value);
    }
    
    onChange(newValue);
  };

  switch (type) {
    case 'textarea':
      return (
        <div className="space-y-2">
          {label && (
            <label className="block text-sm font-medium text-gray-700">
              {capitalizeFirstLetter(label)}
            </label>
          )}
          <textarea
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            rows={rows}
            className={`${finalClassName} resize-vertical`}
          />
        </div>
      );
      
    case 'number':
      return (
        <div className="space-y-2">
          {label && (
            <label className="block text-sm font-medium text-gray-700">
              {capitalizeFirstLetter(label)}
            </label>
          )}
          <input
            type="number"
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className={finalClassName}
          />
        </div>
      );
      
    case 'email':
      return (
        <div className="space-y-2">
          {label && (
            <label className="block text-sm font-medium text-gray-700">
              {capitalizeFirstLetter(label)}
            </label>
          )}
          <input
            type="email"
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className={finalClassName}
          />
        </div>
      );
      
    case 'url':
      return (
        <div className="space-y-2">
          {label && (
            <label className="block text-sm font-medium text-gray-700">
              {capitalizeFirstLetter(label)}
            </label>
          )}
          <input
            type="url"
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className={finalClassName}
          />
        </div>
      );
      
    case 'boolean':
      return (
        <CheckboxInput
          value={Boolean(value)}
          onChange={onChange}
          label={label}
          disabled={disabled}
          className={className}
        />
      );
      
    default:
      return (
        <div className="space-y-2">
          {label && (
            <label className="block text-sm font-medium text-gray-700">
              {capitalizeFirstLetter(label)}
            </label>
          )}
          <input
            type="text"
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className={finalClassName}
          />
        </div>
      );
  }
};

export default BaseInput;
