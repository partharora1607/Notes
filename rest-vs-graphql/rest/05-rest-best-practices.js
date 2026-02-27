/**
 * ============================================
 * REST BEST PRACTICES
 * ============================================
 * 
 * 1. URL Design
 * 2. HTTP Methods
 * 3. Status Codes
 * 4. Error Handling
 * 5. Security
 * 6. Performance
 */

const express = require('express');
const app = express();

// ============================================
// 1. URL DESIGN BEST PRACTICES
// ============================================

/**
 * URL DESIGN RULES:
 * 
 * ✅ Use nouns, not verbs
 * ✅ Use plural for collections
 * ✅ Use lowercase
 * ✅ Use hyphens for multi-word
 * ✅ Keep URLs simple
 * ✅ Use query params for filtering
 */

// ✅ Good
app.get('/api/users', (req, res) => {});
app.get('/api/user-profiles', (req, res) => {});
app.get('/api/users/:id/posts', (req, res) => {});

// ❌ Bad
app.get('/api/getUsers', (req, res) => {});  // Verb
app.get('/api/UserProfiles', (req, res) => {});  // CamelCase
app.get('/api/users/:id/getPosts', (req, res) => {});  // Verb

// ============================================
// 2. HTTP METHODS BEST PRACTICES
// ============================================

/**
 * METHOD USAGE:
 * 
 * GET    → Safe, idempotent, cacheable
 * POST   → Create, not idempotent
 * PUT    → Replace, idempotent
 * PATCH  → Partial update, idempotent
 * DELETE → Delete, idempotent
 */

// ✅ Correct Usage
app.get('/api/users', (req, res) => {
  // GET for retrieval
});

app.post('/api/users', (req, res) => {
  // POST for creation
});

// ❌ Incorrect Usage
app.get('/api/users/create', (req, res) => {
  // ❌ GET for creation
});

app.post('/api/users/get', (req, res) => {
  // ❌ POST for retrieval
});

// ============================================
// 3. STATUS CODES BEST PRACTICES
// ============================================

/**
 * STATUS CODE USAGE:
 * 
 * 200 → Success (GET, PUT, PATCH)
 * 201 → Created (POST)
 * 204 → No Content (DELETE)
 * 400 → Bad Request
 * 401 → Unauthorized
 * 403 → Forbidden
 * 404 → Not Found
 * 500 → Internal Server Error
 */

// ✅ Proper Status Codes
app.get('/api/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(200).json({ user });
});

app.post('/api/users', (req, res) => {
  const user = createUser(req.body);
  res.status(201).json({ user });
});

app.delete('/api/users/:id', (req, res) => {
  deleteUser(req.params.id);
  res.status(204).send();
});

// ============================================
// 4. ERROR HANDLING BEST PRACTICES
// ============================================

/**
 * ERROR HANDLING:
 * 
 * - Consistent error format
 * - Proper status codes
 * - Error messages
 * - Error codes
 */

// ✅ Good Error Format
app.get('/api/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  
  if (!user) {
    return res.status(404).json({
      error: {
        code: 'USER_NOT_FOUND',
        message: 'User not found',
        details: {
          userId: req.params.id
        }
      }
    });
  }
  
  res.json({ user });
});

// Global Error Handler
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({
    error: {
      code: error.code || 'INTERNAL_ERROR',
      message: error.message || 'Internal server error'
    }
  });
});

// ============================================
// 5. SECURITY BEST PRACTICES
// ============================================

/**
 * SECURITY:
 * 
 * - Authentication
 * - Authorization
 * - Input validation
 * - Rate limiting
 * - HTTPS
 * - CORS
 */

// Authentication
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  // Verify token
  next();
};

// Authorization
const authorize = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
};

// Input Validation
const validateUser = (req, res, next) => {
  const { error } = userSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.message });
  }
  next();
};

// Rate Limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);

// ============================================
// 6. PERFORMANCE BEST PRACTICES
// ============================================

/**
 * PERFORMANCE:
 * 
 * - Caching
 * - Pagination
 * - Compression
 * - Database optimization
 */

// Caching
app.get('/api/users', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json({ users: [] });
});

// Pagination
app.get('/api/users', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  
  const users = getUsersPaginated(offset, limit);
  res.json({ users });
});

// Compression
const compression = require('compression');
app.use(compression());

// ============================================
// SUMMARY
// ============================================

/**
 * REST BEST PRACTICES SUMMARY:
 * 
 * 1. URLs: Nouns, plural, lowercase
 * 2. Methods: Use correctly (GET, POST, etc.)
 * 3. Status Codes: Use appropriate codes
 * 4. Errors: Consistent format
 * 5. Security: Auth, validation, rate limiting
 * 6. Performance: Caching, pagination, compression
 */