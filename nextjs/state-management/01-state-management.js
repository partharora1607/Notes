/**
 * ============================================
 * STATE MANAGEMENT WITH NEXT.JS
 * ============================================
 * 
 * This file covers:
 * - Local state
 * - Context API
 * - Redux with Next.js
 * - Zustand (awareness)
 * - Server vs client state separation
 */

// ============================================
// 1. LOCAL STATE
// ============================================

class LocalState {
  static useState() {
    return `// Client Component
'use client';
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}`;
  }
}

// ============================================
// 2. CONTEXT API
// ============================================

class ContextAPI {
  static setup() {
    return `// app/providers.jsx
'use client';
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

// app/layout.js
import { ThemeProvider } from './providers';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}`;
  }
}

// ============================================
// 3. REDUX WITH NEXT.JS
// ============================================

class ReduxNextJS {
  static setup() {
    return `// app/store.js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './features/counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});

// app/providers.jsx
'use client';
import { Provider } from 'react-redux';
import { store } from './store';

export function ReduxProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}`;
  }
}

// ============================================
// 4. SERVER VS CLIENT STATE
// ============================================

class ServerClientState {
  static separation() {
    return {
      serverState: [
        'Data from database',
        'API responses',
        'User sessions',
        'Fetched in Server Components'
      ],
      clientState: [
        'UI state (modals, forms)',
        'Temporary data',
        'User interactions',
        'Managed with hooks/Context/Redux'
      ]
    };
  }
}

export { LocalState, ContextAPI, ReduxNextJS, ServerClientState };
