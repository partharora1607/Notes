/**
 * ============================================
 * REACT LIFECYCLE - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Class component lifecycle methods
 * - Hook equivalents (useEffect)
 * - Mounting, Updating, Unmounting phases
 * - Lifecycle method mapping
 */

import React, { Component, useState, useEffect } from 'react';

// ============================================
// 1. LIFECYCLE PHASES
// ============================================

/**
 * REACT COMPONENT LIFECYCLE
 * 
 * Three Main Phases:
 * 
 * 1. MOUNTING
 *    - Component is created and inserted into DOM
 *    - Runs once when component first renders
 * 
 * 2. UPDATING
 *    - Component re-renders due to state/props changes
 *    - Can run multiple times
 * 
 * 3. UNMOUNTING
 *    - Component is removed from DOM
 *    - Runs once when component is destroyed
 */

// ============================================
// 2. CLASS COMPONENT LIFECYCLE METHODS
// ============================================

/**
 * MOUNTING PHASE (Class Components)
 * 
 * Methods called in order:
 * 1. constructor()
 * 2. render()
 * 3. componentDidMount()
 */

class MountingExample extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log('1. Constructor');
  }
  
  componentDidMount() {
    console.log('3. Component Did Mount');
    // Perfect for:
    // - API calls
    // - Setting up subscriptions
    // - DOM manipulation
    fetch('/api/data')
      .then(res => res.json())
      .then(data => this.setState({ data }));
  }
  
  render() {
    console.log('2. Render');
    return <div>Mounting Example</div>;
  }
}

/**
 * UPDATING PHASE (Class Components)
 * 
 * Methods called in order:
 * 1. render()
 * 2. componentDidUpdate()
 * 
 * Optional:
 * - shouldComponentUpdate() (before render)
 * - getSnapshotBeforeUpdate() (before DOM update)
 */

class UpdatingExample extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  
  componentDidUpdate(prevProps, prevState) {
    console.log('Component Did Update');
    console.log('Previous state:', prevState);
    console.log('Current state:', this.state);
    
    // Common pattern: Compare previous and current values
    if (prevState.count !== this.state.count) {
      console.log('Count changed from', prevState.count, 'to', this.state.count);
    }
  }
  
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}

// shouldComponentUpdate - Performance Optimization
class ShouldUpdateExample extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0, name: 'John' };
  }
  
  shouldComponentUpdate(nextProps, nextState) {
    // Only re-render if count changed
    if (this.state.count !== nextState.count) {
      return true;
    }
    return false; // Skip re-render
  }
  
  render() {
    console.log('Rendering...');
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <p>Name: {this.state.name}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment Count
        </button>
        <button onClick={() => this.setState({ name: 'Jane' })}>
          Change Name (won't re-render)
        </button>
      </div>
    );
  }
}

// getSnapshotBeforeUpdate - Rarely used
class SnapshotExample extends Component {
  constructor(props) {
    super(props);
    this.state = { messages: [] };
    this.listRef = React.createRef();
  }
  
  getSnapshotBeforeUpdate(prevProps, prevState) {
    // Capture scroll position before update
    if (prevState.messages.length < this.state.messages.length) {
      const list = this.listRef.current;
      return list.scrollHeight - list.scrollTop;
    }
    return null;
  }
  
  componentDidUpdate(prevProps, prevState, snapshot) {
    // Restore scroll position after update
    if (snapshot !== null) {
      const list = this.listRef.current;
      list.scrollTop = list.scrollHeight - snapshot;
    }
  }
  
  render() {
    return (
      <div ref={this.listRef}>
        {this.state.messages.map(msg => <div key={msg.id}>{msg.text}</div>)}
      </div>
    );
  }
}

/**
 * UNMOUNTING PHASE (Class Components)
 * 
 * Method called:
 * - componentWillUnmount()
 */

class UnmountingExample extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.interval = null;
  }
  
  componentDidMount() {
    // Set up interval
    this.interval = setInterval(() => {
      this.setState(prev => ({ count: prev.count + 1 }));
    }, 1000);
  }
  
  componentWillUnmount() {
    console.log('Component Will Unmount');
    // Cleanup:
    // - Clear intervals
    // - Remove event listeners
    // - Cancel API requests
    // - Clean up subscriptions
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
  
  render() {
    return <div>Count: {this.state.count}</div>;
  }
}

// ============================================
// 3. HOOK EQUIVALENTS
// ============================================

/**
 * LIFECYCLE METHOD MAPPING
 * 
 * Class Component          →  Hook Equivalent
 * --------------------------------------------
 * componentDidMount       →  useEffect(() => {}, [])
 * componentDidUpdate      →  useEffect(() => {}, [deps])
 * componentWillUnmount    →  useEffect cleanup function
 * shouldComponentUpdate   →  React.memo, useMemo
 */

// componentDidMount → useEffect with empty deps
function ComponentDidMountHook() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    console.log('Component mounted (equivalent to componentDidMount)');
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []); // Empty array = run once on mount
  
  return <div>Data: {data ? JSON.stringify(data) : 'Loading...'}</div>;
}

// componentDidUpdate → useEffect with dependencies
function ComponentDidUpdateHook() {
  const [count, setCount] = useState(0);
  const [prevCount, setPrevCount] = useState(0);
  
  useEffect(() => {
    console.log('Component updated (equivalent to componentDidUpdate)');
    console.log('Count changed from', prevCount, 'to', count);
    setPrevCount(count);
  }, [count, prevCount]);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// componentWillUnmount → useEffect cleanup
function ComponentWillUnmountHook() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    console.log('Component mounted');
    
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);
    
    // Cleanup function (equivalent to componentWillUnmount)
    return () => {
      console.log('Component unmounting');
      clearInterval(interval);
    };
  }, []); // Empty array = setup on mount, cleanup on unmount
  
  return <div>Count: {count}</div>;
}

// componentDidMount + componentDidUpdate combined
function CombinedLifecycleHook() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    console.log('Fetching user:', userId);
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(setUser);
    
    // Cleanup (runs before next effect or on unmount)
    return () => {
      console.log('Cleaning up for user:', userId);
    };
  }, [userId]); // Runs on mount AND when userId changes
  
  return (
    <div>
      <button onClick={() => setUserId(userId + 1)}>Next User</button>
      {user && <div>{user.name}</div>}
    </div>
  );
}

// shouldComponentUpdate → React.memo
const MemoizedComponent = React.memo(function ExpensiveComponent({ count }) {
  console.log('Rendering expensive component');
  // Expensive calculation
  let result = 0;
  for (let i = 0; i < 1000000; i++) {
    result += i;
  }
  return <div>Count: {count}, Result: {result}</div>;
});

function ParentWithMemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <button onClick={() => setName('Jane')}>Change Name</button>
      <MemoizedComponent count={count} />
      {/* MemoizedComponent only re-renders when count changes */}
    </div>
  );
}

// ============================================
// 4. COMPLETE LIFECYCLE EXAMPLE
// ============================================

// Class Component with Full Lifecycle
class FullLifecycleClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: null,
      loading: true,
      error: null,
      count: 0
    };
    console.log('1. Constructor');
  }
  
  componentDidMount() {
    console.log('3. Component Did Mount');
    this.fetchData();
    this.setupInterval();
  }
  
  componentDidUpdate(prevProps, prevState) {
    console.log('Component Did Update');
    if (prevState.count !== this.state.count) {
      console.log('Count updated:', this.state.count);
    }
  }
  
  componentWillUnmount() {
    console.log('Component Will Unmount');
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
  
  fetchData = async () => {
    try {
      const response = await fetch('/api/data');
      const data = await response.json();
      this.setState({ data, loading: false });
    } catch (error) {
      this.setState({ error, loading: false });
    }
  };
  
  setupInterval = () => {
    this.interval = setInterval(() => {
      this.setState(prev => ({ count: prev.count + 1 }));
    }, 1000);
  };
  
  render() {
    console.log('2. Render');
    const { data, loading, error, count } = this.state;
    
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    
    return (
      <div>
        <p>Count: {count}</p>
        <p>Data: {JSON.stringify(data)}</p>
      </div>
    );
  }
}

// Functional Component with Hooks (Equivalent)
function FullLifecycleHook() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(0);
  
  // componentDidMount + componentDidUpdate (for count)
  useEffect(() => {
    console.log('Component mounted / count changed');
    
    // Fetch data (runs once on mount)
    const fetchData = async () => {
      try {
        const response = await fetch('/api/data');
        const data = await response.json();
        setData(data);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };
    
    fetchData();
  }, []); // Empty array = runs once on mount
  
  // Setup interval (runs once on mount)
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);
    
    // componentWillUnmount
    return () => {
      console.log('Cleaning up interval');
      clearInterval(interval);
    };
  }, []); // Empty array = setup on mount, cleanup on unmount
  
  // componentDidUpdate (for count)
  useEffect(() => {
    console.log('Count updated:', count);
  }, [count]);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    <div>
      <p>Count: {count}</p>
      <p>Data: {JSON.stringify(data)}</p>
    </div>
  );
}

// ============================================
// 5. LIFECYCLE PATTERNS
// ============================================

// Pattern: Fetching Data on Mount
function DataFetchingPattern() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    let cancelled = false;
    
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        if (!cancelled) {
          setData(data);
          setLoading(false);
        }
      });
    
    // Cleanup: Cancel request if component unmounts
    return () => {
      cancelled = true;
    };
  }, []);
  
  if (loading) return <div>Loading...</div>;
  return <div>{JSON.stringify(data)}</div>;
}

// Pattern: Subscribing to Events
function EventSubscriptionPattern() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup: Remove event listener
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return <div>Window width: {windowWidth}px</div>;
}

// Pattern: Updating Document Title
function DocumentTitlePattern() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// Pattern: Focus Management
function FocusManagementPattern() {
  const inputRef = React.useRef(null);
  
  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus();
  }, []);
  
  return <input ref={inputRef} type="text" placeholder="Auto-focused" />;
}

// ============================================
// 6. COMMON MISTAKES
// ============================================

// ❌ MISTAKE: Forgetting cleanup
function MistakeNoCleanup() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);
    // ❌ Missing cleanup - memory leak!
  }, []);
  
  return <div>Count: {count}</div>;
}

// ✅ CORRECT: With cleanup
function CorrectWithCleanup() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);
    
    // ✅ Cleanup function
    return () => clearInterval(interval);
  }, []);
  
  return <div>Count: {count}</div>;
}

// ❌ MISTAKE: Missing dependencies
function MistakeMissingDeps() {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(2);
  
  useEffect(() => {
    console.log('Count * multiplier:', count * multiplier);
    // ❌ Missing multiplier in dependencies
  }, [count]); // Should be [count, multiplier]
  
  return (
    <div>
      <p>Count: {count}</p>
      <p>Multiplier: {multiplier}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setMultiplier(multiplier + 1)}>Increase Multiplier</button>
    </div>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Three phases: Mounting, Updating, Unmounting
 * 2. Class components have explicit lifecycle methods
 * 3. Hooks replace lifecycle methods with useEffect
 * 4. componentDidMount → useEffect(() => {}, [])
 * 5. componentDidUpdate → useEffect(() => {}, [deps])
 * 6. componentWillUnmount → useEffect cleanup function
 * 7. Always clean up subscriptions, intervals, listeners
 * 8. Include all dependencies in useEffect
 * 
 * BEST PRACTICES:
 * - Use hooks for new code (functional components)
 * - Always clean up side effects
 * - Include all dependencies
 * - Use React.memo for performance
 * 
 * NEXT STEPS:
 * - Learn about Rendering & Performance
 * - Understand conditional rendering
 */

export {
  MountingExample,
  UpdatingExample,
  ShouldUpdateExample,
  SnapshotExample,
  UnmountingExample,
  ComponentDidMountHook,
  ComponentDidUpdateHook,
  ComponentWillUnmountHook,
  CombinedLifecycleHook,
  MemoizedComponent,
  ParentWithMemo,
  FullLifecycleClass,
  FullLifecycleHook,
  DataFetchingPattern,
  EventSubscriptionPattern,
  DocumentTitlePattern,
  FocusManagementPattern,
  MistakeNoCleanup,
  CorrectWithCleanup,
  MistakeMissingDeps
};
