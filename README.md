# CodeCanvas

A lightweight, web-only studio for creating clean code screenshots. Customize the window style, syntax theme, typography, and backdrop, then export a crisp PNG.

## Features
- CodeMirror-based editor with theme and language presets
- Auto-sizing window with manual resize handles
- Background color or image
- Drag-and-drop file loading
- One-click PNG export
- Local settings persistence (no backend)

## Tech Stack
- React + TypeScript + Vite
- Zustand for state management
- CodeMirror for the editor
- Vanilla CSS with design tokens

## Scripts
- `npm run dev` — start local dev server
- `npm run build` — production build
- `npm run preview` — preview build

## Notes
Settings are stored locally in the browser. Background images are not persisted to avoid oversized storage usage.
