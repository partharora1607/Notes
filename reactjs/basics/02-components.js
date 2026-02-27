/**
 * ============================================
 * REACT COMPONENTS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Functional components (preferred)
 * - Class-based components (refresher)
 * - Component composition
 * - Controlled vs uncontrolled components
 * - Presentational vs container components
 */

import React, { Component, useState, useRef } from 'react';

// ============================================
// 1. FUNCTIONAL COMPONENTS (PREFERRED)
// ============================================

/**
 * FUNCTIONAL COMPONENTS
 * 
 * Why Preferred?
 * - Simpler syntax
 * - Better performance (no class overhead)
 * - Easier to test
 * - Hooks work only with functional components
 * - Modern React best practice
 * 
 * Characteristics:
 * - JavaScript functions
 * - Return JSX
 * - Can use hooks
 * - Stateless by default (use hooks for state)
 */

// Basic Functional Component
function Welcome({ name }) {
  return <h1>Welcome, {name}!</h1>;
}

// Arrow Function Component
const WelcomeArrow = ({ name }) => {
  return <h1>Welcome, {name}!</h1>;
};

// Functional Component with State (using hooks)
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// Functional Component with Multiple States
function UserProfile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);
  
  return (
    <div>
      <input 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Name"
      />
      <input 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        placeholder="Email"
      />
      <input 
        type="number"
        value={age} 
        onChange={(e) => setAge(e.target.value)} 
        placeholder="Age"
      />
      <p>Name: {name}, Email: {email}, Age: {age}</p>
    </div>
  );
}

// ============================================
// 2. CLASS-BASED COMPONENTS (REFRESHER)
// ============================================

/**
 * CLASS COMPONENTS
 * 
 * When to Use:
 * - Legacy codebases
 * - Error boundaries (currently only class components)
 * - Understanding React history
 * 
 * Characteristics:
 * - ES6 classes extending React.Component
 * - Must have render() method
 * - Use this.state for state
 * - Use lifecycle methods
 */

// Basic Class Component
class WelcomeClass extends Component {
  render() {
    return <h1>Welcome, {this.props.name}!</h1>;
  }
}

// Class Component with State
class CounterClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }
  
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Class Component with Lifecycle
class UserProfileClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      loading: true
    };
  }
  
  componentDidMount() {
    // Fetch user data
    fetch('/api/user')
      .then(res => res.json())
      .then(user => {
        this.setState({ user, loading: false });
      });
  }
  
  render() {
    if (this.state.loading) {
      return <div>Loading...</div>;
    }
    
    return (
      <div>
        <h1>{this.state.user.name}</h1>
        <p>{this.state.user.email}</p>
      </div>
    );
  }
}

// ============================================
// 3. COMPONENT COMPOSITION
// ============================================

/**
 * COMPONENT COMPOSITION
 * 
 * What is it?
 * - Building complex UIs from simple components
 * - Combining smaller components into larger ones
 * - React's core philosophy
 * 
 * Benefits:
 * - Reusability
 * - Maintainability
 * - Testability
 * - Separation of concerns
 */

// Simple Composition Example
function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

function CardExample() {
  return (
    <Card title="User Profile">
      <p>Name: John Doe</p>
      <p>Email: john@example.com</p>
    </Card>
  );
}

// Advanced Composition: Compound Components
function Tabs({ children }) {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <div className="tabs">
      {React.Children.map(children, (child, index) => {
        return React.cloneElement(child, {
          isActive: index === activeTab,
          onClick: () => setActiveTab(index)
        });
      })}
    </div>
  );
}

function Tab({ label, isActive, onClick, children }) {
  return (
    <div>
      <button 
        className={isActive ? 'active' : ''}
        onClick={onClick}
      >
        {label}
      </button>
      {isActive && <div>{children}</div>}
    </div>
  );
}

function TabsExample() {
  return (
    <Tabs>
      <Tab label="Tab 1">Content 1</Tab>
      <Tab label="Tab 2">Content 2</Tab>
      <Tab label="Tab 3">Content 3</Tab>
    </Tabs>
  );
}

// Composition with Render Props
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };
  
  return (
    <div onMouseMove={handleMouseMove}>
      {render(position)}
    </div>
  );
}

function MouseTrackerExample() {
  return (
    <MouseTracker 
      render={({ x, y }) => (
        <p>Mouse position: {x}, {y}</p>
      )}
    />
  );
}

// Composition with Children as Function
function DataFetcher({ url, children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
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
  
  return children({ data, loading, error });
}

function DataFetcherExample() {
  return (
    <DataFetcher url="/api/users">
      {({ data, loading, error }) => {
        if (loading) return <div>Loading...</div>;
        if (error) return <div>Error: {error.message}</div>;
        return <div>{JSON.stringify(data)}</div>;
      }}
    </DataFetcher>
  );
}

// ============================================
// 4. CONTROLLED vs UNCONTROLLED COMPONENTS
// ============================================

/**
 * CONTROLLED COMPONENTS
 * 
 * Definition:
 * - Form elements controlled by React state
 * - React is the "single source of truth"
 * - Value is set via props
 * - Changes handled via callbacks
 * 
 * When to Use:
 * - Need immediate validation
 * - Need to format input
 * - Need to disable submit button
 * - Need to reset form programmatically
 */

// Controlled Input Example
function ControlledInput() {
  const [value, setValue] = useState('');
  
  const handleChange = (e) => {
    setValue(e.target.value);
  };
  
  return (
    <div>
      <input 
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Controlled input"
      />
      <p>Current value: {value}</p>
    </div>
  );
}

// Controlled Form Example
function ControlledForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data:', formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// Controlled with Validation
function ControlledWithValidation() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  
  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    // Real-time validation
    if (value && !value.includes('@')) {
      setError('Email must contain @');
    } else {
      setError('');
    }
  };
  
  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={handleChange}
        placeholder="Email"
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

/**
 * UNCONTROLLED COMPONENTS
 * 
 * Definition:
 * - Form elements controlled by DOM
 * - Use refs to access values
 * - Values stored in DOM, not React state
 * - Less React code needed
 * 
 * When to Use:
 * - Simple forms
 * - Don't need real-time validation
 * - Integrating with non-React code
 * - File inputs
 */

// Uncontrolled Input Example
function UncontrolledInput() {
  const inputRef = useRef(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Value:', inputRef.current.value);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text"
        ref={inputRef}
        placeholder="Uncontrolled input"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// Uncontrolled Form Example
function UncontrolledForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name: nameRef.current.value,
      email: emailRef.current.value
    };
    console.log('Form data:', formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} placeholder="Name" />
      <input ref={emailRef} type="email" placeholder="Email" />
      <button type="submit">Submit</button>
    </form>
  );
}

// File Input (Always Uncontrolled)
function FileUpload() {
  const fileRef = useRef(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const file = fileRef.current.files[0];
    console.log('Selected file:', file);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="file"
        ref={fileRef}
      />
      <button type="submit">Upload</button>
    </form>
  );
}

// Comparison: Controlled vs Uncontrolled
function ComparisonExample() {
  // CONTROLLED: More React code, more control
  const [controlledValue, setControlledValue] = useState('');
  
  // UNCONTROLLED: Less React code, less control
  const uncontrolledRef = useRef(null);
  
  return (
    <div>
      {/* Controlled */}
      <input
        value={controlledValue}
        onChange={(e) => setControlledValue(e.target.value)}
      />
      
      {/* Uncontrolled */}
      <input ref={uncontrolledRef} />
    </div>
  );
}

// ============================================
// 5. PRESENTATIONAL vs CONTAINER COMPONENTS
// ============================================

/**
 * PRESENTATIONAL COMPONENTS (Dumb Components)
 * 
 * Characteristics:
 * - Focus on how things look
 * - Receive data via props
 * - Don't manage state (or only UI state)
 * - No data fetching
 * - Highly reusable
 * 
 * Also known as:
 * - Stateless components
 * - Functional components
 * - UI components
 */

// Presentational Component Example
function UserCard({ name, email, avatar }) {
  return (
    <div className="user-card">
      <img src={avatar} alt={name} />
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
}

function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button 
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className={todo.completed ? 'completed' : ''}>
        {todo.text}
      </span>
      <Button onClick={() => onDelete(todo.id)} variant="danger">
        Delete
      </Button>
    </div>
  );
}

/**
 * CONTAINER COMPONENTS (Smart Components)
 * 
 * Characteristics:
 * - Focus on how things work
 * - Manage state
 * - Fetch data
 * - Pass data to presentational components
 * - Handle business logic
 * 
 * Also known as:
 * - Stateful components
 * - Smart components
 * - Logic components
 */

// Container Component Example
function UserListContainer() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div className="user-list">
      {users.map(user => (
        <UserCard
          key={user.id}
          name={user.name}
          email={user.email}
          avatar={user.avatar}
        />
      ))}
    </div>
  );
}

function TodoListContainer() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  
  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }]);
      setInputValue('');
    }
  };
  
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  return (
    <div className="todo-list">
      <div>
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add todo"
        />
        <Button onClick={addTodo}>Add</Button>
      </div>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
}

// ============================================
// COMPLETE EXAMPLE: MIXED PATTERNS
// ============================================

// Presentational: Product Card
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <Button onClick={() => onAddToCart(product)}>
        Add to Cart
      </Button>
    </div>
  );
}

// Container: Product List
function ProductListContainer() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);
  
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };
  
  return (
    <div>
      <h2>Products ({cart.length} in cart)</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Functional components are preferred (simpler, hooks)
 * 2. Class components still exist but are legacy
 * 3. Component composition enables reusability
 * 4. Controlled components: React manages state
 * 5. Uncontrolled components: DOM manages state
 * 6. Presentational: How it looks (reusable)
 * 7. Container: How it works (logic, state)
 * 
 * BEST PRACTICES:
 * - Prefer functional components
 * - Use controlled components for forms
 * - Separate presentational and container logic
 * - Compose components for reusability
 * 
 * NEXT STEPS:
 * - Learn Props and State in detail
 * - Understand React Hooks
 */

export {
  Welcome,
  WelcomeArrow,
  Counter,
  UserProfile,
  WelcomeClass,
  CounterClass,
  UserProfileClass,
  Card,
  CardExample,
  Tabs,
  Tab,
  TabsExample,
  MouseTracker,
  MouseTrackerExample,
  DataFetcher,
  DataFetcherExample,
  ControlledInput,
  ControlledForm,
  ControlledWithValidation,
  UncontrolledInput,
  UncontrolledForm,
  FileUpload,
  ComparisonExample,
  UserCard,
  Button,
  TodoItem,
  UserListContainer,
  TodoListContainer,
  ProductCard,
  ProductListContainer
};
