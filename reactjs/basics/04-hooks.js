/**
 * ============================================
 * REACT HOOKS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - useState
 * - useEffect (dependency array, cleanup)
 * - useContext
 * - useRef
 * - useMemo
 * - useCallback
 * - useReducer
 * - Custom hooks
 */

import React, { 
  useState, 
  useEffect, 
  useContext, 
  useRef, 
  useMemo, 
  useCallback,
  useReducer,
  createContext
} from 'react';

// ============================================
// 1. useState
// ============================================

/**
 * useState
 * 
 * Purpose:
 * - Add state to functional components
 * - Returns [state, setState] pair
 * - Triggers re-render when state changes
 * 
 * Syntax:
 * const [state, setState] = useState(initialValue);
 */

// Basic useState
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// useState with Function Initializer (Lazy Initialization)
function ExpensiveInitialState() {
  // ✅ Good: Function runs only once
  const [data, setData] = useState(() => {
    console.log('Expensive calculation');
    return expensiveCalculation();
  });
  
  function expensiveCalculation() {
    // Some expensive operation
    return 1000;
  }
  
  return <div>Data: {data}</div>;
}

// useState with Objects
function UserForm() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    age: 0
  });
  
  const updateField = (field, value) => {
    setUser(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  return (
    <form>
      <input
        value={user.name}
        onChange={(e) => updateField('name', e.target.value)}
        placeholder="Name"
      />
      <input
        value={user.email}
        onChange={(e) => updateField('email', e.target.value)}
        placeholder="Email"
      />
      <input
        type="number"
        value={user.age}
        onChange={(e) => updateField('age', parseInt(e.target.value))}
        placeholder="Age"
      />
    </form>
  );
}

// useState with Arrays
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  
  const addTodo = () => {
    setTodos(prev => [...prev, { id: Date.now(), text: input }]);
    setInput('');
  };
  
  const removeTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };
  
  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add todo"
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => removeTodo(todo.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Functional Updates (Important!)
function CounterWithFunctionalUpdate() {
  const [count, setCount] = useState(0);
  
  // ❌ Problem: Multiple rapid clicks might not work correctly
  const badIncrement = () => {
    setCount(count + 1);
    setCount(count + 1); // Uses stale count value
  };
  
  // ✅ Solution: Functional update
  const goodIncrement = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1); // Uses latest state
  };
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={badIncrement}>Bad Increment (x2)</button>
      <button onClick={goodIncrement}>Good Increment (x2)</button>
    </div>
  );
}

// ============================================
// 2. useEffect
// ============================================

/**
 * useEffect
 * 
 * Purpose:
 * - Handle side effects (API calls, subscriptions, DOM manipulation)
 * - Runs after render
 * - Replaces lifecycle methods (componentDidMount, componentDidUpdate, componentWillUnmount)
 * 
 * Syntax:
 * useEffect(() => {
 *   // Effect code
 *   return () => {
 *     // Cleanup code
 *   };
 * }, [dependencies]);
 */

// Basic useEffect (runs after every render)
function BasicEffect() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    console.log('Effect runs after every render');
    document.title = `Count: ${count}`;
  });
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// useEffect with Empty Dependency Array (runs once on mount)
function EffectOnMount() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    console.log('Effect runs only once on mount');
    fetch('/api/data')
      .then(res => res.json())
      .then(data => setData(data));
  }, []); // Empty array = run once
  
  if (!data) return <div>Loading...</div>;
  return <div>Data: {JSON.stringify(data)}</div>;
}

// useEffect with Dependencies (runs when dependencies change)
function EffectWithDependencies() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    console.log('Fetching user:', userId);
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [userId]); // Runs when userId changes
  
  return (
    <div>
      <button onClick={() => setUserId(userId + 1)}>Next User</button>
      {user && <div>User: {user.name}</div>}
    </div>
  );
}

// useEffect Cleanup Function
function EffectWithCleanup() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    console.log('Setting up interval');
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);
    
    // Cleanup function
    return () => {
      console.log('Cleaning up interval');
      clearInterval(interval);
    };
  }, []); // Runs once, cleanup on unmount
  
  return <div>Count: {count}</div>;
}

// useEffect with Event Listeners
function EffectWithEventListener() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    // Cleanup: remove event listener
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []); // Empty array = add listener once, remove on unmount
  
  return (
    <div>
      Mouse position: {mousePosition.x}, {mousePosition.y}
    </div>
  );
}

// Multiple useEffect Hooks
function MultipleEffects() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // Effect 1: Update document title
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  
  // Effect 2: Log name changes
  useEffect(() => {
    console.log('Name changed:', name);
  }, [name]);
  
  // Effect 3: Setup on mount, cleanup on unmount
  useEffect(() => {
    console.log('Component mounted');
    return () => {
      console.log('Component unmounted');
    };
  }, []);
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
}

// Common Mistakes with useEffect
function CommonMistakes() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);
  
  // ❌ MISTAKE 1: Missing dependencies
  useEffect(() => {
    fetch(`/api/data?count=${count}`)
      .then(res => res.json())
      .then(setData);
  }, []); // Missing count in dependencies!
  
  // ✅ CORRECT: Include all dependencies
  useEffect(() => {
    fetch(`/api/data?count=${count}`)
      .then(res => res.json())
      .then(setData);
  }, [count]); // Correct
  
  // ❌ MISTAKE 2: Infinite loop
  useEffect(() => {
    setCount(count + 1); // This will cause infinite loop!
  }, [count]);
  
  return <div>Count: {count}</div>;
}

// ============================================
// 3. useContext
// ============================================

/**
 * useContext
 * 
 * Purpose:
 * - Access context value
 * - Avoid props drilling
 * - Share data across component tree
 * 
 * Syntax:
 * const value = useContext(MyContext);
 */

// Creating Context
const ThemeContext = createContext();
const UserContext = createContext();

// useContext Example
function AppWithContext() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState({ name: 'John', role: 'admin' });
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <UserContext.Provider value={{ user, setUser }}>
        <Header />
        <Content />
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <header style={{ background: theme === 'light' ? '#fff' : '#333' }}>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </header>
  );
}

function Content() {
  const { user } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);
  
  return (
    <div style={{ color: theme === 'light' ? '#000' : '#fff' }}>
      <p>Welcome, {user.name}!</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

// Custom Hook for Context
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

function ComponentUsingCustomHook() {
  const { theme, setTheme } = useTheme();
  return <div>Current theme: {theme}</div>;
}

// ============================================
// 4. useRef
// ============================================

/**
 * useRef
 * 
 * Purpose:
 * - Access DOM elements directly
 * - Store mutable values that don't trigger re-render
 * - Persist values across renders
 * 
 * Syntax:
 * const ref = useRef(initialValue);
 * ref.current = value;
 */

// useRef for DOM Access
function RefForDOM() {
  const inputRef = useRef(null);
  const buttonRef = useRef(null);
  
  const focusInput = () => {
    inputRef.current.focus();
  };
  
  const clickButton = () => {
    buttonRef.current.click();
  };
  
  return (
    <div>
      <input ref={inputRef} type="text" />
      <button ref={buttonRef} onClick={focusInput}>
        Focus Input
      </button>
      <button onClick={clickButton}>Click Button Programmatically</button>
    </div>
  );
}

// useRef for Mutable Values (doesn't trigger re-render)
function RefForMutableValue() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);
  const previousCount = useRef(0);
  
  // Update ref without triggering re-render
  renderCount.current = renderCount.current + 1;
  previousCount.current = count;
  
  return (
    <div>
      <p>Current count: {count}</p>
      <p>Previous count: {previousCount.current}</p>
      <p>Render count: {renderCount.current}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// useRef for Previous Values
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

function ComponentWithPrevious() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);
  
  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// useRef vs useState
function RefVsState() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);
  
  const incrementState = () => {
    setStateCount(stateCount + 1); // Triggers re-render
  };
  
  const incrementRef = () => {
    refCount.current = refCount.current + 1; // Doesn't trigger re-render
    console.log('Ref count:', refCount.current);
  };
  
  return (
    <div>
      <p>State count: {stateCount} (triggers re-render)</p>
      <p>Ref count: {refCount.current} (doesn't trigger re-render)</p>
      <button onClick={incrementState}>Increment State</button>
      <button onClick={incrementRef}>Increment Ref</button>
    </div>
  );
}

// ============================================
// 5. useMemo
// ============================================

/**
 * useMemo
 * 
 * Purpose:
 * - Memoize expensive calculations
 * - Prevent unnecessary recalculations
 * - Optimize performance
 * 
 * Syntax:
 * const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
 */

// useMemo for Expensive Calculations
function ExpensiveCalculation() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);
  
  // ❌ Without useMemo: Recalculates on every render
  const expensiveValue = (() => {
    console.log('Expensive calculation running');
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i;
    }
    return result + count;
  })();
  
  // ✅ With useMemo: Only recalculates when count changes
  const memoizedValue = useMemo(() => {
    console.log('Memoized calculation running');
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i;
    }
    return result + count;
  }, [count]);
  
  return (
    <div>
      <p>Count: {count}</p>
      <p>Other State: {otherState}</p>
      <p>Memoized Value: {memoizedValue}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <button onClick={() => setOtherState(otherState + 1)}>Increment Other</button>
    </div>
  );
}

// useMemo for Object/Array References
function MemoizedReference() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  // ❌ Without useMemo: New object on every render
  const user = {
    name,
    count
  };
  
  // ✅ With useMemo: Same object reference if dependencies unchanged
  const memoizedUser = useMemo(() => ({
    name,
    count
  }), [name, count]);
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <ChildComponent user={memoizedUser} />
    </div>
  );
}

function ChildComponent({ user }) {
  useEffect(() => {
    console.log('User object changed');
  }, [user]);
  
  return <div>{user.name} - {user.count}</div>;
}

// ============================================
// 6. useCallback
// ============================================

/**
 * useCallback
 * 
 * Purpose:
 * - Memoize functions
 * - Prevent unnecessary re-creations
 * - Optimize child component re-renders
 * 
 * Syntax:
 * const memoizedCallback = useCallback(() => { doSomething(a, b); }, [a, b]);
 */

// useCallback Example
function CallbackExample() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  // ❌ Without useCallback: New function on every render
  const handleClick = () => {
    console.log('Clicked', count);
  };
  
  // ✅ With useCallback: Same function reference if dependencies unchanged
  const memoizedHandleClick = useCallback(() => {
    console.log('Clicked', count);
  }, [count]);
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <ChildComponent onClick={memoizedHandleClick} />
    </div>
  );
}

function ChildComponent({ onClick }) {
  useEffect(() => {
    console.log('onClick function changed');
  }, [onClick]);
  
  return <button onClick={onClick}>Click me</button>;
}

// useCallback with API Calls
function CallbackWithAPI() {
  const [userId, setUserId] = useState(1);
  const [data, setData] = useState(null);
  
  // ✅ Memoized fetch function
  const fetchUser = useCallback(async (id) => {
    const response = await fetch(`/api/users/${id}`);
    const userData = await response.json();
    setData(userData);
  }, []); // No dependencies = function never changes
  
  useEffect(() => {
    fetchUser(userId);
  }, [userId, fetchUser]);
  
  return (
    <div>
      <button onClick={() => setUserId(userId + 1)}>Next User</button>
      {data && <div>{data.name}</div>}
    </div>
  );
}

// ============================================
// 7. useReducer
// ============================================

/**
 * useReducer
 * 
 * Purpose:
 * - Manage complex state logic
 * - Alternative to useState
 * - Similar to Redux pattern
 * 
 * Syntax:
 * const [state, dispatch] = useReducer(reducer, initialState);
 */

// Basic useReducer
function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    default:
      throw new Error();
  }
}

function CounterWithReducer() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}

// useReducer with Payload
function reducerWithPayload(state, action) {
  switch (action.type) {
    case 'add':
      return { items: [...state.items, action.payload] };
    case 'remove':
      return { items: state.items.filter(item => item.id !== action.payload) };
    case 'update':
      return {
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, ...action.payload }
            : item
        )
      };
    default:
      return state;
  }
}

function TodoListWithReducer() {
  const [state, dispatch] = useReducer(reducerWithPayload, { items: [] });
  const [input, setInput] = useState('');
  
  const addTodo = () => {
    if (input.trim()) {
      dispatch({
        type: 'add',
        payload: { id: Date.now(), text: input }
      });
      setInput('');
    }
  };
  
  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add todo"
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {state.items.map(item => (
          <li key={item.id}>
            {item.text}
            <button onClick={() => dispatch({ type: 'remove', payload: item.id })}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// useReducer vs useState
// - useReducer: Better for complex state logic
// - useState: Better for simple state

// ============================================
// 8. CUSTOM HOOKS
// ============================================

/**
 * CUSTOM HOOKS
 * 
 * Purpose:
 * - Extract component logic into reusable functions
 * - Share logic between components
 * - Follow naming convention: useXxx
 * 
 * Rules:
 * - Must start with "use"
 * - Can call other hooks
 * - Share stateful logic, not state itself
 */

// Custom Hook: useCounter
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(initialValue);
  
  return { count, increment, decrement, reset };
}

function CounterUsingCustomHook() {
  const { count, increment, decrement, reset } = useCounter(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// Custom Hook: useFetch
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, [url]);
  
  return { data, loading, error };
}

function ComponentUsingFetch() {
  const { data, loading, error } = useFetch('/api/users');
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return <div>{JSON.stringify(data)}</div>;
}

// Custom Hook: useLocalStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };
  
  return [storedValue, setValue];
}

function ComponentUsingLocalStorage() {
  const [name, setName] = useLocalStorage('name', '');
  
  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Name"
    />
  );
}

// Custom Hook: useDebounce
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
}

function SearchWithDebounce() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  useEffect(() => {
    if (debouncedSearchTerm) {
      // Perform search
      console.log('Searching for:', debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);
  
  return (
    <input
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search..."
    />
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. useState: Add state to functional components
 * 2. useEffect: Handle side effects and lifecycle
 * 3. useContext: Access context without props drilling
 * 4. useRef: Access DOM or store mutable values
 * 5. useMemo: Memoize expensive calculations
 * 6. useCallback: Memoize functions
 * 7. useReducer: Manage complex state logic
 * 8. Custom Hooks: Extract and reuse logic
 * 
 * BEST PRACTICES:
 * - Use functional updates with useState
 * - Include all dependencies in useEffect
 * - Clean up effects (subscriptions, timers)
 * - Use useMemo/useCallback wisely (don't overuse)
 * - Create custom hooks for reusable logic
 * 
 * NEXT STEPS:
 * - Learn about React Lifecycle
 * - Understand Rendering & Performance
 */

export {
  Counter,
  ExpensiveInitialState,
  UserForm,
  TodoList,
  CounterWithFunctionalUpdate,
  BasicEffect,
  EffectOnMount,
  EffectWithDependencies,
  EffectWithCleanup,
  EffectWithEventListener,
  MultipleEffects,
  CommonMistakes,
  AppWithContext,
  ThemeContext,
  UserContext,
  Header,
  Content,
  useTheme,
  ComponentUsingCustomHook,
  RefForDOM,
  RefForMutableValue,
  usePrevious,
  ComponentWithPrevious,
  RefVsState,
  ExpensiveCalculation,
  MemoizedReference,
  ChildComponent,
  CallbackExample,
  CallbackWithAPI,
  CounterWithReducer,
  TodoListWithReducer,
  useCounter,
  CounterUsingCustomHook,
  useFetch,
  ComponentUsingFetch,
  useLocalStorage,
  ComponentUsingLocalStorage,
  useDebounce,
  SearchWithDebounce
};
