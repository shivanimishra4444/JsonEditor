import React, { useCallback, useMemo } from 'react';
import TextInput from '../common/TextInput';
import ArrayInput from '../common/ArrayInput';
import ObjectArrayInput from '../common/ObjectArrayInput';
import { capitalizeFirstLetter } from '../common/utils';

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

interface JsonVisualizerProps {
  data: JsonValue;
  path: string[];
  onChange: (path: string[], value: JsonValue) => void;
  className?: string;
}

const JsonVisualizer: React.FC<JsonVisualizerProps> = ({
  data,
  path,
  onChange,
  className = '',
}) => {
  // ✅ useCallback for the onChange prop to prevent unnecessary re-renders
  const memoizedOnChange = useCallback((currentPath: string[], value: JsonValue) => {
    onChange(currentPath, value);
  }, [onChange]);

  const isArrayOfObjects = (value: any[]): boolean => {
    return value.length > 0 && typeof value[0] === 'object' && !Array.isArray(value[0]);
  };

  // ✅ useMemo for schema generation - expensive operation that runs multiple times
  const generateSchemaFromObject = useMemo(() => {
    return (obj: any) => {
      return Object.keys(obj).map(key => ({
        key,
        type: (() => {
          const value = obj[key];
          if (typeof value === 'number') return 'number';
          if (typeof value === 'boolean') return 'boolean';
          if (typeof value === 'string') {
            if (value.startsWith('http')) return 'url';
            if (value.includes('\n') || value.length > 100) return 'textarea';
            return 'text';
          }
          return 'text';
        })() as 'text' | 'textarea' | 'number' | 'boolean' | 'url',
        label: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
        placeholder: `Enter ${key}`
      }));
    };
  }, []);

  const getArrayLabel = (fieldName: string, index: number, item: any): string => {
    // Try to find a meaningful identifier in the object
    const possibleIdentifiers = ['name', 'title', 'company', 'position', 'key', 'id'];
    
    for (const identifier of possibleIdentifiers) {
      if (item[identifier] && typeof item[identifier] === 'string') {
        return `${fieldName}: ${item[identifier]}`;
      }
    }
    
    // Fallback to field name with index
    return `${fieldName} ${index + 1}`;
  };

  const renderValue = (value: JsonValue, currentPath: string[]) => {
    const fieldName = currentPath[currentPath.length - 1] || 'root';

    if (typeof value === 'string') {
      return (
        <TextInput
          value={value}
          onChange={(newValue) => memoizedOnChange(currentPath, newValue)}
          label={fieldName}
        />
      );
    }

    if (typeof value === 'number') {
      return (
        <TextInput
          value={String(value)}
          onChange={(newValue) => {
            const numValue = Number(newValue);
            if (!isNaN(numValue)) {
              memoizedOnChange(currentPath, numValue);
            }
          }}
          label={fieldName}
        />
      );
    }

    if (typeof value === 'boolean') {
      return (
        <div className="flex items-center space-x-3">
          <label className="text-sm font-medium text-gray-700">{capitalizeFirstLetter(fieldName)}</label>
          <select
            value={String(value)}
            onChange={(e) => memoizedOnChange(currentPath, e.target.value === 'true')}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="true">True</option>
            <option value="false">False</option>
          </select>
        </div>
      );
    }

    if (value === null) {
      return (
        <div className="flex items-center space-x-3">
          <label className="text-sm font-medium text-gray-700">{capitalizeFirstLetter(fieldName)}</label>
          <span className="px-3 py-2 text-gray-500 bg-gray-100 rounded-md">null</span>
        </div>
      );
    }

    if (Array.isArray(value)) {
      // Handle arrays of objects
      if (isArrayOfObjects(value)) {
        const schema = generateSchemaFromObject(value[0]);
        return (
                  <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">{capitalizeFirstLetter(fieldName)}</label>
          <ObjectArrayInput
              schema={schema}
              items={value as Record<string, any>[]}
              onChange={(newItems) => memoizedOnChange(currentPath, newItems)}
              onAddItem={() => {
                const newItem = schema.reduce((acc: any, field: any) => {
                  acc[field.key] = field.type === 'number' ? 0 : field.type === 'boolean' ? false : '';
                  return acc;
                }, {} as any);
                memoizedOnChange(currentPath, [...value, newItem]);
              }}
              onRemoveItem={(index) => {
                const newArray = value.filter((_, i) => i !== index);
                memoizedOnChange(currentPath, newArray);
              }}
              onItemChange={(index, key, newValue) => {
                const newArray = [...value];
                if (Array.isArray(newArray) && typeof newArray[index] === 'object' && newArray[index] !== null) {
                  (newArray[index] as any)[key] = newValue;
                  memoizedOnChange(currentPath, newArray);
                }
              }}
            />
          </div>
        );
      }

      // Handle simple arrays (strings, numbers)
      const arrayItems = useMemo(() => {
        return value.map((item, index) => ({
          id: String(index),
          value: String(item),
          type: (typeof item === 'number' ? 'number' : 'text') as 'text' | 'number',
          label: `Item ${index + 1}`,
        }));
      }, [value]);

      return (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">{capitalizeFirstLetter(fieldName)}</label>
          <ArrayInput
            items={arrayItems}
            onChange={(items) => {
              const newArray = items.map(item => 
                item.type === 'number' ? Number(item.value) : item.value
              );
              memoizedOnChange(currentPath, newArray);
            }}
            onAddItem={() => {
              const newArray = [...value, ''];
              memoizedOnChange(currentPath, newArray);
            }}
            onRemoveItem={(id) => {
              const index = Number(id);
              const newArray = value.filter((_, i) => i !== index);
              memoizedOnChange(currentPath, newArray);
            }}
            onItemChange={(id, newValue) => {
              const index = Number(id);
              const newArray = [...value];
              newArray[index] = newValue;
              memoizedOnChange(currentPath, newArray);
            }}
          />
        </div>
      );
    }

    if (typeof value === 'object') {
      return (
        <div className="space-y-4 border-l-2 border-gray-200 pl-4">
          <label className="block text-sm font-medium text-gray-700">{capitalizeFirstLetter(fieldName)}</label>
          {Object.keys(value).map((key) => (
            <div key={key}>
              <JsonVisualizer
                data={value[key]}
                path={[...currentPath, key]}
                onChange={memoizedOnChange}
              />
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {renderValue(data, path)}
    </div>
  );
};

export default JsonVisualizer;
