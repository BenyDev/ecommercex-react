# EcommerceX React Project - AI Agent Instructions

## Architecture Overview
- **Framework**: React 19 with Vite for fast development and building
- **Styling**: Bootstrap 5 loaded via CDN (no local SCSS/Sass setup)
- **Routing**: React Router DOM v7 for client-side navigation (not yet configured in main.jsx)
- **API**: Axios for HTTP requests (no API endpoints defined yet)
- **State**: Local component state with useState; no global state management yet

## Key Files & Structure
- `src/App.jsx`: Main app component with navbar (uses Bootstrap classes)
- `src/main.jsx`: Entry point (add BrowserRouter here for routing)
- `index.html`: Bootstrap CDN links and root div
- `src/index.css`: Responsive breakpoint indicators (body::before shows XS/SM/MD/LG/XL/XXL)

## Development Workflow
- **Start dev server**: `npm run dev` (Vite with HMR)
- **Build for production**: `npm run build` (outputs to dist/)
- **Linting**: `npm run lint` (ESLint flat config, ignores dist/)
- **Preview build**: `npm run preview`

## Coding Patterns & Conventions
- **ESLint Rules**: 
  - `no-unused-vars` ignores vars starting with uppercase or underscore (e.g., `Component`, `_unused`)
  - React hooks and refresh plugins enabled
- **Component Structure**: Functional components with hooks
- **Styling**: Inline classes with Bootstrap utilities; custom CSS in index.css
- **Imports**: ES modules; assets from /vite.svg or ./assets/
- **Responsive Design**: Use Bootstrap grid classes; test with breakpoint indicators in index.css

## Integration Points
- **External APIs**: Use axios in components for data fetching (e.g., product listings, cart)
- **Routing Setup**: Wrap App in BrowserRouter in main.jsx, define Routes in App.jsx
- **Bootstrap JS**: Loaded via CDN; use data-bs-* attributes for interactive components

## Common Tasks
- Add new pages: Create component in src/, add Route in App.jsx
- Fetch data: Import axios, use useEffect for API calls
- Style components: Apply Bootstrap classes directly in JSX
- Debug responsive: Check body::before for current breakpoint