/**
 * ============================================
 * WHAT IS REST?
 * ============================================
 * 
 * 1. REST Definition
 * 2. REST vs RESTful
 * 3. REST Principles
 * 4. REST Architecture
 * 5. REST Characteristics
 */

const express = require('express');
const app = express();

// ============================================
// 1. REST DEFINITION
// ============================================

/**
 * REST (REPRESENTATIONAL STATE TRANSFER):
 * 
 * REST is an architectural style for designing
 * networked applications.
 * 
 * Created by: Roy Fielding (2000)
 * 
 * Key Points:
 * - Architectural style, not a protocol
 * - Uses HTTP protocol
 * - Stateless communication
 * - Resource-based
 * - Client-server architecture
 */

/**
 * REST IN SIMPLE TERMS:
 * 
 * REST is a way of designing web services
 * that use HTTP methods to perform operations
 * on resources identified by URLs.
 * 
 * Example:
 * GET    /api/users        → Get all users
 * GET    /api/users/123    → Get user with ID 123
 * POST   /api/users        → Create new user
 * PUT    /api/users/123    → Update user 123
 * DELETE /api/users/123    → Delete user 123
 */

// ============================================
// 2. REST vs RESTful
// ============================================

/**
 * REST:
 * 
 * The architectural style/principle itself.
 * A set of constraints and principles.
 * 
 * RESTful:
 * 
 * An API that follows REST principles.
 * "RESTful" means "conforming to REST style"
 * 
 * Example:
 * - REST = The design philosophy
 * - RESTful API = An API built using REST principles
 */

/**
 * RESTFUL API CHARACTERISTICS:
 * 
 * ✅ Uses HTTP methods correctly
 * ✅ Stateless
 * ✅ Resource-based URLs
 * ✅ JSON/XML responses
 * ✅ Proper status codes
 * ✅ Follows REST constraints
 */

// RESTful API Example
app.get('/api/users', (req, res) => {
  // ✅ RESTful: Uses GET for retrieval
  res.json({ users: [] });
});

app.post('/api/users', (req, res) => {
  // ✅ RESTful: Uses POST for creation
  res.json({ message: 'User created' });
});

// ❌ NOT RESTful
app.get('/api/users/create', (req, res) => {
  // ❌ Uses GET for creation (should be POST)
});

app.post('/api/getUsers', (req, res) => {
  // ❌ Uses POST for retrieval (should be GET)
});

// ============================================
// 3. REST PRINCIPLES (CONSTRAINTS)
// ============================================

/**
 * REST SIX CONSTRAINTS:
 * 
 * 1. Client-Server Architecture
 *    - Separation of concerns
 *    - Client and server independent
 * 
 * 2. Stateless
 *    - Each request contains all info
 *    - No server-side session state
 * 
 * 3. Cacheable
 *    - Responses can be cached
 *    - Improves performance
 * 
 * 4. Uniform Interface
 *    - Consistent way to interact
 *    - Standard HTTP methods
 * 
 * 5. Layered System
 *    - Multiple layers (proxies, gateways)
 *    - Client doesn't know if connected directly
 * 
 * 6. Code on Demand (Optional)
 *    - Server can send executable code
 *    - JavaScript, applets, etc.
 */

// ============================================
// 4. REST ARCHITECTURE
// ============================================

/**
 * REST ARCHITECTURE DIAGRAM:
 * 
 * ┌─────────┐
 * │ Client  │
 * └────┬────┘
 *      │ HTTP Request
 *      ▼
 * ┌─────────┐
 * │ Server  │
 * └────┬────┘
 *      │
 *      ▼
 * ┌─────────┐
 * │Resource │
 * │(Database)│
 * └─────────┘
 * 
 * Flow:
 * 1. Client sends HTTP request
 * 2. Server processes request
 * 3. Server accesses resource
 * 4. Server returns response
 * 5. Client receives response
 */

/**
 * REST COMPONENTS:
 * 
 * 1. Resources
 *    - Any information that can be named
 *    - Identified by URLs
 *    - Examples: users, posts, comments
 * 
 * 2. Representations
 *    - Format of resource data
 *    - JSON, XML, HTML, etc.
 * 
 * 3. HTTP Methods
 *    - GET, POST, PUT, DELETE, PATCH
 * 
 * 4. Status Codes
 *    - 200, 201, 404, 500, etc.
 */

// ============================================
// 5. REST CHARACTERISTICS
// ============================================

/**
 * KEY CHARACTERISTICS:
 * 
 * 1. Resource-Based
 *    - Everything is a resource
 *    - Resources identified by URLs
 * 
 * 2. Stateless
 *    - No client context stored on server
 *    - Each request is independent
 * 
 * 3. HTTP Methods
 *    - Use standard HTTP verbs
 *    - Semantic meaning
 * 
 * 4. JSON/XML
 *    - Common data formats
 *    - JSON most popular
 * 
 * 5. Status Codes
 *    - Standard HTTP status codes
 *    - Indicate success/failure
 */

// Resource-Based Example
app.get('/api/users', (req, res) => {
  // Resource: users
  res.json({ users: [] });
});

app.get('/api/posts', (req, res) => {
  // Resource: posts
  res.json({ posts: [] });
});

// Stateless Example
app.get('/api/users/:id', (req, res) => {
  // ✅ Stateless: All info in request
  const userId = req.params.id;
  const token = req.headers.authorization;
  
  // No server-side session needed
  res.json({ user: {} });
});

// ============================================
// 6. REST vs OTHER ARCHITECTURES
// ============================================

/**
 * REST vs SOAP:
 * 
 * REST:
 * - Lightweight
 * - JSON/XML
 * - HTTP methods
 * - Stateless
 * - Simple
 * 
 * SOAP:
 * - Heavyweight
 * - XML only
 * - Custom protocols
 * - Can be stateful
 * - Complex
 */

/**
 * REST vs RPC:
 * 
 * REST:
 * - Resource-oriented
 * - HTTP methods
 * - URLs represent resources
 * 
 * RPC:
 * - Action-oriented
 * - Function calls
 * - URLs represent actions
 */

// RPC Style (NOT REST)
app.post('/api/getUser', (req, res) => {
  // ❌ Action in URL
});

// REST Style
app.get('/api/users/:id', (req, res) => {
  // ✅ Resource in URL
});

// ============================================
// 7. REST URL STRUCTURE
// ============================================

/**
 * REST URL PATTERNS:
 * 
 * Collection:
 * GET    /api/users           → List all users
 * POST   /api/users           → Create user
 * 
 * Resource:
 * GET    /api/users/123       → Get user 123
 * PUT    /api/users/123       → Update user 123
 * DELETE /api/users/123       → Delete user 123
 * 
 * Nested Resources:
 * GET    /api/users/123/posts → Get posts of user 123
 * POST   /api/users/123/posts → Create post for user 123
 */

// RESTful URL Examples
app.get('/api/users', (req, res) => {
  // Collection endpoint
  res.json({ users: [] });
});

app.get('/api/users/:id', (req, res) => {
  // Resource endpoint
  res.json({ user: {} });
});

app.get('/api/users/:id/posts', (req, res) => {
  // Nested resource
  res.json({ posts: [] });
});

// ============================================
// 8. REST BENEFITS
// ============================================

/**
 * REST BENEFITS:
 * 
 * 1. Simplicity
 *    - Easy to understand
 *    - Standard HTTP
 * 
 * 2. Scalability
 *    - Stateless allows scaling
 *    - Cacheable responses
 * 
 * 3. Flexibility
 *    - Multiple data formats
 *    - Platform independent
 * 
 * 4. Performance
 *    - Caching support
 *    - Lightweight
 * 
 * 5. Widely Adopted
 *    - Industry standard
 *    - Good tooling
 */

// ============================================
// SUMMARY
// ============================================

/**
 * REST SUMMARY:
 * 
 * 1. Definition: Architectural style for web services
 * 2. RESTful: API that follows REST principles
 * 3. Principles: 6 constraints (client-server, stateless, etc.)
 * 4. Characteristics: Resource-based, stateless, HTTP methods
 * 5. URLs: Resource-oriented, not action-oriented
 * 6. Benefits: Simple, scalable, flexible, performant
 */