import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type JsonValue = string | number | boolean | null | any[] | Record<string, any>;

interface JsonEditorState {
  jsonData: JsonValue;
  originalData: JsonValue;
  hasChanges: boolean;
  isSubmitting: boolean;
  submitMessage: string | null;
  validationErrors: string[];
  history: {
    past: JsonValue[];
    future: JsonValue[];
  };
}

const initialState: JsonEditorState = {
  jsonData: {},
  originalData: {},
  hasChanges: false,
  isSubmitting: false,
  submitMessage: null,
  validationErrors: [],
  history: {
    past: [],
    future: []
  }
};

const jsonEditorSlice = createSlice({
  name: 'jsonEditor',
  initialState,
  reducers: {
    setInitialData: (state, action: PayloadAction<JsonValue>) => {
      state.jsonData = action.payload;
      state.originalData = action.payload;
      state.hasChanges = false;
      // Initialize empty history - will be populated on first change
      state.history.past = [];
      state.history.future = [];
    },
    updateJsonValue: (state, action: PayloadAction<{ path: string[]; value: JsonValue }>) => {
      const { path, value } = action.payload;
      
      // Always capture current state before making changes
      state.history.past.push(JSON.parse(JSON.stringify(state.jsonData)));
      
      // Keep only last 10 states
      if (state.history.past.length > 10) {
        state.history.past.shift();
      }
      
      // Clear future when new change is made
      state.history.future = [];
      
      const newData = JSON.parse(JSON.stringify(state.jsonData)) as any;
      let current = newData;
      
      // Navigate to the parent of the target field
      for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i]];
      }
      
      // Set the value at the target path
      if (path.length > 0) {
        current[path[path.length - 1]] = value;
      }
      
      state.jsonData = newData;
      state.hasChanges = JSON.stringify(state.jsonData) !== JSON.stringify(state.originalData);
    },
    resetToOriginal: (state) => {
      state.jsonData = JSON.parse(JSON.stringify(state.originalData));
      state.hasChanges = false;
    },
    clearChanges: (state) => {
      state.originalData = JSON.parse(JSON.stringify(state.jsonData));
      state.hasChanges = false;
    },
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
    setSubmitMessage: (state, action: PayloadAction<string | null>) => {
      state.submitMessage = action.payload;
    },
    setValidationErrors: (state, action: PayloadAction<string[]>) => {
      state.validationErrors = action.payload;
    },
    clearValidationErrors: (state) => {
      state.validationErrors = [];
    },
    captureState: (state) => {
      // Save current state to past
      state.history.past.push(JSON.parse(JSON.stringify(state.jsonData)));
      
      // Keep only last 10 states
      if (state.history.past.length > 10) {
        state.history.past.shift();
      }
      
      // Clear future when new change is made
      state.history.future = [];
    },
    undo: (state) => {
      if (state.history.past.length > 0) {
        // Save current state to future
        state.history.future.unshift(JSON.parse(JSON.stringify(state.jsonData)));
        
        // Restore previous state
        const previous = state.history.past.pop()!;
        state.jsonData = previous;
      }
    },
    redo: (state) => {
      if (state.history.future.length > 0) {
        // Save current state to past
        state.history.past.push(JSON.parse(JSON.stringify(state.jsonData)));
        
        // Restore next state
        const next = state.history.future.shift()!;
        state.jsonData = next;
      }
    },
  },
});

export const { 
  setInitialData, 
  updateJsonValue, 
  resetToOriginal, 
  clearChanges,
  setSubmitting,
  setSubmitMessage,
  setValidationErrors,
  clearValidationErrors,
  captureState,
  undo,
  redo
} = jsonEditorSlice.actions;

export default jsonEditorSlice.reducer;
