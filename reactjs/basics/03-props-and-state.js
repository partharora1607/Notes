/**
 * ============================================
 * PROPS & STATE - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Props vs State
 * - Props drilling (problem & solutions)
 * - Default props
 * - State immutability
 * - Lifting state up
 */

import React, { useState, useContext, createContext } from 'react';

// ============================================
// 1. PROPS vs STATE
// ============================================

/**
 * PROPS (Properties)
 * 
 * Definition:
 * - Data passed from parent to child
 * - Read-only (immutable)
 * - Cannot be changed by child component
 * - Similar to function parameters
 * 
 * Characteristics:
 * - Flow down (unidirectional)
 * - Used for configuration
 * - Make components reusable
 */

// Props Example
function Greeting({ name, age }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>You are {age} years old</p>
    </div>
  );
}

function PropsExample() {
  return <Greeting name="John" age={25} />;
}

// Props with Objects
function UserProfile({ user }) {
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

function PropsObjectExample() {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Developer'
  };
  
  return <UserProfile user={user} />;
}

// Props with Functions
function Button({ onClick, children }) {
  return <button onClick={onClick}>{children}</button>;
}

function PropsFunctionExample() {
  const handleClick = () => {
    alert('Button clicked!');
  };
  
  return <Button onClick={handleClick}>Click me</Button>;
}

/**
 * STATE
 * 
 * Definition:
 * - Data managed within a component
 * - Can be changed (mutable)
 * - Triggers re-render when changed
 * - Component's "memory"
 * 
 * Characteristics:
 * - Local to component
 * - Can be passed down as props
 * - Managed with useState hook
 */

// State Example
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

// State with Objects
function UserForm() {
  const [user, setUser] = useState({
    name: '',
    email: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  return (
    <form>
      <input
        name="name"
        value={user.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="email"
        value={user.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <p>Name: {user.name}, Email: {user.email}</p>
    </form>
  );
}

// State with Arrays
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  
  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input }]);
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
        {todos.map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
}

// ============================================
// PROPS vs STATE COMPARISON
// ============================================

/**
 * KEY DIFFERENCES:
 * 
 * PROPS:
 * - Passed from parent
 * - Read-only
 * - Cannot be modified
 * - Used for configuration
 * 
 * STATE:
 * - Managed in component
 * - Can be modified
 * - Triggers re-render
 * - Used for dynamic data
 */

// Example showing both
function ParentComponent() {
  const [count, setCount] = useState(0); // STATE
  
  return (
    <div>
      <ChildComponent 
        count={count}  // PROPS (passed down)
        onIncrement={() => setCount(count + 1)}  // PROPS (function)
      />
    </div>
  );
}

function ChildComponent({ count, onIncrement }) {
  // count is a PROP (read-only)
  // onIncrement is a PROP (function)
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={onIncrement}>Increment</button>
    </div>
  );
}

// ============================================
// 2. PROPS DRILLING (PROBLEM & SOLUTIONS)
// ============================================

/**
 * PROPS DRILLING
 * 
 * Problem:
 * - Passing props through multiple levels
 * - Components in middle don't need the props
 * - Makes code harder to maintain
 * - Tightly couples components
 */

// Props Drilling Example (BAD)
function App() {
  const [user, setUser] = useState({ name: 'John', theme: 'dark' });
  
  return (
    <Layout user={user} setUser={setUser}>
      <Header user={user} setUser={setUser} />
      <Content user={user} setUser={setUser} />
    </Layout>
  );
}

function Layout({ children, user, setUser }) {
  // Layout doesn't need user, but must pass it down
  return (
    <div>
      {children}
    </div>
  );
}

function Header({ user, setUser }) {
  // Header doesn't need user, but must pass it down
  return (
    <header>
      <Navigation user={user} setUser={setUser} />
    </header>
  );
}

function Navigation({ user, setUser }) {
  // Finally, Navigation uses user
  return (
    <nav>
      <p>Welcome, {user.name}</p>
      <button onClick={() => setUser({ ...user, theme: 'light' })}>
        Toggle Theme
      </button>
    </nav>
  );
}

/**
 * SOLUTIONS TO PROPS DRILLING
 * 
 * 1. Context API (for app-wide state)
 * 2. Component Composition
 * 3. State Management Libraries (Redux)
 * 4. Custom Hooks
 */

// Solution 1: Context API
const UserContext = createContext();

function AppWithContext() {
  const [user, setUser] = useState({ name: 'John', theme: 'dark' });
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Layout>
        <Header />
        <Content />
      </Layout>
    </UserContext.Provider>
  );
}

function Layout({ children }) {
  // No props needed!
  return <div>{children}</div>;
}

function Header() {
  // No props needed!
  return (
    <header>
      <Navigation />
    </header>
  );
}

function Navigation() {
  // Get user from context
  const { user, setUser } = useContext(UserContext);
  
  return (
    <nav>
      <p>Welcome, {user.name}</p>
      <button onClick={() => setUser({ ...user, theme: 'light' })}>
        Toggle Theme
      </button>
    </nav>
  );
}

// Solution 2: Component Composition
function AppWithComposition() {
  const [user, setUser] = useState({ name: 'John', theme: 'dark' });
  
  return (
    <Layout
      header={<Header user={user} setUser={setUser} />}
      content={<Content />}
    />
  );
}

function Layout({ header, content }) {
  return (
    <div>
      {header}
      {content}
    </div>
  );
}

function Header({ user, setUser }) {
  return (
    <header>
      <Navigation user={user} setUser={setUser} />
    </header>
  );
}

// Solution 3: Custom Hook
function useUser() {
  const [user, setUser] = useState({ name: 'John', theme: 'dark' });
  return { user, setUser };
}

function AppWithCustomHook() {
  const { user, setUser } = useUser();
  
  return (
    <Layout>
      <Header user={user} setUser={setUser} />
      <Content />
    </Layout>
  );
}

// ============================================
// 3. DEFAULT PROPS
// ============================================

/**
 * DEFAULT PROPS
 * 
 * Purpose:
 * - Provide fallback values
 * - Make props optional
 * - Prevent errors from undefined props
 */

// Default Props with Default Parameters (Functional Components)
function Button({ 
  children, 
  variant = 'primary',  // Default value
  size = 'medium',
  disabled = false
}) {
  return (
    <button 
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function DefaultPropsExample() {
  return (
    <div>
      <Button>Default Button</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger" size="large">Large Danger</Button>
    </div>
  );
}

// Default Props with PropTypes (Class Components)
import PropTypes from 'prop-types';

class ButtonClass extends React.Component {
  static defaultProps = {
    variant: 'primary',
    size: 'medium',
    disabled: false
  };
  
  render() {
    const { children, variant, size, disabled } = this.props;
    return (
      <button 
        className={`btn btn-${variant} btn-${size}`}
        disabled={disabled}
      >
        {children}
      </button>
    );
  }
}

ButtonClass.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  disabled: PropTypes.bool
};

// Default Props with Objects
function UserCard({ 
  user = { name: 'Guest', email: 'guest@example.com' }
}) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}

// ============================================
// 4. STATE IMMUTABILITY
// ============================================

/**
 * STATE IMMUTABILITY
 * 
 * Why Important?
 * - React uses reference equality to detect changes
 * - Mutating state directly won't trigger re-render
 * - Helps with performance optimizations
 * - Enables time-travel debugging
 * 
 * Rules:
 * - Never mutate state directly
 * - Always create new objects/arrays
 * - Use spread operator or immutable methods
 */

// ❌ WRONG: Mutating State Directly
function WrongStateUpdate() {
  const [user, setUser] = useState({ name: 'John', age: 25 });
  
  const wrongUpdate = () => {
    user.age = 26;  // ❌ Mutating directly
    setUser(user);  // Won't trigger re-render!
  };
  
  return <button onClick={wrongUpdate}>Wrong Update</button>;
}

// ✅ CORRECT: Creating New Object
function CorrectStateUpdate() {
  const [user, setUser] = useState({ name: 'John', age: 25 });
  
  const correctUpdate = () => {
    setUser({ ...user, age: 26 });  // ✅ New object
  };
  
  return <button onClick={correctUpdate}>Correct Update</button>;
}

// Immutability with Objects
function ObjectImmutability() {
  const [user, setUser] = useState({
    name: 'John',
    address: {
      city: 'New York',
      country: 'USA'
    }
  });
  
  // ✅ Correct: Deep copy for nested objects
  const updateCity = (newCity) => {
    setUser({
      ...user,
      address: {
        ...user.address,
        city: newCity
      }
    });
  };
  
  return (
    <div>
      <p>City: {user.address.city}</p>
      <button onClick={() => updateCity('London')}>Change to London</button>
    </div>
  );
}

// Immutability with Arrays
function ArrayImmutability() {
  const [items, setItems] = useState([1, 2, 3]);
  
  // ✅ Add item
  const addItem = (item) => {
    setItems([...items, item]);
  };
  
  // ✅ Remove item
  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };
  
  // ✅ Update item
  const updateItem = (index, newValue) => {
    setItems(items.map((item, i) => i === index ? newValue : item));
  };
  
  // ✅ Insert item
  const insertItem = (index, item) => {
    setItems([
      ...items.slice(0, index),
      item,
      ...items.slice(index)
    ]);
  };
  
  return (
    <div>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => removeItem(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <button onClick={() => addItem(items.length + 1)}>Add Item</button>
    </div>
  );
}

// Immutability with Nested Arrays
function NestedArrayImmutability() {
  const [matrix, setMatrix] = useState([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ]);
  
  // ✅ Update nested array
  const updateCell = (row, col, value) => {
    setMatrix(matrix.map((r, i) => 
      i === row 
        ? r.map((c, j) => j === col ? value : c)
        : r
    ));
  };
  
  return (
    <div>
      {matrix.map((row, i) => (
        <div key={i}>
          {row.map((cell, j) => (
            <span key={j} onClick={() => updateCell(i, j, 0)}>
              {cell} 
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

// ============================================
// 5. LIFTING STATE UP
// ============================================

/**
 * LIFTING STATE UP
 * 
 * Definition:
 * - Moving state from child to parent
 * - Sharing state between siblings
 * - Single source of truth
 * 
 * When to Use:
 * - Multiple components need same state
 * - Sibling components need to communicate
 * - State needs to be shared
 */

// Example: Temperature Converter
// State in Child (BAD)
function TemperatureInputBad() {
  const [celsius, setCelsius] = useState(0);
  const [fahrenheit, setFahrenheit] = useState(32);
  
  const handleCelsiusChange = (value) => {
    setCelsius(value);
    setFahrenheit((value * 9/5) + 32);
  };
  
  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);
    setCelsius((value - 32) * 5/9);
  };
  
  return (
    <div>
      <input
        type="number"
        value={celsius}
        onChange={(e) => handleCelsiusChange(e.target.value)}
        placeholder="Celsius"
      />
      <input
        type="number"
        value={fahrenheit}
        onChange={(e) => handleFahrenheitChange(e.target.value)}
        placeholder="Fahrenheit"
      />
    </div>
  );
}

// State Lifted Up (GOOD)
function TemperatureConverter() {
  const [temperature, setTemperature] = useState({ celsius: 0, fahrenheit: 32 });
  
  const handleCelsiusChange = (celsius) => {
    setTemperature({
      celsius,
      fahrenheit: (celsius * 9/5) + 32
    });
  };
  
  const handleFahrenheitChange = (fahrenheit) => {
    setTemperature({
      celsius: (fahrenheit - 32) * 5/9,
      fahrenheit
    });
  };
  
  return (
    <div>
      <CelsiusInput
        value={temperature.celsius}
        onChange={handleCelsiusChange}
      />
      <FahrenheitInput
        value={temperature.fahrenheit}
        onChange={handleFahrenheitChange}
      />
    </div>
  );
}

function CelsiusInput({ value, onChange }) {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      placeholder="Celsius"
    />
  );
}

function FahrenheitInput({ value, onChange }) {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      placeholder="Fahrenheit"
    />
  );
}

// Example: Shopping Cart
function ShoppingCart() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  
  const addItem = (item) => {
    const newItems = [...items, item];
    setItems(newItems);
    setTotal(newItems.reduce((sum, i) => sum + i.price, 0));
  };
  
  const removeItem = (id) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    setTotal(newItems.reduce((sum, i) => sum + i.price, 0));
  };
  
  return (
    <div>
      <ProductList onAddItem={addItem} />
      <CartItems items={items} onRemoveItem={removeItem} />
      <CartTotal total={total} />
    </div>
  );
}

function ProductList({ onAddItem }) {
  const products = [
    { id: 1, name: 'Product 1', price: 10 },
    { id: 2, name: 'Product 2', price: 20 }
  ];
  
  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          {product.name} - ${product.price}
          <button onClick={() => onAddItem(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

function CartItems({ items, onRemoveItem }) {
  return (
    <div>
      {items.map(item => (
        <div key={item.id}>
          {item.name} - ${item.price}
          <button onClick={() => onRemoveItem(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

function CartTotal({ total }) {
  return <div>Total: ${total}</div>;
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Props: Data passed down (read-only)
 * 2. State: Data managed in component (mutable)
 * 3. Props drilling: Problem when passing through many levels
 * 4. Solutions: Context API, Composition, Custom Hooks
 * 5. Default props: Provide fallback values
 * 6. Immutability: Never mutate state directly
 * 7. Lifting state: Move state to common ancestor
 * 
 * BEST PRACTICES:
 * - Use props for configuration
 * - Use state for dynamic data
 * - Avoid props drilling with Context
 * - Always create new objects/arrays for state
 * - Lift state when siblings need to share
 * 
 * NEXT STEPS:
 * - Learn React Hooks in detail
 * - Understand useEffect and lifecycle
 */

export {
  Greeting,
  PropsExample,
  UserProfile,
  PropsObjectExample,
  Button,
  PropsFunctionExample,
  Counter,
  UserForm,
  TodoList,
  ParentComponent,
  ChildComponent,
  App,
  Layout,
  Header,
  Navigation,
  AppWithContext,
  UserContext,
  AppWithComposition,
  AppWithCustomHook,
  useUser,
  ButtonClass,
  UserCard,
  WrongStateUpdate,
  CorrectStateUpdate,
  ObjectImmutability,
  ArrayImmutability,
  NestedArrayImmutability,
  TemperatureInputBad,
  TemperatureConverter,
  CelsiusInput,
  FahrenheitInput,
  ShoppingCart,
  ProductList,
  CartItems,
  CartTotal
};
