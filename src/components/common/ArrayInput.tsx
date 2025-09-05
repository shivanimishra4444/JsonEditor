import React from 'react';
import BaseInput from './BaseInput';
import { InputType, getButtonClassName, capitalizeFirstLetter } from './utils';

interface ArrayInputItem {
  id: string;
  value: string | number;
  type: InputType;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
}

interface ArrayInputProps {
  items: ArrayInputItem[];
  onChange: (items: ArrayInputItem[]) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
  onItemChange: (id: string, value: string | number) => void;
  addButtonText?: string;
  removeButtonText?: string;
  className?: string;
}

const ArrayInput: React.FC<ArrayInputProps> = ({
  items,
  onChange,
  onAddItem,
  onRemoveItem,
  onItemChange,
  addButtonText = 'Add Item',
  removeButtonText = 'Remove',
  className = '',
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="border border-blue-200 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 p-4 shadow-sm">
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={item.id} className="p-3 bg-white rounded-lg border border-blue-100 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <label className="block text-base font-medium text-blue-800">
                  {item.label ? capitalizeFirstLetter(item.label) : `Item ${index + 1}`}
                </label>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  disabled={items.length === 1}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    items.length === 1 
                      ? 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500' 
                      : 'bg-red-100 text-red-700 border border-red-300 hover:bg-red-200 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1'
                  }`}
                  title={items.length === 1 ? 'Cannot remove last item' : 'Remove item'}
                >
                  {removeButtonText}
                </button>
              </div>
              
              <div className="w-full">
                <BaseInput
                  type={item.type}
                  value={item.value}
                  onChange={(value) => onItemChange(item.id, value)}
                  placeholder={item.placeholder}
                  disabled={item.disabled}
                  error={item.error}
                />
                {item.error && (
                  <p className="mt-1 text-sm text-red-600">{item.error}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="pt-3 mt-3 border-t border-blue-200">
          <button
            onClick={onAddItem}
            className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-md text-sm font-medium hover:bg-blue-700 hover:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all duration-200 shadow-sm"
          >
            + {addButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArrayInput;
