# React Learning Journey - From Zero to Hero

> **Status Legend**: ⬜ Not Started | 🟡 In Progress | ✅ Completed

---

## Phase 1: Frontend Fundamentals (Days 1-4) 🟡

### 1.1 What is Frontend?
- ⬜ Client-Side vs Server-Side
- ⬜ How browsers work
- ⬜ DOM (Document Object Model)
- ⬜ Browser rendering process
- ⬜ Developer tools basics

### 1.2 Core Technologies
- ⬜ **HTML** - Structure
- ⬜ **CSS** - Styling
- ⬜ **JavaScript** - Behavior

### 1.3 Modern Frontend Concepts
- ⬜ Single Page Applications (SPA)
- ⬜ Component-based architecture
- ⬜ State management
- ⬜ Routing
- ⬜ API integration
- ⬜ Progressive Web Apps (PWA)

### 1.4 Web Storage & Sessions
- ⬜ **Cookies** - HttpOnly, Secure, SameSite, use cases
- ⬜ **Session Storage** - Tab-specific, lifecycle, use cases
- ⬜ **Local Storage** - Persistent storage, limits, best practices
- ⬜ **Session Management** - Auth tokens, persistence, security

### 📝 Assessment 1: Frontend Fundamentals
1. Explain the difference between client-side and server-side rendering.
2. What is the DOM? How does the browser construct it?
3. Compare cookies, sessionStorage, and localStorage — when would you use each?
4. What is a Single Page Application? How does it differ from a traditional multi-page website?
5. **Mini Task**: Open browser DevTools, inspect a live website, modify an element's text and style using the Elements panel.

---

## Phase 2: JavaScript Essentials (Days 5-9) ⬜

### 2.1 JavaScript Basics
- ⬜ Variables (let, const, var)
- ⬜ Data types & operators
- ⬜ Functions & arrow functions
- ⬜ Objects & arrays
- ⬜ Conditionals & loops

### 2.2 ES6+ Features
- ⬜ Destructuring
- ⬜ Spread/Rest operators
- ⬜ Template literals
- ⬜ Promises & Async/Await
- ⬜ Modules (import/export)
- ⬜ Optional chaining (?.)
- ⬜ Nullish coalescing (??)

### 2.3 Important Concepts for React
- ⬜ Array methods (map, filter, reduce, find, some, every)
- ⬜ Callback functions
- ⬜ Closures
- ⬜ 'this' keyword
- ⬜ Event handling
- ⬜ JSON manipulation
- ⬜ Error handling (try/catch)

### 2.4 Modern JavaScript
- ⬜ Fetch API
- ⬜ Local/Session storage APIs
- ⬜ Date & Time handling
- ⬜ Regular expressions basics

### 📝 Assessment 2: JavaScript Essentials
1. What is the difference between `let`, `const`, and `var`? Give examples of when each is appropriate.
2. Explain closures with a practical example.
3. **Coding Task**: Write a function that takes an array of objects (users with name, age) and returns only users above 18, sorted by name, using array methods.
4. **Coding Task**: Write an async function that fetches data from a URL and handles errors gracefully.
5. Explain the difference between `==` and `===`. Why does JavaScript have both?
6. **Coding Task**: Use destructuring, spread operator, and template literals in a single code snippet.

---

## Phase 3: TypeScript Fundamentals (Days 10-13) ⬜

### 3.1 Why TypeScript?
- ⬜ Type safety
- ⬜ Better IDE support
- ⬜ Early error detection
- ⬜ Better refactoring
- ⬜ Enhanced code documentation

### 3.2 TypeScript Basics
- ⬜ Basic types (string, number, boolean)
- ⬜ Arrays & Tuples
- ⬜ Objects & Interfaces
- ⬜ Type aliases
- ⬜ Union & Intersection types
- ⬜ Enums
- ⬜ any, unknown, never types

### 3.3 Advanced TypeScript
- ⬜ Generics
- ⬜ Type assertions
- ⬜ Type guards
- ⬜ Utility types (Partial, Pick, Omit, Record)
- ⬜ Function types
- ⬜ Optional & default parameters

### 3.4 TypeScript with React (Preview)
- ⬜ Component typing
- ⬜ Props interfaces
- ⬜ State typing
- ⬜ Event types
- ⬜ Hooks with TypeScript
- ⬜ Generic components

### 📝 Assessment 3: TypeScript
1. What problem does TypeScript solve that JavaScript doesn't?
2. Explain the difference between `interface` and `type`. When would you prefer one over the other?
3. **Coding Task**: Define a `User` interface with optional fields, then write a generic function that accepts an array of any type and returns the first element.
4. What is the difference between `any` and `unknown`? Why is `unknown` preferred?
5. **Coding Task**: Create a type-safe function using generics and utility types (`Partial`, `Pick`).

---

## Phase 4: Framework Comparison (Day 14) ⬜

### 4.1 React vs Angular vs Vue vs Svelte
- ⬜ **React** - Library, Virtual DOM, JSX, one-way data flow
- ⬜ **Angular** - Full framework, TypeScript mandatory, two-way binding, DI, RxJS
- ⬜ **Vue** - Progressive, template-based, easy learning curve, SFC
- ⬜ **Svelte** - Compiler, no virtual DOM, less boilerplate, smaller bundles

### 4.2 Why React?
- ⬜ Flexibility, community, job demand, React Native, Meta backing

### 4.3 When to Choose What?
- ⬜ React - Flexible projects, rapid development, mobile apps
- ⬜ Angular - Enterprise apps, large teams, complex requirements
- ⬜ Vue - Progressive adoption, smaller projects
- ⬜ Svelte - Performance-critical apps, smaller bundles

### 📝 Assessment 4: Framework Comparison
1. Explain one-way data flow (React) vs two-way data binding (Angular). Pros and cons of each.
2. What is the Virtual DOM? How does React use it for performance?
3. You're building an enterprise banking app with a large team. Which framework and why?
4. You're building a personal portfolio. Which framework and why?
5. What does "React is a library, not a framework" mean in practice?

---

## Phase 5: React Fundamentals (Days 15-22) ⬜

### 5.1 Getting Started
- ⬜ Create React App (CRA) / Vite setup
- ⬜ Project structure walkthrough
- ⬜ Package.json explained
- ⬜ npm vs yarn vs pnpm

### 5.2 JSX Fundamentals
- ⬜ What is JSX?
- ⬜ JavaScript expressions in JSX
- ⬜ JSX vs HTML differences
- ⬜ Attributes & Props
- ⬜ Children & composition
- ⬜ Fragments

### 5.3 Components
- ⬜ Function components
- ⬜ Component composition
- ⬜ Props & prop types
- ⬜ Default props
- ⬜ Children props
- ⬜ Component naming conventions

### 5.4 State Management Basics
- ⬜ useState hook
- ⬜ State updates & batching
- ⬜ Multiple states
- ⬜ State lifting
- ⬜ Derived state
- ⬜ Immutability principles

### 5.5 Event Handling
- ⬜ onClick, onChange, onSubmit
- ⬜ Event object & synthetic events
- ⬜ Passing arguments
- ⬜ Preventing default behavior

### 5.6 Conditional Rendering
- ⬜ Ternary, logical &&, early returns

### 5.7 Lists & Keys
- ⬜ Mapping arrays, key prop, index anti-pattern

### 5.8 Forms
- ⬜ Controlled vs uncontrolled components
- ⬜ Form submission & validation
- ⬜ React Hook Form

### 5.9 Styling in React
- ⬜ CSS modules, Styled components, Tailwind CSS

### 📝 Assessment 5: React Fundamentals
1. What is JSX? How does it get compiled?
2. Explain the difference between props and state.
3. Why are keys important when rendering lists?
4. **Coding Task**: Build a counter component with increment, decrement, and reset buttons using `useState`.
5. **Coding Task**: Build a simple form with name and email inputs, validate that fields are not empty on submit, and display submitted data below the form.
6. Explain controlled vs uncontrolled components. When would you use each?

---

## Phase 6: Advanced React Concepts (Days 23-30) ⬜

### 6.1 Component Lifecycle & useEffect
- ⬜ Mounting, updating, unmounting
- ⬜ Cleanup functions
- ⬜ Dependency array
- ⬜ Effect timing

### 6.2 Advanced Hooks
- ⬜ useContext, useReducer, useRef
- ⬜ useMemo, useCallback
- ⬜ useLayoutEffect, useImperativeHandle
- ⬜ Custom hooks

### 6.3 Performance Optimization
- ⬜ React.memo, code splitting, lazy loading, Profiler

### 6.4 Error Handling
- ⬜ Error boundaries, async error handling

### 📝 Assessment 6: Advanced React
1. Explain the `useEffect` dependency array. What happens with `[]`, `[dep]`, and no array?
2. When would you use `useReducer` over `useState`?
3. **Coding Task**: Create a custom hook `useLocalStorage` that persists state to localStorage.
4. **Coding Task**: Build a component that fetches data on mount, shows a loading spinner, handles errors, and cleans up on unmount.
5. What is `React.memo`? When should and shouldn't you use it?

---

## Phase 7: React Router (Days 31-33) ⬜

### 7.1 Routing Basics
- ⬜ BrowserRouter, Route, Link, NavLink
- ⬜ useNavigate, useParams, useLocation

### 7.2 Advanced Routing
- ⬜ Nested routes, route parameters, query strings
- ⬜ Protected routes, redirects, 404 pages

### 7.3 Route Guards
- ⬜ Authentication checks, role-based routing

### 📝 Assessment 7: React Router
1. What is the difference between `BrowserRouter` and `HashRouter`?
2. **Coding Task**: Implement a multi-page app with a navbar, 3 pages, and a 404 page.
3. **Coding Task**: Create a protected route that redirects unauthenticated users to a login page.

---

## Phase 8: State Management (Days 34-38) ⬜

### 8.1 Context API
- ⬜ Creating context, Provider, useContext

### 8.2 Redux (Optional but Recommended)
- ⬜ Store, Actions, Reducers, Redux Toolkit
- ⬜ useSelector, useDispatch, async actions

### 8.3 Zustand (Modern Alternative)
- ⬜ Simple state, less boilerplate

### 8.4 State Management Patterns
- ⬜ Global vs local, server vs client state

### 📝 Assessment 8: State Management
1. When should you use Context API vs Redux vs Zustand?
2. **Coding Task**: Build a theme toggler (dark/light) using Context API accessible from any component.
3. **Coding Task**: Implement a shopping cart using Redux Toolkit with add, remove, and update quantity.
4. What is "prop drilling"? How do state management solutions solve it?

---

## Phase 9: API Integration & Data Fetching (Days 39-42) ⬜

### 9.1 HTTP Basics
- ⬜ REST APIs, HTTP methods, status codes, headers

### 9.2 Fetch API & Axios
- ⬜ Making requests, interceptors, error handling

### 9.3 React Query / TanStack Query
- ⬜ Caching, background updates, pagination, infinite scroll

### 9.4 Authentication & Authorization
- ⬜ JWT tokens, token storage, refresh, Axios interceptors

### 📝 Assessment 9: API Integration
1. Explain the difference between `fetch` and `axios`. When would you choose one over the other?
2. **Coding Task**: Build a user list page that fetches from a public API, handles loading/error states, and supports pagination.
3. How does React Query differ from useEffect + fetch? What problems does it solve?
4. Where should you store JWT tokens? Compare localStorage vs cookies for auth tokens.

---

## Phase 10: TypeScript + React Deep Dive (Days 43-46) ⬜

### 10.1 Project Setup
- ⬜ CRA/Vite with TypeScript, tsconfig.json

### 10.2 Typing Components
- ⬜ Props interfaces, children types, event types, ref types

### 10.3 Typing Hooks
- ⬜ useState, useEffect, useRef, useContext, custom hooks

### 10.4 Advanced Patterns
- ⬜ Generic components, discriminated unions, type guards

### 📝 Assessment 10: TypeScript + React
1. **Coding Task**: Convert a plain JS React component to TypeScript with proper typing for props, state, and events.
2. **Coding Task**: Create a generic `<List<T>>` component that accepts any array and a render function.
3. What are discriminated unions? Give an example in a React context (e.g., loading/success/error states).

---

## Phase 11: Testing (Days 47-50) ⬜

### 11.1 Testing Fundamentals
- ⬜ Jest basics, AAA pattern, types of tests

### 11.2 React Testing Library
- ⬜ Rendering, queries, user events, async testing, mocking

### 11.3 Testing Patterns
- ⬜ Component tests, hook tests, integration tests, MSW, snapshots

### 📝 Assessment 11: Testing
1. What is the testing pyramid? How does it apply to React?
2. **Coding Task**: Write tests for a login form component — test rendering, validation, and successful submission.
3. How do you test async operations (API calls) in React components?
4. What is MSW (Mock Service Worker)? How does it differ from mocking `fetch` directly?

---

## Phase 12: Real-World Projects (Days 51-70) ⬜

### Project 1: Todo App with TypeScript (3 days) ⬜
- CRUD, localStorage, filtering, dark mode

### Project 2: Weather Dashboard (5 days) ⬜
- API integration, multiple endpoints, error handling, responsive design

### Project 3: E-commerce Product Catalog (7 days) ⬜
- Product listing, filtering, cart (Context API), mock checkout

### Project 4: Authentication System (5 days) ⬜
- Login/Register, protected routes, JWT, session management

### Project 5: Full-Stack Blog Platform (10 days) ⬜
- Post CRUD, rich text, comments, auth, image upload, pagination

### 📝 Assessment 12: Project Review
- Code review checklist for each project:
  1. Is the code well-organized and following conventions?
  2. Are components reusable and properly composed?
  3. Is TypeScript used correctly with proper types?
  4. Is error handling implemented throughout?
  5. Are there loading states for async operations?
  6. Is the UI responsive?
  7. Are there any performance bottlenecks?

---

## Phase 13: Advanced Topics & Best Practices (Days 71-75) ⬜

### 13.1 Code Organization & Performance
- ⬜ Folder structure, naming, code splitting, Web Vitals

### 13.2 Security
- ⬜ XSS, CSRF, secure storage, env variables, CSP

### 13.3 Accessibility & SEO
- ⬜ Semantic HTML, ARIA, keyboard nav, meta tags, React Helmet

### 📝 Assessment 13: Best Practices
1. What is XSS? How does React help prevent it? Where can it still happen?
2. Explain Core Web Vitals. How would you measure and improve them?
3. **Audit Task**: Run Lighthouse on one of your projects and fix at least 3 issues.

---

## Phase 14: Deployment & DevOps (Days 76-80) ⬜

### 14.1 Build & Deploy
- ⬜ Production builds, env config, Vercel, Netlify, GitHub Pages

### 14.2 CI/CD
- ⬜ GitHub Actions, automated testing, automated deployment

### 📝 Assessment 14: Deployment
1. **Task**: Deploy one of your projects to Vercel or Netlify with a custom domain.
2. **Task**: Set up a GitHub Actions pipeline that runs tests on every push.
3. What is the difference between a development and production build?

---

## Phase 15: Modern React Ecosystem (Days 81-85) ⬜

### 15.1 Next.js Introduction
- ⬜ SSR, SSG, API routes, file-based routing

### 15.2 React Server Components
- ⬜ What are RSC, benefits, use cases

### 15.3 Useful Libraries
- ⬜ React Hook Form, Material-UI, Framer Motion, Recharts, date-fns

### 📝 Final Assessment: Comprehensive
1. Design a component architecture for a social media feed (posts, comments, likes, infinite scroll).
2. Explain the React rendering cycle end-to-end.
3. Compare CSR, SSR, and SSG. When would you use each?
4. **Capstone Project**: Plan and build a full-featured app of your choice using everything learned.

---

## Daily Routine
1. 📖 Read concepts (30 mins)
2. 💻 Code along (1 hour)
3. 🛠️ Build mini-exercise (1 hour)
4. 🔍 Debug & experiment (30 mins)
5. 📝 Complete assessment before moving to next phase

## Completion Tracker
| Phase | Topic | Status | Assessment |
|-------|-------|--------|------------|
| 1 | Frontend Fundamentals | 🟡 | ⬜ |
| 2 | JavaScript Essentials | ⬜ | ⬜ |
| 3 | TypeScript Fundamentals | ⬜ | ⬜ |
| 4 | Framework Comparison | ⬜ | ⬜ |
| 5 | React Fundamentals | ⬜ | ⬜ |
| 6 | Advanced React | ⬜ | ⬜ |
| 7 | React Router | ⬜ | ⬜ |
| 8 | State Management | ⬜ | ⬜ |
| 9 | API Integration | ⬜ | ⬜ |
| 10 | TypeScript + React | ⬜ | ⬜ |
| 11 | Testing | ⬜ | ⬜ |
| 12 | Projects | ⬜ | ⬜ |
| 13 | Best Practices | ⬜ | ⬜ |
| 14 | Deployment | ⬜ | ⬜ |
| 15 | Modern Ecosystem | ⬜ | ⬜ |

---

**Rule: Complete the assessment for each phase before moving to the next.**
