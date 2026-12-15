
# Shree-Builders – AI FloorPlan Studio

Shree-Builders is an AI-powered desktop application for civil engineers to generate, edit, and visualize 2D residential floor plans using text prompts or uploaded sketches, with intelligent room placement, dimension management, geometric validation, and design export capabilities.

Currently, this project is a frontend prototype.

## Features

- Interactive 2D floor-plan visualization.
- Room properties and dimension editing.
- AI Modify interface (demo).
- Floor-plan validation interface.
- Project and design history views.
- Zoom and pan controls.
- Undo and redo for room edits.

## Run Locally

1. Install Node.js 18+ from https://nodejs.org.
2. Open a terminal in this project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the URL printed by Vite (usually http://localhost:5173).

## Project Structure

```text
src/
├── data/
│   └── sample.js
├── components/
│   ├── Canvas.js
│   ├── Icon.js
│   ├── Panels.js
│   └── Views.js
├── App.js
├── h.js
├── main.js
└── styles.css
```

### Main Components

- `sample.js` – Sample 2BHK data and constants.
- `Canvas.js` – SVG drawing of walls, doors, windows, and dimensions.
- `Panels.js` – Properties, AI Modify, Validation, and Export panels.
- `Views.js` – Generator, Projects, History, and information pages.
- `App.js` – Layout, navigation, and undo/redo state.
- `styles.css` – CSS variables and application styles.
- `h.js` – HTM template binding for React.

## Current Limitations

The following features are not yet fully implemented:

- AI floor-plan generation and modification.
- Persistent project saving.
- PDF, PNG, and DXF export.

## Planned Development

- FastAPI backend.
- Geometry engine.
- Database integration using SQLite.
- Desktop application wrapper using Electron.
- AI-powered floor-plan generation and editing.

## Technology

- React
- JavaScript
- HTML and CSS
- Vite
- HTM

This project is under active development.
