/**
 * ============================================
 * REQUEST DATA HANDLING
 * ============================================
 * 
 * 1. Handling JSON payloads
 * 2. Handling form data
 * 3. Handling query strings
 * 4. URL params vs Query params
 * 5. Validation basics
 */

const express = require('express');
const app = express();

// ============================================
// 1. HANDLING JSON PAYLOADS
// ============================================

/**
 * JSON payloads are sent in request body
 * Need express.json() middleware
 */

app.use(express.json()); // Parse JSON bodies

app.post('/api/users', (req, res) => {
  // Access JSON data from req.body
  const { name, email, age } = req.body;
  
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Age:', age);
  
  res.status(201).json({
    message: 'User created',
    user: { name, email, age }
  });
});

// JSON with options
app.use(express.json({
  limit: '10mb',        // Max body size
  strict: true,         // Only parse arrays and objects
  type: 'application/json' // Content-Type to parse
}));

// ============================================
// 2. HANDLING FORM DATA
// ============================================

/**
 * Form data (application/x-www-form-urlencoded)
 * Need express.urlencoded() middleware
 */

app.use(express.urlencoded({ extended: true }));

app.post('/api/form', (req, res) => {
  // Access form data from req.body
  const { name, email, message } = req.body;
  
  console.log('Form data:', req.body);
  
  res.json({
    message: 'Form submitted',
    data: { name, email, message }
  });
});

// Extended: true vs false
app.use(express.urlencoded({ extended: true }));
// extended: true - uses qs library (supports nested objects)
// extended: false - uses querystring (flat objects only)

// Example with extended: true
// POST data: user[name]=John&user[email]=john@example.com
// req.body: { user: { name: 'John', email: 'john@example.com' } }

// Example with extended: false
// POST data: user[name]=John&user[email]=john@example.com
// req.body: { 'user[name]': 'John', 'user[email]': 'john@example.com' }

// ============================================
// 3. HANDLING QUERY STRINGS
// ============================================

/**
 * Query strings are in URL after ?
 * Access via req.query
 */

// URL: /api/search?q=express&page=1&limit=10
app.get('/api/search', (req, res) => {
  const query = req.query.q;        // 'express'
  const page = req.query.page;      // '1'
  const limit = req.query.limit;    // '10'
  
  res.json({
    query: query,
    page: parseInt(page) || 1,
    limit: parseInt(limit) || 10
  });
});

// Multiple query parameters
// URL: /api/filter?category=electronics&minPrice=100&maxPrice=500&sort=price
app.get('/api/filter', (req, res) => {
  const {
    category,
    minPrice,
    maxPrice,
    sort
  } = req.query;
  
  res.json({
    filters: {
      category,
      priceRange: {
        min: parseFloat(minPrice),
        max: parseFloat(maxPrice)
      },
      sort
    }
  });
});

// Array query parameters
// URL: /api/tags?tags=javascript&tags=nodejs&tags=express
app.get('/api/tags', (req, res) => {
  const tags = req.query.tags; // Array: ['javascript', 'nodejs', 'express']
  
  res.json({ tags });
});

// ============================================
// 4. URL PARAMS VS QUERY PARAMS
// ============================================

/**
 * URL Params (req.params):
 * - Part of route path
 * - Required for route matching
 * - Example: /users/:id
 * 
 * Query Params (req.query):
 * - After ? in URL
 * - Optional
 * - Example: /users?page=1&limit=10
 */

// URL Params
app.get('/users/:id', (req, res) => {
  const userId = req.params.id; // From URL path
  res.json({ id: userId });
});
// URL: /users/123
// req.params: { id: '123' }

// Query Params
app.get('/users', (req, res) => {
  const page = req.query.page; // From query string
  const limit = req.query.limit;
  res.json({ page, limit });
});
// URL: /users?page=1&limit=10
// req.query: { page: '1', limit: '10' }

// Both together
app.get('/users/:id/posts', (req, res) => {
  const userId = req.params.id;      // From URL: /users/123/posts
  const page = req.query.page;      // From query: ?page=1
  const limit = req.query.limit;    // From query: ?limit=10
  
  res.json({
    userId,
    pagination: { page, limit }
  });
});
// URL: /users/123/posts?page=1&limit=10

// ============================================
// 5. VALIDATION BASICS
// ============================================

/**
 * Validate request data before processing
 */

// Basic validation middleware
const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
  
  // Check required fields
  if (!name || !email) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Name and email are required'
    });
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Invalid email format'
    });
  }
  
  // Validate age
  if (age && (isNaN(age) || age < 0 || age > 150)) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Age must be a number between 0 and 150'
    });
  }
  
  next(); // Validation passed
};

app.post('/api/users', validateUser, (req, res) => {
  res.status(201).json({
    message: 'User created',
    user: req.body
  });
});

// Query parameter validation
const validateQuery = (req, res, next) => {
  const { page, limit } = req.query;
  
  if (page && (isNaN(page) || page < 1)) {
    return res.status(400).json({
      error: 'Invalid page number'
    });
  }
  
  if (limit && (isNaN(limit) || limit < 1 || limit > 100)) {
    return res.status(400).json({
      error: 'Limit must be between 1 and 100'
    });
  }
  
  next();
};

app.get('/api/users', validateQuery, (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  
  res.json({ page, limit });
});

// URL parameter validation
app.param('id', (req, res, next, id) => {
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({
      error: 'Invalid ID format'
    });
  }
  req.userId = parseInt(id);
  next();
});

app.get('/users/:id', (req, res) => {
  res.json({ id: req.userId });
});

// ============================================
// 6. HANDLING MULTIPART/FORM-DATA
// ============================================

/**
 * For file uploads, use multer middleware
 */

// const multer = require('multer');
// const upload = multer({ dest: 'uploads/' });
// 
// app.post('/api/upload', upload.single('file'), (req, res) => {
//   console.log('File:', req.file);
//   res.json({ message: 'File uploaded' });
// });
// 
// // Multiple files
// app.post('/api/upload-multiple', upload.array('files', 5), (req, res) => {
//   console.log('Files:', req.files);
//   res.json({ message: 'Files uploaded' });
// });

// ============================================
// 7. COMPLETE EXAMPLE
// ============================================

const express2 = require('express');
const app2 = express2();

app2.use(express2.json());
app2.use(express2.urlencoded({ extended: true }));

// Validation middleware
const validate = (req, res, next) => {
  const errors = [];
  
  if (req.method === 'POST' || req.method === 'PUT') {
    const { name, email } = req.body;
    
    if (!name) errors.push('Name is required');
    if (!email) errors.push('Email is required');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Invalid email format');
    }
  }
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  
  next();
};

// Routes
app2.post('/api/users', validate, (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({
    message: 'User created',
    user: { name, email }
  });
});

app2.get('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const { include } = req.query; // Query param
  
  res.json({
    id,
    include,
    user: { id, name: 'John' }
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * REQUEST DATA HANDLING SUMMARY:
 * 
 * 1. JSON: express.json() → req.body
 * 2. Form Data: express.urlencoded() → req.body
 * 3. Query Strings: req.query
 * 4. URL Params: req.params
 * 5. Validation: Check data before processing
 * 6. Files: Use multer for multipart/form-data
 */