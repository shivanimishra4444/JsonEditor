import React from 'react';
import BaseInput from './BaseInput';
import { InputType, getButtonClassName, getDefaultValue, capitalizeFirstLetter } from './utils';

interface ObjectSchema {
  key: string;
  type: InputType;
  placeholder?: string;
  label?: string;
  required?: boolean;
}

interface ObjectArrayInputProps {
  schema: ObjectSchema[];
  items: Record<string, any>[];
  onChange: (items: Record<string, any>[]) => void;
  onAddItem: () => void;
  onRemoveItem: (index: number) => void;
  onItemChange: (index: number, key: string, value: any) => void;
  addButtonText?: string;
  removeButtonText?: string;
  className?: string;
}

const ObjectArrayInput: React.FC<ObjectArrayInputProps> = ({
  schema,
  items,
  onChange,
  onAddItem,
  onRemoveItem,
  onItemChange,
  addButtonText = 'Add Object',
  removeButtonText = 'Remove',
  className = '',
}) => {
  const createEmptyItem = (): Record<string, any> => {
    const item: Record<string, any> = {};
    schema.forEach(field => {
      item[field.key] = getDefaultValue(field.type);
    });
    return item;
  };

  const handleAddItem = () => {
    const newItem = createEmptyItem();
    onChange([...items, newItem]);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  const handleItemChange = (index: number, key: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [key]: value };
    onChange(newItems);
  };

  const renderItemLabel = (index: number, item: Record<string, any>) => {
    return `Object ${index + 1}`;
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="border border-blue-200 rounded-lg p-4 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-base font-medium text-blue-800">{renderItemLabel(index, item)}</h4>
            <button
              onClick={() => handleRemoveItem(index)}
              disabled={items.length === 1}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                items.length === 1 
                  ? 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500' 
                  : 'bg-red-100 text-red-700 border border-red-300 hover:bg-red-200 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1'
              }`}
              title={items.length === 1 ? 'Cannot remove last object' : 'Remove object'}
            >
              {removeButtonText}
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {schema.map((field) => (
              <div key={field.key} className="space-y-2">
                <label className="block text-base font-medium text-gray-700">
                  {capitalizeFirstLetter(field.label || field.key)}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <BaseInput
                  type={field.type}
                  value={item[field.key] || getDefaultValue(field.type)}
                  onChange={(value) => handleItemChange(index, field.key, value)}
                  placeholder={field.placeholder}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
      
      <div className="pt-2">
        <button
          onClick={handleAddItem}
          className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-md text-sm font-medium hover:bg-blue-700 hover:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all duration-200 shadow-sm"
        >
          + {addButtonText}
        </button>
      </div>
    </div>
  );
};

export default ObjectArrayInput;
