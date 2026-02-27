/**
 * ============================================
 * REDUX TOOLKIT - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Redux Toolkit (MUST)
 * - configureStore
 * - createSlice
 * - createAsyncThunk
 * - Immer (mutability inside reducers)
 * - React-Redux hooks
 */

import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Provider, useSelector, useDispatch } from 'react-redux';

// ============================================
// 1. REDUX TOOLKIT BASICS
// ============================================

/**
 * REDUX TOOLKIT
 * 
 * What is it?
 * - Official, opinionated way to write Redux
 * - Simplifies Redux code
 * - Less boilerplate
 * - Built-in best practices
 * 
 * Benefits:
 * - configureStore: Simplified store setup
 * - createSlice: Reduces boilerplate
 * - Immer: Write "mutating" logic
 * - createAsyncThunk: Simplified async
 * - DevTools: Built-in
 */

// ============================================
// 2. configureStore
// ============================================

/**
 * configureStore
 * 
 * Features:
 * - Redux DevTools enabled by default
 * - Redux Thunk middleware included
 * - Better defaults
 * - Simplified setup
 */

// Basic Store Setup
const store = configureStore({
  reducer: {
    // Add reducers here
  }
});

// Store with Reducers
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1; // Immer allows "mutations"
    },
    decrement: (state) => {
      state.value -= 1;
    }
  }
});

const exampleStore = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
});

// ============================================
// 3. createSlice
// ============================================

/**
 * createSlice
 * 
 * What it does:
 * - Generates action creators
 * - Generates action types
 * - Generates reducer
 * - Uses Immer internally
 * 
 * Parameters:
 * - name: Slice name
 * - initialState: Initial state
 * - reducers: Reducer functions
 */

// Basic Slice
const counterSlice2 = createSlice({
  name: 'counter',
  initialState: { count: 0 },
  reducers: {
    increment: (state) => {
      state.count += 1; // Immer makes this safe
    },
    decrement: (state) => {
      state.count -= 1;
    },
    incrementByAmount: (state, action) => {
      state.count += action.payload;
    },
    reset: (state) => {
      state.count = 0;
    }
  }
});

// Export actions and reducer
export const { increment, decrement, incrementByAmount, reset } = counterSlice2.actions;
export default counterSlice2.reducer;

// Using the Slice
const counterStore = configureStore({
  reducer: {
    counter: counterSlice2.reducer
  }
});

// Component using the slice
function CounterComponent() {
  const count = useSelector(state => state.counter.count);
  const dispatch = useDispatch();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>Add 5</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}

// Slice with Complex State
const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    filter: 'all' // all, active, completed
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now(),
        text: action.payload,
        completed: false
      });
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(item => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    clearCompleted: (state) => {
      state.items = state.items.filter(item => !item.completed);
    }
  }
});

export const { addTodo, toggleTodo, removeTodo, setFilter, clearCompleted } = todosSlice.actions;

// ============================================
// 4. IMMER
// ============================================

/**
 * IMMER
 * 
 * What is it?
 * - Library for immutable updates
 * - Write "mutating" code
 * - Automatically creates new state
 * - Built into Redux Toolkit
 * 
 * Benefits:
 * - Simpler code
 * - Less boilerplate
 * - Fewer bugs
 */

// Without Immer (Traditional Redux)
function traditionalReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload]
      };
    case 'UPDATE_ITEM':
      return {
        ...state,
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

// With Immer (Redux Toolkit)
const itemsSlice = createSlice({
  name: 'items',
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload); // Looks like mutation, but safe!
    },
    updateItem: (state, action) => {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) {
        Object.assign(item, action.payload); // Also safe!
      }
    }
  }
});

// ============================================
// 5. createAsyncThunk
// ============================================

/**
 * createAsyncThunk
 * 
 * Purpose:
 * - Handle async operations
 * - Automatically generates action types
 * - Handles pending/fulfilled/rejected states
 * 
 * Syntax:
 * createAsyncThunk(typePrefix, asyncFunction)
 */

// Basic Async Thunk
const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (userId) => {
    const response = await fetch(`/api/users/${userId}`);
    return response.json();
  }
);

// Async Thunk with Error Handling
const fetchUserWithError = createAsyncThunk(
  'user/fetchUser',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }
      return response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Slice with Async Thunk
const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: null,
    loading: false,
    error: null
  },
  reducers: {
    clearUser: (state) => {
      state.user = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

// Using Async Thunk in Component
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

// Multiple Async Thunks
const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async () => {
    const response = await fetch('/api/posts');
    return response.json();
  }
);

const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData) => {
    const response = await fetch('/api/posts', {
      method: 'POST',
      body: JSON.stringify(postData)
    });
    return response.json();
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Posts
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Create Post
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  }
});

// ============================================
// 6. COMPLETE REDUX TOOLKIT EXAMPLE
// ============================================

// Auth Slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false
  },
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    }
  }
});

// Async Thunk for Login
const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    const data = await response.json();
    return data;
  }
);

// Update Auth Slice with Async
const authSliceWithAsync = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

// Store Configuration
const appStore = configureStore({
  reducer: {
    auth: authSliceWithAsync.reducer,
    counter: counterSlice2.reducer,
    todos: todosSlice.reducer,
    user: userSlice.reducer,
    posts: postsSlice.reducer
  }
});

// App with Provider
function AppWithReduxToolkit() {
  return (
    <Provider store={appStore}>
      <App />
    </Provider>
  );
}

// ============================================
// 7. SELECTORS
// ============================================

/**
 * SELECTORS
 * 
 * Purpose:
 * - Reusable state selection logic
 * - Memoized with reselect (optional)
 * - Keep components clean
 */

// Basic Selectors
const selectCounter = (state) => state.counter.count;
const selectTodos = (state) => state.todos.items;
const selectUser = (state) => state.user.user;

// Memoized Selectors (with reselect)
import { createSelector } from '@reduxjs/toolkit';

const selectTodosItems = (state) => state.todos.items;
const selectTodosFilter = (state) => state.todos.filter;

const selectFilteredTodos = createSelector(
  [selectTodosItems, selectTodosFilter],
  (items, filter) => {
    switch (filter) {
      case 'active':
        return items.filter(todo => !todo.completed);
      case 'completed':
        return items.filter(todo => todo.completed);
      default:
        return items;
    }
  }
);

// Using Selectors
function FilteredTodosList() {
  const filteredTodos = useSelector(selectFilteredTodos);
  
  return (
    <ul>
      {filteredTodos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Redux Toolkit: Official, simplified Redux
 * 2. configureStore: Simplified store setup
 * 3. createSlice: Less boilerplate, auto-generates actions
 * 4. Immer: Write "mutating" code safely
 * 5. createAsyncThunk: Simplified async operations
 * 6. extraReducers: Handle async thunk states
 * 7. Selectors: Reusable state selection
 * 
 * BEST PRACTICES:
 * - Use Redux Toolkit for new projects
 * - Keep slices focused
 * - Use createAsyncThunk for async
 * - Use selectors for complex state
 * - Leverage Immer's "mutations"
 * 
 * NEXT STEPS:
 * - Learn API & Data Fetching
 * - Understand Tailwind CSS
 */

export {
  store,
  exampleStore,
  counterSlice2,
  increment,
  decrement,
  incrementByAmount,
  reset,
  counterStore,
  CounterComponent,
  todosSlice,
  addTodo,
  toggleTodo,
  removeTodo,
  setFilter,
  clearCompleted,
  itemsSlice,
  fetchUser,
  fetchUserWithError,
  userSlice,
  UserComponent,
  fetchPosts,
  createPost,
  postsSlice,
  authSlice,
  loginUser,
  authSliceWithAsync,
  appStore,
  AppWithReduxToolkit,
  selectCounter,
  selectTodos,
  selectUser,
  selectFilteredTodos,
  FilteredTodosList
};
