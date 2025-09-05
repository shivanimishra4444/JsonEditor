import React, { useRef } from 'react';
import Button from './Button';

interface FileDropInputProps {
  onFileLoad: (jsonData: any) => void;
}

const FileDropInput: React.FC<FileDropInputProps> = ({ onFileLoad }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData = JSON.parse(e.target?.result as string);
        onFileLoad(jsonData);
      } catch (error) {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="text-center">
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
      <Button
        onClick={() => fileInputRef.current?.click()}
        variant="file-upload"
        size="lg"
        icon="file"
      >
        Choose JSON File
      </Button>
    </div>
  );
};

export default FileDropInput;
