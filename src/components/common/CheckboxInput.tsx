import React from 'react';

interface CheckboxInputProps {
  value: boolean;
  onChange: (value: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
  description?: string;
}

const CheckboxInput: React.FC<CheckboxInputProps> = ({
  value,
  onChange,
  label,
  disabled = false,
  className = '',
  description,
}) => {
  return (
    <div className={`flex items-start space-x-3 ${className}`}>
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="
          mt-1 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded 
          focus:ring-blue-500 focus:ring-2
          disabled:opacity-50 disabled:cursor-not-allowed
        "
      />
      <div className="flex-1">
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>
    </div>
  );
};

export default CheckboxInput;
