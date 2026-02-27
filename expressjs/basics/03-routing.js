/**
 * ============================================
 * ROUTING IN EXPRESS.JS
 * ============================================
 * 
 * 1. Basic routing
 * 2. HTTP methods (GET, POST, PUT, PATCH, DELETE)
 * 3. Route parameters
 * 4. Query parameters
 * 5. Route chaining
 * 6. Route patterns & regex
 * 7. app.route()
 */

const express = require('express');
const app = express();

app.use(express.json());

// ============================================
// 1. BASIC ROUTING
// ============================================

/**
 * Routing refers to how an application responds to a client request
 * to a particular endpoint (URI/path) and HTTP method.
 * 
 * Structure:
 * app.METHOD(PATH, HANDLER)
 * 
 * - app: Express instance
 * - METHOD: HTTP method (get, post, put, delete, etc.)
 * - PATH: Route path on server
 * - HANDLER: Function executed when route is matched
 */

// Simple route
app.get('/', (req, res) => {
  res.send('Home Page');
});

// Route with path
app.get('/about', (req, res) => {
  res.send('About Page');
});

// ============================================
// 2. HTTP METHODS
// ============================================

/**
 * GET - Retrieve data
 */
app.get('/users', (req, res) => {
  res.json({ users: [] });
});

app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ id: userId, name: 'John' });
});

/**
 * POST - Create new resource
 */
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  // Create user logic here
  res.status(201).json({
    message: 'User created',
    user: { name, email }
  });
});

/**
 * PUT - Update/replace entire resource
 */
app.put('/users/:id', (req, res) => {
  const userId = req.params.id;
  const { name, email } = req.body;
  // Update entire user
  res.json({
    message: 'User updated',
    user: { id: userId, name, email }
  });
});

/**
 * PATCH - Partial update
 */
app.patch('/users/:id', (req, res) => {
  const userId = req.params.id;
  const updates = req.body;
  // Partial update
  res.json({
    message: 'User partially updated',
    user: { id: userId, ...updates }
  });
});

/**
 * DELETE - Delete resource
 */
app.delete('/users/:id', (req, res) => {
  const userId = req.params.id;
  // Delete user logic
  res.status(204).send(); // No Content
});

/**
 * ALL - Handle all HTTP methods
 */
app.all('/api/*', (req, res) => {
  res.json({ message: 'Handles all methods for /api/*' });
});

/**
 * OPTIONS - Handle preflight requests
 */
app.options('/users', (req, res) => {
  res.set('Allow', 'GET, POST, PUT, DELETE');
  res.sendStatus(200);
});

// ============================================
// 3. ROUTE PARAMETERS
// ============================================

/**
 * Route parameters are named URL segments used to capture values
 * at specific positions in the URL.
 * 
 * Syntax: :paramName
 */

// Single parameter
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ id: userId });
});

// Multiple parameters
app.get('/users/:userId/posts/:postId', (req, res) => {
  res.json({
    userId: req.params.userId,
    postId: req.params.postId
  });
});

// Optional parameters
app.get('/users/:userId?', (req, res) => {
  if (req.params.userId) {
    res.json({ userId: req.params.userId });
  } else {
    res.json({ message: 'All users' });
  }
});

// ============================================
// 4. QUERY PARAMETERS
// ============================================

/**
 * Query parameters are key-value pairs in the URL after ?
 * 
 * URL: /search?q=express&page=1&limit=10
 */

app.get('/search', (req, res) => {
  const query = req.query.q;        // 'express'
  const page = req.query.page || 1;  // '1' (with default)
  const limit = req.query.limit || 10; // '10' (with default)
  
  res.json({
    query: query,
    page: parseInt(page),
    limit: parseInt(limit)
  });
});

// Multiple query params
app.get('/filter', (req, res) => {
  const { category, minPrice, maxPrice, sort } = req.query;
  
  res.json({
    filters: {
      category,
      priceRange: { min: minPrice, max: maxPrice },
      sort
    }
  });
});

// ============================================
// 5. ROUTE CHAINING
// ============================================

/**
 * Chain multiple route handlers for the same path
 */

app.route('/products')
  .get((req, res) => {
    res.json({ message: 'Get all products' });
  })
  .post((req, res) => {
    res.json({ message: 'Create product' });
  })
  .put((req, res) => {
    res.json({ message: 'Update all products' });
  });

app.route('/products/:id')
  .get((req, res) => {
    res.json({ id: req.params.id, message: 'Get product' });
  })
  .put((req, res) => {
    res.json({ id: req.params.id, message: 'Update product' });
  })
  .delete((req, res) => {
    res.json({ id: req.params.id, message: 'Delete product' });
  });

// ============================================
// 6. ROUTE PATTERNS & REGEX
// ============================================

/**
 * Express supports pattern matching in routes
 */

// Wildcard (*)
app.get('/files/*', (req, res) => {
  res.json({ path: req.params[0] });
});

// Regex patterns
app.get(/^\/users\/(\d+)$/, (req, res) => {
  // Matches /users/123 but not /users/abc
  res.json({ userId: req.params[0] });
});

// Named regex groups
app.get('/posts/:year(\\d{4})/:month(\\d{2})', (req, res) => {
  // Matches /posts/2024/05
  res.json({
    year: req.params.year,
    month: req.params.month
  });
});

// Multiple patterns
app.get(['/users', '/people'], (req, res) => {
  res.json({ message: 'Users or People' });
});

// ============================================
// 7. ROUTE HANDLERS
// ============================================

/**
 * Route handlers can be:
 * - Single function
 * - Multiple functions (array)
 * - Combination of functions and arrays
 */

// Single handler
app.get('/simple', (req, res) => {
  res.send('Simple route');
});

// Multiple handlers
const middleware1 = (req, res, next) => {
  console.log('Middleware 1');
  next();
};

const middleware2 = (req, res, next) => {
  console.log('Middleware 2');
  next();
};

const handler = (req, res) => {
  res.send('Handler');
};

app.get('/multiple', middleware1, middleware2, handler);

// Array of handlers
const handlers = [
  middleware1,
  middleware2,
  handler
];

app.get('/array', handlers);

// ============================================
// 8. ROUTE ORDER MATTERS
// ============================================

/**
 * Routes are matched in the order they are defined.
 * More specific routes should come before general ones.
 */

// ❌ Wrong order
app.get('/users/:id', (req, res) => {
  res.json({ message: 'User by ID' });
});

app.get('/users/new', (req, res) => {
  res.json({ message: 'New user form' });
});
// '/users/new' will match '/users/:id' with id='new'

// ✅ Correct order
app.get('/users/new', (req, res) => {
  res.json({ message: 'New user form' });
});

app.get('/users/:id', (req, res) => {
  res.json({ message: 'User by ID' });
});

// ============================================
// 9. COMPLETE ROUTING EXAMPLE
// ============================================

const express2 = require('express');
const app2 = express2();

app2.use(express2.json());

// RESTful API Routes
app2.route('/api/users')
  .get((req, res) => {
    // Get all users
    const { page = 1, limit = 10 } = req.query;
    res.json({
      users: [],
      pagination: { page, limit }
    });
  })
  .post((req, res) => {
    // Create user
    const { name, email } = req.body;
    res.status(201).json({
      message: 'User created',
      user: { name, email }
    });
  });

app2.route('/api/users/:id')
  .get((req, res) => {
    // Get user by ID
    const { id } = req.params;
    res.json({ id, name: 'John', email: 'john@example.com' });
  })
  .put((req, res) => {
    // Update user
    const { id } = req.params;
    const updates = req.body;
    res.json({ id, ...updates, message: 'User updated' });
  })
  .patch((req, res) => {
    // Partial update
    const { id } = req.params;
    const updates = req.body;
    res.json({ id, ...updates, message: 'User partially updated' });
  })
  .delete((req, res) => {
    // Delete user
    const { id } = req.params;
    res.status(204).send();
  });

// ============================================
// SUMMARY
// ============================================

/**
 * ROUTING SUMMARY:
 * 
 * 1. Basic: app.get('/path', handler)
 * 2. Methods: GET, POST, PUT, PATCH, DELETE, ALL, OPTIONS
 * 3. Parameters: :id, :userId/:postId
 * 4. Query: ?key=value&key2=value2
 * 5. Chaining: app.route().get().post()
 * 6. Patterns: *, regex, arrays
 * 7. Handlers: single, multiple, arrays
 * 8. Order matters: specific before general
 */