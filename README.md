# JSON Editor

A professional JSON data editing application with live preview, built with React, TypeScript, and Redux Toolkit.



https://github.com/user-attachments/assets/23f2a857-c796-48aa-9622-2278062a2d8e



## Features

- **Dynamic JSON Editing**: Edit complex JSON structures with intuitive form fields
- **Live Preview**: Real-time JSON output with syntax highlighting
- **File Upload**: Drag & drop JSON files or use sample data
- **Undo/Redo**: Full history management with keyboard shortcuts (Ctrl+Z/Ctrl+Y)
- **Data Validation**: Built-in schema validation with error reporting
- **Responsive Design**: Beautiful blue-themed UI with Tailwind CSS
- **Type Safety**: Full TypeScript support throughout the application

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS, SCSS
- **Validation**: Zod schema validation
- **File Handling**: FileReader API for JSON uploads

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── appcomponent/     # Main application components
│   │   ├── JsonEditor.tsx      # Main editor interface
│   │   └── JsonVisualizer.tsx  # Dynamic form field renderer
│   └── common/           # Reusable UI components
│       ├── BaseInput.tsx       # Base input component
│       ├── TextInput.tsx       # Text input fields
│       ├── ArrayInput.tsx      # Array editing
│       ├── ObjectArrayInput.tsx # Object array editing
│       ├── FileDropInput.tsx   # File upload component
│       └── utils.ts            # Utility functions
├── store/                # Redux state management
│   ├── store.ts          # Store configuration
│   ├── jsonEditorSlice.ts # Main state slice
│   └── hooks.ts          # Typed Redux hooks
├── services/             # API services
│   └── api.ts            # Mock API implementation
├── validation/           # Data validation
│   └── schema.ts         # Zod validation schemas
├── mock/                 # Sample data
│   └── mockData.json     # Example JSON structure
└── main.tsx              # Application entry point
```

## Key Components

### JsonEditor
Main application component featuring:
- File upload interface
- Control buttons (Undo/Redo/Submit)
- Side-by-side layout (Form Editor + JSON Output)
- Conditional content display

### JsonVisualizer
Recursively renders JSON data into editable form fields:
- Automatic type detection
- Nested object/array handling
- Dynamic schema generation
- Performance optimized with React.memo

### State Management
Redux Toolkit slice managing:
- JSON data state
- Undo/redo history (10 states)
- Validation errors
- UI states (loading, messages)

## Usage

1. **Load Data**: Choose a JSON file or use sample data
2. **Edit**: Modify values using the intuitive form fields
3. **Preview**: See live JSON output on the right
4. **Undo/Redo**: Use buttons or keyboard shortcuts
5. **Submit**: Save changes and download updated JSON

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Keyboard Shortcuts

- `Ctrl+Z` / `Cmd+Z` - Undo last change
- `Ctrl+Y` / `Cmd+Y` - Redo last undone change
