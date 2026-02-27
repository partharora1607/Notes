/**
 * ============================================
 * REST APIs
 * ============================================
 * 
 * 1. REST API Basics
 * 2. HTTP Methods
 * 3. Status Codes
 * 4. API Design
 * 5. API Gateways
 * 6. Rate Limiting
 * 7. Multiple Examples
 */

// ============================================
// 1. REST API BASICS
// ============================================

/**
 * REST API:
 * 
 * Representational State Transfer.
 * Stateless communication.
 * Resource-based URLs.
 * JSON data format.
 */

// ============================================
// 2. HTTP METHODS
// ============================================

/**
 * HTTP METHODS:
 * 
 * GET: Retrieve resource
 * POST: Create resource
 * PUT: Update resource (replace)
 * PATCH: Update resource (partial)
 * DELETE: Delete resource
 * HEAD: Get headers only
 * OPTIONS: Get allowed methods
 */

// REST API Example (Express.js)
const restAPIExample = `
const express = require('express');
const app = express();

app.use(express.json());

// GET - Retrieve all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json({ users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Retrieve single user
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Create user
app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT - Update user (replace)
app.put('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PATCH - Update user (partial)
app.patch('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Delete user
app.delete('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
`;

// ============================================
// 3. STATUS CODES
// ============================================

/**
 * HTTP STATUS CODES:
 * 
 * 2xx Success:
 * - 200 OK
 * - 201 Created
 * - 204 No Content
 * 
 * 4xx Client Error:
 * - 400 Bad Request
 * - 401 Unauthorized
 * - 403 Forbidden
 * - 404 Not Found
 * - 409 Conflict
 * - 422 Unprocessable Entity
 * 
 * 5xx Server Error:
 * - 500 Internal Server Error
 * - 502 Bad Gateway
 * - 503 Service Unavailable
 */

// ============================================
// 4. API DESIGN
// ============================================

/**
 * API DESIGN BEST PRACTICES:
 * 
 * 1. Use nouns for resources
 * 2. Use HTTP methods for actions
 * 3. Use consistent URL structure
 * 4. Version your API
 * 5. Use proper status codes
 * 6. Paginate large results
 * 7. Filter and sort
 * 8. Error handling
 */

// Well-Designed API Example
const wellDesignedAPI = `
// Versioning
app.use('/api/v1', v1Router);

// Pagination
app.get('/api/v1/users', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  
  const users = await User.find()
    .skip(skip)
    .limit(limit);
  
  const total = await User.countDocuments();
  
  res.json({
    users,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

// Filtering and Sorting
app.get('/api/v1/users', async (req, res) => {
  const { status, sort } = req.query;
  const query = {};
  
  if (status) {
    query.status = status;
  }
  
  const sortBy = sort || 'createdAt';
  
  const users = await User.find(query)
    .sort(sortBy)
    .limit(10);
  
  res.json({ users });
});
`;

// ============================================
// 5. API GATEWAYS
// ============================================

/**
 * API GATEWAYS:
 * 
 * Single entry point for APIs.
 * 
 * Features:
 * - Routing
 * - Authentication
 * - Rate limiting
 * - Load balancing
 * - Monitoring
 * - Caching
 */

// API Gateway Example (Kong)
const apiGatewayConfig = `
# kong.yml
_format_version: "3.0"

services:
  - name: user-service
    url: http://user-service:3000
    routes:
      - name: user-route
        paths:
          - /api/users
    plugins:
      - name: rate-limiting
        config:
          minute: 100
      - name: cors
        config:
          origins:
            - "*"
  
  - name: order-service
    url: http://order-service:3000
    routes:
      - name: order-route
        paths:
          - /api/orders
    plugins:
      - name: rate-limiting
        config:
          minute: 50
`;

// ============================================
// 6. RATE LIMITING
// ============================================

/**
 * RATE LIMITING:
 * 
 * Control request rate.
 * Prevent abuse.
 * Fair resource usage.
 */

// Rate Limiting Example (Express)
const rateLimitingExample = `
const rateLimit = require('express-rate-limit');

// General rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
});

app.use('/api/', limiter);

// Strict rate limiter for auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many login attempts'
});

app.use('/api/auth/login', authLimiter);

// Custom rate limiter
const customLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: (req) => {
    // Different limits based on user type
    return req.user?.isPremium ? 1000 : 100;
  }
});
`;

// ============================================
// SUMMARY
// ============================================

/**
 * REST APIs SUMMARY:
 * 
 * 1. REST: Resource-based, stateless API
 * 2. HTTP Methods: GET, POST, PUT, PATCH, DELETE
 * 3. Status Codes: 2xx, 4xx, 5xx
 * 4. API Design: Consistent URLs, versioning, pagination
 * 5. API Gateways: Single entry point, routing, rate limiting
 * 6. Rate Limiting: Control request rate, prevent abuse
 */