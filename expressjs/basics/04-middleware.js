/**
 * ============================================
 * MIDDLEWARE IN EXPRESS.JS
 * ============================================
 * 
 * 1. What is middleware
 * 2. Middleware execution flow
 * 3. next() function
 * 4. Types of middleware
 * 5. Built-in middleware
 * 6. Custom middleware
 * 7. Error-handling middleware
 */

const express = require('express');
const app = express();

// ============================================
// 1. WHAT IS MIDDLEWARE?
// ============================================

/**
 * Middleware functions are functions that have access to:
 * - Request object (req)
 * - Response object (res)
 * - Next function (next)
 * 
 * Middleware can:
 * - Execute code
 * - Modify request/response objects
 * - End request-response cycle
 * - Call next middleware
 * 
 * Middleware runs in the order it's defined
 */

// Basic middleware structure
const middleware = (req, res, next) => {
  // Do something
  console.log('Middleware executed');
  
  // Call next() to pass control to next middleware
  next();
};

// ============================================
// 2. MIDDLEWARE EXECUTION FLOW
// ============================================

/**
 * Request Flow:
 * 
 * Request
 *   ↓
 * Middleware 1
 *   ↓ (next())
 * Middleware 2
 *   ↓ (next())
 * Route Handler
 *   ↓
 * Response
 */

// Example: Multiple middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // Pass to next middleware
};

const auth = (req, res, next) => {
  console.log('Authenticating...');
  next(); // Pass to next middleware
};

const handler = (req, res) => {
  res.send('Hello');
};

app.get('/example', logger, auth, handler);
// Execution order: logger → auth → handler

// ============================================
// 3. next() FUNCTION
// ============================================

/**
 * next() passes control to the next middleware
 * 
 * If next() is not called, the request will hang
 * If next() is called with error, it skips to error handler
 */

// Without next() - request hangs
app.get('/hang', (req, res, next) => {
  console.log('Middleware 1');
  // Missing next() - request hangs!
});

// With next() - continues
app.get('/continue', (req, res, next) => {
  console.log('Middleware 1');
  next(); // Continue to next middleware
}, (req, res) => {
  res.send('Response');
});

// next('route') - skip remaining middleware in route
app.get('/skip', (req, res, next) => {
  if (req.query.skip === 'true') {
    return next('route'); // Skip to next route
  }
  next();
}, (req, res) => {
  res.send('This middleware');
});

app.get('/skip', (req, res) => {
  res.send('Skipped to this route');
});

// ============================================
// 4. TYPES OF MIDDLEWARE
// ============================================

/**
 * 1. Application-level middleware
 * 2. Router-level middleware
 * 3. Error-handling middleware
 * 4. Built-in middleware
 * 5. Third-party middleware
 */

// ============================================
// APPLICATION-LEVEL MIDDLEWARE
// ============================================

/**
 * Applied to all routes using app.use()
 */

// Logger middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// CORS middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();
});

// Body parser (built-in)
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse form data

// Path-specific middleware
app.use('/api', (req, res, next) => {
  console.log('API route accessed');
  next();
});

// Multiple middleware
app.use('/api', logger, auth);

// ============================================
// ROUTER-LEVEL MIDDLEWARE
// ============================================

/**
 * Applied to specific routes
 */

const router = express.Router();

// Router-level middleware
router.use((req, res, next) => {
  console.log('Router middleware');
  next();
});

router.get('/users', (req, res) => {
  res.json({ users: [] });
});

app.use('/api', router);

// ============================================
// ERROR-HANDLING MIDDLEWARE
// ============================================

/**
 * Error-handling middleware has 4 parameters: (err, req, res, next)
 * Must be defined after all other middleware and routes
 */

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

// Async error handling
app.get('/async-error', async (req, res, next) => {
  try {
    // Async operation
    const data = await someAsyncOperation();
    res.json(data);
  } catch (error) {
    next(error); // Pass to error handler
  }
});

// ============================================
// 5. BUILT-IN MIDDLEWARE
// ============================================

/**
 * Express provides built-in middleware
 */

// express.json() - Parse JSON bodies
app.use(express.json());
// Options: { limit: '1mb', strict: true, type: 'application/json' }

// express.urlencoded() - Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));
// extended: true uses qs library, false uses querystring

// express.static() - Serve static files
app.use(express.static('public'));
// Serves files from 'public' directory

// express.text() - Parse text bodies
app.use(express.text({ type: 'text/plain' }));

// express.raw() - Parse raw bodies
app.use(express.raw({ type: 'application/octet-stream' }));

// ============================================
// 6. CUSTOM MIDDLEWARE
// ============================================

/**
 * Create your own middleware functions
 */

// Logger middleware
const loggerMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

app.use(loggerMiddleware);

// Authentication middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  // Verify token logic here
  req.user = { id: 1, name: 'John' }; // Attach user to request
  next();
};

app.get('/protected', authenticate, (req, res) => {
  res.json({ message: 'Protected route', user: req.user });
});

// Validation middleware
const validateUser = (req, res, next) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Name and email are required'
    });
  }
  
  if (!email.includes('@')) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Invalid email format'
    });
  }
  
  next();
};

app.post('/users', validateUser, (req, res) => {
  res.status(201).json({ message: 'User created' });
});

// Timing middleware
const timingMiddleware = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${duration}ms`);
  });
  
  next();
};

app.use(timingMiddleware);

// Request ID middleware
const requestIdMiddleware = (req, res, next) => {
  req.id = Math.random().toString(36).substring(7);
  res.setHeader('X-Request-ID', req.id);
  next();
};

app.use(requestIdMiddleware);

// ============================================
// 7. MIDDLEWARE EXECUTION ORDER
// ============================================

/**
 * Middleware executes in the order it's defined
 */

app.use((req, res, next) => {
  console.log('1. First middleware');
  next();
});

app.use((req, res, next) => {
  console.log('2. Second middleware');
  next();
});

app.get('/order', (req, res, next) => {
  console.log('3. Route middleware');
  next();
}, (req, res) => {
  console.log('4. Route handler');
  res.send('Done');
});

// Output:
// 1. First middleware
// 2. Second middleware
// 3. Route middleware
// 4. Route handler

// ============================================
// 8. CONDITIONAL MIDDLEWARE
// ============================================

/**
 * Apply middleware conditionally
 */

const conditionalAuth = (req, res, next) => {
  if (req.path.startsWith('/api')) {
    // Apply auth only to API routes
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }
  next();
};

app.use(conditionalAuth);

// ============================================
// 9. COMPLETE MIDDLEWARE EXAMPLE
// ============================================

const express2 = require('express');
const app2 = express2();

// Built-in middleware
app2.use(express2.json());
app2.use(express2.urlencoded({ extended: true }));
app2.use(express2.static('public'));

// Custom middleware
app2.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Authentication middleware
app2.use('/api', (req, res, next) => {
  const token = req.headers.authorization;
  if (token) {
    req.user = { id: 1, name: 'John' };
  }
  next();
});

// Routes
app2.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

// Error handler (must be last)
app2.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// ============================================
// SUMMARY
// ============================================

/**
 * MIDDLEWARE SUMMARY:
 * 
 * 1. Functions with (req, res, next)
 * 2. Execute in order defined
 * 3. Must call next() to continue
 * 4. Types: Application, Router, Error-handling
 * 5. Built-in: express.json(), express.static()
 * 6. Custom: Create your own functions
 * 7. Error handlers: (err, req, res, next)
 * 8. Can modify req/res objects
 * 9. Can end request-response cycle
 */