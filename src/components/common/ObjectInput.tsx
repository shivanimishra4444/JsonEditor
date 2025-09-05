import React, { useCallback } from 'react';
import BaseInput from './BaseInput';
import { InputType, getButtonClassName, getInputTypeOptions } from './utils';

interface ObjectProperty {
  key: string;
  value: any;
  type: InputType;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
}

interface ObjectInputProps {
  properties: ObjectProperty[];
  onChange: (properties: ObjectProperty[]) => void;
  onAddProperty: () => void;
  onRemoveProperty: (key: string) => void;
  onPropertyChange: (key: string, value: any) => void;
  onKeyChange: (oldKey: string, newKey: string) => void;
  addButtonText?: string;
  removeButtonText?: string;
  className?: string;
}

const ObjectInput: React.FC<ObjectInputProps> = ({
  properties,
  onChange,
  onAddProperty,
  onRemoveProperty,
  onPropertyChange,
  onKeyChange,
  addButtonText = 'Add Property',
  removeButtonText = 'Remove',
  className = '',
}) => {
  // ✅ useCallback for event handlers to prevent unnecessary re-renders
  const handleKeyChange = useCallback((oldKey: string, newKey: string) => {
    onKeyChange(oldKey, newKey);
  }, [onKeyChange]);

  const handlePropertyChange = useCallback((key: string, value: any) => {
    onPropertyChange(key, value);
  }, [onPropertyChange]);

  const handleRemoveProperty = useCallback((key: string) => {
    onRemoveProperty(key);
  }, [onRemoveProperty]);

  const handleAddProperty = useCallback(() => {
    onAddProperty();
  }, [onAddProperty]);

  return (
    <div className={`space-y-4 ${className}`}>
      {properties.map((property, index) => (
        <div key={property.key} className="flex items-start space-x-3">
          <div className="flex-1 space-y-2">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={property.key}
                onChange={(e) => handleKeyChange(property.key, e.target.value)}
                placeholder="Property name"
                className="
                  px-3 py-2 border border-gray-300 rounded-md shadow-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  text-sm font-mono
                "
              />
              <select
                value={property.type}
                onChange={(e) => handlePropertyChange(property.key, e.target.value)}
                className="
                  px-3 py-2 border border-gray-300 rounded-md shadow-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  text-sm
                "
              >
                {getInputTypeOptions().map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            {property.label && (
              <label className="block text-sm font-medium text-gray-700">
                {property.label}
              </label>
            )}
            
            <div className="flex items-center space-x-2">
              <BaseInput
                type={property.type}
                value={property.value}
                onChange={(value) => handlePropertyChange(property.key, value)}
                placeholder={property.placeholder}
                disabled={property.disabled}
                error={property.error}
              />
              <button
                onClick={() => handleRemoveProperty(property.key)}
                disabled={properties.length === 1}
                className={properties.length === 1 ? 'opacity-50 cursor-not-allowed' : getButtonClassName('danger')}
              >
                {removeButtonText}
              </button>
            </div>
            
            {property.error && (
              <p className="text-sm text-red-600">{property.error}</p>
            )}
          </div>
        </div>
      ))}
      
      <button
        onClick={handleAddProperty}
        className={getButtonClassName('primary')}
      >
        {addButtonText}
      </button>
    </div>
  );
};

export default ObjectInput;
