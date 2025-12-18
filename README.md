# React Storybook App (Vite + React)

This project is meant to **build a real-world component/page catalog** using Storybook.

- **UI components**: Button, Input, Badge, Avatar, Tabs, Table...
- **Layout**: Card, AppShell (admin-like sidebar + topbar)
- **Feedback**: Modal, Toast
- **Pages**: Login, Dashboard, Products, Users, Settings...

> Goal: you can copy/paste these components/pages into a real project, or use Storybook for demo/hand-off/QA.

## Requirements

- Node.js 18+ (recommended)
- npm or yarn

## How to run

- **Install dependencies**:

```bash
npm install
```

- **Run Storybook (recommended to browse the catalog)**:

```bash
npm run storybook
```

Default URL: `http://localhost:6006`.

- **Build Storybook as a static site**:

```bash
npm run build-storybook
```

- **Run the Vite app (optional; Storybook is the main focus)**:

```bash
npm run dev
```

## Project structure

```text
react-storybook-app/
  .storybook/
    main.js                # Storybook config (stories glob, addons, Vite framework)
    preview.js             # Global styles + theme toolbar (light/dark) + parameters
  src/
    components/
      ui/                  # UI primitives: Button, Input, Badge, Avatar, Tabs, Table...
      layout/              # Layout: Card, AppShell...
      feedback/            # Feedback: Modal, ToastProvider...
    pages/                 # Real-world pages: Login/Dashboard/Products/Users/Settings...
    mocks/                 # Mock data for pages: users, products...
    stories/
      realworld/           # Stories for all UI + pages + AppShell demo
      ...                  # Default template stories from Storybook/Vite
    styles/
      theme.css            # CSS variables for light/dark + helper classes (rw-container, rw-row, rw-stack)
```

## Conventions (to scale to many examples)

- **Component**
  - Put in `src/components/<group>/`
  - Each component has its own CSS file (e.g. `Button.jsx` + `button.css`)
  - Uses `prop-types` for runtime prop validation (JS project, no TS)

- **Page**
  - Put in `src/pages/`
  - Pages are composed from components + mock data (if needed)

- **Storybook story**
  - Put in `src/stories/realworld/`
  - **If the file contains JSX (render function / React component)**: use **`.stories.jsx`**
  - If it only exports plain args objects (no JSX): `.stories.js` is OK

## Theme (Light/Dark)

The theme is based on CSS variables in `src/styles/theme.css`.

- Storybook has a “Theme” toolbar to switch `light/dark`.
- Theme is applied via `data-theme` on `<html>` (see `.storybook/preview.js`).

## Quick demo in Storybook

- **Admin dashboard shell demo**: `RealWorld/Layout/AppShell`
  - Sidebar navigation switches between Dashboard/Products/Users/Settings.

## Troubleshooting

- **Error**: `[plugin:storybook:inject-export-order-plugin] Parse error ...` on `*.stories.js`
  - **Cause**: the `.stories.js` file contains JSX.
  - **Fix**: rename it to **`.stories.jsx`**.
