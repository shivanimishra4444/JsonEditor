import { configureStore } from '@reduxjs/toolkit';
import jsonEditorReducer from './jsonEditorSlice';

export const store = configureStore({
  reducer: {
    jsonEditor: jsonEditorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
