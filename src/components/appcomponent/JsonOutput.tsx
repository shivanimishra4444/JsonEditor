import React from 'react';

interface JsonOutputProps {
  jsonData: any;
}

const JsonOutput: React.FC<JsonOutputProps> = ({ jsonData }) => {
  return (
    <div className="lg:col-span-5 bg-gradient-to-br from-white to-indigo-50 rounded-xl shadow-xl border border-indigo-100 p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-indigo-50 -ml-2">
      <div className="mb-6 pb-4 border-b border-indigo-200">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">🔍</span>
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">JSON Output</h2>
        </div>
        <p className="text-indigo-600 text-sm font-medium ml-11">Live preview of your JSON data with real-time updates</p>
      </div>
      <pre className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl text-sm whitespace-pre-wrap font-mono leading-relaxed border border-indigo-200 shadow-inner">
        {JSON.stringify(jsonData, null, 2)}
      </pre>
    </div>
  );
};

export default JsonOutput;
