/**
 * ============================================
 * RENDERING & PERFORMANCE - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Conditional rendering
 * - Lists & keys
 * - Re-rendering behavior
 * - Memoization (React.memo)
 * - Lazy loading (React.lazy, Suspense)
 * - Code splitting
 */

import React, { useState, memo, useMemo, useCallback, lazy, Suspense } from 'react';

// ============================================
// 1. CONDITIONAL RENDERING
// ============================================

/**
 * CONDITIONAL RENDERING
 * 
 * Methods:
 * 1. if/else statements
 * 2. Ternary operator (? :)
 * 3. Logical AND (&&)
 * 4. Switch statements
 * 5. Early returns
 */

// Method 1: if/else
function IfElseRendering({ isLoggedIn }) {
  if (isLoggedIn) {
    return <div>Welcome back!</div>;
  } else {
    return <div>Please log in</div>;
  }
}

// Method 2: Ternary Operator
function TernaryRendering({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (
        <div>Welcome back!</div>
      ) : (
        <div>Please log in</div>
      )}
    </div>
  );
}

// Method 3: Logical AND (&&)
function LogicalAndRendering({ items }) {
  return (
    <div>
      {items.length > 0 && (
        <ul>
          {items.map(item => <li key={item.id}>{item.name}</li>)}
        </ul>
      )}
      {items.length === 0 && <p>No items found</p>}
    </div>
  );
}

// Method 4: Switch Statement
function SwitchRendering({ status }) {
  switch (status) {
    case 'loading':
      return <div>Loading...</div>;
    case 'success':
      return <div>Success!</div>;
    case 'error':
      return <div>Error occurred</div>;
    default:
      return <div>Unknown status</div>;
  }
}

// Method 5: Early Returns
function EarlyReturnRendering({ user, loading, error }) {
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!user) return <div>No user found</div>;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}

// Complex Conditional Rendering
function ComplexConditional({ user, permissions }) {
  const canEdit = permissions.includes('edit');
  const canDelete = permissions.includes('delete');
  const isAdmin = user.role === 'admin';
  
  return (
    <div>
      <h1>{user.name}</h1>
      {isAdmin && <p>Admin User</p>}
      {canEdit && <button>Edit</button>}
      {canDelete && <button>Delete</button>}
      {!canEdit && !canDelete && <p>No permissions</p>}
    </div>
  );
}

// ============================================
// 2. LISTS & KEYS
// ============================================

/**
 * LISTS & KEYS
 * 
 * Keys:
 * - Help React identify which items changed
 * - Must be unique among siblings
 * - Should be stable (don't use index if items can reorder)
 * - Not passed as props to child components
 */

// Basic List Rendering
function BasicList({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

// ❌ BAD: Using Index as Key (when items can reorder)
function BadKeyUsage({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item.name}</li> // ❌ Bad if items can reorder
      ))}
    </ul>
  );
}

// ✅ GOOD: Using Unique ID as Key
function GoodKeyUsage({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li> // ✅ Good
      ))}
    </ul>
  );
}

// List with Complex Components
function TodoList({ todos, onToggle, onDelete }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}

// Nested Lists
function NestedList({ categories }) {
  return (
    <ul>
      {categories.map(category => (
        <li key={category.id}>
          <h3>{category.name}</h3>
          <ul>
            {category.items.map(item => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

// Filtered Lists
function FilteredList({ items, filter }) {
  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(filter.toLowerCase())
  );
  
  return (
    <ul>
      {filteredItems.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

// ============================================
// 3. RE-RENDERING BEHAVIOR
// ============================================

/**
 * RE-RENDERING
 * 
 * React re-renders when:
 * 1. State changes (useState)
 * 2. Props change
 * 3. Parent component re-renders
 * 4. Context value changes
 * 
 * React does NOT re-render when:
 * - useRef value changes
 * - Variables outside component change
 */

// Understanding Re-renders
function ReRenderExample() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  console.log('Component re-rendered');
  
  return (
    <div>
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setName('Jane')}>Change Name</button>
    </div>
  );
}

// Parent Re-render Causes Child Re-render
function ParentComponent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <button onClick={() => setName('Jane')}>Name: {name}</button>
      <ChildComponent name={name} />
      {/* Child re-renders even when only count changes! */}
    </div>
  );
}

function ChildComponent({ name }) {
  console.log('Child re-rendered');
  return <div>Name: {name}</div>;
}

// Preventing Unnecessary Re-renders
const MemoizedChild = memo(function ChildComponent({ name }) {
  console.log('Child re-rendered');
  return <div>Name: {name}</div>;
});

function ParentWithMemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <button onClick={() => setName('Jane')}>Name: {name}</button>
      <MemoizedChild name={name} />
      {/* Child only re-renders when name changes */}
    </div>
  );
}

// ============================================
// 4. MEMOIZATION (React.memo)
// ============================================

/**
 * React.memo
 * 
 * Purpose:
 * - Prevents re-render if props haven't changed
 * - Shallow comparison by default
 * - Can provide custom comparison function
 */

// Basic React.memo
const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
  console.log('Expensive component rendered');
  // Expensive calculation
  let result = 0;
  for (let i = 0; i < 1000000; i++) {
    result += i;
  }
  return <div>Data: {data}, Result: {result}</div>;
});

function ParentWithExpensive() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState('Hello');
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <button onClick={() => setData('World')}>Change Data</button>
      <ExpensiveComponent data={data} />
      {/* Only re-renders when data changes */}
    </div>
  );
}

// React.memo with Custom Comparison
const CustomMemoComponent = memo(
  function CustomComponent({ user }) {
    return (
      <div>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison: only re-render if name or email changed
    return (
      prevProps.user.name === nextProps.user.name &&
      prevProps.user.email === nextProps.user.email
    );
  }
);

// React.memo with Object Props
function ParentWithObject() {
  const [count, setCount] = useState(0);
  
  // ❌ BAD: New object on every render
  const user = { name: 'John', email: 'john@example.com' };
  
  // ✅ GOOD: Memoized object
  const memoizedUser = useMemo(
    () => ({ name: 'John', email: 'john@example.com' }),
    [] // Only create once
  );
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <MemoizedChild user={memoizedUser} />
    </div>
  );
}

const MemoizedChild = memo(function Child({ user }) {
  return <div>{user.name}</div>;
});

// ============================================
// 5. LAZY LOADING (React.lazy, Suspense)
// ============================================

/**
 * React.lazy & Suspense
 * 
 * Purpose:
 * - Code splitting
 * - Load components on demand
 * - Reduce initial bundle size
 * - Improve performance
 */

// Lazy Loading a Component
const LazyComponent = lazy(() => import('./LazyComponent'));

function AppWithLazy() {
  const [showLazy, setShowLazy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowLazy(true)}>Load Lazy Component</button>
      {showLazy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
}

// Lazy Loading with Route
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

function AppWithLazyRoutes() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Suspense>
  );
}

// Multiple Lazy Components
const Dashboard = lazy(() => import('./Dashboard'));
const Profile = lazy(() => import('./Profile'));
const Settings = lazy(() => import('./Settings'));

function AppWithMultipleLazy() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard />
      <Profile />
      <Settings />
    </Suspense>
  );
}

// Lazy Loading with Error Boundary
function LazyWithErrorBoundary() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </ErrorBoundary>
  );
}

// ============================================
// 6. CODE SPLITTING
// ============================================

/**
 * CODE SPLITTING
 * 
 * Methods:
 * 1. React.lazy (component-level)
 * 2. Dynamic import() (route-level)
 * 3. Webpack code splitting
 * 4. Third-party libraries
 */

// Route-based Code Splitting
function RouteBasedSplitting() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route 
            path="/" 
            element={<lazy(() => import('./pages/Home')) />} 
          />
          <Route 
            path="/about" 
            element={<lazy(() => import('./pages/About')) />} 
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

// Component-based Code Splitting
function ComponentBasedSplitting() {
  const [showModal, setShowModal] = useState(false);
  const [Modal, setModal] = useState(null);
  
  const loadModal = async () => {
    const ModalComponent = await import('./Modal');
    setModal(() => ModalComponent.default);
    setShowModal(true);
  };
  
  return (
    <div>
      <button onClick={loadModal}>Open Modal</button>
      {showModal && Modal && <Modal />}
    </div>
  );
}

// Conditional Code Splitting
function ConditionalSplitting({ userRole }) {
  const AdminPanel = lazy(() => import('./AdminPanel'));
  const UserPanel = lazy(() => import('./UserPanel'));
  
  return (
    <Suspense fallback={<div>Loading panel...</div>}>
      {userRole === 'admin' ? <AdminPanel /> : <UserPanel />}
    </Suspense>
  );
}

// ============================================
// 7. PERFORMANCE OPTIMIZATION PATTERNS
// ============================================

// Pattern 1: useMemo for Expensive Calculations
function ExpensiveCalculation({ items, filter }) {
  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item => 
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);
  
  return (
    <ul>
      {filteredItems.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

// Pattern 2: useCallback for Function Props
function ParentWithCallback() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);
  
  // ✅ Memoized callback
  const handleAdd = useCallback((item) => {
    setItems(prev => [...prev, item]);
  }, []); // Empty deps = function never changes
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <ChildComponent onAdd={handleAdd} />
      {/* Child won't re-render when count changes */}
    </div>
  );
}

const ChildComponent = memo(function Child({ onAdd }) {
  return <button onClick={() => onAdd('New Item')}>Add Item</button>;
});

// Pattern 3: Virtualization for Long Lists
// (Using react-window or react-virtualized)
function VirtualizedList({ items }) {
  // For very long lists, use virtualization
  // This is a conceptual example
  return (
    <div style={{ height: '400px', overflow: 'auto' }}>
      {items.map(item => (
        <div key={item.id} style={{ height: '50px' }}>
          {item.name}
        </div>
      ))}
    </div>
  );
}

// Pattern 4: Debouncing Expensive Operations
function DebouncedSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      // Expensive search operation
      fetch(`/api/search?q=${searchTerm}`)
        .then(res => res.json())
        .then(setResults);
    }, 500); // Wait 500ms after user stops typing
    
    return () => clearTimeout(timer);
  }, [searchTerm]);
  
  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      <ul>
        {results.map(result => (
          <li key={result.id}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Conditional rendering: if/else, ternary, &&, switch, early returns
 * 2. Lists need keys: unique, stable, not index (if reordering)
 * 3. Re-renders: state/props changes, parent re-renders
 * 4. React.memo: prevents re-render if props unchanged
 * 5. React.lazy: code splitting, load on demand
 * 6. Suspense: shows fallback while loading
 * 7. Code splitting: reduces initial bundle size
 * 8. Performance: useMemo, useCallback, memoization
 * 
 * BEST PRACTICES:
 * - Use unique, stable keys for lists
 * - Memoize expensive calculations
 * - Lazy load routes and heavy components
 * - Use React.memo for expensive components
 * - Debounce expensive operations
 * 
 * NEXT STEPS:
 * - Learn Forms & Events
 * - Understand Routing
 */

export {
  IfElseRendering,
  TernaryRendering,
  LogicalAndRendering,
  SwitchRendering,
  EarlyReturnRendering,
  ComplexConditional,
  BasicList,
  BadKeyUsage,
  GoodKeyUsage,
  TodoList,
  TodoItem,
  NestedList,
  FilteredList,
  ReRenderExample,
  ParentComponent,
  ChildComponent,
  MemoizedChild,
  ParentWithMemo,
  ExpensiveComponent,
  ParentWithExpensive,
  CustomMemoComponent,
  ParentWithObject,
  AppWithLazy,
  AppWithLazyRoutes,
  AppWithMultipleLazy,
  LazyWithErrorBoundary,
  RouteBasedSplitting,
  ComponentBasedSplitting,
  ConditionalSplitting,
  ExpensiveCalculation,
  ParentWithCallback,
  VirtualizedList,
  DebouncedSearch
};
