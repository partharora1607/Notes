/**
 * ============================================
 * ERROR HANDLING IN EXPRESS.JS
 * ============================================
 * 
 * 1. Default error handler
 * 2. Custom error handler
 * 3. Error middleware signature
 * 4. 404 handling
 * 5. Async error handling
 * 6. try-catch with async routes
 */

const express = require('express');
const app = express();

app.use(express.json());

// ============================================
// 1. DEFAULT ERROR HANDLER
// ============================================

/**
 * Express has a default error handler
 * It catches errors that occur in synchronous code
 * Must be defined last (after all routes and middleware)
 */

// Default error handler (built-in)
// If no custom error handler, Express uses default one

// ============================================
// 2. CUSTOM ERROR HANDLER
// ============================================

/**
 * Error-handling middleware has 4 parameters: (err, req, res, next)
 * Must be defined after all other middleware and routes
 */

// Basic error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

// Custom error handler with more details
app.use((err, req, res, next) => {
  console.error('Error Stack:', err.stack);
  
  // Development: show full error
  if (process.env.NODE_ENV === 'development') {
    res.status(err.status || 500).json({
      error: err.message,
      stack: err.stack
    });
  } else {
    // Production: hide error details
    res.status(err.status || 500).json({
      error: 'Internal Server Error'
    });
  }
});

// ============================================
// 3. ERROR MIDDLEWARE SIGNATURE
// ============================================

/**
 * Error middleware must have exactly 4 parameters
 * Express identifies it as error handler by parameter count
 */

// Correct: 4 parameters
app.use((err, req, res, next) => {
  // Error handler
});

// Wrong: 3 parameters (treated as regular middleware)
app.use((req, res, next) => {
  // Regular middleware, not error handler
});

// ============================================
// 4. 404 HANDLING
// ============================================

/**
 * Handle 404 (Not Found) errors
 * Must be defined after all routes, before error handler
 */

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.url} not found`
  });
});

// Custom 404 page
app.use((req, res) => {
  res.status(404).send(`
    <h1>404 - Page Not Found</h1>
    <p>The page you're looking for doesn't exist.</p>
  `);
});

// ============================================
// 5. ASYNC ERROR HANDLING
// ============================================

/**
 * Errors in async functions need special handling
 * Express doesn't catch errors in async functions automatically
 */

// ❌ Wrong: Error not caught
app.get('/async-wrong', async (req, res) => {
  const data = await someAsyncOperation();
  res.json(data);
  // If someAsyncOperation throws, error is not caught!
});

// ✅ Correct: Use try-catch
app.get('/async-correct', async (req, res, next) => {
  try {
    const data = await someAsyncOperation();
    res.json(data);
  } catch (error) {
    next(error); // Pass to error handler
  }
});

// ✅ Better: Use wrapper function
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

app.get('/async-wrapper', asyncHandler(async (req, res) => {
  const data = await someAsyncOperation();
  res.json(data);
}));

// ============================================
// 6. CREATING CUSTOM ERRORS
// ============================================

/**
 * Create custom error classes
 */

// Custom error class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

// Use custom error
app.get('/custom-error', (req, res, next) => {
  const error = new AppError('Custom error message', 400);
  next(error);
});

// Error handler for custom errors
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message
  });
});

// ============================================
// 7. ERROR HANDLING PATTERNS
// ============================================

/**
 * Common error handling patterns
 */

// Pattern 1: Try-catch in route
app.post('/users', async (req, res, next) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({
        error: 'Name and email are required'
      });
    }
    
    // Create user logic
    const user = { name, email };
    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
});

// Pattern 2: Validation errors
const validateUser = (req, res, next) => {
  const { name, email } = req.body;
  const errors = [];
  
  if (!name) errors.push('Name is required');
  if (!email) errors.push('Email is required');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email format');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  
  next();
};

app.post('/users', validateUser, async (req, res, next) => {
  try {
    // User creation logic
    res.status(201).json({ message: 'User created' });
  } catch (error) {
    next(error);
  }
});

// Pattern 3: Database errors
app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await findUserById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }
    
    res.json({ user });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        error: 'Invalid user ID'
      });
    }
    next(error);
  }
});

// ============================================
// 8. COMPLETE ERROR HANDLING SETUP
// ============================================

const express2 = require('express');
const app2 = express2();

app2.use(express2.json());

// Custom error class
class AppError2 extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
  }
}

// Async handler wrapper
const asyncHandler2 = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Routes
app2.get('/users/:id', asyncHandler2(async (req, res, next) => {
  const { id } = req.params;
  
  if (!/^\d+$/.test(id)) {
    throw new AppError2('Invalid user ID', 400);
  }
  
  const user = await findUserById(id);
  
  if (!user) {
    throw new AppError2('User not found', 404);
  }
  
  res.json({ user });
}));

// 404 handler
app2.use((req, res, next) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.url} not found`
  });
});

// Error handler (must be last)
app2.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || 'error';
  
  res.status(statusCode).json({
    status,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * ERROR HANDLING SUMMARY:
 * 
 * 1. Error handler: (err, req, res, next) - 4 parameters
 * 2. Must be defined last (after routes)
 * 3. 404 handler: before error handler
 * 4. Async errors: use try-catch or wrapper
 * 5. Custom errors: create error classes
 * 6. Development: show full error details
 * 7. Production: hide error details
 * 8. Always call next(error) to pass to error handler
 */