/**
 * ============================================
 * STATE MANAGEMENT - CONTEXT API - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Context API
 * - When to use Context
 * - Provider & Consumer
 * - Context vs Redux
 * - Avoiding unnecessary re-renders
 */

import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';

// ============================================
// 1. CONTEXT API BASICS
// ============================================

/**
 * CONTEXT API
 * 
 * What is it?
 * - Built-in React feature for state management
 * - Share data across component tree
 * - Avoid props drilling
 * - No need for external libraries
 * 
 * When to Use:
 * - Theme (light/dark mode)
 * - User authentication
 * - Language/locale
 * - App-wide settings
 * - Data that many components need
 * 
 * When NOT to Use:
 * - Local component state (use useState)
 * - Complex state logic (consider Redux)
 * - High-frequency updates (performance issues)
 */

// Basic Context Creation
const ThemeContext = createContext();

// Basic Context Provider
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Using Context with useContext Hook
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <button
      onClick={toggleTheme}
      style={{
        background: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff'
      }}
    >
      Current theme: {theme}
    </button>
  );
}

// Complete Example
function AppWithTheme() {
  return (
    <ThemeProvider>
      <ThemedButton />
    </ThemeProvider>
  );
}

// ============================================
// 2. PROVIDER & CONSUMER
// ============================================

/**
 * PROVIDER & CONSUMER
 * 
 * Provider:
 * - Wraps components that need context
 * - Provides value to all children
 * - Can be nested
 * 
 * Consumer (Legacy):
 * - Old way to consume context
 * - Use useContext hook instead (modern)
 */

// Provider Example
const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Fetch user on mount
    fetch('/api/user')
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, []);
  
  const login = (userData) => {
    setUser(userData);
  };
  
  const logout = () => {
    setUser(null);
  };
  
  const value = {
    user,
    loading,
    login,
    logout
  };
  
  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

// Using Context
function UserProfile() {
  const { user, loading } = useContext(UserContext);
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please log in</div>;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}

// Consumer (Legacy - not recommended)
function LegacyConsumer() {
  return (
    <UserContext.Consumer>
      {({ user }) => (
        <div>{user?.name}</div>
      )}
    </UserContext.Consumer>
  );
}

// ============================================
// 3. MULTIPLE CONTEXTS
// ============================================

// Multiple Contexts
const ThemeContext2 = createContext();
const LanguageContext = createContext();

function MultiContextProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('en');
  
  return (
    <ThemeContext2.Provider value={{ theme, setTheme }}>
      <LanguageContext.Provider value={{ language, setLanguage }}>
        {children}
      </LanguageContext.Provider>
    </ThemeContext2.Provider>
  );
}

function ComponentUsingMultipleContexts() {
  const { theme } = useContext(ThemeContext2);
  const { language } = useContext(LanguageContext);
  
  return (
    <div>
      <p>Theme: {theme}</p>
      <p>Language: {language}</p>
    </div>
  );
}

// ============================================
// 4. CUSTOM CONTEXT HOOKS
// ============================================

/**
 * CUSTOM CONTEXT HOOKS
 * 
 * Benefits:
 * - Reusable logic
 * - Type safety (with TypeScript)
 * - Error handling
 * - Cleaner component code
 */

// Custom Hook with Error Handling
function useTheme() {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  
  return context;
}

function ComponentUsingCustomHook() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Theme: {theme}
    </button>
  );
}

// Custom Hook for User Context
function useUser() {
  const context = useContext(UserContext);
  
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  
  return context;
}

function ComponentUsingUserHook() {
  const { user, login, logout } = useUser();
  
  if (!user) {
    return <button onClick={() => login({ name: 'John' })}>Login</button>;
  }
  
  return (
    <div>
      <p>Welcome, {user.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

// ============================================
// 5. AVOIDING UNNECESSARY RE-RENDERS
// ============================================

/**
 * PERFORMANCE OPTIMIZATION
 * 
 * Problem:
 * - Context value changes trigger re-renders
 * - All consumers re-render
 * - Can cause performance issues
 * 
 * Solutions:
 * - Split contexts (separate concerns)
 * - Memoize context value
 * - Memoize consumers
 */

// ❌ BAD: New object on every render
function BadContextProvider({ children }) {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  // ❌ New object every render - causes re-renders
  const value = {
    count,
    setCount,
    name,
    setName
  };
  
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// ✅ GOOD: Memoized context value
const AppContext = createContext();

function GoodContextProvider({ children }) {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  // ✅ Memoized - only changes when dependencies change
  const value = useMemo(() => ({
    count,
    setCount,
    name,
    setName
  }), [count, name]);
  
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// ✅ BETTER: Split contexts
const CountContext = createContext();
const NameContext = createContext();

function SplitContextProvider({ children }) {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  const countValue = useMemo(() => ({ count, setCount }), [count]);
  const nameValue = useMemo(() => ({ name, setName }), [name]);
  
  return (
    <CountContext.Provider value={countValue}>
      <NameContext.Provider value={nameValue}>
        {children}
      </NameContext.Provider>
    </CountContext.Provider>
  );
}

// Components only re-render when their context changes
function CountComponent() {
  const { count } = useContext(CountContext);
  return <div>Count: {count}</div>; // Only re-renders when count changes
}

function NameComponent() {
  const { name } = useContext(NameContext);
  return <div>Name: {name}</div>; // Only re-renders when name changes
}

// Memoized Consumers
const MemoizedCountComponent = React.memo(function CountComponent({ count }) {
  return <div>Count: {count}</div>;
});

function ParentWithMemoizedChild() {
  const { count } = useContext(CountContext);
  return <MemoizedCountComponent count={count} />;
}

// ============================================
// 6. CONTEXT vs REDUX
// ============================================

/**
 * CONTEXT API vs REDUX
 * 
 * Context API:
 * - Built into React
 * - Simpler setup
 * - Good for simple state
 * - No middleware
 * - No DevTools
 * - Can cause performance issues
 * 
 * Redux:
 * - External library
 * - More complex setup
 * - Better for complex state
 * - Middleware support
 * - DevTools
 * - Better performance
 * 
 * When to Use Context:
 * - Simple state management
 * - Theme, auth, language
 * - Small to medium apps
 * 
 * When to Use Redux:
 * - Complex state logic
 * - Large applications
 * - Need time-travel debugging
 * - Need middleware
 * - Need DevTools
 */

// Context Example (Simple)
const SimpleContext = createContext();

function SimpleProvider({ children }) {
  const [state, setState] = useState({ count: 0 });
  return (
    <SimpleContext.Provider value={{ state, setState }}>
      {children}
    </SimpleContext.Provider>
  );
}

// ============================================
// 7. COMPLETE CONTEXT EXAMPLE
// ============================================

// Authentication Context
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      fetch('/api/user', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          setUser(data);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);
  
  const login = async (credentials) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    const data = await response.json();
    localStorage.setItem('token', data.token);
    setUser(data.user);
  };
  
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };
  
  const value = useMemo(() => ({
    user,
    loading,
    login,
    logout
  }), [user, loading]);
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email, password });
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
}

function Dashboard() {
  const { user, logout } = useAuth();
  
  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

function AppWithAuth() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}

function App() {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  
  return user ? <Dashboard /> : <LoginPage />;
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Context API: Built-in state management
 * 2. Provider: Wraps components, provides value
 * 3. useContext: Hook to consume context
 * 4. Custom hooks: Reusable, type-safe
 * 5. Performance: Memoize values, split contexts
 * 6. Context vs Redux: Context for simple, Redux for complex
 * 7. Multiple contexts: Separate concerns
 * 
 * BEST PRACTICES:
 * - Use custom hooks for context
 * - Memoize context values
 * - Split contexts by concern
 * - Add error handling to hooks
 * - Don't overuse context
 * 
 * NEXT STEPS:
 * - Learn Redux
 * - Understand Redux Toolkit
 */

export {
  ThemeContext,
  ThemeProvider,
  ThemedButton,
  AppWithTheme,
  UserContext,
  UserProvider,
  UserProfile,
  LegacyConsumer,
  ThemeContext2,
  LanguageContext,
  MultiContextProvider,
  ComponentUsingMultipleContexts,
  useTheme,
  ComponentUsingCustomHook,
  useUser,
  ComponentUsingUserHook,
  AppContext,
  BadContextProvider,
  GoodContextProvider,
  CountContext,
  NameContext,
  SplitContextProvider,
  CountComponent,
  NameComponent,
  MemoizedCountComponent,
  ParentWithMemoizedChild,
  SimpleContext,
  SimpleProvider,
  AuthContext,
  AuthProvider,
  useAuth,
  LoginPage,
  Dashboard,
  AppWithAuth,
  App
};
