/**
 * ============================================
 * REACT.JS FUNDAMENTALS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - What is React & why it's used
 * - SPA vs MPA
 * - Virtual DOM & Reconciliation
 * - JSX (how it works under the hood)
 * - Babel (JSX → JS transformation)
 * - Folder structure & best practices
 */

// ============================================
// 1. WHAT IS REACT & WHY IT'S USED
// ============================================

/**
 * React is a JavaScript library for building user interfaces, particularly web applications.
 * 
 * WHY REACT?
 * 
 * 1. Component-Based Architecture
 *    - Reusable, modular UI components
 *    - Easier to maintain and test
 *    - Promotes code reusability
 * 
 * 2. Declarative Syntax
 *    - Describe what UI should look like
 *    - React handles how to update the DOM
 *    - More predictable and easier to debug
 * 
 * 3. Virtual DOM
 *    - Efficient updates
 *    - Only re-renders what changed
 *    - Better performance than direct DOM manipulation
 * 
 * 4. Unidirectional Data Flow
 *    - Data flows down (parent → child)
 *    - Events flow up (child → parent)
 *    - Predictable state management
 * 
 * 5. Large Ecosystem
 *    - Rich ecosystem of libraries
 *    - Strong community support
 *    - Extensive documentation
 * 
 * 6. Developer Experience
 *    - Hot reloading
 *    - Great debugging tools (React DevTools)
 *    - JSX makes code more readable
 */

// Example: Imperative vs Declarative
// ===================================

// IMPERATIVE (Vanilla JS) - How to do it
function imperativeExample() {
  const button = document.createElement('button');
  button.textContent = 'Click me';
  button.className = 'btn-primary';
  button.onclick = function() {
    alert('Clicked!');
  };
  document.body.appendChild(button);
}

// DECLARATIVE (React) - What you want
function DeclarativeExample() {
  return (
    <button className="btn-primary" onClick={() => alert('Clicked!')}>
      Click me
    </button>
  );
}

// ============================================
// 2. SPA vs MPA
// ============================================

/**
 * SINGLE PAGE APPLICATION (SPA)
 * 
 * Characteristics:
 * - Single HTML page
 * - JavaScript handles routing
 * - Content loaded dynamically
 * - No full page reloads
 * 
 * Advantages:
 * - Faster navigation (no page reloads)
 * - Better user experience
 * - Can work offline (with service workers)
 * - Smoother transitions
 * 
 * Disadvantages:
 * - Initial load can be slower
 * - SEO challenges (though solvable with SSR)
 * - More complex state management
 * - Browser history management needed
 * 
 * Examples: Gmail, Facebook, Twitter, Netflix
 */

// SPA Example Structure
function SPAExample() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

/**
 * MULTI PAGE APPLICATION (MPA)
 * 
 * Characteristics:
 * - Multiple HTML pages
 * - Server handles routing
 * - Full page reloads on navigation
 * - Traditional web architecture
 * 
 * Advantages:
 * - Better SEO (out of the box)
 * - Simpler architecture
 * - Faster initial page load
 * - Works without JavaScript
 * 
 * Disadvantages:
 * - Slower navigation (full reloads)
 * - Less interactive
 * - More server requests
 * - State management across pages is harder
 * 
 * Examples: Traditional websites, blogs, e-commerce (some)
 */

// ============================================
// 3. VIRTUAL DOM & RECONCILIATION
// ============================================

/**
 * VIRTUAL DOM
 * 
 * What is it?
 * - A JavaScript representation of the real DOM
 * - Lightweight copy of the DOM tree
 * - Stored in memory
 * 
 * Why Virtual DOM?
 * 
 * Problem with Real DOM:
 * - Direct DOM manipulation is slow
 * - Every change triggers reflow/repaint
 * - Difficult to track what changed
 * 
 * Solution - Virtual DOM:
 * - Changes are made to Virtual DOM first
 * - React compares (diffs) old vs new Virtual DOM
 * - Only updates what actually changed in Real DOM
 * - Batches multiple updates together
 * 
 * How it works:
 * 1. State changes
 * 2. React creates new Virtual DOM tree
 * 3. React compares (diffs) with previous Virtual DOM
 * 4. React calculates minimal changes needed
 * 5. React updates only changed nodes in Real DOM
 */

// Virtual DOM Example
function VirtualDOMExample() {
  const [count, setCount] = useState(0);
  
  // When count changes:
  // 1. React creates new Virtual DOM tree
  // 2. Compares with previous tree
  // 3. Finds only the <p> tag changed
  // 4. Updates only that element in Real DOM
  
  return (
    <div>
      <h1>Counter</h1>
      <p>Count: {count}</p>  {/* Only this updates */}
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

/**
 * RECONCILIATION
 * 
 * Reconciliation is the process by which React updates the DOM.
 * 
 * Algorithm:
 * - React uses a "diffing" algorithm
 * - Compares element types
 * - Compares props
 * - Compares keys (for lists)
 * 
 * Rules:
 * 1. Elements of different types → Replace entire tree
 * 2. Elements of same type → Update only changed attributes
 * 3. Component updates → React recurses on children
 * 4. Keys help React identify which items changed
 */

// Reconciliation Example
function ReconciliationExample() {
  const [items, setItems] = useState(['A', 'B', 'C']);
  
  // Without keys, React might re-render all items
  // With keys, React knows which item changed
  return (
    <ul>
      {items.map(item => (
        <li key={item}>{item}</li>  // Key helps React track items
      ))}
    </ul>
  );
}

// ============================================
// 4. JSX (JAVASCRIPT XML)
// ============================================

/**
 * JSX is a syntax extension for JavaScript that looks like HTML.
 * 
 * IMPORTANT: JSX is NOT HTML!
 * - It's syntactic sugar for React.createElement()
 * - Gets transpiled to JavaScript
 * - Must return a single parent element (or Fragment)
 * 
 * How JSX Works Under the Hood:
 * 
 * JSX Code:
 * ```jsx
 * const element = <h1 className="title">Hello</h1>;
 * ```
 * 
 * Transpiled to:
 * ```js
 * const element = React.createElement(
 *   'h1',
 *   { className: 'title' },
 *   'Hello'
 * );
 * ```
 * 
 * JSX Rules:
 * 1. Must return single root element (or Fragment)
 * 2. Use className instead of class
 * 3. Use camelCase for attributes (onClick, not onclick)
 * 4. Self-closing tags must have />
 * 5. JavaScript expressions in {}
 * 6. Comments: {/* comment */}
 */

// JSX Examples
function JSXExamples() {
  const name = 'John';
  const isLoggedIn = true;
  const items = ['Apple', 'Banana', 'Cherry'];
  
  return (
    <>
      {/* 1. Basic JSX */}
      <h1>Hello, {name}!</h1>
      
      {/* 2. Conditional Rendering */}
      {isLoggedIn ? <p>Welcome back!</p> : <p>Please log in</p>}
      
      {/* 3. Lists */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      
      {/* 4. Inline Styles (object) */}
      <div style={{ color: 'red', fontSize: '20px' }}>
        Styled text
      </div>
      
      {/* 5. Attributes */}
      <input 
        type="text"
        className="input-field"
        placeholder="Enter name"
        disabled={false}
      />
      
      {/* 6. Event Handlers */}
      <button onClick={() => alert('Clicked!')}>
        Click me
      </button>
    </>
  );
}

// JSX vs React.createElement Comparison
function JSXComparison() {
  // JSX Version (easier to read)
  const jsxElement = (
    <div className="container">
      <h1>Title</h1>
      <p>Content</p>
    </div>
  );
  
  // Equivalent React.createElement (what JSX compiles to)
  const createElementVersion = React.createElement(
    'div',
    { className: 'container' },
    React.createElement('h1', null, 'Title'),
    React.createElement('p', null, 'Content')
  );
  
  return jsxElement; // Both are equivalent
}

// ============================================
// 5. BABEL (JSX → JS TRANSFORMATION)
// ============================================

/**
 * BABEL
 * 
 * What is Babel?
 * - JavaScript compiler/transpiler
 * - Converts modern JS/JSX to browser-compatible JS
 * - Allows you to use latest JavaScript features
 * 
 * What Babel Does:
 * 1. Transpiles JSX to React.createElement()
 * 2. Converts ES6+ to ES5 (if needed)
 * 3. Polyfills missing features
 * 4. Optimizes code
 * 
 * Babel Transformation Process:
 * 
 * Input (JSX):
 * ```jsx
 * const App = () => <h1>Hello</h1>;
 * ```
 * 
 * Output (JavaScript):
 * ```js
 * const App = () => React.createElement('h1', null, 'Hello');
 * ```
 * 
 * Babel Plugins:
 * - @babel/preset-react: Transforms JSX
 * - @babel/preset-env: Transforms modern JS
 * - @babel/plugin-proposal-class-properties: Class properties
 */

// Example showing what Babel does
function BabelTransformation() {
  // Before Babel (JSX):
  const element1 = <div className="box">Content</div>;
  
  // After Babel (JavaScript):
  const element2 = React.createElement(
    'div',
    { className: 'box' },
    'Content'
  );
  
  // Both produce the same result
  return element1;
}

// ============================================
// 6. FOLDER STRUCTURE & BEST PRACTICES
// ============================================

/**
 * RECOMMENDED FOLDER STRUCTURE
 * 
 * Option 1: Feature-Based (Recommended for large apps)
 * ```
 * src/
 *   components/
 *     common/          # Reusable components
 *       Button/
 *         Button.jsx
 *         Button.css
 *         Button.test.js
 *       Modal/
 *     features/        # Feature-specific components
 *       auth/
 *         LoginForm/
 *         SignupForm/
 *       dashboard/
 *         DashboardCard/
 *   hooks/             # Custom hooks
 *     useAuth.js
 *     useFetch.js
 *   utils/             # Utility functions
 *     helpers.js
 *     constants.js
 *   services/          # API calls
 *     api.js
 *     authService.js
 *   store/             # State management (Redux)
 *     slices/
 *     store.js
 *   styles/            # Global styles
 *     global.css
 *   assets/            # Images, fonts, etc.
 *   App.jsx
 *   index.js
 * ```
 * 
 * Option 2: Type-Based (Good for small-medium apps)
 * ```
 * src/
 *   components/
 *   hooks/
 *   utils/
 *   services/
 *   styles/
 *   App.jsx
 *   index.js
 * ```
 */

// Example Component Structure
// ============================

// Button/Button.jsx
import React from 'react';
import './Button.css';
import PropTypes from 'prop-types';

/**
 * Reusable Button Component
 * 
 * Best Practices:
 * 1. Single responsibility
 * 2. Props validation
 * 3. Default props
 * 4. CSS modules or styled-components
 * 5. Tests alongside component
 */
function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false,
  type = 'button'
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  disabled: PropTypes.bool,
  type: PropTypes.string
};

export default Button;

// ============================================
// BEST PRACTICES
// ============================================

/**
 * 1. COMPONENT NAMING
 *    - Use PascalCase for components
 *    - Use descriptive names
 *    - Match file name to component name
 * 
 * 2. FILE ORGANIZATION
 *    - One component per file
 *    - Co-locate related files (component, styles, tests)
 *    - Use index.js for cleaner imports
 * 
 * 3. PROPS
 *    - Use PropTypes or TypeScript
 *    - Provide default values
 *    - Destructure props
 *    - Don't mutate props
 * 
 * 4. STATE
 *    - Keep state as low as possible
 *    - Use useState for simple state
 *    - Use useReducer for complex state
 *    - Don't mutate state directly
 * 
 * 5. PERFORMANCE
 *    - Use React.memo for expensive components
 *    - Use useMemo for expensive calculations
 *    - Use useCallback for function props
 *    - Code split with React.lazy
 * 
 * 6. CODE QUALITY
 *    - Keep components small and focused
 *    - Extract logic to custom hooks
 *    - Use meaningful variable names
 *    - Add comments for complex logic
 *    - Write tests
 */

// Example: Well-structured Component
function WellStructuredComponent() {
  // 1. Hooks at the top
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  
  // 2. Derived state/calculations
  const doubleCount = count * 2;
  
  // 3. Event handlers
  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };
  
  // 4. Effects
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  
  // 5. Early returns
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  // 6. Render
  return (
    <div>
      <p>Count: {count}</p>
      <p>Double: {doubleCount}</p>
      <button onClick={handleIncrement}>Increment</button>
    </div>
  );
}

// ============================================
// COMPLETE EXAMPLE: REACT APP SETUP
// ============================================

// index.js (Entry point)
function IndexExample() {
  return `
    import React from 'react';
    import ReactDOM from 'react-dom/client';
    import './index.css';
    import App from './App';
    
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  `;
}

// App.jsx (Main component)
function AppExample() {
  return `
    import React from 'react';
    import Header from './components/Header';
    import MainContent from './components/MainContent';
    import Footer from './components/Footer';
    import './App.css';
    
    function App() {
      return (
        <div className="app">
          <Header />
          <MainContent />
          <Footer />
        </div>
      );
    }
    
    export default App;
  `;
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. React is a library for building UIs with components
 * 2. SPAs provide better UX but need careful routing/state management
 * 3. Virtual DOM enables efficient updates
 * 4. JSX is syntactic sugar for React.createElement()
 * 5. Babel transpiles JSX and modern JS to browser-compatible code
 * 6. Good folder structure improves maintainability
 * 7. Follow best practices for scalable applications
 * 
 * NEXT STEPS:
 * - Learn about Components (functional vs class)
 * - Understand Props and State
 * - Master React Hooks
 */

export {
  DeclarativeExample,
  SPAExample,
  VirtualDOMExample,
  ReconciliationExample,
  JSXExamples,
  JSXComparison,
  BabelTransformation,
  Button,
  WellStructuredComponent
};
