/**
 * ============================================
 * HTTP METHODS & STATUS CODES
 * ============================================
 * 
 * 1. HTTP Methods in REST
 * 2. Status Codes
 * 3. Method Semantics
 * 4. Idempotency
 * 5. Safety
 */

const express = require('express');
const app = express();

// ============================================
// 1. HTTP METHODS IN REST
// ============================================

/**
 * STANDARD HTTP METHODS:
 * 
 * GET    → Retrieve resource(s)
 * POST   → Create resource
 * PUT    → Replace/Update resource
 * PATCH  → Partial update
 * DELETE → Delete resource
 * HEAD   → Get headers only
 * OPTIONS → Get allowed methods
 */

// ============================================
// 1.1 GET - RETRIEVE
// ============================================

/**
 * GET METHOD:
 * 
 * - Retrieve resource(s)
 * - Safe (no side effects)
 * - Idempotent
 * - Cacheable
 * - No request body
 */

// Get collection
app.get('/api/users', (req, res) => {
  const users = getAllUsers();
  res.json({ users });
});

// Get single resource
app.get('/api/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({ user });
});

// Get nested resource
app.get('/api/users/:id/posts', (req, res) => {
  const posts = getUserPosts(req.params.id);
  res.json({ posts });
});

// ============================================
// 1.2 POST - CREATE
// ============================================

/**
 * POST METHOD:
 * 
 * - Create new resource
 * - Not safe (has side effects)
 * - Not idempotent
 * - Not cacheable
 * - Has request body
 */

// Create resource
app.post('/api/users', (req, res) => {
  const user = createUser(req.body);
  res.status(201).json({ user });
});

// Create nested resource
app.post('/api/users/:id/posts', (req, res) => {
  const post = createPost(req.params.id, req.body);
  res.status(201).json({ post });
});

// ============================================
// 1.3 PUT - REPLACE/UPDATE
// ============================================

/**
 * PUT METHOD:
 * 
 * - Replace entire resource
 * - Create if doesn't exist
 * - Idempotent
 * - Has request body
 */

// Replace resource
app.put('/api/users/:id', (req, res) => {
  const user = replaceUser(req.params.id, req.body);
  res.json({ user });
});

// ============================================
// 1.4 PATCH - PARTIAL UPDATE
// ============================================

/**
 * PATCH METHOD:
 * 
 * - Partial update
 * - Update only specified fields
 * - Idempotent
 * - Has request body
 */

// Partial update
app.patch('/api/users/:id', (req, res) => {
  const user = partialUpdateUser(req.params.id, req.body);
  res.json({ user });
});

// Example: Update only email
app.patch('/api/users/:id', (req, res) => {
  const { email } = req.body;
  const user = updateUserEmail(req.params.id, email);
  res.json({ user });
});

// ============================================
// 1.5 DELETE - DELETE
// ============================================

/**
 * DELETE METHOD:
 * 
 * - Delete resource
 * - Idempotent
 * - No request body
 */

// Delete resource
app.delete('/api/users/:id', (req, res) => {
  deleteUser(req.params.id);
  res.status(204).send();  // No content
});

// ============================================
// 2. HTTP STATUS CODES
// ============================================

/**
 * STATUS CODE CATEGORIES:
 * 
 * 2xx → Success
 * 3xx → Redirection
 * 4xx → Client Error
 * 5xx → Server Error
 */

// ============================================
// 2.1 SUCCESS CODES (2xx)
// ============================================

/**
 * 200 OK
 * - Request successful
 * - GET, PUT, PATCH responses
 */

app.get('/api/users/:id', (req, res) => {
  res.status(200).json({ user: {} });
});

/**
 * 201 Created
 * - Resource created
 * - POST responses
 */

app.post('/api/users', (req, res) => {
  const user = createUser(req.body);
  res.status(201).json({ user });
});

/**
 * 204 No Content
 * - Success but no content
 * - DELETE responses
 */

app.delete('/api/users/:id', (req, res) => {
  deleteUser(req.params.id);
  res.status(204).send();
});

// ============================================
// 2.2 CLIENT ERROR CODES (4xx)
// ============================================

/**
 * 400 Bad Request
 * - Invalid request
 * - Validation errors
 */

app.post('/api/users', (req, res) => {
  const { error } = validateUser(req.body);
  if (error) {
    return res.status(400).json({ error: error.message });
  }
  // ...
});

/**
 * 401 Unauthorized
 * - Not authenticated
 * - Missing/invalid token
 */

app.get('/api/profile', (req, res) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  // ...
});

/**
 * 403 Forbidden
 * - Authenticated but not authorized
 * - No permission
 */

app.delete('/api/users/:id', authenticate, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  // ...
});

/**
 * 404 Not Found
 * - Resource doesn't exist
 */

app.get('/api/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({ user });
});

/**
 * 409 Conflict
 * - Resource conflict
 * - Duplicate creation
 */

app.post('/api/users', (req, res) => {
  if (userExists(req.body.email)) {
    return res.status(409).json({ error: 'User already exists' });
  }
  // ...
});

/**
 * 422 Unprocessable Entity
 * - Valid format but semantic errors
 */

app.post('/api/users', (req, res) => {
  const { error } = validateUserData(req.body);
  if (error) {
    return res.status(422).json({ error: error.message });
  }
  // ...
});

// ============================================
// 2.3 SERVER ERROR CODES (5xx)
// ============================================

/**
 * 500 Internal Server Error
 * - Generic server error
 */

app.get('/api/users', (req, res) => {
  try {
    const users = getAllUsers();
    res.json({ users });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * 503 Service Unavailable
 * - Service temporarily unavailable
 */

app.get('/api/users', (req, res) => {
  if (isDatabaseDown()) {
    return res.status(503).json({ error: 'Service unavailable' });
  }
  // ...
});

// ============================================
// 3. METHOD SEMANTICS
// ============================================

/**
 * SAFE METHODS:
 * 
 * Methods that don't modify server state.
 * - GET
 * - HEAD
 * - OPTIONS
 */

/**
 * IDEMPOTENT METHODS:
 * 
 * Multiple identical requests = same result.
 * - GET
 * - PUT
 * - DELETE
 * - HEAD
 * - OPTIONS
 * 
 * NOT idempotent:
 * - POST (creates new resource each time)
 */

// Idempotent: PUT
app.put('/api/users/:id', (req, res) => {
  // Multiple calls = same result
  const user = replaceUser(req.params.id, req.body);
  res.json({ user });
});

// Not Idempotent: POST
app.post('/api/users', (req, res) => {
  // Multiple calls = multiple users
  const user = createUser(req.body);
  res.status(201).json({ user });
});

// ============================================
// 4. COMPLETE REST API EXAMPLE
// ============================================

/**
 * COMPLETE CRUD OPERATIONS:
 */

// Create
app.post('/api/users', (req, res) => {
  const user = createUser(req.body);
  res.status(201).json({ user });
});

// Read
app.get('/api/users', (req, res) => {
  const users = getAllUsers();
  res.status(200).json({ users });
});

app.get('/api/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json({ user });
});

// Update
app.put('/api/users/:id', (req, res) => {
  const user = replaceUser(req.params.id, req.body);
  res.status(200).json({ user });
});

app.patch('/api/users/:id', (req, res) => {
  const user = partialUpdateUser(req.params.id, req.body);
  res.status(200).json({ user });
});

// Delete
app.delete('/api/users/:id', (req, res) => {
  deleteUser(req.params.id);
  res.status(204).send();
});

// ============================================
// SUMMARY
// ============================================

/**
 * HTTP METHODS & STATUS CODES SUMMARY:
 * 
 * Methods:
 * - GET: Retrieve (safe, idempotent)
 * - POST: Create (not idempotent)
 * - PUT: Replace (idempotent)
 * - PATCH: Partial update (idempotent)
 * - DELETE: Delete (idempotent)
 * 
 * Status Codes:
 * - 200: OK
 * - 201: Created
 * - 204: No Content
 * - 400: Bad Request
 * - 401: Unauthorized
 * - 403: Forbidden
 * - 404: Not Found
 * - 500: Internal Server Error
 */