# React.js Complete Guide

A comprehensive guide to React.js from basics to advanced topics, covering everything you need to know for SDE-1 backend interviews and frontend development.

## 📚 Table of Contents

### Basics
1. [What is React](./basics/01-what-is-react.js) - React fundamentals, SPA vs MPA, Virtual DOM, JSX, Babel, folder structure
10. [Modern Setup](./basics/10-react-modern-setup.js) - React 18/19 changes, CRA deprecation, Vite setup, Next.js
2. [Components](./basics/02-components.js) - Functional vs Class components, composition, controlled/uncontrolled
3. [Props & State](./basics/03-props-and-state.js) - Props vs State, props drilling, immutability, lifting state
4. [Hooks](./basics/04-hooks.js) - useState, useEffect, useContext, useRef, useMemo, useCallback, useReducer, custom hooks
5. [Lifecycle](./basics/05-lifecycle.js) - Component lifecycle, mounting/updating/unmounting, hooks equivalents
6. [Rendering & Performance](./basics/06-rendering-and-performance.js) - Conditional rendering, lists & keys, memoization, lazy loading
7. [Forms & Events](./basics/07-forms-and-events.js) - Event handling, synthetic events, form handling, validation
8. [Routing](./basics/08-routing.js) - React Router, BrowserRouter, Routes, useParams, useNavigate, protected routes
9. [Error Handling](./basics/09-error-handling.js) - Error boundaries, try/catch, error handling patterns
10. [Modern Setup](./basics/10-react-modern-setup.js) - React 18/19 changes, CRA deprecation, Vite, Next.js, modern alternatives

### Advanced
1. [State Management - Context](./advance/01-state-management-context.js) - Context API, Provider/Consumer, avoiding re-renders
2. [Redux](./advance/02-redux.js) - Core concepts, Store, Actions, Reducers, React-Redux, async flow
3. [Redux Toolkit](./advance/03-redux-toolkit.js) - configureStore, createSlice, createAsyncThunk, Immer
4. [API & Data Fetching](./advance/04-api-and-data-fetching.js) - Fetch vs Axios, custom hooks, debouncing, pagination
5. [Tailwind CSS](./advance/05-tailwind-css.js) - Utility-first CSS, responsive design, dark mode, custom config

## 🎯 Learning Path

### For Beginners
1. Start with "What is React" to understand the fundamentals
2. Learn Components and Props & State
3. Master Hooks (especially useState and useEffect)
4. Understand Lifecycle and Rendering
5. Practice Forms & Events
6. Learn Routing basics

### For Intermediate
1. Deep dive into Hooks (useMemo, useCallback, useReducer)
2. Master Performance optimization
3. Learn Error Handling patterns
4. Understand State Management with Context
5. Practice API integration

### For Advanced
1. Master Redux and Redux Toolkit
2. Learn advanced patterns and optimizations
3. Understand Tailwind CSS deeply
4. Build complex applications

## 🔑 Key Concepts

### Core React
- **Virtual DOM**: React's efficient update mechanism
- **JSX**: JavaScript XML syntax
- **Components**: Reusable UI building blocks
- **Props**: Data passed from parent to child
- **State**: Component's internal data
- **Hooks**: Functions that let you use React features

### State Management
- **Context API**: Built-in state management
- **Redux**: Predictable state container
- **Redux Toolkit**: Simplified Redux

### Performance
- **Memoization**: React.memo, useMemo, useCallback
- **Code Splitting**: React.lazy, Suspense
- **Virtualization**: For long lists

## 📖 Best Practices

1. **Use Functional Components**: Prefer hooks over class components
2. **Keep Components Small**: Single responsibility principle
3. **Lift State Up**: Share state at common ancestor
4. **Avoid Props Drilling**: Use Context or state management
5. **Memoize Expensive Operations**: Use useMemo and useCallback
6. **Handle Errors**: Use error boundaries and try/catch
7. **Optimize Re-renders**: Use React.memo and proper dependencies
8. **Code Split**: Lazy load routes and heavy components

## 🛠️ Tools & Libraries

- **React Router**: Client-side routing
- **Redux Toolkit**: State management
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS framework
- **React DevTools**: Browser extension for debugging

## 📝 Interview Topics

### Must Know
- React fundamentals (components, props, state)
- Hooks (useState, useEffect, useContext)
- Event handling and forms
- Routing basics
- State management (Context or Redux)

### Good to Know
- Performance optimization
- Error boundaries
- Custom hooks
- Redux Toolkit
- Code splitting

### Bonus
- Advanced patterns
- Testing React components
- Server-side rendering
- React Native basics

## 🚀 Getting Started

### Modern Way (Recommended)

1. **Using Vite** (Fast, recommended):
```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

2. **Using Next.js** (For SSR/SSG):
```bash
npx create-next-app@latest my-app
cd my-app
npm run dev
```

### Legacy (Not Recommended)

⚠️ **Note**: Create React App is deprecated. Use Vite instead.

```bash
# Old way (deprecated)
npx create-react-app my-app
cd my-app
npm start
```

2. Install React Router:
```bash
npm install react-router-dom
```

3. Install Redux Toolkit:
```bash
npm install @reduxjs/toolkit react-redux
```

4. Install Tailwind CSS:
```bash
npm install -D tailwindcss
npx tailwindcss init
```

## 📚 Additional Resources

- [React Official Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)

## 💡 Tips

1. Practice building small projects
2. Read the official documentation
3. Use React DevTools for debugging
4. Follow React best practices
5. Keep learning and experimenting

---

**Happy Coding! 🎉**
