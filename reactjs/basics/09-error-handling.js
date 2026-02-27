/**
 * ============================================
 * ERROR HANDLING - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Error boundaries
 * - Try/catch in async components
 * - Error handling patterns
 */

import React, { Component, useState, useEffect } from 'react';

// ============================================
// 1. ERROR BOUNDARIES
// ============================================

/**
 * ERROR BOUNDARIES
 * 
 * What are they?
 * - React components that catch JavaScript errors
 * - Display fallback UI instead of crashing
 * - Catch errors in render, lifecycle, constructors
 * 
 * Limitations:
 * - Don't catch errors in:
 *   - Event handlers
 *   - Async code (setTimeout, promises)
 *   - Server-side rendering
 *   - Errors thrown in error boundary itself
 * 
 * Note: Currently only class components can be error boundaries
 */

// Basic Error Boundary
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }
  
  static getDerivedStateFromError(error) {
    // Update state so next render shows fallback UI
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    // Log error to error reporting service
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
  }
  
  render() {
    if (this.state.hasError) {
      // Fallback UI
      return (
        <div>
          <h2>Something went wrong.</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo.componentStack}
          </details>
        </div>
      );
    }
    
    return this.props.children;
  }
}

// Using Error Boundary
function AppWithErrorBoundary() {
  return (
    <ErrorBoundary>
      <MyApp />
    </ErrorBoundary>
  );
}

function MyApp() {
  return (
    <div>
      <ComponentThatMightError />
    </div>
  );
}

// Component that might throw error
function ComponentThatMightError() {
  const [shouldError, setShouldError] = useState(false);
  
  if (shouldError) {
    throw new Error('Intentional error for testing');
  }
  
  return (
    <button onClick={() => setShouldError(true)}>
      Trigger Error
    </button>
  );
}

// Error Boundary with Retry
class ErrorBoundaryWithRetry extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Error:', error, errorInfo);
  }
  
  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };
  
  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={this.handleRetry}>Try Again</button>
        </div>
      );
    }
    
    return this.props.children;
  }
}

// Multiple Error Boundaries
function AppWithMultipleBoundaries() {
  return (
    <ErrorBoundary>
      <Header />
      <ErrorBoundary>
        <MainContent />
      </ErrorBoundary>
      <ErrorBoundary>
        <Sidebar />
      </ErrorBoundary>
      <Footer />
    </ErrorBoundary>
  );
}

// ============================================
// 2. TRY/CATCH IN ASYNC COMPONENTS
// ============================================

/**
 * TRY/CATCH IN ASYNC
 * 
 * Problem:
 * - Error boundaries don't catch async errors
 * - Need try/catch for promises, async/await
 * - Event handlers need try/catch
 */

// Try/Catch in useEffect
function AsyncComponentWithTryCatch() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/data');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setData(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{JSON.stringify(data)}</div>;
}

// Try/Catch in Event Handlers
function EventHandlerWithTryCatch() {
  const [error, setError] = useState(null);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: JSON.stringify({ data: 'test' })
      });
      if (!response.ok) {
        throw new Error('Submission failed');
      }
      const result = await response.json();
      console.log('Success:', result);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error:', err);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <button type="submit">Submit</button>
    </form>
  );
}

// Try/Catch with Promise
function PromiseWithTryCatch() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  
  const handleClick = () => {
    fetch('/api/data')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setResult(data);
        setError(null);
      })
      .catch(err => {
        setError(err.message);
        setResult(null);
      });
  };
  
  return (
    <div>
      <button onClick={handleClick}>Fetch Data</button>
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      {result && <div>{JSON.stringify(result)}</div>}
    </div>
  );
}

// ============================================
// 3. ERROR HANDLING PATTERNS
// ============================================

// Pattern 1: Error State Hook
function useErrorHandler() {
  const [error, setError] = useState(null);
  
  const resetError = () => setError(null);
  
  const handleError = (error) => {
    setError(error);
    console.error('Error:', error);
  };
  
  if (error) {
    throw error; // Let error boundary catch it
  }
  
  return { handleError, resetError };
}

function ComponentWithErrorHandler() {
  const { handleError } = useErrorHandler();
  
  const fetchData = async () => {
    try {
      const response = await fetch('/api/data');
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }
      const data = await response.json();
      return data;
    } catch (err) {
      handleError(err);
    }
  };
  
  return <button onClick={fetchData}>Fetch Data</button>;
}

// Pattern 2: Error Boundary Hook (React 16+)
function useErrorBoundary() {
  const [error, setError] = useState(null);
  
  const resetError = () => setError(null);
  
  const captureError = (error) => {
    setError(error);
  };
  
  if (error) {
    throw error;
  }
  
  return { captureError, resetError };
}

// Pattern 3: Async Error Boundary Wrapper
class AsyncErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Async error:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div>Something went wrong</div>;
    }
    
    return this.props.children;
  }
}

// Pattern 4: Error Logging Service
class ErrorLogger {
  static logError(error, errorInfo) {
    // Send to error reporting service (e.g., Sentry, LogRocket)
    console.error('Error logged:', error, errorInfo);
    // Example: Sentry.captureException(error);
  }
}

class ErrorBoundaryWithLogging extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    ErrorLogger.logError(error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <div>Something went wrong. Error has been logged.</div>;
    }
    
    return this.props.children;
  }
}

// Pattern 5: Error Display Component
function ErrorDisplay({ error, onRetry }) {
  return (
    <div style={{ padding: '20px', border: '1px solid red', borderRadius: '4px' }}>
      <h3>Error</h3>
      <p>{error?.message || 'An error occurred'}</p>
      {onRetry && (
        <button onClick={onRetry}>Try Again</button>
      )}
    </div>
  );
}

function ComponentWithErrorDisplay() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/data');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setData(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) return <div>Loading...</div>;
  if (error) return <ErrorDisplay error={error} onRetry={fetchData} />;
  if (data) return <div>{JSON.stringify(data)}</div>;
  
  return <button onClick={fetchData}>Fetch Data</button>;
}

// Pattern 6: Global Error Handler
function setupGlobalErrorHandling() {
  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // Log to error service
  });
  
  // Handle JavaScript errors
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Log to error service
  });
}

// Pattern 7: Error Recovery
function ComponentWithErrorRecovery() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 3;
  
  const fetchData = async (retry = 0) => {
    try {
      const response = await fetch('/api/data');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setData(data);
      setError(null);
      setRetryCount(0);
    } catch (err) {
      if (retry < maxRetries) {
        setTimeout(() => {
          setRetryCount(retry + 1);
          fetchData(retry + 1);
        }, 1000 * (retry + 1)); // Exponential backoff
      } else {
        setError(err);
      }
    }
  };
  
  useEffect(() => {
    fetchData();
  }, []);
  
  if (error) {
    return (
      <div>
        <ErrorDisplay error={error} onRetry={() => fetchData(0)} />
        <p>Retries: {retryCount}/{maxRetries}</p>
      </div>
    );
  }
  
  if (data) return <div>{JSON.stringify(data)}</div>;
  return <div>Loading...</div>;
}

// ============================================
// 4. COMPLETE ERROR HANDLING EXAMPLE
// ============================================

function CompleteErrorHandlingExample() {
  return (
    <ErrorBoundaryWithLogging>
      <AsyncErrorBoundary fallback={<div>Async error occurred</div>}>
        <App />
      </AsyncErrorBoundary>
    </ErrorBoundaryWithLogging>
  );
}

function App() {
  return (
    <div>
      <ErrorBoundary>
        <Header />
      </ErrorBoundary>
      <ErrorBoundary>
        <MainContent />
      </ErrorBoundary>
      <ErrorBoundary>
        <Sidebar />
      </ErrorBoundary>
    </div>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Error Boundaries: Catch errors in render/lifecycle
 * 2. Try/Catch: Handle async errors and event handlers
 * 3. Error boundaries are class components (currently)
 * 4. Multiple boundaries: Isolate errors
 * 5. Error logging: Track errors in production
 * 6. Error recovery: Retry mechanisms
 * 7. User-friendly error messages
 * 
 * BEST PRACTICES:
 * - Use error boundaries at strategic points
 * - Always handle async errors with try/catch
 * - Log errors to monitoring service
 * - Provide retry mechanisms
 * - Show user-friendly error messages
 * - Test error scenarios
 * 
 * NEXT STEPS:
 * - Learn State Management (Context, Redux)
 * - Understand API & Data Fetching
 */

export {
  ErrorBoundary,
  AppWithErrorBoundary,
  MyApp,
  ComponentThatMightError,
  ErrorBoundaryWithRetry,
  AppWithMultipleBoundaries,
  Header,
  MainContent,
  Sidebar,
  Footer,
  AsyncComponentWithTryCatch,
  EventHandlerWithTryCatch,
  PromiseWithTryCatch,
  useErrorHandler,
  ComponentWithErrorHandler,
  useErrorBoundary,
  AsyncErrorBoundary,
  ErrorLogger,
  ErrorBoundaryWithLogging,
  ErrorDisplay,
  ComponentWithErrorDisplay,
  setupGlobalErrorHandling,
  ComponentWithErrorRecovery,
  CompleteErrorHandlingExample,
  App
};
