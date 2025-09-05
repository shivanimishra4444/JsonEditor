import { useEffect, useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setInitialData, updateJsonValue, setSubmitting, setSubmitMessage, clearChanges, setValidationErrors, clearValidationErrors, captureState, undo, redo } from '../../store/jsonEditorSlice';
import JsonVisualizer from './JsonVisualizer';
import JsonOutput from './JsonOutput';
import FileDropInput from '../common/FileDropInput';
import Button from '../common/Button';
import mockData from '../../mock/mockData.json';
import { mockApi } from '../../services/api';
import { validateJsonData } from '../../validation/schema';

const JsonEditor = () => {
  const dispatch = useAppDispatch();
  const { jsonData, hasChanges, isSubmitting, submitMessage, validationErrors, history } = useAppSelector((state) => state.jsonEditor);
  const [showContent, setShowContent] = useState(false);

  // ✅ useCallback for event handlers to prevent unnecessary re-renders
  const handleUndo = useCallback(() => dispatch(undo()), [dispatch]);
  const handleRedo = useCallback(() => dispatch(redo()), [dispatch]);

  const handleFileLoad = useCallback((jsonData: any) => {
    dispatch(setInitialData(jsonData));
    setShowContent(true);
  }, [dispatch]);

  const handleUseSampleData = useCallback(() => {
    dispatch(setInitialData(mockData));
    setShowContent(true);
  }, [dispatch]);

  const handleSubmit = useCallback(async () => {
    try {
      // Clear previous validation errors
      dispatch(clearValidationErrors());
      
      // Validate data before submission
      const validation = validateJsonData(jsonData);
      if (!validation.success) {
        dispatch(setValidationErrors(validation.errors || []));
        dispatch(setSubmitMessage('Validation failed. Please fix the errors below.'));
        return;
      }
      
      dispatch(setSubmitting(true));
      dispatch(setSubmitMessage(null));
      
      const response = await mockApi.updateJsonData(jsonData);
      
      if (response.success) {
        dispatch(setSubmitMessage(response.message));
        dispatch(clearChanges());
      } else {
        dispatch(setSubmitMessage('Failed to update data'));
      }
    } catch (error) {
      dispatch(setSubmitMessage('Error updating data'));
    } finally {
      dispatch(setSubmitting(false));
    }
  }, [dispatch, jsonData]);

  // Real-time validation on data changes
  useEffect(() => {
    if (hasChanges) {
      const validation = validateJsonData(jsonData);
      if (!validation.success) {
        dispatch(setValidationErrors(validation.errors || []));
      } else {
        dispatch(clearValidationErrors());
      }
    }
  }, [jsonData, hasChanges, dispatch]);



  // Removed automatic loading - user must choose data first

  // Keyboard shortcuts for undo/redo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      }
      if (((e.ctrlKey || e.metaKey) && e.key === 'y') || 
          ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'z')) {
        e.preventDefault();
        handleRedo();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleRedo]);

  // ✅ useCallback for the main change handler to prevent unnecessary re-renders
  const handleJsonChange = useCallback((path: string[], value: any) => {
    dispatch(updateJsonValue({ path, value }));
    // Capture state for undo/redo
    dispatch(captureState());
  }, [dispatch]);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6 overflow-hidden">
      {/* Main Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
          JSON Editor
        </h1>
        <p className="text-blue-600 text-lg">Professional JSON data editing with live preview</p>
      </div>
      
      {/* File Upload Buttons */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        <FileDropInput onFileLoad={handleFileLoad} />
        <Button
          onClick={handleUseSampleData}
          variant="file-upload"
          size="lg"
          icon="sample"
        >
          Use Sample Data
        </Button>
      </div>
      
      {/* Show content only after user loads data */}
      {showContent && (
        <>
          
          {submitMessage && (
            <div className={`mb-6 p-4 rounded-lg border shadow-sm ${
              submitMessage.includes('successfully') 
                ? 'bg-green-50 text-green-800 border-green-200' 
                : 'bg-red-50 text-red-800 border-red-200'
            }`}>
              <div className="flex items-center">
                {submitMessage.includes('successfully') ? '✅' : '❌'}
                <span className="ml-2 font-medium">{submitMessage}</span>
              </div>
            </div>
          )}
          
          {validationErrors.length > 0 && (
            <div className="mb-6 p-4 bg-red-50 text-red-800 border border-red-200 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-3 flex items-center">
                <span className="mr-2">⚠️</span>
                Validation Errors
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {validationErrors.map((error, index) => (
                  <li key={index} className="text-red-700">{error}</li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 h-[calc(100vh-300px)]">
            <div className="lg:col-span-5 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-xl border border-blue-100 p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-50 -mr-2">
              <div className="mb-6 pb-4 border-b border-blue-200">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm font-bold">📝</span>
                  </div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Form Editor</h3>
                </div>
                <p className="text-blue-600 text-sm font-medium ml-11">Edit your JSON data using the intuitive form fields below</p>
              </div>
              
              <JsonVisualizer
                data={jsonData}
                path={[]}
                onChange={handleJsonChange}
              />
            </div>
            
            {/* Control Buttons - Middle Column */}
            <div className="lg:col-span-2 flex flex-col justify-center items-center space-y-4 z-10">
              <div className="flex items-center space-x-2 mb-4">
                {hasChanges && (
                  <span className="text-xs text-orange-700 bg-gradient-to-r from-orange-100 to-yellow-100 px-3 py-1.5 rounded-full border border-orange-300 shadow-sm font-medium">
                    ⚠️ Unsaved Changes
                  </span>
                )}
              </div>
              <div className="flex flex-col space-y-2 w-fit mx-auto">
                <Button
                  onClick={handleUndo}
                  disabled={history.past.length === 0}
                  variant="control"
                  size="sm"
                  icon="undo"
                  title="Undo (Ctrl+Z)"
                  className="group"
                >
                  Undo
                </Button>
                <Button
                  onClick={handleRedo}
                  disabled={history.future.length === 0}
                  variant="control"
                  size="sm"
                  icon="redo"
                  title="Redo (Ctrl+Y)"
                  className="group"
                >
                  Redo
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!hasChanges || isSubmitting}
                  variant="primary"
                  size="md"
                  icon={isSubmitting ? 'submitting' : 'submit'}
                  className="group font-semibold"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
              </div>
            </div>
            
            <JsonOutput jsonData={jsonData} />
          </div>
        </>
      )}
    </div>
  );
};

export default JsonEditor;
