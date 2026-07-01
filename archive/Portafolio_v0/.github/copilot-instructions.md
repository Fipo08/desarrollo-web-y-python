# AI Coding Guidelines for Portafolio_v0

## Project Overview
This repository contains a personal portfolio website with multiple web development projects. The main portfolio site uses vanilla HTML/CSS/JS, while sub-projects demonstrate different technologies and frameworks.

## Architecture
- **Main Portfolio** (`personalweb/`): Vanilla web application with responsive design, dark mode support, and embedded sub-projects.
- **Sub-projects** (`personalweb/proyectos/`): Standalone vanilla JS apps (weather app, todo app) accessible from the main portfolio.
- **React Applications** (`Saint Seiya Finder/`): Vite-based React app for demonstrating modern frontend development.

## Key Patterns
- **Dark Mode Implementation**: Use localStorage for persistence and CSS class toggling on `document.documentElement`. See vanilla implementation in `personalweb/index.html` (lines 8-12) and React hook in `personalweb/hooks/useDarkMode.js`.
- **Mobile Navigation**: Hamburger menu with class toggle for responsive design. Example: `personalweb/script.js` uses `navMenu.classList.toggle('activo')`.
- **Data Loading Simulation**: For demo purposes, simulate API delays with `setTimeout` to show loading states. See `Saint Seiya Finder/src/App.jsx` (lines 12-18).
- **Component Icons**: Use `lucide-react` for consistent iconography in React components. Example: `personalweb/hooks/ThemeToggle.jsx` imports `Sun` and `Moon`.

## Developer Workflows
- **Run React Apps**: Navigate to `Saint Seiya Finder/` and execute `npm run dev` to start Vite development server.
- **Serve Vanilla Apps**: Use a local HTTP server (e.g., `python -m http.server 8000`) in project directories like `personalweb/` or `personalweb/proyectos/clima/`.
- **Shared Dependencies**: Root `package.json` contains dependencies used across projects (e.g., `lucide-react` for React hooks).
- **Build Process**: Each React app has its own build script (`npm run build` in `Saint Seiya Finder/`); vanilla apps require no build step.

## Conventions
- **Language**: UI text and comments are in Spanish to match the portfolio's target audience.
- **File Structure**: Vanilla projects follow `index.html`/`script.js`/`style.css` pattern; React apps use standard Vite structure.
- **Styling**: Use Tailwind-like utility classes in CSS (e.g., `dark:bg-slate-800`) for dark mode theming.
- **Data Format**: JSON files for static data (e.g., `Saint Seiya Finder/src/data/personajes.json` with character objects containing `id`, `nombre`, `armadura`, `imagen`).</content>
<parameter name="filePath">c:\Users\Feli\Desktop\Portafolio_v0\.github\copilot-instructions.md