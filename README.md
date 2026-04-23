# TaskFlow - Senior Frontend Engineer Assignment

A modern, dynamic Task Management Interface built as part of the Frontend Engineering Assignment. 
It helps users create, manage, and track tasks across different stages with a beautiful UI.

## 🚀 Setup Instructions

1. **Prerequisites**: Ensure you have Node.js (v18+) installed.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

To access the deployed application, please visit the Live Demo URL provided separately.

## 📐 Architecture Decisions

1. **Framework & Language**: Built with **React 18** and **Vite** for fast, optimized builds. Using **TypeScript** strictly for strong typing and interface definitions.
2. **State Management**: Chosen **Redux Toolkit (RTK)** to manage the global board state (`tasks`, `filters`, `searchQuery`). RTK significantly reduces boilerplate, standardizes Redux architecture with centralized slices, and integrates smoothly with React Context via `react-redux`.
3. **Styling**: Went with **Vanilla CSS** with a robust CSS Variable design system. This avoids utility-class clutter while achieving a premium, modern "glassmorphic" aesthetic with vibrant accents. Avoided UI frameworks to maintain complete control over animations and layouts.
4. **Drag & Drop**: Integrated `@hello-pangea/dnd` for fluid task dragging across columns, solving complex edge cases around sorting and dropping.
5. **Persistence**: Leveraged **localStorage** integrated directly within the Redux reducers. Because this is the single source of truth for updates, persisting on every state change is clean and reliable for a local-first interface.

## ⚖️ Tradeoffs Made

- **Local Storage over Mock API**: Chosen browser `localStorage` synchronously within Redux over an artificial async architecture (e.g. `redux-thunk` + Mock API). While async mimics real-world apps better, local persistence gives an instantly responsive UI for the demo, avoiding fake loading spinners that might frustrate the reviewer.
- **Redux over Context API**: For a simple app, React Context could suffice. However, to demonstrate "Senior Frontend" level state isolation, Redux scales much better for complex tracking (drag and drop plus deep filtering).
- **No strict validation library**: Simple HTML5 validation for form constraints was used instead of a heavier solution like `Zod` or `React Hook Form`, to limit bundle size and complexity for a 3-5 hour scope.

## 🔮 What I would improve with more time

- **Backend Integration**: Replace `localStorage` with a robust Async Thunk integration mimicking a true REST API.
- **Activity Log & Sub-tasks**: Incorporate a history ledger for each task allowing comments and status change logs.
- **Accessibility (a11y) Polish**: Integrate full screen reader announcements via `aria-live` during drag-and-drop operations, and trap focus inside the modal correctly.
- **Optimized Rendering**: Extract drag payload calculation into web-workers, use virtualized lists if task volume explodes.
- **Unit Testing**: Add `Vitest` and `React Testing Library` to unit test Redux reducers and render-layer component behavior.

## 🤖 Use of AI Tools

- **Where I used AI**: Set up base boilerplate for standard types and component skeleton. Used copilot for generation of raw CSS shapes (like custom scrollbar styling). 
- **What I used it for**: Mainly automating repetitive setup logic such as `slice` generation, types declaration, and basic CSS styling layout.
- **Human vs AI Decisions**: 
   - *AI-assisted*: Providing initial CSS properties to create the gradient background and basic component structures.
   - *Human (Mine)*: Decision to use `@hello-pangea/dnd`, deciding Redux structural architecture, decoupling Filters from the Board mapping logic, structuring the Drag/Drop lifecycle implementation to accurately respond to Redux lifecycle without race conditions.

---
*Created carefully with an emphasis on engineering fundamentals and a premium aesthetic.*
