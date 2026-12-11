# React Playground

A hands-on React practice project built with **React** and **Vite** to exercise core component architecture, state management, forms, and browser side effects.

## What's Inside

- **Modular Components:** Split UI pieces into focused components (`Header`, `TopicForm`, `TopicCard`) inside `src/components/` and initial data in `src/data/topics.js`.
- **State & Lifting State Up:** Managed shared topic state and completion status (`isDone`) centrally in `src/App.jsx`, passing data down via `props` and updating state upward via event handlers.
- **Controlled Forms & List Operations:** Added topics via a controlled form (`useState`, `onChange`, `onSubmit`), toggled completion states with `.map()`, removed items with `.filter()`, and calculated completed counts dynamically.
- **Persistence & Data Fetching (`useEffect`):** Synced topics automatically to `localStorage` so changes survive page refreshes, and explored `useEffect` patterns for initial data loading.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
2. Start the development server:
    ```bash
    npm run dev
3. Build for production:
    ```bash
    npm run build
4. Tech Stack
    -React
    -Vite
    -JavaScript (ES6+)