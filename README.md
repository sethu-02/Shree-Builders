# AI FloorPlan Studio (frontend prototype)

## Run locally
1. Install Node.js 18+ (https://nodejs.org).
2. In this folder run:
   npm install
   npm run dev
3. Open the URL Vite prints (usually http://localhost:5173).

## Structure
- src/data/sample.js      sample 2BHK data (feet), constants
- src/components/Canvas.js SVG drawing (walls, doors, windows, dimensions)
- src/components/Panels.js Properties, AI Modify, Validation, Export
- src/components/Views.js  Generator, Projects, History, info pages
- src/App.js              layout, navigation, undo/redo state
- src/styles.css          CSS variables and styles

## Not implemented
AI generation/modification, save persistence and PDF/PNG/DXF export are demo controls.
Planned: FastAPI backend, geometry engine, SQLite, Electron wrapper.
Components use `htm` templates (no JSX build step); icons are inline Lucide-style paths and can be swapped for `lucide-react`.
