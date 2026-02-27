/**
 * ============================================
 * RESTFUL PRINCIPLES
 * ============================================
 * 
 * 1. Six REST Constraints
 * 2. Resource Identification
 * 3. HTTP Methods Usage
 * 4. Stateless Communication
 * 5. Cacheability
 * 6. Uniform Interface
 */

const express = require('express');
const app = express();

// ============================================
// 1. SIX REST CONSTRAINTS
// ============================================

/**
 * REST SIX CONSTRAINTS:
 * 
 * 1. Client-Server Architecture
 * 2. Stateless
 * 3. Cacheable
 * 4. Uniform Interface
 * 5. Layered System
 * 6. Code on Demand (Optional)
 */

// ============================================
// 1.1 CLIENT-SERVER ARCHITECTURE
// ============================================

/**
 * CLIENT-SERVER SEPARATION:
 * 
 * - Client and server are separate
 * - They can evolve independently
 * - Server doesn't know about UI
 * - Client doesn't know about storage
 */

// Server (Backend)
app.get('/api/users', (req, res) => {
  // Server handles business logic
  const users = getUsersFromDatabase();
  res.json({ users });
});

// Client (Frontend)
// fetch('/api/users')
//   .then(res => res.json())
//   .then(data => console.log(data.users));

/**
 * BENEFITS:
 * 
 * ✅ Separation of concerns
 * ✅ Independent evolution
 * ✅ Multiple clients (web, mobile, etc.)
 * ✅ Server can be reused
 */

// ============================================
// 1.2 STATELESS
// ============================================

/**
 * STATELESS CONSTRAINT:
 * 
 * Each request must contain all information
 * needed to process it. Server doesn't store
 * client context between requests.
 */

// ❌ Stateful (NOT RESTful)
let userSession = {};  // Server stores state

app.post('/api/login', (req, res) => {
  userSession[req.body.userId] = { loggedIn: true };
  res.json({ message: 'Logged in' });
});

app.get('/api/profile', (req, res) => {
  // ❌ Relies on server-side state
  if (userSession[req.body.userId]?.loggedIn) {
    res.json({ profile: {} });
  }
});

// ✅ Stateless (RESTful)
app.post('/api/login', (req, res) => {
  const token = generateToken(req.body.userId);
  res.json({ token });  // Return token to client
});

app.get('/api/profile', authenticate, (req, res) => {
  // ✅ All info in request (token in header)
  const userId = req.user.id;  // From token
  res.json({ profile: {} });
});

/**
 * STATELESS BENEFITS:
 * 
 * ✅ Scalability (any server can handle request)
 * ✅ Reliability (no session to lose)
 * ✅ Simplicity (no session management)
 */

// ============================================
// 1.3 CACHEABLE
// ============================================

/**
 * CACHEABLE CONSTRAINT:
 * 
 * Responses should be cacheable when possible.
 * Improves performance and scalability.
 */

// Cacheable Response
app.get('/api/users', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');  // Cache for 1 hour
  res.json({ users: [] });
});

// Non-cacheable Response
app.post('/api/users', (req, res) => {
  // POST responses are typically not cacheable
  res.set('Cache-Control', 'no-cache');
  res.json({ message: 'User created' });
});

// Conditional Caching (ETag)
app.get('/api/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  const etag = generateETag(user);
  
  // Check if client has latest version
  if (req.headers['if-none-match'] === etag) {
    return res.status(304).send();  // Not Modified
  }
  
  res.set('ETag', etag);
  res.json({ user });
});

/**
 * CACHING BENEFITS:
 * 
 * ✅ Reduced server load
 * ✅ Faster responses
 * ✅ Better scalability
 */

// ============================================
// 1.4 UNIFORM INTERFACE
// ============================================

/**
 * UNIFORM INTERFACE:
 * 
 * Consistent way to interact with resources.
 * 
 * Components:
 * 1. Resource identification (URLs)
 * 2. Resource manipulation (HTTP methods)
 * 3. Self-descriptive messages
 * 4. Hypermedia (HATEOAS - optional)
 */

// 1. Resource Identification
app.get('/api/users/123', (req, res) => {
  // URL identifies the resource
  res.json({ user: {} });
});

// 2. Resource Manipulation
app.get('/api/users', (req, res) => {
  // GET = Retrieve
});

app.post('/api/users', (req, res) => {
  // POST = Create
});

app.put('/api/users/123', (req, res) => {
  // PUT = Update
});

app.delete('/api/users/123', (req, res) => {
  // DELETE = Delete
});

// 3. Self-Descriptive Messages
app.get('/api/users', (req, res) => {
  res.set('Content-Type', 'application/json');
  res.status(200);
  res.json({ users: [] });
  // Message contains all info needed
});

// 4. Hypermedia (HATEOAS) - Optional
app.get('/api/users', (req, res) => {
  res.json({
    users: [],
    links: {
      self: '/api/users',
      create: '/api/users',
      next: '/api/users?page=2'
    }
  });
});

// ============================================
// 1.5 LAYERED SYSTEM
// ============================================

/**
 * LAYERED SYSTEM:
 * 
 * System can have multiple layers:
 * - Load balancers
 * - Proxies
 * - Gateways
 * - Caches
 * 
 * Client doesn't know if connected directly
 * to server or through intermediaries.
 */

/**
 * LAYERED ARCHITECTURE:
 * 
 * Client
 *   ↓
 * Load Balancer
 *   ↓
 * API Gateway
 *   ↓
 * Application Server
 *   ↓
 * Database
 * 
 * Each layer can:
 * - Cache responses
 * - Add security
 * - Route requests
 * - Transform data
 */

// Client doesn't know about layers
app.get('/api/users', (req, res) => {
  // Client just sends request
  // Doesn't know about load balancer, gateway, etc.
  res.json({ users: [] });
});

/**
 * LAYERED SYSTEM BENEFITS:
 * 
 * ✅ Security (firewalls, proxies)
 * ✅ Performance (caching layers)
 * ✅ Scalability (load balancers)
 * ✅ Flexibility (gateways)
 */

// ============================================
// 1.6 CODE ON DEMAND (OPTIONAL)
// ============================================

/**
 * CODE ON DEMAND:
 * 
 * Server can send executable code to client.
 * 
 * Examples:
 * - JavaScript files
 * - Applets
 * - Plugins
 * 
 * This constraint is OPTIONAL and rarely used
 * in modern REST APIs.
 */

// Example: Server sends JavaScript
app.get('/api/widget.js', (req, res) => {
  res.set('Content-Type', 'application/javascript');
  res.send(`
    function renderWidget(data) {
      // Widget code
    }
  `);
});

// ============================================
// 2. RESOURCE IDENTIFICATION
// ============================================

/**
 * RESOURCE IDENTIFICATION:
 * 
 * Resources are identified by URLs.
 * 
 * Principles:
 * - Nouns, not verbs
 * - Plural for collections
 * - Hierarchical structure
 */

// ✅ Good Resource URLs
app.get('/api/users', (req, res) => {
  // Collection: plural
});

app.get('/api/users/123', (req, res) => {
  // Resource: ID in URL
});

app.get('/api/users/123/posts', (req, res) => {
  // Nested resource
});

// ❌ Bad Resource URLs
app.get('/api/getUsers', (req, res) => {
  // ❌ Verb in URL
});

app.get('/api/user', (req, res) => {
  // ❌ Singular for collection
});

app.get('/api/createUser', (req, res) => {
  // ❌ Action in URL
});

// ============================================
// 3. HTTP METHODS USAGE
// ============================================

/**
 * HTTP METHODS SEMANTICS:
 * 
 * GET    → Retrieve (safe, idempotent)
 * POST   → Create (not idempotent)
 * PUT    → Update/Replace (idempotent)
 * PATCH  → Partial Update (idempotent)
 * DELETE → Delete (idempotent)
 */

// GET - Safe and Idempotent
app.get('/api/users/:id', (req, res) => {
  // Safe: Doesn't modify server state
  // Idempotent: Same request = same result
  res.json({ user: {} });
});

// POST - Not Idempotent
app.post('/api/users', (req, res) => {
  // Creates new resource
  // Multiple calls = multiple resources
  const user = createUser(req.body);
  res.status(201).json({ user });
});

// PUT - Idempotent
app.put('/api/users/:id', (req, res) => {
  // Replace entire resource
  // Multiple calls = same result
  const user = updateUser(req.params.id, req.body);
  res.json({ user });
});

// PATCH - Idempotent
app.patch('/api/users/:id', (req, res) => {
  // Partial update
  // Multiple calls = same result
  const user = partialUpdateUser(req.params.id, req.body);
  res.json({ user });
});

// DELETE - Idempotent
app.delete('/api/users/:id', (req, res) => {
  // Delete resource
  // Multiple calls = same result (404 after first)
  deleteUser(req.params.id);
  res.status(204).send();
});

// ============================================
// 4. STATELESS COMMUNICATION
// ============================================

/**
 * STATELESS PRINCIPLES:
 * 
 * 1. No server-side sessions
 * 2. All info in request
 * 3. Token-based authentication
 * 4. Each request independent
 */

// Stateless Authentication
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = authenticateUser(email, password);
  
  // Return token (not store session)
  const token = generateToken(user);
  res.json({ token });
});

app.get('/api/profile', authenticate, (req, res) => {
  // Token in header contains all info
  const userId = req.user.id;  // From token
  res.json({ profile: {} });
});

// ============================================
// 5. CACHEABILITY
// ============================================

/**
 * CACHEABILITY PRINCIPLES:
 * 
 * 1. GET requests are cacheable
 * 2. Use Cache-Control headers
 * 3. Use ETags for validation
 * 4. POST/PUT/DELETE typically not cacheable
 */

// Cacheable GET
app.get('/api/users', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json({ users: [] });
});

// Non-cacheable POST
app.post('/api/users', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json({ message: 'Created' });
});

// ============================================
// SUMMARY
// ============================================

/**
 * RESTFUL PRINCIPLES SUMMARY:
 * 
 * 1. Client-Server: Separation of concerns
 * 2. Stateless: No server-side state
 * 3. Cacheable: Responses can be cached
 * 4. Uniform Interface: Consistent interaction
 * 5. Layered System: Multiple layers allowed
 * 6. Code on Demand: Optional executable code
 * 
 * Key Points:
 * - Resources identified by URLs
 * - HTTP methods have semantic meaning
 * - Stateless for scalability
 * - Cacheable for performance
 */