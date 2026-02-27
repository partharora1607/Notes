# React.js Advanced Topics

This folder contains advanced React.js concepts for building scalable and maintainable applications.

## 📁 Files

1. **01-state-management-context.js** - Context API, Provider/Consumer, avoiding unnecessary re-renders, Context vs Redux
2. **02-redux.js** - Redux core concepts, Store, Actions, Reducers, React-Redux, async flow
3. **03-redux-toolkit.js** - Redux Toolkit, configureStore, createSlice, createAsyncThunk, Immer
4. **04-api-and-data-fetching.js** - Fetch vs Axios, custom hooks, debouncing, throttling, pagination, infinite scroll
5. **05-tailwind-css.js** - Utility-first CSS, responsive design, Flexbox/Grid, dark mode, custom config

## 🎯 Learning Order

1. Start with **01-state-management-context.js** for built-in state management
2. Learn **02-redux.js** for complex state management
3. Master **03-redux-toolkit.js** - modern Redux approach
4. Practice **04-api-and-data-fetching.js** for data integration
5. Learn **05-tailwind-css.js** for styling

## 🔑 Key Concepts

### State Management
- **Context API**: Built-in solution for simple state
- **Redux**: Predictable state container for complex apps
- **Redux Toolkit**: Simplified Redux with less boilerplate

### Data Fetching
- **Fetch API**: Native browser API
- **Axios**: Feature-rich HTTP client
- **Custom Hooks**: Reusable data fetching logic
- **Debouncing/Throttling**: Performance optimization

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Built-in dark mode support

## 💡 Best Practices

### State Management
- Use Context for simple, app-wide state
- Use Redux for complex state logic
- Prefer Redux Toolkit over plain Redux
- Split contexts to avoid unnecessary re-renders
- Memoize context values

### Data Fetching
- Use custom hooks for reusable logic
- Handle loading and error states
- Debounce search inputs
- Throttle scroll events
- Implement pagination or infinite scroll

### Styling
- Use utility classes for rapid development
- Build reusable components
- Leverage responsive utilities
- Enable dark mode support
- Customize Tailwind config for brand colors

## 🚀 Advanced Patterns

- **Custom Hooks**: Extract and reuse logic
- **Error Boundaries**: Catch and handle errors
- **Code Splitting**: Reduce bundle size
- **Memoization**: Optimize performance
- **Selectors**: Efficient state selection

## 📚 When to Use What

### Context API
- Theme (light/dark mode)
- User authentication
- Language/locale
- Simple app-wide state

### Redux
- Complex state logic
- Large applications
- Need for middleware
- Time-travel debugging
- DevTools integration

### Tailwind CSS
- Rapid prototyping
- Consistent design system
- Utility-first approach
- Small production bundle

## 💡 Tips

- Start with Context API, move to Redux if needed
- Use Redux Toolkit for new projects
- Create custom hooks for reusable logic
- Optimize data fetching with debouncing/throttling
- Build reusable Tailwind components
- Practice building complex applications
