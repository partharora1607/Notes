/**
 * ============================================
 * REDUX - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Core Concepts (Store, Actions, Reducers)
 * - Why Redux?
 * - Pure functions
 * - Single source of truth
 * - React-Redux (Provider, useSelector, useDispatch)
 * - Async Flow (API calls, Loading/Success/Error states)
 */

import { createStore } from 'redux';
import { Provider, useSelector, useDispatch, connect } from 'react-redux';

// ============================================
// 1. WHY REDUX?
// ============================================

/**
 * WHY REDUX?
 * 
 * Problems it solves:
 * 1. Props drilling (passing props through many levels)
 * 2. Complex state management
 * 3. State synchronization across components
 * 4. Predictable state updates
 * 5. Time-travel debugging
 * 6. Middleware support
 * 
 * When to Use:
 * - Large applications
 * - Complex state logic
 * - State shared across many components
 * - Need for middleware (logging, async)
 * - Need for DevTools
 * 
 * When NOT to Use:
 * - Small applications
 * - Simple state (use useState/Context)
 * - Learning curve might not be worth it
 */

// ============================================
// 2. CORE CONCEPTS
// ============================================

/**
 * REDUX CORE CONCEPTS
 * 
 * 1. STORE
 *    - Single source of truth
 *    - Holds application state
 *    - Created with createStore()
 * 
 * 2. ACTIONS
 *    - Plain JavaScript objects
 *    - Describe what happened
 *    - Must have 'type' property
 * 
 * 3. REDUCERS
 *    - Pure functions
 *    - Take (state, action) => newState
 *    - Return new state (don't mutate)
 * 
 * 4. DISPATCH
 *    - Method to send actions
 *    - store.dispatch(action)
 */

// ============================================
// 3. ACTIONS
// ============================================

/**
 * ACTIONS
 * 
 * Definition:
 * - Plain objects describing what happened
 * - Must have 'type' property
 * - Can have 'payload' property
 * - Created by action creators
 */

// Action Types (Constants)
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
const ADD_TODO = 'ADD_TODO';
const REMOVE_TODO = 'REMOVE_TODO';

// Basic Actions
const incrementAction = {
  type: INCREMENT
};

const decrementAction = {
  type: DECREMENT
};

// Actions with Payload
const addTodoAction = {
  type: ADD_TODO,
  payload: {
    id: 1,
    text: 'Learn Redux'
  }
};

// Action Creators (Functions that create actions)
function increment() {
  return {
    type: INCREMENT
  };
}

function decrement() {
  return {
    type: DECREMENT
  };
}

function addTodo(text) {
  return {
    type: ADD_TODO,
    payload: {
      id: Date.now(),
      text
    }
  };
}

function removeTodo(id) {
  return {
    type: REMOVE_TODO,
    payload: id
  };
}

// ============================================
// 4. REDUCERS
// ============================================

/**
 * REDUCERS
 * 
 * Rules:
 * 1. Must be pure functions
 * 2. No side effects (API calls, mutations)
 * 3. Don't mutate state (return new state)
 * 4. Default case returns current state
 * 5. Handle undefined initial state
 */

// Basic Reducer
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };
    case DECREMENT:
      return { count: state.count - 1 };
    default:
      return state;
  }
}

// Reducer with Payload
function todosReducer(state = [], action) {
  switch (action.type) {
    case ADD_TODO:
      return [...state, action.payload];
    case REMOVE_TODO:
      return state.filter(todo => todo.id !== action.payload);
    default:
      return state;
  }
}

// Complex Reducer
function userReducer(state = { name: '', email: '', loading: false }, action) {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        name: action.payload.name,
        email: action.payload.email
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'CLEAR_USER':
      return {
        name: '',
        email: '',
        loading: false
      };
    default:
      return state;
  }
}

// Combined Reducer (Manual)
function rootReducer(state = {}, action) {
  return {
    counter: counterReducer(state.counter, action),
    todos: todosReducer(state.todos, action),
    user: userReducer(state.user, action)
  };
}

// ============================================
// 5. STORE
// ============================================

/**
 * STORE
 * 
 * Methods:
 * - getState(): Get current state
 * - dispatch(action): Dispatch action
 * - subscribe(listener): Listen to state changes
 * - replaceReducer(nextReducer): Replace reducer
 */

// Creating Store
const store = createStore(rootReducer);

// Using Store (Vanilla JavaScript)
console.log(store.getState()); // Get current state
store.dispatch(increment()); // Dispatch action
console.log(store.getState()); // Updated state

// Subscribe to Changes
const unsubscribe = store.subscribe(() => {
  console.log('State changed:', store.getState());
});

// ============================================
// 6. REACT-REDUX
// ============================================

/**
 * REACT-REDUX
 * 
 * Components:
 * - Provider: Wraps app, provides store
 * - useSelector: Hook to select state
 * - useDispatch: Hook to dispatch actions
 * - connect: HOC (older way, still used)
 */

// Provider Setup
function AppWithRedux() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
}

// useSelector Hook
function CounterComponent() {
  const count = useSelector(state => state.counter.count);
  const dispatch = useDispatch();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </div>
  );
}

// useSelector with Multiple Values
function TodoListComponent() {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();
  
  const handleAdd = () => {
    const text = prompt('Enter todo:');
    if (text) {
      dispatch(addTodo(text));
    }
  };
  
  const handleRemove = (id) => {
    dispatch(removeTodo(id));
  };
  
  return (
    <div>
      <button onClick={handleAdd}>Add Todo</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleRemove(todo.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// useSelector with Equality Function
function OptimizedComponent() {
  // Only re-render if todos array reference changes
  const todos = useSelector(
    state => state.todos,
    (left, right) => left.length === right.length
  );
  
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}

// ============================================
// 7. CONNECT (Higher-Order Component)
// ============================================

/**
 * CONNECT (Legacy but still used)
 * 
 * Syntax:
 * connect(mapStateToProps, mapDispatchToProps)(Component)
 */

// mapStateToProps
const mapStateToProps = (state) => ({
  count: state.counter.count
});

// mapDispatchToProps (Object shorthand)
const mapDispatchToProps = {
  increment,
  decrement
};

// Connected Component
const ConnectedCounter = connect(
  mapStateToProps,
  mapDispatchToProps
)(Counter);

function Counter({ count, increment, decrement }) {
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
}

// mapDispatchToProps (Function)
const mapDispatchToPropsFunction = (dispatch) => ({
  increment: () => dispatch(increment()),
  decrement: () => dispatch(decrement()),
  addTodo: (text) => dispatch(addTodo(text))
});

// ============================================
// 8. ASYNC FLOW
// ============================================

/**
 * ASYNC FLOW
 * 
 * Problem:
 * - Reducers must be pure (no side effects)
 * - API calls are side effects
 * - Need middleware (redux-thunk, redux-saga)
 * 
 * Solution:
 * - Action creators can be async
 * - Use middleware for async operations
 * - Handle loading/success/error states
 */

// Action Types for Async
const FETCH_USER_START = 'FETCH_USER_START';
const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
const FETCH_USER_ERROR = 'FETCH_USER_ERROR';

// Actions
function fetchUserStart() {
  return { type: FETCH_USER_START };
}

function fetchUserSuccess(user) {
  return {
    type: FETCH_USER_SUCCESS,
    payload: user
  };
}

function fetchUserError(error) {
  return {
    type: FETCH_USER_ERROR,
    payload: error
  };
}

// Async Action Creator (with redux-thunk)
function fetchUser(userId) {
  return async (dispatch) => {
    dispatch(fetchUserStart());
    try {
      const response = await fetch(`/api/users/${userId}`);
      const user = await response.json();
      dispatch(fetchUserSuccess(user));
    } catch (error) {
      dispatch(fetchUserError(error.message));
    }
  };
}

// Reducer for Async
function userAsyncReducer(state = { user: null, loading: false, error: null }, action) {
  switch (action.type) {
    case FETCH_USER_START:
      return { ...state, loading: true, error: null };
    case FETCH_USER_SUCCESS:
      return { ...state, user: action.payload, loading: false };
    case FETCH_USER_ERROR:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

// Component with Async
function UserComponent() {
  const { user, loading, error } = useSelector(state => state.user);
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(fetchUser(1));
  }, [dispatch]);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>No user</div>;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}

// ============================================
// 9. COMPLETE REDUX EXAMPLE
// ============================================

// Action Types
const ADD_ITEM = 'ADD_ITEM';
const REMOVE_ITEM = 'REMOVE_ITEM';
const UPDATE_ITEM = 'UPDATE_ITEM';

// Action Creators
function addItem(item) {
  return {
    type: ADD_ITEM,
    payload: item
  };
}

function removeItem(id) {
  return {
    type: REMOVE_ITEM,
    payload: id
  };
}

function updateItem(id, updates) {
  return {
    type: UPDATE_ITEM,
    payload: { id, updates }
  };
}

// Reducer
function itemsReducer(state = [], action) {
  switch (action.type) {
    case ADD_ITEM:
      return [...state, action.payload];
    case REMOVE_ITEM:
      return state.filter(item => item.id !== action.payload);
    case UPDATE_ITEM:
      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, ...action.payload.updates }
          : item
      );
    default:
      return state;
  }
}

// Store
const exampleStore = createStore(itemsReducer);

// Component
function ItemsList() {
  const items = useSelector(state => state);
  const dispatch = useDispatch();
  
  return (
    <div>
      <button onClick={() => dispatch(addItem({ id: Date.now(), name: 'New Item' }))}>
        Add Item
      </button>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
          </li>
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
 * 1. Redux: Predictable state container
 * 2. Store: Single source of truth
 * 3. Actions: Describe what happened
 * 4. Reducers: Pure functions, return new state
 * 5. Provider: Wraps app, provides store
 * 6. useSelector: Hook to select state
 * 7. useDispatch: Hook to dispatch actions
 * 8. Async: Use middleware (redux-thunk)
 * 
 * BEST PRACTICES:
 * - Keep reducers pure
 * - Don't mutate state
 * - Use action creators
 * - Handle loading/error states
 * - Use middleware for async
 * 
 * NEXT STEPS:
 * - Learn Redux Toolkit (simpler Redux)
 * - Understand createSlice, createAsyncThunk
 */

export {
  increment,
  decrement,
  addTodo,
  removeTodo,
  counterReducer,
  todosReducer,
  userReducer,
  rootReducer,
  store,
  AppWithRedux,
  CounterComponent,
  TodoListComponent,
  OptimizedComponent,
  ConnectedCounter,
  Counter,
  fetchUser,
  UserComponent,
  addItem,
  removeItem,
  updateItem,
  itemsReducer,
  exampleStore,
  ItemsList
};
